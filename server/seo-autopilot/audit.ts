import { getPool } from "../db";
import { SEO_AUTOPILOT_CONFIG } from "./config";
import {
  deriveMetaDescription,
  sortFindings,
  type AutopilotFinding,
  type Severity,
} from "./rules";

const ORIGIN = SEO_AUTOPILOT_CONFIG.canonicalOrigin;
const TITLE_LIMIT = 62;
const DESCRIPTION_MIN = 70;
const DESCRIPTION_MAX = 160;
const THIN_ARTICLE_CHARACTERS = 1200;

type Counts = Record<string, number>;

export type AutopilotRunResult = {
  status: "disabled" | "completed" | "failed";
  runId?: number;
  findings: number;
  high: number;
  fixed: number;
  reason?: string;
};

function mysqlTimestamp(date: Date): string {
  return date.toISOString().slice(0, 19).replace("T", " ");
}

function productUrl(slug: string | null, partNumber: string | null): string | null {
  const key = (slug || partNumber || "").trim();
  return key ? `${ORIGIN}/products/${encodeURIComponent(key)}` : null;
}

function increment(counts: Counts, code: string): void {
  counts[code] = (counts[code] || 0) + 1;
}

function bounded(message: string): string {
  return message.replace(/\s+/g, " ").slice(0, 500);
}

/**
 * Runs the catalogue audit, applies the deterministic repairs, and records one
 * auditable run.
 *
 * Read path: products, categories and articles are loaded once. With the current
 * catalogue size that is a few megabytes, which keeps the whole audit to three
 * queries and makes every rule inspectable in one file.
 */
