/**
 * Server-side internal link graph.
 *
 * Three edges, all deterministic:
 *   article  -> category landing pages + representative products
 *   category -> representative products + related reading
 *   product  -> (handled by the existing breadcrumb and RelatedProducts block)
 *
 * Every query is cached for a few minutes in process memory. The catalogue
 * changes on an import schedule, not per request, so a short cache removes the
 * extra latency this would otherwise add to server-rendered pages.
 */

import { getPool } from "./db";
import { CATEGORY_LANDING_PROFILES } from "../shared/categoryLandingContent";
import {
  anchorForCategory,
  categoryLabel,
  productAnchor,
  seededIndices,
  selectTopicCategorySlugs,
  signalCategorySlugs,
  type TopicInput,
} from "../shared/internalLinks";

export interface CatalogProductLink {
  slug: string;
  label: string;
  partNumber: string;
  brand: string;
  meta?: string;
}

export interface CategoryLinkItem {
  slug: string;
  label: string;
  anchor: string;
  href: string;
}

export interface ArticleLinkItem {
  slug: string;
  title: string;
  href: string;
  publishedAt?: string | null;
}

interface ProductRow {
  slug: string;
  partNumber: string | null;
  brand: string | null;
  name: string | null;
  phaseType: string | null;
  particleSize: string | null;
  innerDiameter: string | null;
  columnLength: string | null;
  hasImage: number;
}

interface TopicEntry {
  slug: string;
  title: string;
  publishedAt: string | null;
  signals: string[];
}

interface CacheEntry<T> {
  expires: number;
  value: Promise<T>;
}

const PRODUCT_TTL_MS = 10 * 60 * 1000;
const INDEX_TTL_MS = 30 * 60 * 1000;

const productCache = new Map<string, CacheEntry<ProductRow[]>>();
let topicIndexCache: CacheEntry<TopicEntry[]> | null = null;

function cached<T>(store: Map<string, CacheEntry<T>>, key: string, ttl: number, load: () => Promise<T>): Promise<T> {
  const hit = store.get(key);
  const now = Date.now();
  if (hit && hit.expires > now) return hit.value;
  const value = load().catch((error) => {
    // A failed load must not poison the cache: drop it and let the next request retry.
    store.delete(key);
    throw error;
  });
  store.set(key, { expires: now + ttl, value });
  return value;
}

/**
 * The landing profiles mix three catalogue shapes: a category slug, a numeric
 * category id and a free-text search over product names. Resolve each to SQL
 * once so every caller sees the same product set as the catalog link.
 */
function catalogQueryFor(landingSlug: string): { where: string; params: string[]; catalogHref: string } | null {
  const profile = CATEGORY_LANDING_PROFILES[landingSlug];
  if (!profile) return null;

  const catalogHref =
    profile.catalogHref ?? `/products?category=${encodeURIComponent(profile.catalogSlug)}`;

  const searchMatch = catalogHref.match(/[?&]search=([^&]+)/);
  if (searchMatch) {
    const term = decodeURIComponent(searchMatch[1]).trim();
    const like = `%${term}%`;
    return {
      where: "(p.name LIKE ? OR p.phaseType LIKE ? OR p.partNumber LIKE ?)",
      params: [like, like, like],
      catalogHref,
    };
  }

  const categoryIdMatch = catalogHref.match(/[?&]category=(\d+)$/);
  if (categoryIdMatch) {
    return {
      where: "p.id IN (SELECT product_id FROM product_categories WHERE category_id = ?)",
      params: [categoryIdMatch[1]],
      catalogHref,
    };
  }

  return {
    where: "p.id IN (SELECT pc.product_id FROM product_categories pc JOIN categories c ON c.id = pc.category_id WHERE c.slug = ?)",
    params: [profile.catalogSlug],
    catalogHref,
  };
}

async function loadCategoryProducts(landingSlug: string): Promise<ProductRow[]> {
  const resolved = catalogQueryFor(landingSlug);
  if (!resolved) return [];

  const pool = await getPool();
  if (!pool) return [];

  const sql = `
    SELECT p.slug, p.partNumber, p.brand, p.name, p.phaseType, p.particleSize,
           p.innerDiameter, p.columnLength, (p.imageUrl IS NOT NULL) AS hasImage
      FROM products p
     WHERE p.status = 'active'
       AND p.slug IS NOT NULL AND p.slug <> ''
       AND ${resolved.where}
     ORDER BY p.id
     LIMIT 400`;

  const [rows] = await pool.query(sql, resolved.params);
  return (rows as unknown as ProductRow[]).filter((row) => Boolean(row.slug));
}

