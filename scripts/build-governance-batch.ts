import { readFile, writeFile } from "node:fs/promises";

type SnapshotRow = {
  id: number;
  productId?: string | null;
  partNumber?: string | null;
  brand?: string | null;
  name?: string | null;
  status?: string | null;
  slug?: string | null;
  category?: string | null;
  categoryId?: number | null;
  description?: string | null;
  specifications?: unknown;
  manufacturerPartNumber?: string | null;
  catalogUrl?: string | null;
  technicalDocsUrl?: string | null;
};

type AuditRow = {
  id: number;
  partNumber: string | null;
  brand: string | null;
  status: string | null;
  slug: string | null;
  category: string | null;
  reviewState: string;
  flags: string[];
};

type Snapshot = {
  capturedAt?: string;
  status?: string;
  total?: number;
  rows: SnapshotRow[];
};

type Audit = {
  snapshot?: { rowsAudited?: number; totalInSnapshot?: number };
  rows: AuditRow[];
};

type ReviewQueue =
  | "COMMERCIAL_CONTENT_QUARANTINE"
  | "INACTIVE_URL_REVIEW"
  | "DUPLICATE_PART_NUMBER_REVIEW"
  | "CATEGORY_REVIEW"
  | "EVIDENCE_COMPLETION_REVIEW";

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function queueFor(flags: Set<string>): ReviewQueue {
  if (flags.has("commercial_claim_in_specifications"))
    return "COMMERCIAL_CONTENT_QUARANTINE";
  if (flags.has("inactive_with_slug")) return "INACTIVE_URL_REVIEW";
  if (flags.has("duplicate_normalized_part_number"))
    return "DUPLICATE_PART_NUMBER_REVIEW";
  if (flags.has("category_other")) return "CATEGORY_REVIEW";
  return "EVIDENCE_COMPLETION_REVIEW";
}

function riskFor(queue: ReviewQueue): "high" | "medium" | "low" {
  if (
    queue === "COMMERCIAL_CONTENT_QUARANTINE" ||
    queue === "INACTIVE_URL_REVIEW"
  )
    return "high";
  if (queue === "DUPLICATE_PART_NUMBER_REVIEW" || queue === "CATEGORY_REVIEW")
    return "medium";
  return "low";
}

export function buildGovernanceBatch(snapshot: Snapshot, audit: Audit) {
  const sourceById = new Map(snapshot.rows.map(row => [row.id, row]));
  const items = audit.rows.map(auditRow => {
    const source = sourceById.get(auditRow.id);
    const flags = new Set(auditRow.flags);
    const queue = queueFor(flags);
    return {
      recordId: auditRow.id,
      source: "products",
      productId: source?.productId ?? null,
      brand: source?.brand ?? auditRow.brand,
      partNumber: source?.partNumber ?? auditRow.partNumber,
      name: source?.name ?? null,
      status: source?.status ?? auditRow.status,
      currentSlug: source?.slug ?? auditRow.slug,
      category: source?.category ?? auditRow.category,
      manufacturerPartNumber: source?.manufacturerPartNumber ?? null,
      evidence: {
        catalogUrl: source?.catalogUrl ?? null,
        technicalDocsUrl: source?.technicalDocsUrl ?? null,
      },
      reviewQueue: queue,
      risk: riskFor(queue),
      flags: auditRow.flags,
      reviewState: "PENDING_MANUAL_EVIDENCE",
      proposedAction: "REVIEW_ONLY",
    };
  });

  const queueCounts = Object.fromEntries(
    ([...new Set(items.map(item => item.reviewQueue))] as ReviewQueue[]).map(
      queue => [queue, items.filter(item => item.reviewQueue === queue).length]
    )
  );

  return {
    reportVersion: "catalogue-governance-review-batch-v1",
    generatedAt: new Date().toISOString(),
    source: {
      type: "authenticated governance snapshot plus local evidence audit",
      capturedAt: snapshot.capturedAt ?? null,
      status: snapshot.status ?? "unknown",
      totalInSnapshot: snapshot.total ?? snapshot.rows.length,
      rowsAudited: audit.snapshot?.rowsAudited ?? audit.rows.length,
    },
    summary: {
      totalItems: items.length,
      queueCounts,
      allItemsRequireManualEvidence: items.every(
        item => item.reviewState === "PENDING_MANUAL_EVIDENCE"
      ),
      noAutomaticPublication: true,
      noAutomaticMutation: true,
    },
    items,
    safety: {
      writesDatabase: false,
      changesRoutes: false,
      changesProductStatus: false,
      changesSeo: false,
      deletesRecords: false,
      createsRedirects: false,
      publishesCommercialClaims: false,
      includesRawSpecifications: false,
      productsAndStandardsRemainSeparate: true,
    },
  };
}

async function main() {
  const [, , snapshotPath, auditPath, outputPath] = process.argv;
  if (!snapshotPath || !auditPath || !outputPath) {
    throw new Error(
      "Usage: pnpm exec tsx scripts/build-governance-batch.ts <snapshot.json> <audit.json> <batch.json>"
    );
  }
  const snapshot = JSON.parse(await readFile(snapshotPath, "utf8")) as Snapshot;
  const audit = JSON.parse(await readFile(auditPath, "utf8")) as Audit;
  const report = buildGovernanceBatch(snapshot, audit);
  await writeFile(outputPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  console.log(`Wrote read-only governance batch: ${outputPath}`);
  console.error(
    `Prepared ${report.summary.totalItems} review-only items; no database or route mutation performed.`
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(error => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
