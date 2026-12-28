import { Request, Response } from "express";
import { getDb, getPool } from "./db";
import { products, resources, articles, literature } from "../drizzle/schema";
import { and, eq, isNotNull } from "drizzle-orm";
import { SPE_MATRIX_SERIES, slugifyMatrixSeries } from "../shared/speMatrixData";
import { APPLICATION_INDUSTRY_SLUGS } from "../shared/applicationIndustries";
import { publishedApplicationNotes } from "../shared/applicationNotes";
import { APPLICATION_NOTE_SUMMARIES, NOTE_SUMMARY_LANGUAGES, NoteSummaryPaths } from "../shared/applicationNoteSummaries";

export const BASE_URL = "https://www.rowellhplc.com";
export const STANDARD_VOLUME_SIZE = 5000;
export const STANDARDS_SITEMAP_TARGET = 17303;
const XMLNS = "http://www.sitemaps.org/schemas/sitemap/0.9";
const IMAGE_XMLNS = "http://www.google.com/schemas/sitemap-image/1.1";
const XHTML_XMLNS = "http://www.w3.org/1999/xhtml";
const ALTERNATE_LANGUAGES = ["en", "zh", "ja", "ko", "ru", "es", "pt", "ar"] as const;

export type SitemapPage = {
  path: string;
  priority: number;
  changefreq: "daily" | "weekly" | "monthly";
};