function getCategoryProducts(landingSlug: string): Promise<ProductRow[]> {
  return cached(productCache, landingSlug, PRODUCT_TTL_MS, () => loadCategoryProducts(landingSlug));
}

/**
 * Brand round-robin keeps a category page from showing eight part numbers from
 * one manufacturer, which reads like a product feed rather than a selection.
 */
function spreadAcrossBrands(rows: ProductRow[], limit: number): ProductRow[] {
  const buckets = new Map<string, ProductRow[]>();
  for (const row of rows) {
    const brand = (row.brand || "Other").trim() || "Other";
    const bucket = buckets.get(brand) || [];
    bucket.push(row);
    buckets.set(brand, bucket);
  }
  // Prefer rows that have an image, then keep catalogue order inside each brand.
  for (const bucket of buckets.values()) {
    bucket.sort((left, right) => Number(right.hasImage) - Number(left.hasImage));
  }

  const brands = Array.from(buckets.keys()).sort();
  const picked: ProductRow[] = [];
  let cursor = 0;
  while (picked.length < limit) {
    let advanced = false;
    for (const brand of brands) {
      const bucket = buckets.get(brand)!;
      if (cursor < bucket.length) {
        picked.push(bucket[cursor]);
        advanced = true;
        if (picked.length >= limit) break;
      }
    }
    if (!advanced) break;
    cursor += 1;
  }
  return picked;
}

function toProductLink(row: ProductRow): CatalogProductLink {
  const metaParts = [row.particleSize, row.innerDiameter && row.columnLength ? `${row.innerDiameter} x ${row.columnLength}` : row.columnLength]
    .map((part) => (part || "").trim())
    .filter(Boolean);
  return {
    slug: row.slug,
    label: productAnchor(row),
    partNumber: (row.partNumber || row.slug).trim(),
    brand: (row.brand || "").trim(),
    meta: metaParts.length > 0 ? metaParts.join(" · ") : undefined,
  };
}

function toHref(slug: string): string {
  return `/products/${encodeURIComponent(slug)}`;
}

/** Products listed on a category landing page, spread across brands. */
export async function getCategoryPageProducts(landingSlug: string, limit = 9): Promise<CatalogProductLink[]> {
  try {
    const rows = await getCategoryProducts(landingSlug);
    return spreadAcrossBrands(rows, limit).map(toProductLink);
  } catch (error) {
    console.error("[InternalLinks] Category product lookup failed:", error);
    return [];
  }
}

async function loadTopicIndex(): Promise<TopicEntry[]> {
  const pool = await getPool();
  if (!pool) return [];

  // 6 kB of body text is enough to decide which stationarity families an
  // article actually discusses, and keeps the index small enough to hold.
  const [rows] = await pool.query(
    `SELECT slug, title, keywords, application_area, published_date, LEFT(content, 6000) AS excerpt
       FROM articles
      WHERE slug IS NOT NULL AND slug <> ''`,
  );

  const entries: TopicEntry[] = [];
  for (const row of rows as Array<Record<string, any>>) {
    const input: TopicInput = {
      title: row.title,
      keywords: row.keywords,
      excerpt: row.excerpt,
      applicationArea: row.application_area,
    };
    const signals = signalCategorySlugs(input, 3);
    if (signals.length === 0) continue;
    entries.push({
      slug: String(row.slug),
      title: String(row.title || ""),
      publishedAt: row.published_date ? new Date(row.published_date).toISOString() : null,
      signals,
    });
  }
  entries.sort((left, right) => (right.publishedAt || "").localeCompare(left.publishedAt || ""));
  return entries;
}

function getTopicIndex(): Promise<TopicEntry[]> {
  if (!topicIndexCache) {
    const value = loadTopicIndex().catch((error) => {
      topicIndexCache = null;
      throw error;
    });
    topicIndexCache = { expires: Date.now() + INDEX_TTL_MS, value };
    return value;
  }
  if (topicIndexCache.expires <= Date.now()) {
    topicIndexCache = null;
    return getTopicIndex();
  }
  return topicIndexCache.value;
}

