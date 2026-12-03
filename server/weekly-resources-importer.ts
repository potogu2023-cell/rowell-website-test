import * as fs from "fs/promises";
import * as path from "path";
import { fileURLToPath } from "url";
import matter from "gray-matter";
import { eq } from "drizzle-orm";
import { getDb } from "./db";
import { resources } from "../drizzle/schema";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const RESOURCES_DIR = path.join(__dirname, "..", "content", "weekly-resources");
const DEFAULT_AUTHOR = "ROWELL Technical Editorial Team";
const CHINESE_CHARACTERS = /[\u4e00-\u9fa5]/;

type ImportSummary = {
  directory: string;
  scanned: number;
  inserted: number;
  skipped: number;
  errors: Array<{ file: string; error: string }>;
};

function hasChinese(value: unknown): boolean {
  return typeof value === "string" && CHINESE_CHARACTERS.test(value);
}

function normalizeDate(value: unknown): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().slice(0, 19).replace("T", " ");
}

function safeSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 200;
}

/**
 * Imports reviewed weekly SEO articles from content/weekly-resources into the
 * public Resource Center. Existing slugs are never overwritten, so this is
 * safe to run on every deploy or restart.
 */
export async function importWeeklyResources(): Promise<ImportSummary> {
  const summary: ImportSummary = {
    directory: RESOURCES_DIR,
    scanned: 0,
    inserted: 0,
    skipped: 0,
    errors: [],
  };

  let files: string[];
  try {
    files = await fs.readdir(RESOURCES_DIR);
  } catch {
    console.log("[WeeklyResources] No weekly resources directory found; skipping.");
    return summary;
  }

  const markdownFiles = files
    .filter((file) => file.toLowerCase().endsWith(".md") && file.toLowerCase() !== "readme.md")
    .sort();
  summary.scanned = markdownFiles.length;
  if (markdownFiles.length === 0) return summary;

  const db = await getDb();
  if (!db) {
    summary.errors.push({ file: "*", error: "Database unavailable" });
    return summary;
  }

  for (const filename of markdownFiles) {
    const filePath = path.join(RESOURCES_DIR, filename);
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      const { data, content } = matter(raw);
      const title = String(data.title ?? "").trim();
      const slug = String(data.slug ?? "").trim();
      const excerpt = String(data.excerpt ?? "").trim();
      const category = String(data.category ?? "Technical Guides").trim();
      const author = String(data.author ?? DEFAULT_AUTHOR).trim();
      const publishedAt = normalizeDate(data.published_date);
      const tags = Array.isArray(data.tags)
        ? data.tags.filter((tag): tag is string => typeof tag === "string").slice(0, 10)
        : [];

      if (!title || !slug || !excerpt || !publishedAt) {
        throw new Error("Missing required frontmatter: title, slug, excerpt, published_date");
      }
      if (!safeSlug(slug)) throw new Error(`Unsafe slug: ${slug}`);
      if (title.length > 255) throw new Error("Title exceeds 255 characters");
      if (excerpt.length > 500) throw new Error("Excerpt exceeds 500 characters");
      if (category.length > 50) throw new Error("Category exceeds 50 characters");
      if (hasChinese(title) || hasChinese(excerpt) || hasChinese(content)) {
        throw new Error("Chinese characters detected; weekly resources must be English");
      }
      if (content.trim().length < 800) throw new Error("Content is shorter than 800 characters");

      const existing = await db
        .select({ id: resources.id })
        .from(resources)
        .where(eq(resources.slug, slug))
        .limit(1);
      if (existing.length > 0) {
        summary.skipped += 1;
        console.log(`[WeeklyResources] Skipped existing slug: ${slug}`);
        continue;
      }

      const now = new Date().toISOString().slice(0, 19).replace("T", " ");
      await db.insert(resources).values({
        title,
        slug,
        content: content.trim(),
        excerpt,
        category,
        author,
        publishedAt,
        tags,
        status: "published",
        views: 0,
        createdAt: now,
        updatedAt: now,
      });
      summary.inserted += 1;
      console.log(`[WeeklyResources] Published: ${slug}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      summary.errors.push({ file: filename, error: message });
      console.error(`[WeeklyResources] Failed ${filename}: ${message}`);
    }
  }

  console.log(
    `[WeeklyResources] scanned=${summary.scanned} inserted=${summary.inserted} ` +
      `skipped=${summary.skipped} errors=${summary.errors.length}`,
  );
  return summary;
}

// Bundler-safe CLI detection.
//
// In the production build esbuild inlines this module into dist/index.js, so
// `import.meta.url` resolves to the server entry point and therefore equals
// process.argv[1] while the web server is running. Comparing the two alone made
// the branch below fire on every boot and terminate the process with exit code
// 0 right after the startup import, which failed every deploy with
// "Application exited early". Requiring the invoked file to actually be this
// importer keeps `tsx server/weekly-resources-importer.ts` working while never
// running inside the bundled server.
const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : "";
const invokedName = path.basename(invokedPath);
const isDirectInvocation =
  invokedPath === __filename && invokedName.includes("weekly-resources-importer");

if (isDirectInvocation) {
  importWeeklyResources()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}