export const STATIC_PAGES: SitemapPage[] = [
  { path: "/", priority: 1.0, changefreq: "weekly" },
  { path: "/products", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/hplc-columns", priority: 0.9, changefreq: "weekly" },
  { path: "/categories/c18-columns", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/guard-columns", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/gc-columns", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/kinetex-pfp-columns", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/chiral-hplc-columns", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/hilic-hplc-columns", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/c8-hplc-columns", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/phenyl-hplc-columns", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/kinetex-hplc-columns", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/agilent-poroshell-columns", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/spe-cartridges", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/vials", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/caps-septa", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/chromatography-syringes", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/hplc-fittings-tubing", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/silica-columns", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/pfp-columns", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/cyano-columns", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/amino-columns", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/c4-columns", priority: 0.7, changefreq: "weekly" },
  { path: "/categories/filters", priority: 0.8, changefreq: "weekly" },
  { path: "/categories/capillary-gc-columns", priority: 0.5, changefreq: "monthly" },
  { path: "/categories/packed-gc-columns", priority: 0.5, changefreq: "monthly" },
  { path: "/categories/gc-guard-columns", priority: 0.5, changefreq: "monthly" },
  { path: "/categories/diol-columns", priority: 0.5, changefreq: "monthly" },
  { path: "/categories/c30-columns", priority: 0.5, changefreq: "monthly" },
  { path: "/categories/other-columns", priority: 0.4, changefreq: "monthly" },
  { path: "/categories/other-gc-columns", priority: 0.4, changefreq: "monthly" },
  { path: "/about", priority: 0.8, changefreq: "weekly" },
  { path: "/resources", priority: 0.8, changefreq: "weekly" },
  { path: "/learning", priority: 0.8, changefreq: "weekly" },
  { path: "/catalogues", priority: 0.8, changefreq: "monthly" },
  { path: "/original-packaging", priority: 0.8, changefreq: "weekly" },
  { path: "/singapore", priority: 0.8, changefreq: "monthly" },
  { path: "/guides/c18-spe-cartridge-selection", priority: 0.8, changefreq: "monthly" },
  { path: "/usp-standards", priority: 0.8, changefreq: "weekly" },
  { path: "/methods", priority: 0.9, changefreq: "weekly" },
  { path: "/usp/l1", priority: 0.8, changefreq: "weekly" },
  { path: "/usp/l7", priority: 0.8, changefreq: "weekly" },
  { path: "/usp/l11", priority: 0.8, changefreq: "weekly" },
  { path: "/usp/l43", priority: 0.8, changefreq: "weekly" },
  { path: "/usp/l60", priority: 0.8, changefreq: "weekly" },
  { path: "/applications", priority: 0.8, changefreq: "weekly" },
  { path: "/applications/pharmaceutical", priority: 0.7, changefreq: "monthly" },
  { path: "/applications/food-safety", priority: 0.7, changefreq: "monthly" },
  { path: "/applications/environmental", priority: 0.7, changefreq: "monthly" },
  { path: "/applications/biopharmaceutical", priority: 0.7, changefreq: "monthly" },
  { path: "/standards", priority: 0.7, changefreq: "weekly" },
  { path: "/contact", priority: 0.8, changefreq: "weekly" },
];

const VOLUMES = [
  { path: "/sitemaps/columns.xml", kind: "columns" as const },
  { path: "/sitemaps/matrix.xml", kind: "matrix" as const },
  { path: "/sitemaps/resources.xml", kind: "resources" as const },
  { path: "/sitemaps/applications.xml", kind: "applications" as const },
];

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function isoDate(value: unknown, fallback: Date): string {
  const date = value instanceof Date ? value : value ? new Date(String(value)) : fallback;
  return Number.isNaN(date.getTime()) ? fallback.toISOString() : date.toISOString();
}

/**
 * Every URL is the English canonical (no ?lng). The xhtml:link set points at
 * the same page in the seven other languages plus x-default, matching the
 * hreflang tags the SSR layer emits in each page head.
 */
function alternateLinks(loc: string): string {
  const separator = loc.includes("?") ? "&" : "?";
  const links = ALTERNATE_LANGUAGES.map((lang) => {
    const href = lang === "en" ? loc : `${loc}${separator}lng=${lang}`;
    return `\n    <xhtml:link rel="alternate" hreflang="${lang}" href="${xmlEscape(href)}" />`;
  });
  links.push(`\n    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(loc)}" />`);
  return links.join("");
}

function urlEntry(
  loc: string,
  lastmod: string,
  options: { image?: string; alternates?: boolean } = {},
): string {
  const image = options.image
    ? `\n    <image:image>\n      <image:loc>${xmlEscape(options.image)}</image:loc>\n    </image:image>`
    : "";
  const alternates = options.alternates ? alternateLinks(loc) : "";
  return `  <url>\n    <loc>${xmlEscape(loc)}</loc>\n    <lastmod>${xmlEscape(lastmod)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>${image}${alternates}\n  </url>\n`;
}

/**
 * One sitemap <url> per language summary page. Each summary is a real static
 * HTML file with its own 9-link hreflang cluster (8 languages + x-default),
 * so it can be discovered and served without a ?lng= parameter. The English
 * file is the canonical target of x-default.
 */
export function noteSummaryEntry(
  summary: NoteSummaryPaths,
  language: (typeof NOTE_SUMMARY_LANGUAGES)[number],
  lastmod: string,
): string {
  const loc = `${BASE_URL}${summary.byLanguage[language]}`;
  const alternates = NOTE_SUMMARY_LANGUAGES.map((lang) => {
    const href = `${BASE_URL}${summary.byLanguage[lang]}`;
    return `\n    <xhtml:link rel="alternate" hreflang="${lang}" href="${xmlEscape(href)}" />`;
  });
  alternates.push(
    `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(`${BASE_URL}${summary.en}`)}" />`,
  );
  return `  <url>\n    <loc>${xmlEscape(loc)}</loc>\n    <lastmod>${xmlEscape(lastmod)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>${alternates.join("")}\n  </url>\n`;
}

export function renderUrlset(
  entries: string[],
  withImages = false,
  withAlternates = false,
): string {
  const imageNamespace = withImages ? ` xmlns:image="${IMAGE_XMLNS}"` : "";
  const xhtmlNamespace = withAlternates ? ` xmlns:xhtml="${XHTML_XMLNS}"` : "";
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="${XMLNS}"${imageNamespace}${xhtmlNamespace}>\n${entries.join("")}</urlset>\n`;
}

export function renderSitemapIndex(lastmod: string): string {
  const entries = VOLUMES.map((volume) =>
    `  <sitemap>\n    <loc>${BASE_URL}${volume.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>\n`,
  ).join("");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="${XMLNS}">\n${entries}</sitemapindex>\n`;
}

function sendXml(res: Response, xml: string): void {
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600, stale-while-revalidate=300");
  res.send(xml);
}

function normalizedImageUrl(imageUrl: string | null): string | undefined {
  if (!imageUrl) return undefined;
  return imageUrl.startsWith("http")
    ? imageUrl
    : `${BASE_URL}${imageUrl.startsWith("/") ? "" : "/"}${imageUrl}`;
}

async function getActiveStandardCount(pool: any): Promise<number> {
  const [rows] = await pool.query(
    "SELECT COUNT(*) AS total FROM standards_products WHERE status = 'active' AND slug IS NOT NULL AND slug <> ''",
  );
  return Number(rows[0]?.total || 0);
}

async function getStandardVolume(pool: any, offset: number): Promise<Array<{ slug: string }>> {
  const safeOffset = Math.max(0, Math.floor(offset));
  const [rows] = await pool.query(
    `SELECT slug FROM standards_products
     WHERE status = 'active' AND slug IS NOT NULL AND slug <> ''
     ORDER BY id ASC, slug ASC
     LIMIT ${STANDARD_VOLUME_SIZE} OFFSET ${safeOffset}`,
  );
  return rows as Array<{ slug: string }>;
}

export async function generateSitemapIndex(_req: Request, res: Response): Promise<void> {
  sendXml(res, renderSitemapIndex(new Date().toISOString()));
}

export async function generateColumnsSitemap(_req: Request, res: Response): Promise<void> {
  try {
    const db = await getDb();
    if (!db) return void res.status(500).send("Database not available");
    const generatedAt = new Date();
    const lastmod = generatedAt.toISOString();
    const entries = STATIC_PAGES.map((page) => urlEntry(`${BASE_URL}${page.path}`, lastmod, { alternates: true }));

    const activeProducts = await db
      .select({ slug: products.slug, updatedAt: products.updatedAt, imageUrl: products.imageUrl })
      .from(products)
      .where(and(eq(products.status, "active"), isNotNull(products.slug)));
    for (const product of activeProducts) {
      if (!product.slug) continue;
      entries.push(urlEntry(
        `${BASE_URL}/products/${encodeURIComponent(product.slug)}`,
        isoDate(product.updatedAt, generatedAt),
        { image: normalizedImageUrl(product.imageUrl), alternates: true },
      ));
    }

    sendXml(res, renderUrlset(entries, true, true));
    console.log(`[Sitemap] columns volume generated entries=${entries.length} activeProducts=${activeProducts.length}`);
  } catch (error) {
    console.error("[Sitemap] columns volume failed:", error);
    res.status(500).send("Error generating columns sitemap");
  }
}

/**
 * Slugs already owned by other `/learning/*` routes. An article slug that
 * collides with one of these would shadow the route, so it is left out.
 */
const RESERVED_LEARNING_SLUGS = new Set(["literature", "authors"]);

export async function generateResourcesSitemap(_req: Request, res: Response): Promise<void> {
  try {
    const db = await getDb();
    if (!db) return void res.status(500).send("Database not available");
    const generatedAt = new Date();
    const rows = await db
      .select({ slug: resources.slug, publishedAt: resources.publishedAt, updatedAt: resources.updatedAt })
      .from(resources)
      .where(eq(resources.status, "published"));
    const entries = rows
      .filter((row) => !!row.slug)
      .map((row) => urlEntry(
        `${BASE_URL}/resources/${encodeURIComponent(row.slug)}`,
        isoDate(row.updatedAt ?? row.publishedAt, generatedAt),
        { alternates: true },
      ));

    // Learning Center articles serve at /learning/:slug but were absent from
    // every sitemap, so several hundred published guides were discoverable only
    // through paginated lists and internal links. Literature-reviews articles
    // (and literature-table rows) live under /learning/literature/:slug — the
    // same URL the Learning Center list links to — so they must not publish
    // the /learning/:slug shape as a duplicate.
    const articleRows = await db
      .select({
        slug: articles.slug,
        category: articles.category,
        publishedAt: articles.publishedDate,
        updatedAt: articles.updatedAt,
      })
      .from(articles);
    const literatureRows = await db
      .select({ slug: literature.slug, publishedAt: literature.addedDate, updatedAt: literature.updatedAt })
      .from(literature);
    const articleEntries = articleRows
      .filter((row) => !!row.slug && !RESERVED_LEARNING_SLUGS.has(row.slug))
      .map((row) => urlEntry(
        row.category === "literature-reviews"
          ? `${BASE_URL}/learning/literature/${encodeURIComponent(row.slug)}`
          : `${BASE_URL}/learning/${encodeURIComponent(row.slug)}`,
        isoDate(row.updatedAt ?? row.publishedAt, generatedAt),
        { alternates: true },
      ));
    const seenLiterature = new Set(articleRows.filter((row) => row.category === "literature-reviews").map((row) => row.slug));
    const literatureEntries = literatureRows
      .filter((row) => !!row.slug && !seenLiterature.has(row.slug))
      .map((row) => urlEntry(
        `${BASE_URL}/learning/literature/${encodeURIComponent(row.slug)}`,
        isoDate(row.updatedAt ?? row.publishedAt, generatedAt),
        { alternates: true },
      ));

    sendXml(res, renderUrlset([...entries, ...articleEntries, ...literatureEntries], false, true));
    console.log(`[Sitemap] resources volume generated resources=${entries.length} learning=${articleEntries.length} literature=${literatureEntries.length}`);
  } catch (error) {
    console.error("[Sitemap] resources volume failed:", error);
    res.status(500).send("Error generating resources sitemap");
  }
}

/**
 * Industry application pages and published application notes. Industry pages
 * carry the full 8-language cluster; notes are English-only and therefore get a
 * plain single-language entry without fabricated hreflang alternates.
 */
export function generateApplicationsSitemap(_req: Request, res: Response): void {
  const generatedAt = new Date().toISOString();
  const entries = [
    urlEntry(`${BASE_URL}/applications`, generatedAt, { alternates: true }),
    ...APPLICATION_INDUSTRY_SLUGS.map((slug) =>
      urlEntry(`${BASE_URL}/applications/${slug}`, generatedAt, { alternates: true }),
    ),
    ...publishedApplicationNotes().map((note) =>
      urlEntry(`${BASE_URL}/applications/notes/${encodeURIComponent(note.id)}`, generatedAt),
    ),
    // 8-language audited summary HTML files (4 notes x 8 languages). These are
    // real, indexable pages with their own hreflang clusters; the SPA note
    // detail route above stays English-only as its canonical.
    ...APPLICATION_NOTE_SUMMARIES.flatMap((summary) =>
      NOTE_SUMMARY_LANGUAGES.map((lang) => noteSummaryEntry(summary, lang, generatedAt)),
    ),
  ];
  sendXml(res, renderUrlset(entries, false, true));
  console.log(`[Sitemap] applications volume generated entries=${entries.length}`);
}

export function generateMatrixSitemap(_req: Request, res: Response): void {
  const generatedAt = new Date().toISOString();
  const entries = SPE_MATRIX_SERIES.map((series) => urlEntry(
    `${BASE_URL}/products/matrix/${encodeURIComponent(slugifyMatrixSeries(series.seriesName))}`,
    generatedAt,
    { alternates: true },
  ));
  sendXml(res, renderUrlset(entries, false, true));
  console.log(`[Sitemap] matrix volume generated entries=${entries.length}`);
}

/**
 * Retired volume.
 *
 * The reference-standard detail pages are thin, near-duplicate database rows.
 * Keeping ~20,000 of them in the index diluted crawl budget for the pages that
 * can rank. The route stays registered and answers 410 Gone so search engines
 * drop the retired URLs quickly instead of retrying a 404 indefinitely.
 */
export async function generateStandardsSitemap(_req: Request, res: Response): Promise<void> {
  res.status(410).type("text/plain").send("Gone: the reference-standard sitemap volume was retired.");
}

// Backwards-compatible alias: existing crawlers using /sitemap.xml receive the index.
export const generateSitemap = generateSitemapIndex;

export const sitemapVolumePaths = VOLUMES.map((volume) => volume.path);