export async function getCategoryReadingList(landingSlug: string, limit = 5): Promise<ArticleLinkItem[]> {
  try {
    const index = await getTopicIndex();
    return index
      .filter((entry) => entry.signals.includes(landingSlug))
      .slice(0, limit)
      .map((entry) => ({
        slug: entry.slug,
        title: entry.title,
        href: `/learning/${encodeURIComponent(entry.slug)}`,
        publishedAt: entry.publishedAt,
      }));
  } catch (error) {
    console.error("[InternalLinks] Reading list lookup failed:", error);
    return [];
  }
}

/** Most recent articles, used when a category has no topical matches yet. */
export async function getLatestArticles(limit = 5): Promise<ArticleLinkItem[]> {
  try {
    const index = await getTopicIndex();
    return index.slice(0, limit).map((entry) => ({
      slug: entry.slug,
      title: entry.title,
      href: `/learning/${encodeURIComponent(entry.slug)}`,
      publishedAt: entry.publishedAt,
    }));
  } catch (error) {
    console.error("[InternalLinks] Latest article lookup failed:", error);
    return [];
  }
}

export interface ArticleInternalLinks {
  categories: CategoryLinkItem[];
  products: CatalogProductLink[];
}

/**
 * Links for one article page.
 *
 * Categories come from the article's own text; products come from the leading
 * category, seeded by the slug so two articles rarely feature the same parts.
 */
export async function getArticleInternalLinks(article: {
  slug: string;
  title?: string | null;
  keywords?: string | null;
  content?: string | null;
  applicationArea?: string | null;
}): Promise<ArticleInternalLinks> {
  const excerpt = (article.content || "").slice(0, 6000);
  const slugs = selectTopicCategorySlugs({
    title: article.title,
    keywords: article.keywords,
    excerpt,
    applicationArea: article.applicationArea,
  });

  const categories: CategoryLinkItem[] = slugs.map((slug) => ({
    slug,
    label: categoryLabel(slug),
    anchor: anchorForCategory(slug, article.slug),
    href: `/categories/${encodeURIComponent(slug)}`,
  }));

  const products: CatalogProductLink[] = [];
  for (const slug of slugs.slice(0, 2)) {
    if (products.length >= 3) break;
    try {
      const rows = await getCategoryProducts(slug);
      if (rows.length === 0) continue;
      const picks = seededIndices(`${article.slug}:${slug}`, 3 - products.length, rows.length);
      for (const index of picks) {
        const row = rows[index];
        if (row && !products.some((entry) => entry.slug === row.slug)) products.push(toProductLink(row));
      }
    } catch (error) {
      console.error("[InternalLinks] Article product lookup failed:", error);
    }
  }

  return { categories, products };
}

export interface CategoryInternalLinks {
  landingSlug: string;
  catalogHref: string | null;
  products: CatalogProductLink[];
  articles: ArticleLinkItem[];
  articlesAreTopical: boolean;
}

export async function getCategoryInternalLinks(landingSlug: string, options?: { productLimit?: number; articleLimit?: number }): Promise<CategoryInternalLinks> {
  const resolved = catalogQueryFor(landingSlug);
  const [products, topical] = await Promise.all([
    getCategoryPageProducts(landingSlug, options?.productLimit ?? 9),
    getCategoryReadingList(landingSlug, options?.articleLimit ?? 5),
  ]);

  let articles = topical;
  let articlesAreTopical = topical.length > 0;
  if (articles.length === 0) {
    // No article discusses this family yet. Showing the newest guides is more
    // useful than an empty block, and the heading is labelled accordingly.
    articles = await getLatestArticles(options?.articleLimit ?? 5);
    articlesAreTopical = false;
  }

  return {
    landingSlug,
    catalogHref: resolved?.catalogHref ?? null,
    products,
    articles,
    articlesAreTopical,
  };
}

export function productHref(slug: string): string {
  return toHref(slug);
}

/** Fire-and-forget warm-up so the first visitor does not pay the index cost. */
export async function warmInternalLinks(): Promise<void> {
  try {
    await getTopicIndex();
    console.log("[InternalLinks] Topic index warmed");
  } catch {
    console.error("[InternalLinks] Topic index warm-up skipped");
  }
}