export async function runSeoAutopilot(): Promise<AutopilotRunResult> {
  if (!SEO_AUTOPILOT_CONFIG.enabled) {
    return { status: "disabled", findings: 0, high: 0, fixed: 0, reason: "autopilot_disabled" };
  }

  const pool = await getPool();
  if (!pool) throw new Error("database_unavailable");

  const startedAt = mysqlTimestamp(new Date());
  const [insertResult] = await pool.query(
    "INSERT INTO seo_autopilot_runs (status, started_at) VALUES ('running', ?)",
    [startedAt],
  );
  const runId = Number((insertResult as { insertId?: number }).insertId || 0);

  const codes: Counts = {};
  const findings: Array<AutopilotFinding & { status: "open" | "fixed" }> = [];
  let fixed = 0;

  try {
    const [productRows] = await pool.query(
      `SELECT id, slug, brand, partNumber, metaTitle, metaDescription, imageUrl
         FROM products WHERE status = 'active'`,
    );
    const [categoryRows] = await pool.query(
      `SELECT c.id, c.slug, c.parent_id, c.is_visible, c.description,
              (SELECT COUNT(*) FROM product_categories pc WHERE pc.category_id = c.id) AS productCount
         FROM categories c`,
    );
    const [articleRows] = await pool.query(
      `SELECT id, slug, title, meta_description, content FROM articles`,
    );

    const products = productRows as Array<Record<string, any>>;
    const categories = categoryRows as Array<Record<string, any>>;
    const articles = articleRows as Array<Record<string, any>>;

    // ---- products -----------------------------------------------------------
    const titleSeen = new Map<string, number>();
    const slugSeen = new Map<string, number>();
    for (const product of products) {
      const title = String(product.metaTitle || "").trim();
      if (title) titleSeen.set(title, (titleSeen.get(title) || 0) + 1);
      const slug = String(product.slug || "").trim();
      if (slug) slugSeen.set(slug.toLowerCase(), (slugSeen.get(slug.toLowerCase()) || 0) + 1);

      const description = String(product.metaDescription || "").trim();
      if (!title || !description) {
        increment(codes, "product_meta_missing");
        findings.push({
          scope: "product",
          targetKey: String(product.id),
          url: productUrl(product.slug, product.partNumber),
          code: "product_meta_missing",
          severity: "high" as Severity,
          detail: bounded(`Missing ${!title ? "title" : "description"} for ${product.brand || ""} ${product.partNumber || product.id}`),
          status: "open",
        });
      }
      if (title.length > TITLE_LIMIT) increment(codes, "product_title_over_62");
      if (description.length > DESCRIPTION_MAX) increment(codes, "product_description_over_160");
      if (description && description.length < DESCRIPTION_MIN) increment(codes, "product_description_under_70");
      if (!product.imageUrl) increment(codes, "product_image_missing");
    }

    for (const [title, count] of titleSeen) {
      if (count < 2) continue;
      increment(codes, "product_title_duplicate");
      findings.push({
        scope: "product",
        targetKey: title.slice(0, 190),
        url: null,
        code: "product_title_duplicate",
        severity: "high",
        detail: bounded(`${count} active products share the title "${title}"`),
        status: "open",
      });
    }
    for (const [slug, count] of slugSeen) {
      if (count < 2) continue;
      increment(codes, "product_slug_duplicate");
      findings.push({
        scope: "product",
        targetKey: slug.slice(0, 190),
        url: `${ORIGIN}/products/${encodeURIComponent(slug)}`,
        code: "product_slug_duplicate",
        severity: "high",
        detail: bounded(`${count} active products share the slug "${slug}"`),
        status: "open",
      });
    }

    // ---- categories ---------------------------------------------------------
    // A parent category can legitimately have no directly linked products while
    // its children are full, so emptiness is measured over the whole subtree.
    const childrenByParent = new Map<number, number[]>();
    for (const category of categories) {
      const parentId = category.parent_id === null || category.parent_id === undefined ? null : Number(category.parent_id);
      if (parentId === null) continue;
      const siblings = childrenByParent.get(parentId) || [];
      siblings.push(Number(category.id));
      childrenByParent.set(parentId, siblings);
    }
    const directCount = new Map<number, number>();
    for (const category of categories) directCount.set(Number(category.id), Number(category.productCount || 0));
    const subtreeCount = new Map<number, number>();
    const countSubtree = (id: number): number => {
      const cached = subtreeCount.get(id);
      if (cached !== undefined) return cached;
      let total = directCount.get(id) || 0;
      for (const childId of childrenByParent.get(id) || []) total += countSubtree(childId);
      subtreeCount.set(id, total);
      return total;
    };

    for (const category of categories) {
      if (Number(category.is_visible) !== 1) continue;
      const slug = String(category.slug || "");
      const productCount = countSubtree(Number(category.id));
      const description = String(category.description || "").trim();
      if (productCount === 0) {
        increment(codes, "category_empty");
        findings.push({
          scope: "category",
          targetKey: slug,
          url: `${ORIGIN}/categories/${encodeURIComponent(slug)}`,
          code: "category_empty",
          severity: "high",
          detail: "Visible category has no linked products, so the page offers no catalogue value.",
          status: "open",
        });
      }
      if (!description) {
        increment(codes, "category_description_missing");
      } else if (description.length < 60) {
        increment(codes, "category_description_short");
      }
    }

    // ---- articles -----------------------------------------------------------
    const articleTitleSeen = new Map<string, number>();
    for (const article of articles) {
      const title = String(article.title || "").trim();
      if (title) articleTitleSeen.set(title, (articleTitleSeen.get(title) || 0) + 1);
    }

    for (const article of articles) {
      const slug = String(article.slug || "");
      const url = slug ? `${ORIGIN}/learning/${encodeURIComponent(slug)}` : null;
      const currentMeta = String(article.meta_description || "").trim();
      const content = String(article.content || "");
      const title = String(article.title || "").trim();
      const targetKey = String(article.id);

      if (currentMeta.length < DESCRIPTION_MIN) {
        const code = currentMeta ? "article_meta_too_short" : "article_meta_missing";
        increment(codes, code);

        let applied = false;
        if (SEO_AUTOPILOT_CONFIG.applyFixes && fixed < SEO_AUTOPILOT_CONFIG.maxFixesPerRun) {
          const derived = deriveMetaDescription({ content, title });
          if (derived) {
            const [updateResult] = await pool.query(
              `UPDATE articles SET meta_description = ?, updated_at = NOW()
                WHERE id = ? AND (meta_description IS NULL OR CHAR_LENGTH(TRIM(meta_description)) < ?)`,
              [derived, article.id, DESCRIPTION_MIN],
            );
            if (Number((updateResult as { affectedRows?: number }).affectedRows || 0) > 0) {
              applied = true;
              fixed += 1;
              increment(codes, "fix_article_meta_description");
            }
          }
        }

        findings.push({
          scope: "article",
          targetKey,
          url,
          code,
          severity: "high",
          detail: bounded(applied
            ? `Description generated from article body (was ${currentMeta.length} characters).`
            : `Description is ${currentMeta.length} characters; body did not support a safe rewrite.`),
          status: applied ? "fixed" : "open",
        });
      }

      const bodyCharacters = content
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim().length;
      if (bodyCharacters < THIN_ARTICLE_CHARACTERS) {
        increment(codes, "article_thin_content");
        findings.push({
          scope: "article",
          targetKey,
          url,
          code: "article_thin_content",
          severity: "medium",
          detail: bounded(`${bodyCharacters} characters of body text; below the ${THIN_ARTICLE_CHARACTERS} target for a technical page.`),
          status: "open",
        });
      }

      const titleCount = articleTitleSeen.get(title) || 0;
      if (titleCount > 1) {
        increment(codes, "article_title_duplicate");
        findings.push({
          scope: "article",
          targetKey,
          url,
          code: "article_title_duplicate",
          severity: "medium",
          detail: bounded(`${titleCount} articles share the title "${title}"`),
          status: "open",
        });
      }
    }

    // ---- persist ------------------------------------------------------------
    const ordered = sortFindings(findings).slice(0, SEO_AUTOPILOT_CONFIG.maxStoredFindings);

    if (ordered.length > 0) {
      const values: unknown[] = [];
      const placeholders = ordered.map((finding) => {
        const state = (finding as { status?: string }).status === "fixed" ? "fixed" : "open";
        values.push(runId, finding.scope, finding.targetKey, finding.url, finding.code, finding.severity, finding.detail, state);
        return "(?,?,?,?,?,?,?,?)";
      });
      // Chunked so the statement stays below MySQL's placeholder limit.
      const CHUNK = 100;
      for (let index = 0; index < placeholders.length; index += CHUNK) {
        const slice = placeholders.slice(index, index + CHUNK);
        const sliceValues = values.slice(index * 8, (index + CHUNK) * 8);
        await pool.query(
          `INSERT INTO seo_autopilot_findings
             (run_id, scope, target_key, url, code, severity, detail, status)
           VALUES ${slice.join(",")}`,
          sliceValues,
        );
      }
    }

    const high = ordered.filter((finding) => finding.severity === "high").length;
    const summary = {
      inventory: {
        products: products.length,
        categories: categories.filter((row) => Number(row.is_visible) === 1).length,
        articles: articles.length,
      },
      codes,
      high,
      medium: ordered.filter((finding) => finding.severity === "medium").length,
      storedFindings: ordered.length,
      truncatedFindings: Math.max(0, findings.length - ordered.length),
      applyFixes: SEO_AUTOPILOT_CONFIG.applyFixes,
    };

    await pool.query(
      `UPDATE seo_autopilot_runs
          SET status = 'completed', url_count = ?, indexable_count = ?, finding_count = ?,
              high_count = ?, fixed_count = ?, summary_json = ?, completed_at = ?
        WHERE id = ?`,
      [
        products.length + articles.length + summary.inventory.categories,
        products.length + articles.length,
        findings.length,
        high,
        fixed,
        JSON.stringify(summary),
        mysqlTimestamp(new Date()),
        runId,
      ],
    );

    console.log(`[SeoAutopilot] completed run=${runId} findings=${findings.length} high=${high} fixed=${fixed}`);
    return { status: "completed", runId, findings: findings.length, high, fixed };
  } catch (error) {
    const code = (error instanceof Error ? error.message : "unknown")
      .replace(/[^a-z0-9_]/gi, "_")
      .toLowerCase()
      .slice(0, 64);
    await pool.query(
      "UPDATE seo_autopilot_runs SET status = 'failed', blocked_reason_code = ?, completed_at = ? WHERE id = ?",
      [code || "unknown", mysqlTimestamp(new Date()), runId],
    ).catch(() => undefined);
    console.error(`[SeoAutopilot] failed run=${runId} code=${code}`);
    return { status: "failed", runId, findings: 0, high: 0, fixed: 0, reason: code };
  }
}

export type AutopilotStatus = {
  lastRun: {
    id: number;
    status: string;
    startedAt: string | null;
    completedAt: string | null;
    findingCount: number;
    highCount: number;
    fixedCount: number;
    summary: unknown;
  } | null;
  openFindingsByCode: Array<{ code: string; severity: string; total: number }>;
};

export async function readAutopilotStatus(): Promise<AutopilotStatus> {
  const pool = await getPool();
  if (!pool) return { lastRun: null, openFindingsByCode: [] };

  const [runRows] = await pool.query(
    `SELECT id, status, started_at, completed_at, finding_count, high_count, fixed_count, summary_json
       FROM seo_autopilot_runs ORDER BY id DESC LIMIT 1`,
  );
  const [codeRows] = await pool.query(
    `SELECT code, severity, COUNT(*) AS total
       FROM seo_autopilot_findings
      WHERE status = 'open'
        AND run_id = (SELECT MAX(id) FROM seo_autopilot_runs WHERE status = 'completed')
      GROUP BY code, severity ORDER BY total DESC`,
  );

  const row = (runRows as Array<Record<string, any>>)[0];
  return {
    lastRun: row
      ? {
          id: Number(row.id),
          status: String(row.status),
          startedAt: row.started_at ? String(row.started_at) : null,
          completedAt: row.completed_at ? String(row.completed_at) : null,
          findingCount: Number(row.finding_count || 0),
          highCount: Number(row.high_count || 0),
          fixedCount: Number(row.fixed_count || 0),
          summary: row.summary_json,
        }
      : null,
    openFindingsByCode: (codeRows as Array<Record<string, any>>).map((entry) => ({
      code: String(entry.code),
      severity: String(entry.severity),
      total: Number(entry.total),
    })),
  };
}

export async function readAutopilotFindings(input: { code?: string; limit: number }) {
  const pool = await getPool();
  if (!pool) return [];
  const limit = Math.max(1, Math.min(input.limit, 500));
  const [rows] = input.code
    ? await pool.query(
        `SELECT id, scope, target_key, url, code, severity, detail, status, created_at
           FROM seo_autopilot_findings
          WHERE code = ? AND run_id = (SELECT MAX(id) FROM seo_autopilot_runs WHERE status = 'completed')
          ORDER BY id DESC LIMIT ?`,
        [input.code, limit],
      )
    : await pool.query(
        `SELECT id, scope, target_key, url, code, severity, detail, status, created_at
           FROM seo_autopilot_findings
          WHERE run_id = (SELECT MAX(id) FROM seo_autopilot_runs WHERE status = 'completed')
          ORDER BY CASE severity WHEN 'high' THEN 0 WHEN 'medium' THEN 1 ELSE 2 END, id DESC LIMIT ?`,
        [limit],
      );
  return rows as Array<Record<string, any>>;
}
