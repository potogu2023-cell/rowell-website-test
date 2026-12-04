import express, { type Express } from "express";
import fs from "fs";
import { type Server } from "http";
import { nanoid } from "nanoid";
import path from "path";
import { createServer as createViteServer } from "vite";
import viteConfig from "../../vite.config";
import { getDb } from "../db";
import { resources, products, articles, literature } from "../../drizzle/schema";
import { and, desc, eq, or } from "drizzle-orm";
import { ENV } from "./env";
import { CATEGORY_LANDING_PROFILES, CATEGORY_LANDING_SLUGS } from "../../shared/categoryLandingContent";
import { USP_LANDING_PROFILES, USP_LANDING_CODES } from "../../shared/uspLandingContent";
import { canonicalUrlForPath, normalizeCanonicalPath, ROWELL_CANONICAL_ORIGIN } from "../../shared/canonical";
import { buildStandardMeta } from "../../shared/seoInquiry";
import { getSpeMatrixSeries } from "../../shared/speMatrixData";
import { renderMarkdownToHtml } from "./markdown-ssr";
import { prepareArticleMarkdown } from "../../shared/articleContent";
import { getArticleInternalLinks, getCategoryInternalLinks } from "../internal-links";
import { cachedLookup } from "./ssr-cache";

const SITE_URL = ROWELL_CANONICAL_ORIGIN;

/**
 * A dynamic route cannot safely be classified as active, missing, or gone
 * when its source database is unavailable. Returning a 503 is safer than
 * emitting a 200 SPA shell that search engines can classify as a soft 404.
 */
class SsrDependencyUnavailableError extends Error {
  constructor() {
    super("SSR data dependency unavailable");
    this.name = "SsrDependencyUnavailableError";
  }
}

/**
 * Extract slug from resource URL
 */
function extractSlugFromPath(urlPath: string): string | null {
  const match = urlPath.match(/^\/resources\/([^\/\?]+)/);
  return match ? match[1] : null;
}

function extractLiteratureSlugFromPath(urlPath: string): string | null {
  const match = urlPath.match(/^\/learning\/literature\/([^\/\?]+)/);
  return match ? match[1] : null;
}

function extractLearningArticleSlug(urlPath: string): string | null {
  const match = urlPath.match(/^\/learning\/([^\/\?]+)/);
  if (!match || match[1] === "literature" || match[1] === "authors") return null;
  return match[1];
}

function decodePathSegment(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/**
 * Extract slug from product URL
 * /products/695775-742 -> 695775-742
 */
function extractProductSlugFromPath(urlPath: string): string | null {
  const match = urlPath.match(/^\/products\/([^\/\?]+)/);
  return match ? match[1] : null;
}

function extractMatrixSeriesSlug(urlPath: string): string | null {
  const match = urlPath.match(/^\/products\/matrix\/([^\/\?]+)/);
  return match ? decodePathSegment(match[1]) : null;
}

function extractStandardsProductSlug(urlPath: string): string | null {
  const match = urlPath.match(/^\/standards\/product\/([^\/\?]+)/);
  return match ? match[1] : null;
}

function extractCategoryLandingSlug(urlPath: string): string | null {
  const match = urlPath.match(/^\/categories\/([^\/\?]+)/);
  return match ? match[1] : null;
}

function extractUSPLandingCode(urlPath: string): string | null {
  const match = urlPath.match(/^\/usp\/([^\/\?]+)/i);
  return match ? match[1].toLowerCase() : null;
}

/**
 * Escape HTML special characters
 */
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

function serializeJsonLd(data: unknown): string {
  // Prevent a data value from prematurely closing the script element.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function toAbsoluteUrl(value: string): string {
  if (/^https?:\/\//i.test(value)) return value;
  return `${SITE_URL}${value.startsWith("/") ? "" : "/"}${value}`;
}

/**
 * Keeps exactly one absolute, query-free canonical tag in every indexable SSR
 * response. Individual page renderers can still provide their database-backed
 * canonical target (for example a normalized product slug); otherwise the
 * request path is used after the shared path normalizer removes duplicate
 * slashes, a trailing slash, query parameters, and fragments.
 */
function enforceSingleCanonical(template: string, fallbackPath: string): string {
  const canonicalMatch = /<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>/i.exec(template);
  const selectedCanonical = canonicalMatch?.[1]
    ? canonicalUrlForPath(canonicalMatch[1])
    : canonicalUrlForPath(fallbackPath);

  const withoutCanonical = template.replace(/\s*<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])[^>]*>\s*/gi, "\n");
  return withoutCanonical.replace(/(<head[^>]*>)/i, `$1\n<link rel="canonical" href="${selectedCanonical}" />`);
}

/**
 * Languages ROWELL publishes. English keeps the clean path; every other
 * language is addressed with `?lng=<code>` so that a single URL always renders
 * exactly one language and can be indexed on its own.
 */
const SEO_LANGUAGES = ["en", "zh", "ru", "ja", "es", "pt", "ar", "ko"] as const;
const RTL_LANGUAGES = new Set(["ar"]);

function alternateUrl(path: string, code: string): string {
  return code === "en"
    ? `${SITE_URL}${path}`
    : `${SITE_URL}${path}?lng=${code}`;
}

/**
 * Publishes the language variants of the current document: one self-referential
 * canonical per language, a full hreflang cluster and an x-default pointing at
 * English. Without this, the same address returned different languages to
 * different visitors and no language version could rank on its own.
 */
function applyLanguageAlternates(template: string, requestPath: string, search: string): string {
  const path = normalizeCanonicalPath(requestPath);
  const requested = new URLSearchParams(search || "").get("lng")?.trim().toLowerCase() ?? "";
  const language = (SEO_LANGUAGES as readonly string[]).includes(requested) ? requested : "en";
  const canonical = alternateUrl(path, language);

  const alternates = SEO_LANGUAGES
    .map((code) => `<link rel="alternate" hreflang="${code}" href="${alternateUrl(path, code)}" />`)
    .join("\n");

  let result = template.replace(
    /<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])[^>]*>/gi,
    `<link rel="canonical" href="${canonical}" />`,
  );

  // Rebuild rather than append so repeated renders can never stack clusters.
  result = result.replace(/\s*<link\b(?=[^>]*\bhreflang\s*=)[^>]*>\s*/gi, "\n");
  result = result.replace(
    /(<link rel="canonical"[^>]*>)/i,
    `$1\n${alternates}\n<link rel="alternate" hreflang="x-default" href="${alternateUrl(path, "en")}" />`,
  );

  result = result.replace(/<html\b([^>]*)>/i, (_match, attributes: string) => {
    const cleaned = attributes.replace(/\s(?:lang|dir)\s*=\s*["'][^"']*["']/gi, "");
    const direction = RTL_LANGUAGES.has(language) ? ' dir="rtl"' : "";
    return `<html${cleaned} lang="${language}"${direction}>`;
  });

  return result;
}

/**
 * Inject SEO meta tags into HTML template for article pages
 */
async function injectArticleSeoMetaTags(template: string, req: any, overridePath?: string): Promise<string> {
  const requestPath = overridePath || req.path;
  const resourceSlug = extractSlugFromPath(requestPath);
  const literatureSlug = extractLiteratureSlugFromPath(requestPath);
  if (!resourceSlug && !literatureSlug) {
    return template;
  }

  try {
    const db = await getDb();
    if (!db) {
      return template;
    }

    let article: any;
    if (literatureSlug) {
      const records = await db
        .select()
        .from(literature)
        .where(eq(literature.slug, literatureSlug))
        .limit(1);
      if (records.length === 0) {
        return template;
      }
      const record = records[0];
      article = {
        ...record,
        excerpt: record.summary,
        content: [record.summary, record.expandedAnalysis, record.practicalGuide].filter(Boolean).join('\n\n'),
        author: record.authors,
        publishedAt: record.addedDate,
      };
    } else {
      const records = await db
        .select()
        .from(resources)
        .where(eq(resources.slug, resourceSlug!))
        .limit(1);
      if (records.length === 0 || records[0].status !== "published") {
        return template;
      }
      article = records[0];
    }
    // Canonical URLs must not inherit tracking/query parameters or alternate hosts.
    const canonicalPath = (overridePath || req.originalUrl).split('?')[0];
    const fullUrl = `${SITE_URL}${canonicalPath}`;

    const SITE_TITLE = "ROWELL";
    const SITE_LOGO = `${SITE_URL}/images/rowell-logo-1024.webp`;
    const title = article.title || SITE_TITLE;
    const description = article.excerpt || "";
    const image = SITE_LOGO;
    // Render the authored Markdown into real HTML so non-JavaScript crawlers
    // receive the same heading hierarchy, lists and tables that a browser sees.
    // The legacy implementation collapsed the whole article into one <p>, which
    // stripped every H2 and made long guides look like thin content.
    const contentHtml = renderMarkdownToHtml(prepareArticleMarkdown(article.content, title), {
      stripLeadingTitle: title,
    });
    // Preserve one verified, same-site product-catalog link in the server-side
    // fallback. The strict pattern prevents arbitrary URLs or HTML injection.
    const internalLinkMatch = (article.content || "").match(
      /\[([^\]]{1,120})\]\((\/products(?:\?[A-Za-z0-9%=&._-]+)?)\)/
    );
    const internalCatalogLink = internalLinkMatch
      ? { label: internalLinkMatch[1], href: internalLinkMatch[2] }
      : null;
    const publishedAt = article.publishedAt
      ? new Date(article.publishedAt).toISOString()
      : new Date().toISOString();
    const modifiedAt = article.updatedAt
      ? new Date(article.updatedAt).toISOString()
      : publishedAt;
    const structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "mainEntityOfPage": { "@type": "WebPage", "@id": fullUrl },
          "headline": title,
          "description": description,
          "image": [image],
          "datePublished": publishedAt,
          "dateModified": modifiedAt,
          "author": {
            "@type": "Organization",
            "name": article.author || "ROWELL Expert",
            "url": "https://www.rowellhplc.com/about"
          },
          "publisher": {
            "@type": "Organization",
            "name": "ROWELL",
            "logo": { "@type": "ImageObject", "url": SITE_LOGO }
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.rowellhplc.com/" },
            { "@type": "ListItem", "position": 2, "name": "Resources", "item": "https://www.rowellhplc.com/resources" },
            { "@type": "ListItem", "position": 3, "name": title, "item": fullUrl }
          ]
        }
      ]
    };

    const metaTags = `
    <title>${escapeHtml(title)} | ${SITE_TITLE}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${fullUrl}" />
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${fullUrl}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${image}" />
    
    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="${fullUrl}" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${image}" />
    
    <!-- Article metadata -->
    <meta property="article:published_time" content="${article.publishedAt || ''}" />
    <meta property="article:author" content="${article.author || 'ROWELL Team'}" />
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

    // Replace default title and inject meta tags
    template = template.replace(/<title>.*?<\/title>/i, "");
    template = template.replace(
      /(<head[^>]*>)/i,
      `$1${metaTags}`
    );
    template = template.replace(
      /<div id="root"><\/div>/,
      `<div id="root"><article><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p>${contentHtml}${internalCatalogLink ? `<p><a href="${internalCatalogLink.href}">${escapeHtml(internalCatalogLink.label)}</a></p>` : ""}</article></div>`
    );

    console.log(`[SEO] Injected article meta tags and content fallback for: ${article.title}`);
    return template;
  } catch (error) {
    console.error("[SEO] Error injecting article meta tags:", error);
    return template;
  }
}

/**
 * Renders the distinct Learning Center article namespace server-side. These
 * pages are stored in `articles`, not `resources`, so they must not fall back
 * to the generic SPA shell that previously had no canonical signal.
 */
/**
 * Catalogue block appended to a Learning Center article.
 *
 * Server-rendered on purpose: these are the only links from the content library
 * into the commercial pages, and a client-only block would not exist for a
 * crawler that does not execute JavaScript.
 */
async function renderArticleRelatedSection(article: {
  slug: string;
  title?: string | null;
  keywords?: string | null;
  content?: string | null;
  applicationArea?: string | null;
}): Promise<string> {
  try {
    const links = await getArticleInternalLinks(article);
    if (links.categories.length === 0 && links.products.length === 0) return "";

    const categoryItems = links.categories
      .map((item) => `<li><a href="${item.href}">${escapeHtml(item.anchor)}</a></li>`)
      .join("");
    const productItems = links.products
      .map(
        (item) =>
          `<li><a href="/products/${encodeURIComponent(item.slug)}">${escapeHtml(item.label)}</a> (part ${escapeHtml(item.partNumber)})</li>`,
      )
      .join("");

    return `<section aria-labelledby="related-catalog"><h2 id="related-catalog">Related catalog</h2>${categoryItems ? `<ul>${categoryItems}</ul>` : ""}${
      productItems ? `<h3>Representative products</h3><ul>${productItems}</ul>` : ""
    }<p>Stationary-phase names describe a chemistry family, not a guarantee of interchangeability. Confirm the exact part number, dimensions and documented operating limits before substituting a column in a validated method.</p></section>`;
  } catch (error) {
    console.error("[InternalLinks] Article section skipped:", error);
    return "";
  }
}

/**
 * Product and reading lists appended to a category landing page.
 *
 * This is the crawler's only path from fifteen landing pages into roughly
 * 2,600 product records, so it renders as plain links rather than a widget.
 */
async function renderCategoryRelatedSections(landingSlug: string, profileName: string): Promise<string> {
  try {
    const links = await getCategoryInternalLinks(landingSlug);
    if (links.products.length === 0 && links.articles.length === 0) return "";

    const productItems = links.products
      .map((item) => {
        const meta = item.meta ? ` <span>${escapeHtml(item.meta)}</span>` : "";
        return `<li><a href="/products/${encodeURIComponent(item.slug)}">${escapeHtml(item.label)}</a>${meta} (part ${escapeHtml(item.partNumber)})</li>`;
      })
      .join("");
    const articleItems = links.articles
      .map((item) => `<li><a href="${item.href}">${escapeHtml(item.title)}</a></li>`)
      .join("");
    const catalogHref = links.catalogHref ? escapeHtml(links.catalogHref) : "/products";
    const readingHeading = links.articlesAreTopical ? "Related reading" : "Latest from the Learning Center";

    return `${
      productItems
        ? `<section aria-labelledby="category-products"><h2 id="category-products">Products in this category</h2><ul>${productItems}</ul><p><a href="${catalogHref}">Browse all ${escapeHtml(profileName)} in the catalog</a></p></section>`
        : ""
    }${articleItems ? `<section aria-labelledby="category-reading"><h2 id="category-reading">${readingHeading}</h2><ul>${articleItems}</ul></section>` : ""}`;
  } catch (error) {
    console.error("[InternalLinks] Category sections skipped:", error);
    return "";
  }
}

async function injectLearningArticleSeoMetaTags(template: string, requestPath: string): Promise<string> {
  const requestedSlug = extractLearningArticleSlug(requestPath);
  if (!requestedSlug) return template;

  try {
    const db = await getDb();
    if (!db) return template;
    const records = await db
      .select()
      .from(articles)
      .where(eq(articles.slug, decodePathSegment(requestedSlug)))
      .limit(1);
    if (records.length === 0) return template;

    const article = records[0];
    const fullUrl = canonicalUrlForPath(`/learning/${encodeURIComponent(article.slug)}`);
    const title = article.title || "Chromatography Learning Article";
    const description = article.metaDescription || article.content
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 255);
    const contentHtml = renderMarkdownToHtml(prepareArticleMarkdown(article.content, title), {
      stripLeadingTitle: title,
    });
    const relatedSectionHtml = await renderArticleRelatedSection({
      slug: article.slug,
      title: article.title,
      keywords: article.keywords,
      content: article.content,
      applicationArea: article.applicationArea,
    });
    const publishedAt = article.publishedDate
      ? new Date(article.publishedDate).toISOString()
      : new Date().toISOString();
    const modifiedAt = article.updatedAt
      ? new Date(article.updatedAt).toISOString()
      : publishedAt;
    const structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "mainEntityOfPage": { "@type": "WebPage", "@id": fullUrl },
          headline: title,
          description,
          datePublished: publishedAt,
          dateModified: modifiedAt,
          publisher: {
            "@type": "Organization",
            name: "ROWELL",
            url: SITE_URL,
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Learning Center", item: `${SITE_URL}/learning` },
            { "@type": "ListItem", position: 3, name: title, item: fullUrl },
          ],
        },
      ],
    };
    const metaTags = `
      <title>${escapeHtml(title)} | ROWELL</title>
      <meta name="description" content="${escapeHtml(description)}" />
      <link rel="canonical" href="${fullUrl}" />
      <meta property="og:type" content="article" />
      <meta property="og:url" content="${fullUrl}" />
      <meta property="og:title" content="${escapeHtml(title)} | ROWELL" />
      <meta property="og:description" content="${escapeHtml(description)}" />
      <meta property="og:site_name" content="ROWELL" />
      <meta property="article:published_time" content="${publishedAt}" />
      <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

    template = template.replace(/<title>.*?<\/title>/i, "");
    template = template.replace(/(<head[^>]*>)/i, `$1${metaTags}`);
    template = template.replace(
      /<div id="root"><\/div>/,
      `<div id="root"><article><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/learning">Learning Center</a> / ${escapeHtml(title)}</nav><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p>${contentHtml}${relatedSectionHtml}</article></div>`
    );
    console.log(`[SEO] Injected Learning Center article SSR metadata for: ${article.slug}`);
    return template;
  } catch (error) {
    console.error("[SEO] Error injecting Learning Center article metadata:", error);
    return template;
  }
}

/**
 * Inject SEO meta tags into HTML template for product pages
 * This is the KEY fix for the Soft 404 problem affecting 1,182 product pages.
 * Google crawlers see empty <div id="root"></div> in SPA mode, which triggers soft 404.
 * By injecting full meta tags server-side, we give Google enough content to index properly.
 */
async function injectProductSeoMetaTags(template: string, req: any, overridePath?: string): Promise<string> {
  const slug = extractProductSlugFromPath(overridePath || req.path);
  if (!slug) {
    return template;
  }

  try {
    // The route-status check has already confirmed this URL maps to an active
    // record, so this lookup only fetches the row used for meta tags. Caching it
    // removes the last round trip from a warm product page render, and the slug
    // and part-number match are resolved in a single query rather than two.
    const result = await cachedLookup(
      `product-row:${slug}`,
      async () => {
        const db = await getDb();
        if (!db) {
          throw new SsrDependencyUnavailableError();
        }

        const rows = await db
          .select()
          .from(products)
          .where(and(or(eq(products.slug, slug), eq(products.partNumber, slug)), eq(products.status, 'active')))
          .limit(2);

        // Prefer an exact slug match; the part-number form is the legacy URL.
        const exact = rows.find((row) => row.slug === slug) ?? rows[0];
        return exact ? [exact] : [];
      },
      { cacheable: (rows) => rows.length > 0 },
    );

    if (result.length === 0) {
      // The route-status query should already have returned a 404/410 before
      // this renderer. A disagreement here is a transient data failure, never
      // a reason to send a 200 shell with no product content.
      throw new SsrDependencyUnavailableError();
    }

    const product = result[0];
    // Canonical URLs must not inherit tracking/query parameters or alternate hosts.
    const canonicalPath = (overridePath || req.originalUrl).split('?')[0];
    const fullUrl = `${SITE_URL}${canonicalPath}`;

    // Use database metaTitle/metaDescription if available, otherwise generate
    // De-duplicate brand name: if product.name already starts with brand name, strip it
    // e.g. brand="Thermo Fisher", name="Thermo Fisher Scientific Filtration" -> cleanName="Scientific Filtration"
    const rawName = product.name || '';
    const brandPrefix = product.brand || '';
    const cleanName = brandPrefix && rawName.toLowerCase().startsWith(brandPrefix.toLowerCase())
      ? rawName.slice(brandPrefix.length).replace(/^[\s|,\-]+/, '')
      : rawName;
    const title = product.metaTitle ||
      `${brandPrefix} ${cleanName} ${product.partNumber || ''} | ROWELL`.trim();
    const description = product.metaDescription ||
      `${brandPrefix} ${cleanName} (${product.partNumber || ''}). Review catalog specifications and submit an inquiry to confirm product details for your application.`.trim();

    // Use absolute image URLs for social previews and Product structured data.
    const brandFolder = (product.brand || '').replace(/\s+/g, '');
    const rawImageUrl = product.imageUrl ||
      `/product-images/${brandFolder}/${product.partNumber}.jpg`;
    const imageUrl = toAbsoluteUrl(rawImageUrl);

    // ── Visible SSR product fallback ──
    // A 1px clipped block is not meaningful server-rendered page content.
    // Render a concise, factual product summary that stays visible until the
    // hydrated React detail page removes it after its own active-product query
    // succeeds. This protects crawlers and no-JS clients from empty SPA shells
    // without creating duplicate content for normal interactive visitors.
    const hasCatalogValue = (value: unknown): value is string => {
      if (typeof value !== 'string') return false;
      const normalized = value.trim();
      return normalized.length > 0 && !/^(?:n\/?a|n\/|not available|none|null|-)$/i.test(normalized);
    };
    const isCartridgeVolume = hasCatalogValue(product.columnLength)
      && /\b(?:spe|cartridge)\b/i.test(`${product.productType || ''} ${product.category || ''} ${product.name || ''}`)
      && /^\d+(?:\.\d+)?\s*mL$/i.test(product.columnLength.trim());
    const isGcCapillary = hasCatalogValue(product.columnLength)
      && /^G\d+$/i.test(String(product.usp || '').trim())
      && /^\d+(?:\.\d+)?\s*m$/i.test(product.columnLength.trim());
    const isGcLiner = hasCatalogValue(product.columnLength)
      && /\b(?:gc\s*)?liner\b/i.test(`${product.productType || ''} ${product.category || ''} ${product.name || ''}`)
      && /^\d+(?:\.\d+)?\s*mm$/i.test(product.columnLength.trim());
    const displayPoreSize = product.poreSize;
    const displayPhRange = product.phRange;
    const displayUspCode = hasCatalogValue(product.uspCode) ? product.uspCode : product.usp;
    const specsRows = [
      hasCatalogValue(product.manufacturerPartNumber) ? `<tr><td>Manufacturer Part Number</td><td>${escapeHtml(product.manufacturerPartNumber)}</td></tr>` : '',
      hasCatalogValue(product.particleSize) ? `<tr><td>Particle Size</td><td>${escapeHtml(product.particleSize)}</td></tr>` : '',
      hasCatalogValue(displayPoreSize) ? `<tr><td>Pore Size</td><td>${escapeHtml(displayPoreSize)}</td></tr>` : '',
      hasCatalogValue(product.carbonLoad) ? `<tr><td>Carbon Load</td><td>${escapeHtml(product.carbonLoad)}</td></tr>` : '',
      hasCatalogValue(product.columnLength) ? `<tr><td>${isCartridgeVolume ? 'Cartridge Volume' : isGcCapillary ? 'GC Capillary Length' : isGcLiner ? 'Liner Length' : 'Column Length'}</td><td>${escapeHtml(product.columnLength)}</td></tr>` : '',
      hasCatalogValue(product.innerDiameter) ? `<tr><td>Inner Diameter</td><td>${escapeHtml(product.innerDiameter)}</td></tr>` : '',
      hasCatalogValue(displayPhRange) ? `<tr><td>pH Range</td><td>${escapeHtml(displayPhRange)}</td></tr>` : '',
      hasCatalogValue(displayUspCode) ? `<tr><td>USP Designation</td><td>${escapeHtml(displayUspCode)}</td></tr>` : '',
      hasCatalogValue(product.phaseType) ? `<tr><td>Phase Type</td><td>${escapeHtml(product.phaseType)}</td></tr>` : '',
    ].filter(Boolean).join('');

    const contentSkeleton = `
    <main id="seo-product-fallback" aria-label="Product summary" style="max-width:72rem;margin:2rem auto;padding:0 1rem;font-family:Arial,sans-serif;color:#0f172a">
      <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/products">Products</a> / ${escapeHtml(product.partNumber || product.name || "Product")}</nav>
      <h1>${escapeHtml(title)}</h1>
      <p>${escapeHtml(description)}</p>
      <dl>
        ${product.brand ? `<dt>Brand</dt><dd>${escapeHtml(product.brand)}</dd>` : ''}
        <dt>Part Number</dt><dd>${escapeHtml(product.partNumber || '')}</dd>
        ${product.name ? `<dt>Product Name</dt><dd>${escapeHtml(product.name)}</dd>` : ''}
      </dl>
      ${product.description ? `<section><h2>Product Details</h2><p>${escapeHtml((product.description || '').substring(0, 800))}</p></section>` : ''}
      ${specsRows ? `<section><h2>Recorded Specifications</h2><table><tbody>${specsRows}</tbody></table></section>` : ''}
      <p><a href="#product-message-form">Submit a product inquiry</a> to discuss your application requirements.</p>
    </main>`;

    // JSON-LD structured data for Google Merchant Listings
    const structuredData = {
      "@context": "https://schema.org/",
      "@type": "Product",
      "@id": `${fullUrl}#product`,
      "name": product.name || product.partNumber,
      "description": product.description || description,
      "sku": product.partNumber,
      "mpn": product.manufacturerPartNumber || product.partNumber,
      "brand": {
        "@type": "Brand",
        "name": product.brand || "ROWELL"
      },
      "image": imageUrl,
      "url": fullUrl,
      "mainEntityOfPage": fullUrl
      // ROWELL is a request-for-quote B2B catalog. No Offer is emitted because
      // current availability, price, shipping, and return terms are confirmed
      // only in the context of each inquiry.
    };
    const productBreadcrumbData = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${fullUrl}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
        { "@type": "ListItem", "position": 2, "name": "Products", "item": `${SITE_URL}/products` },
        { "@type": "ListItem", "position": 3, "name": product.name || product.partNumber, "item": fullUrl }
      ]
    };

    const metaTags = `
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${fullUrl}" />
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="product" />
    <meta property="og:url" content="${fullUrl}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${imageUrl}" />
    <meta property="og:site_name" content="ROWELL" />
    
    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="${fullUrl}" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${imageUrl}" />
    
    <!-- Product specific -->
    <meta property="product:brand" content="${escapeHtml(product.brand || '')}" />
    <meta property="product:condition" content="new" />
    
    <!-- JSON-LD Structured Data for product discovery -->
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>
    <script type="application/ld+json">${serializeJsonLd(productBreadcrumbData)}</script>`;

    // Replace default title and inject meta tags
    template = template.replace(/<title>.*?<\/title>/i, "");
    template = template.replace(
      /(<head[^>]*>)/i,
      `$1${metaTags}`
    );

    // Insert the fallback beside the React root. ProductDetail removes it only
    // after the active product query has rendered the interactive page.
    template = template.replace(
      /<div id="root"><\/div>/,
      `<div id="root"></div>${contentSkeleton}`
    );

    console.log(`[SEO] Injected product meta tags + content skeleton for: ${product.partNumber}`);
    return template;
  } catch (error) {
    if (error instanceof SsrDependencyUnavailableError) throw error;
    console.error("[SEO] Error injecting product meta tags:", error);
    return template;
  }
}

/**
 * Inject indexable SSR metadata and a factual fallback for reference-standard detail pages.
 * These pages are data-backed but previously returned the generic SPA title and no canonical link
 * to non-JavaScript crawlers, causing Google to treat them as non-canonical duplicates.
 */
async function injectStandardsProductSeoMetaTags(template: string, req: any, overridePath?: string): Promise<string> {
  const requestPath = overridePath || req.path;
  const requestedSlug = extractStandardsProductSlug(requestPath);
  if (!requestedSlug) return template;

  try {
    const { getStandardsProductBySlug } = await import("../db-standards");
    const standard = await getStandardsProductBySlug(requestedSlug);
    if (!standard) return template;

    const canonicalKey = standard.slug || standard.part_number;
    const fullUrl = `${SITE_URL}/standards/product/${encodeURIComponent(canonicalKey)}`;
    const { title, description } = buildStandardMeta({
      name: standard.name_en,
      casNumber: standard.cas_number,
      specification: standard.specification,
    });
    const categoryUrl = standard.category_slug ? `${SITE_URL}/standards/category/${encodeURIComponent(standard.category_slug)}` : `${SITE_URL}/standards`;
    const fallback = `<div id="seo-content" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap"><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/standards">Reference Standards</a>${standard.category_slug ? ` / <a href="/standards/category/${encodeURIComponent(standard.category_slug)}">${escapeHtml(standard.category_slug)}</a>` : ""}</nav><h1>${escapeHtml(standard.name_en)}</h1><p>${escapeHtml(description)}</p><dl><dt>Catalog Number</dt><dd>${escapeHtml(standard.part_number)}</dd>${standard.cas_number ? `<dt>CAS Number</dt><dd>${escapeHtml(standard.cas_number)}</dd>` : ""}${standard.specification ? `<dt>Specification</dt><dd>${escapeHtml(standard.specification)}</dd>` : ""}<dt>Brand</dt><dd>${escapeHtml(standard.brand)}</dd></dl><p><a href="${categoryUrl}">Browse related reference standards</a></p><p>Reference-standard selection and use must follow the applicable analytical procedure and laboratory quality system.</p></div>`;
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Product",
      "@id": `${fullUrl}#product`,
      name: standard.name_en,
      description,
      sku: standard.part_number,
      mpn: standard.part_number,
      brand: { "@type": "Brand", name: standard.brand },
      url: fullUrl,
      mainEntityOfPage: fullUrl,
    };
    const breadcrumbData = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${fullUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Reference Standards", item: `${SITE_URL}/standards` },
        ...(standard.category_slug ? [{ "@type": "ListItem", position: 3, name: standard.category_slug, item: categoryUrl }] : []),
        { "@type": "ListItem", position: standard.category_slug ? 4 : 3, name: standard.name_en, item: fullUrl },
      ],
    };
    const metaTags = `<title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(description)}" /><link rel="canonical" href="${fullUrl}" /><meta property="og:type" content="product" /><meta property="og:url" content="${fullUrl}" /><meta property="og:title" content="${escapeHtml(title)}" /><meta property="og:description" content="${escapeHtml(description)}" /><meta property="og:site_name" content="ROWELL" /><script type="application/ld+json">${serializeJsonLd(structuredData)}</script><script type="application/ld+json">${serializeJsonLd(breadcrumbData)}</script>`;

    template = template.replace(/<title>.*?<\/title>/i, "");
    template = template.replace(/(<head[^>]*>)/i, `$1${metaTags}`);
    template = template.replace(/<div id="root"><\/div>/, `<div id="root"></div>${fallback}`);
    console.log(`[SEO] Injected standards product SSR metadata and fallback for: ${standard.part_number}`);
    return template;
  } catch (error) {
    console.error("[SEO] Error injecting standards product SEO metadata:", error);
    return template;
  }
}

const STATIC_PAGE_SEO: Record<string, { title: string; description: string; heading: string; type: "WebSite" | "WebPage" }> = {
  "/": {
    title: "ROWELL | Chromatography Consumables Catalog",
    description: "Browse HPLC columns, GC columns, and chromatography consumables and submit product inquiries for analytical laboratory applications.",
    heading: "Chromatography Consumables for Analytical Laboratories",
    type: "WebSite",
  },
  "/products": {
    title: "HPLC & GC Columns and Chromatography Consumables | ROWELL",
    description: "Explore ROWELL's catalog of HPLC columns, GC columns, and chromatography consumables from leading laboratory brands.",
    heading: "Chromatography Columns and Laboratory Consumables",
    type: "WebPage",
  },
  "/catalogues": {
    title: "Download Chromatography Catalogues | ROWELL",
    description: "Download ROWELL's customer-facing technical catalogues for HPLC, UHPLC, GC, SPE, filtration, vials, syringes, and flow-path consumables.",
    heading: "Download Chromatography Catalogues",
    type: "WebPage",
  },
  "/resources": {
    title: "Chromatography Technical Guides & Application Notes | ROWELL",
    description: "Browse practical chromatography technical guides, application notes, column selection advice, and troubleshooting resources from ROWELL.",
    heading: "Chromatography Technical Resources",
    type: "WebPage",
  },
  "/guides/c18-spe-cartridge-selection": {
    title: "C18 SPE Selection: Bed Mass & Volume | ROWELL",
    description: "A practical C18 SPE method-development guide covering bed mass, reservoir volume, loading, washing, elution, and verification boundaries.",
    heading: "C18 SPE Cartridge Selection",
    type: "WebPage",
  },
  "/learning": {
    title: "Chromatography Learning Center | ROWELL",
    description: "Access practical chromatography learning resources, application notes, technical guides, and laboratory troubleshooting advice.",
    heading: "Chromatography Learning Center",
    type: "WebPage",
  },
  "/applications": {
    title: "Chromatography Applications by Industry | ROWELL",
    description: "Explore chromatography applications for pharmaceutical, environmental, food safety, chemical, and analytical laboratory workflows.",
    heading: "Chromatography Applications by Industry",
    type: "WebPage",
  },
  "/about": {
    title: "About ROWELL | Global Chromatography Consumables Supplier",
    description: "Learn about ROWELL's commitment to reliable chromatography consumables, technical expertise, and global laboratory support.",
    heading: "About ROWELL",
    type: "WebPage",
  },
  "/contact": {
    title: "Contact ROWELL | Chromatography Consumables Support",
    description: "Contact ROWELL for product sourcing, chromatography column selection, technical support, and quotation requests.",
    heading: "Contact ROWELL",
    type: "WebPage",
  },
  "/inquiry": {
    title: "Request a Quote from ROWELL | Chromatography Consumables",
    description: "Submit a product or technical quotation request to ROWELL without creating an account.",
    heading: "Request a Quote from ROWELL",
    type: "WebPage",
  },
  "/usp-standards": {
    title: "USP Column Classification (L-Codes) | ROWELL",
    description: "Browse chromatography catalog products by recorded USP stationary-phase classification (L-codes) and compare exact product specifications for method evaluation.",
    heading: "USP Column Classification (L-Codes)",
    type: "WebPage",
  },
};

function injectC18GuideSeoMetaTags(template: string): string {
  const path = "/guides/c18-spe-cartridge-selection";
  const fullUrl = `${SITE_URL}${path}`;
  const title = "C18 SPE Cartridge Selection: Bed Mass & Volume | ROWELL";
  const description = "A practical C18 SPE method-development guide covering bed mass, reservoir volume, loading, washing, elution, and verification boundaries.";
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${fullUrl}#article`,
      headline: title,
      description,
      url: fullUrl,
      inLanguage: "en",
      author: { "@type": "Organization", name: "ROWELL Technical Editorial" },
      publisher: { "@type": "Organization", name: "ROWELL", url: SITE_URL },
      mainEntityOfPage: { "@type": "WebPage", "@id": fullUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${fullUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Technical Guides", item: `${SITE_URL}/guides/c18-spe-cartridge-selection` },
        { "@type": "ListItem", position: 3, name: "C18 SPE Cartridge Selection", item: fullUrl },
      ],
    },
  ];
  const metaTags = `<title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(description)}" /><link rel="canonical" href="${fullUrl}" /><meta property="og:type" content="article" /><meta property="og:url" content="${fullUrl}" /><meta property="og:title" content="${escapeHtml(title)}" /><meta property="og:description" content="${escapeHtml(description)}" /><meta property="og:site_name" content="ROWELL" /><script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;
  const body = `<div id="root"><main><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/resources">Technical Resources</a> / C18 SPE Cartridge Selection</nav><article><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p><h2>Start with the method question</h2><p>Define the analyte, sample matrix, loading objective, and required cleanup before selecting a cartridge configuration. A catalog dimension is a starting point for method development, not evidence of a guaranteed result.</p><h2>Bed mass and reservoir volume</h2><p>Bed mass is one of the variables to evaluate when a method may be limited by sorbent capacity or matrix loading. Reservoir volume affects handling and loading workflow, while the exact relationship between dimensions and method performance must be checked with the selected product and sample.</p><h2>Recorded series references</h2><ul><li><a href="/products/matrix/hypersep-c18">HyperSep C18 recorded matrix</a></li><li><a href="/products/matrix/bond-elut-c18">Bond Elut C18 recorded matrix</a></li><li><a href="/products/matrix/bakerbond-c18">BAKERBOND C18 recorded matrix</a></li></ul><h2>Verification checklist</h2><p>Confirm conditioning, loading, washing, elution, blank control, breakthrough, recovery, repeatability, and matrix effects with the exact part number and representative samples. This guide does not replace manufacturer documentation or laboratory validation.</p><p>For a technical product inquiry, provide the exact part number, sample matrix, analyte group, and intended workflow so the catalog record can be reviewed accurately.</p></article></main></div>`;
  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${metaTags}`);
  return template.replace(/<div id="root"><\/div>/i, body);
}

async function injectCategoryLandingSeoMetaTags(template: string, requestPath: string): Promise<string> {
  const slug = extractCategoryLandingSlug(requestPath);
  const profile = slug ? CATEGORY_LANDING_PROFILES[slug] : null;
  if (!slug || !profile) return template;

  const fullUrl = `${SITE_URL}/categories/${encodeURIComponent(slug)}`;
  const catalogPath = profile.catalogHref ?? `/products?category=${encodeURIComponent(profile.catalogSlug)}`;
  const catalogUrl = `${SITE_URL}${catalogPath}`;
  const faqEntities = profile.faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  }));
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${fullUrl}#collection`,
      name: profile.heading,
      description: profile.summary,
      url: fullUrl,
      inLanguage: "en",
      isPartOf: { "@type": "WebSite", name: "ROWELL", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${fullUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
        { "@type": "ListItem", position: 3, name: profile.name, item: fullUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${fullUrl}#faq`,
      mainEntity: faqEntities,
    },
  ];
  const selectionHtml = profile.selectionPoints
    .map((point) => `<li>${escapeHtml(point)}</li>`)
    .join("");
  const selectionFrameworkHtml = (profile.selectionFramework ?? [])
    .map((item) => `<section><h3>${escapeHtml(item.heading)}</h3><p>${escapeHtml(item.body)}</p></section>`)
    .join("");
  const selectionFrameworkSectionHtml = selectionFrameworkHtml
    ? `<section><h2>${escapeHtml(profile.name)} Selection Framework</h2><p>Use this framework to organize a method-level comparison before reviewing exact product listings. It is a selection aid, not a substitute for product-specific manufacturer documentation or method-suitability testing.</p>${selectionFrameworkHtml}</section>`
    : "";
  const faqHtml = profile.faq
    .map((item) => `<section><h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p></section>`)
    .join("");
  const relatedLinksHtml = (profile.relatedLinks ?? [])
    .map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a><p>${escapeHtml(item.description)}</p></li>`)
    .join("");
  const relatedSectionHtml = relatedLinksHtml ? `<section><h2>Related Method Resources</h2><ul>${relatedLinksHtml}</ul></section>` : "";
  const catalogSectionHtml = await renderCategoryRelatedSections(slug, profile.name);
  const metaTags = `
    <title>${escapeHtml(profile.heading)} | ROWELL</title>
    <meta name="description" content="${escapeHtml(profile.summary)}" />
    <link rel="canonical" href="${fullUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${fullUrl}" />
    <meta property="og:title" content="${escapeHtml(profile.heading)} | ROWELL" />
    <meta property="og:description" content="${escapeHtml(profile.summary)}" />
    <meta property="og:site_name" content="ROWELL" />
    <meta name="twitter:card" content="summary" />
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${metaTags}`);
  template = template.replace(
    /<div id="root"><\/div>/,
    `<div id="root"><main><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/products">Products</a> / ${escapeHtml(profile.name)}</nav><h1>${escapeHtml(profile.heading)}</h1><p>${escapeHtml(profile.summary)}</p><h2>Selection Considerations</h2><p>${escapeHtml(profile.overview)}</p><ul>${selectionHtml}</ul>${selectionFrameworkSectionHtml}<p><a href="${catalogUrl}">Browse ${escapeHtml(profile.name)}</a></p>${relatedSectionHtml}${catalogSectionHtml}<h2>Frequently Asked Questions</h2>${faqHtml}</main></div>`
  );
  return template;
}

function injectUSPLandingSeoMetaTags(template: string, requestPath: string): string {
  const code = extractUSPLandingCode(requestPath);
  const profile = code ? USP_LANDING_PROFILES[code] : null;
  if (!code || !profile) return template;

  const fullUrl = `${SITE_URL}/usp/${encodeURIComponent(code)}`;
  const catalogUrl = `${SITE_URL}/products?usp=${encodeURIComponent(profile.code)}`;
  const faqEntities = profile.faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  }));
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${fullUrl}#collection`,
      name: profile.heading,
      description: profile.summary,
      url: fullUrl,
      inLanguage: "en",
      isPartOf: { "@type": "WebSite", name: "ROWELL", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${fullUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "USP Column Classification", item: `${SITE_URL}/usp-standards` },
        { "@type": "ListItem", position: 3, name: profile.code, item: fullUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${fullUrl}#faq`,
      mainEntity: faqEntities,
    },
  ];
  const selectionHtml = profile.selectionPoints.map((point) => `<li>${escapeHtml(point)}</li>`).join("");
  const faqHtml = profile.faq.map((item) => `<section><h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p></section>`).join("");
  const metaTags = `
    <title>${escapeHtml(profile.heading)} | ROWELL</title>
    <meta name="description" content="${escapeHtml(profile.summary)}" />
    <link rel="canonical" href="${fullUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${fullUrl}" />
    <meta property="og:title" content="${escapeHtml(profile.heading)} | ROWELL" />
    <meta property="og:description" content="${escapeHtml(profile.summary)}" />
    <meta property="og:site_name" content="ROWELL" />
    <meta name="twitter:card" content="summary" />
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${metaTags}`);
  return template.replace(
    /<div id="root"><\/div>/,
    `<div id="root"><main><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/usp-standards">USP Column Classification</a> / ${escapeHtml(profile.code)}</nav><h1>${escapeHtml(profile.heading)}</h1><p>${escapeHtml(profile.summary)}</p><p>${escapeHtml(profile.overview)}</p><h2>Selection Considerations</h2><ul>${selectionHtml}</ul><p><a href="${catalogUrl}">Browse products recorded with ${escapeHtml(profile.code)}</a></p><p>USP L-codes identify stationary-phase classifications. They do not establish product certification, approval, endorsement, or automatic method replacement.</p><h2>Frequently Asked Questions</h2>${faqHtml}</main></div>`
  );
}

type DynamicRouteStatus = "active" | "gone" | "missing" | "unavailable";

function isKnownPublicSpaRoute(requestPath: string): boolean {
  if (Object.prototype.hasOwnProperty.call(STATIC_PAGE_SEO, requestPath)) return true;
  if (requestPath.startsWith("/usp/")) {
    const code = extractUSPLandingCode(requestPath);
    return !!code && USP_LANDING_CODES.includes(code);
  }
  if (requestPath.startsWith("/categories/")) {
    const slug = extractCategoryLandingSlug(requestPath);
    return !!slug && CATEGORY_LANDING_SLUGS.includes(slug);
  }
  return [
    /^\/products\/matrix\/[^/]+$/,
    /^\/products\/[^/]+$/,
    /^\/resources\/[^/]+$/,
    /^\/learning(?:-center)?$/,
    /^\/learning\/authors\/[^/]+$/,
    /^\/learning\/literature\/[^/]+$/,
    /^\/learning\/[^/]+$/,
    /^\/applications\/[^/]+$/,
    /^\/standards(?:\/search|\/category\/[^/]+|\/product\/[^/]+)?$/,
    /^\/inquiry$/,
    /^\/admin\/(?:login|messages|seed|blog-publish|seo-drafts|product-lookup)$/,
    /^\/test-filters$/,
    /^\/404$/,
  ].some((pattern) => pattern.test(requestPath));
}

function isIndexablePublicSpaRoute(requestPath: string): boolean {
  if (requestPath === "/404" || requestPath === "/test-filters" || requestPath === "/inquiry" || requestPath.startsWith("/admin/")) {
    return false;
  }
  return isKnownPublicSpaRoute(requestPath);
}

async function getDynamicRouteStatus(requestPath: string): Promise<DynamicRouteStatus> {
  // The answer for a given path only changes when the catalogue changes, so it
  // is cached for one TTL window. "unavailable" is never cached: a database
  // outage must not be remembered as a 404.
  return cachedLookup(
    `route:${requestPath}`,
    () => resolveDynamicRouteStatus(requestPath),
    { cacheable: (status) => status !== "unavailable" },
  );
}

async function resolveDynamicRouteStatus(requestPath: string): Promise<DynamicRouteStatus> {
  const matrixSeriesSlug = extractMatrixSeriesSlug(requestPath);
  if (matrixSeriesSlug) return getSpeMatrixSeries(matrixSeriesSlug) ? "active" : "missing";
  const productSlug = extractProductSlugFromPath(requestPath);
  const standardsProductSlug = extractStandardsProductSlug(requestPath);
  const resourceSlug = extractSlugFromPath(requestPath);
  const literatureSlug = extractLiteratureSlugFromPath(requestPath);
  const learningArticleSlug = extractLearningArticleSlug(requestPath);

  if (!productSlug && !standardsProductSlug && !resourceSlug && !literatureSlug && !learningArticleSlug) return "active";

  try {
    const db = await getDb();
    // Avoid responding with a false 404 if database connectivity is temporarily unavailable.
    if (!db) return "unavailable";

    if (productSlug) {
      // Slug and part number are checked in one round trip: the previous
      // sequential fallback doubled the cost of every miss for no benefit.
      const records = await db.select({ id: products.id, slug: products.slug, status: products.status })
        .from(products)
        .where(or(eq(products.slug, productSlug), eq(products.partNumber, productSlug)))
        .limit(2);
      if (records.length === 0) return "missing";
      const exact = records.find((row) => row.slug === productSlug) ?? records[0];
      // Product detail URLs are only public for active catalog records. Treat
      // paused or removed records as not found rather than returning a 200 SPA
      // shell or a crawlable soft-404 substitute.
      return exact.status === "active" ? "active" : "missing";
    }

    if (standardsProductSlug) {
      const { getStandardsProductBySlug } = await import("../db-standards");
      const standard = await getStandardsProductBySlug(standardsProductSlug);
      return standard ? "active" : "missing";
    }

    if (literatureSlug) {
      const decodedSlug = decodePathSegment(literatureSlug);
      const records = await db.select({ id: articles.id })
        .from(articles)
        .where(and(eq(articles.slug, decodedSlug), eq(articles.category, "literature-reviews")))
        .limit(1);
      return records.length === 0 ? "missing" : "active";
    }

    if (learningArticleSlug) {
      const records = await db.select({ id: articles.id })
        .from(articles)
        .where(eq(articles.slug, decodePathSegment(learningArticleSlug)))
        .limit(1);
      return records.length === 0 ? "missing" : "active";
    }

    const records = await db.select({ id: resources.id, status: resources.status })
      .from(resources)
      .where(eq(resources.slug, resourceSlug!))
      .limit(1);
    if (records.length === 0) return "missing";
    return records[0].status === "published" ? "active" : "gone";
  } catch (error) {
    console.error("[SEO] Dynamic route existence check failed:", error);
    return "unavailable";
  }
}

function redirectLegacyUspIndex(req: any, res: any, next: () => void): void {
  if (req.method !== "GET") return next();
  const requestPath = req.originalUrl.split("?")[0].replace(/\/+$/, "") || "/";
  if (requestPath !== "/usp") return next();
  res.redirect(301, "/usp-standards");
}

/**
 * Redirect only malformed path variants of known public pages. Query strings
 * remain available for navigation and analytics; canonical HTML omits them for
 * indexing. This consolidates trailing/repeated-slash variants without
 * redirecting every campaign URL.
 */
function redirectNonCanonicalPublicPath(req: any, res: any, next: () => void): void {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const [rawPath, rawQuery = ""] = req.originalUrl.split("?", 2);
  const canonicalPath = normalizeCanonicalPath(rawPath);
  if (rawPath !== canonicalPath && isKnownPublicSpaRoute(canonicalPath)) {
    return res.redirect(301, `${canonicalPath}${rawQuery ? `?${rawQuery}` : ""}`);
  }
  return next();
}

async function redirectMigratedResourceArticle(req: any, res: any, next: () => void): Promise<void> {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const match = req.originalUrl.match(/^\/resources\/([^/?]+)(\?[^]*)?$/);
  if (!match) return next();

  // A current published resource remains on its established public route. Only
  // a missing or unpublished legacy resource may move to Learning Center, and
  // only when an article with the same exact slug is present there.
  try {
    const db = await getDb();
    if (!db) return next();
    const requestedSlug = decodePathSegment(match[1]);
    const resourceRecord = await db.select({ id: resources.id, status: resources.status })
      .from(resources)
      .where(eq(resources.slug, requestedSlug))
      .limit(1);
    if (resourceRecord[0]?.status === "published") return next();

    const articleRecord = await db.select({ slug: articles.slug })
      .from(articles)
      .where(eq(articles.slug, requestedSlug))
      .limit(1);
    if (articleRecord.length === 0) return next();
    return res.redirect(301, `/learning/${encodeURIComponent(articleRecord[0].slug)}${match[2] || ""}`);
  } catch (error) {
    console.error("[SEO] Legacy resource URL migration check failed:", error);
    return next();
  }
}

async function redirectLegacyProductUrl(req: any, res: any, next: () => void): Promise<void> {
  if (req.method !== "GET") return next();
  const match = req.originalUrl.match(/^\/products\/([^/?]+)(?:\?[^]*)?$/);
  if (!match) return next();

  try {
    const legacyKey = decodeURIComponent(match[1]);
    // Legacy part-number URLs are redirected to the slug form, so most requests
    // for a slug URL miss here. Caching the miss keeps that check off the
    // database for repeat traffic instead of costing a round trip every time.
    const product = await cachedLookup<{ slug: string | null; status: string | null } | false | undefined>(
      `legacy-product:${legacyKey}`,
      async () => {
        const db = await getDb();
        // undefined is not cached, so a transient outage is retried next request.
        if (!db) return undefined;
        const productRecord = await db.select({ slug: products.slug, status: products.status })
          .from(products)
          .where(or(eq(products.partNumber, legacyKey), eq(products.productId, legacyKey)))
          .limit(1);
        return productRecord[0] ?? false;
      },
      { cacheable: (value) => value !== undefined },
    );
    if (!product || product.status !== "active" || !product.slug || product.slug === legacyKey) {
      return next();
    }
    return res.redirect(301, `/products/${encodeURIComponent(product.slug)}`);
  } catch (error) {
    console.error("[SEO] Legacy product URL check failed:", error);
    return next();
  }
}

async function redirectLegacyStandardsProductUrl(req: any, res: any, next: () => void): Promise<void> {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const match = req.originalUrl.match(/^\/standards\/product\/([^/?]+)(\?[^]*)?$/);
  if (!match) return next();

  try {
    const { getStandardsProductBySlug } = await import("../db-standards");
    const requestedKey = decodePathSegment(match[1]);
    const standard = await getStandardsProductBySlug(requestedKey);
    const canonicalKey = standard?.slug || standard?.part_number;
    if (!standard || !canonicalKey || canonicalKey === requestedKey) return next();
    return res.redirect(301, `/standards/product/${encodeURIComponent(canonicalKey)}${match[2] || ""}`);
  } catch (error) {
    console.error("[SEO] Legacy standards product URL check failed:", error);
    return next();
  }
}

function renderNotFoundTemplate(template: string, requestPath: string, statusCode: 404 | 410): string {
  const title = statusCode === 410 ? "Content No Longer Available | ROWELL" : "Page Not Found | ROWELL";
  const heading = statusCode === 410 ? "This content is no longer available" : "Page not found";
  const description = statusCode === 410
    ? "This product or resource is no longer available. Browse current chromatography consumables and technical resources at ROWELL."
    : "The requested page could not be found. Browse ROWELL's current chromatography consumables and technical resources.";
  const metaTags = `<title>${title}</title><meta name="description" content="${description}" /><meta name="robots" content="noindex, follow" />`;
  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${metaTags}`);
  return template.replace(
    /<div id="root"><\/div>/,
    `<div id="root"><main><h1>${heading}</h1><p>${description}</p><p><a href="/products">Browse products</a> or <a href="/resources">explore technical resources</a>.</p></main></div>`
  );
}

function renderSsrUnavailableTemplate(template: string): string {
  const title = "Temporarily Unavailable | ROWELL";
  const description = "This catalog page is temporarily unavailable while its source data is being checked. Please try again later or browse the current catalog.";
  const metaTags = `<title>${title}</title><meta name="description" content="${description}" /><meta name="robots" content="noindex, nofollow" />`;
  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${metaTags}`);
  return template.replace(
    /<div id="root"><\/div>/,
    `<div id="root"><main><h1>Temporarily unavailable</h1><p>${description}</p><p><a href="/products">Browse products</a> or <a href="/resources">explore technical resources</a>.</p></main></div>`
  );
}

async function injectResourcesIndexSeoMetaTags(template: string): Promise<string> {
  const page = STATIC_PAGE_SEO["/resources"];
  const fullUrl = `${SITE_URL}/resources`;
  try {
    const db = await getDb();
    if (!db) return injectStaticPageSeoMetaTags(template, "/resources");
    const latestResources = await db.select({
      title: resources.title,
      slug: resources.slug,
      excerpt: resources.excerpt,
      category: resources.category,
      publishedAt: resources.publishedAt,
    })
      .from(resources)
      .where(eq(resources.status, "published"))
      .orderBy(desc(resources.publishedAt))
      .limit(12);

    const itemList = latestResources.map((article, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: article.title,
      url: `${SITE_URL}/resources/${encodeURIComponent(article.slug)}`,
    }));
    const structuredData = [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${fullUrl}#collection`,
        name: page.heading,
        description: page.description,
        url: fullUrl,
        inLanguage: "en",
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "@id": `${fullUrl}#latest-resources`,
        name: "Latest Chromatography Resources",
        itemListElement: itemList,
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${fullUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Resources", item: fullUrl },
        ],
      },
    ];
    const articleLinks = latestResources.map((article) => {
      const articleUrl = `/resources/${encodeURIComponent(article.slug)}`;
      const excerpt = article.excerpt ? `<p>${escapeHtml(article.excerpt)}</p>` : "";
      const category = article.category ? `<p>${escapeHtml(article.category)}</p>` : "";
      return `<article><h2><a href="${articleUrl}">${escapeHtml(article.title)}</a></h2>${category}${excerpt}</article>`;
    }).join("");
    const metaTags = `
      <title>${escapeHtml(page.title)}</title>
      <meta name="description" content="${escapeHtml(page.description)}" />
      <link rel="canonical" href="${fullUrl}" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="${fullUrl}" />
      <meta property="og:title" content="${escapeHtml(page.title)}" />
      <meta property="og:description" content="${escapeHtml(page.description)}" />
      <meta property="og:site_name" content="ROWELL" />
      <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;
    template = template.replace(/<title>.*?<\/title>/i, "");
    template = template.replace(/(<head[^>]*>)/i, `$1${metaTags}`);
    return template.replace(
      /<div id="root"><\/div>/,
      `<div id="root"><main><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.description)}</p><section><h2>Latest Technical Resources</h2>${articleLinks}</section></main></div>`
    );
  } catch (error) {
    console.error("[SEO] Failed to render resources index:", error);
    return injectStaticPageSeoMetaTags(template, "/resources");
  }
}

function injectStaticPageSeoMetaTags(template: string, requestPath: string): string {
  const canonicalPath = requestPath.split("?")[0].replace(/\/$/, "") || "/";
  const page = STATIC_PAGE_SEO[canonicalPath];
  if (!page) return template;

  const fullUrl = `${SITE_URL}${canonicalPath === "/" ? "/" : canonicalPath}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": page.type,
    "name": page.title,
    "description": page.description,
    "url": fullUrl,
    "inLanguage": "en",
    "publisher": {
      "@type": "Organization",
      "name": "ROWELL",
      "url": SITE_URL,
      "logo": { "@type": "ImageObject", "url": `${SITE_URL}/images/rowell-logo-1024.webp` }
    }
  };
  const metaTags = `
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    <link rel="canonical" href="${fullUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${fullUrl}" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:site_name" content="ROWELL" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${metaTags}`);
  const categoryHubLinks = canonicalPath === "/products"
    ? `<nav aria-label="Featured product category guides"><ul>${CATEGORY_LANDING_SLUGS.map((slug) => {
        const profile = CATEGORY_LANDING_PROFILES[slug];
        return `<li><a href="/categories/${encodeURIComponent(slug)}">${escapeHtml(profile.name)} selection guide</a></li>`;
      }).join("")}</ul></nav>`
    : "";
  template = template.replace(
    /<div id="root"><\/div>/,
    `<div id="root"><main><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.description)}</p>${categoryHubLinks}</main></div>`
  );
  return template;
}

function injectMatrixSeriesSeoMetaTags(template: string, requestPath: string): string {
  const seriesSlug = extractMatrixSeriesSlug(requestPath);
  const series = seriesSlug ? getSpeMatrixSeries(seriesSlug) : undefined;
  if (!series) return template;

  const seriesName = series.seriesName;
  const title = `${seriesName} SPE Cartridges | ROWELL`;
  const description = `Compare recorded ${seriesName} SPE cartridge variants by bed mass, volume, particle size, and part number.`;
  const fullUrl = canonicalUrlForPath(requestPath);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: fullUrl,
    isPartOf: { "@type": "WebSite", name: "ROWELL", url: SITE_URL },
  };
  const metaTags = `
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${fullUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${fullUrl}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:site_name" content="ROWELL" />
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${metaTags}`);
  return template.replace(
    /<div id="root"><\/div>/i,
    `<div id="root"><main><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p><p>Review recorded catalog variants and confirm the exact part number before method use.</p></main></div>`
  );
}

/**
 * Unified SEO meta tag injection - handles both articles and products
 * @param template - HTML template string
 * @param req - Express request object (must be the original req, NOT a spread copy)
 * @param overridePath - Optional path override (use req.originalUrl in app.use('*') handlers)
 */
/**
 * Landing pages send visitors into the catalogue through query filters such as
 * `/products?category=19` or `/products?search=PFP`. Every one of those URLs
 * serves the same client-rendered shell with no product markup in the HTML, so
 * they are parameter variants of one document rather than unique pages.
 *
 * The tables below invert the landing-page configuration, so a filter can point
 * its canonical at the page that actually describes the product family. Filters
 * with no landing page fall back to the unfiltered catalogue.
 */
const CATALOG_FILTER_LANDING: { byCategory: Record<string, string>; bySearch: Record<string, string> } = (() => {
  const byCategory: Record<string, string> = {};
  const bySearch: Record<string, string> = {};

  for (const [slug, profile] of Object.entries(CATEGORY_LANDING_PROFILES)) {
    const catalogSlug = String((profile as any).catalogSlug || slug).trim().toLowerCase();
    if (catalogSlug) byCategory[catalogSlug] = slug;

    const href = String((profile as any).catalogHref || "");
    const idMatch = href.match(/[?&]category=(\d+)/);
    if (idMatch) byCategory[idMatch[1]] = slug;

    const searchMatch = href.match(/[?&]search=([^&]+)/);
    if (searchMatch) {
      bySearch[decodeURIComponent(searchMatch[1]).trim().toLowerCase()] = slug;
    }
  }

  return { byCategory, bySearch };
})();

/**
 * Resolves the canonical target for a filtered catalogue URL.
 * Returns an empty string when the request carries no filter at all.
 */
function catalogFilterCanonical(req: any): string {
  const raw = typeof req?.originalUrl === "string" ? req.originalUrl : "";
  const queryIndex = raw.indexOf("?");
  if (queryIndex === -1) return "";

  const params = new URLSearchParams(raw.slice(queryIndex + 1));
  const category = (params.get("category") || "").trim().toLowerCase();
  const searchTerm = (params.get("search") || "").trim().toLowerCase();
  if (!category && !searchTerm) return "";

  const landing = category
    ? CATALOG_FILTER_LANDING.byCategory[category]
    : CATALOG_FILTER_LANDING.bySearch[searchTerm];

  return landing ? `/categories/${landing}` : "/products";
}

async function injectSeoMetaTags(template: string, req: any, overridePath?: string): Promise<string> {
  // Use overridePath if provided (needed in app.use('*') where req.path is always '/')
  const effectivePath = normalizeCanonicalPath(overridePath || req.path);
  let rendered = template;
  const uspCode = extractUSPLandingCode(effectivePath);
  if (uspCode && USP_LANDING_CODES.includes(uspCode)) {
    rendered = injectUSPLandingSeoMetaTags(template, effectivePath);
  } else {
    const categorySlug = extractCategoryLandingSlug(effectivePath);
    if (categorySlug && CATEGORY_LANDING_SLUGS.includes(categorySlug)) {
      rendered = await injectCategoryLandingSeoMetaTags(template, effectivePath);
    } else if (effectivePath === "/resources") {
      rendered = await injectResourcesIndexSeoMetaTags(template);
    } else if (effectivePath === "/guides/c18-spe-cartridge-selection") {
      rendered = injectC18GuideSeoMetaTags(template);
    // Try standard and catalog product pages before generic article/static routes.
    } else if (effectivePath.startsWith('/products/matrix/')) {
      rendered = injectMatrixSeriesSeoMetaTags(template, effectivePath);
    } else if (effectivePath.startsWith('/standards/product/')) {
      rendered = await injectStandardsProductSeoMetaTags(template, req, effectivePath);
    } else if (effectivePath.startsWith('/products/')) {
      rendered = await injectProductSeoMetaTags(template, req, effectivePath);
    // Then try article pages (/resources/, /learning/, and /learning/literature/).
    } else if (effectivePath.startsWith('/resources/')) {
      rendered = await injectArticleSeoMetaTags(template, req, effectivePath);
    } else if (effectivePath.startsWith('/learning/literature/')) {
      rendered = await injectArticleSeoMetaTags(template, req, effectivePath);
    } else if (effectivePath.startsWith('/learning/')) {
      rendered = await injectLearningArticleSeoMetaTags(template, effectivePath);
    } else {
      rendered = injectStaticPageSeoMetaTags(template, effectivePath);
    }
  }

  let finalHtml = enforceSingleCanonical(rendered, effectivePath);

  // Every indexable document declares its language cluster and its own
  // language-specific canonical, so translations never compete as duplicates.
  const search = typeof req?.originalUrl === "string"
    ? (req.originalUrl.split("?")[1] ?? "")
    : "";
  finalHtml = applyLanguageAlternates(finalHtml, effectivePath, search);

  // Reference-standard detail pages are one-line database records. They stay
  // reachable for visitors and imports but no longer consume crawl budget.
  if (effectivePath.startsWith("/standards/product/")) {
    finalHtml = finalHtml.replace(
      /(<head[^>]*>)/i,
      `$1\n<meta name="robots" content="noindex, follow" />`,
    );
  }

  // A filtered catalogue view is a slice of the same document, not a page of its
  // own. Point it at the family landing page and keep it out of the index so the
  // parameter variants cannot compete with that page.
  if (effectivePath === "/products") {
    const catalogCanonical = catalogFilterCanonical(req);
    if (catalogCanonical) {
      finalHtml = finalHtml.replace(
        /<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])[^>]*>/gi,
        `<link rel="canonical" href="${SITE_URL}${catalogCanonical}" />`,
      );
      finalHtml = finalHtml.replace(
        /(<head[^>]*>)/i,
        `$1\n<meta name="robots" content="noindex, follow" />`,
      );
    }
  }

  return finalHtml;
}

export async function setupVite(app: Express, server: Server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true as const,
  };

  const vite = await createViteServer({
    ...viteConfig,
    configFile: false,
    server: serverOptions,
    appType: "custom",
  });

  // Canonicalize malformed and legacy URLs before Vite serves the application shell.
  app.use(redirectNonCanonicalPublicPath);
  app.use(redirectLegacyUspIndex);
  app.use(redirectMigratedResourceArticle);
  app.use(redirectLegacyProductUrl);
  app.use(redirectLegacyStandardsProductUrl);

  // Use Vite middleware but exclude sitemap.xml and robots.txt
  app.use((req, res, next) => {
    if (req.path === '/sitemap.xml' || req.path === '/robots.txt') {
      return next();
    }
    return vite.middlewares(req, res, next);
  });

  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    
    // Skip API routes, sitemap, and robots.txt
    if (url.startsWith('/api/') || url === '/sitemap.xml' || url === '/robots.txt') {
      return next();
    }

    try {
      const clientTemplate = path.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );

      // always reload the index.html file from disk incase it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      
      const requestPath = req.originalUrl.split('?')[0].replace(/\/+$/, '') || '/';
      const dynamicRouteStatus = await getDynamicRouteStatus(requestPath);
      if (dynamicRouteStatus === "missing" || dynamicRouteStatus === "gone" || !isKnownPublicSpaRoute(requestPath)) {
        const statusCode = dynamicRouteStatus === "gone" ? 410 : 404;
        template = renderNotFoundTemplate(template, requestPath, statusCode);
        const page = await vite.transformIndexHtml(url, template);
        return res.status(statusCode).set({ "Content-Type": "text/html" }).end(page);
      }
      if (dynamicRouteStatus === "unavailable") {
        template = renderSsrUnavailableTemplate(template);
        const page = await vite.transformIndexHtml(url, template);
        return res.status(503).set({ "Content-Type": "text/html", "Retry-After": "300" }).end(page);
      }

      // Inject SEO metadata and visible server-side content for every known public route.
      template = await injectSeoMetaTags(template, req, requestPath);
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}

export function serveStatic(app: Express) {
  const distPath =
    process.env.NODE_ENV === "development"
      ? path.resolve(import.meta.dirname, "../..", "dist", "public")
      : path.resolve(import.meta.dirname, "public");

  if (!fs.existsSync(distPath)) {
    console.error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }

  // Canonicalize malformed and legacy URLs before static serving or SEO injection.
  app.use(redirectNonCanonicalPublicPath);
  app.use(redirectLegacyUspIndex);
  app.use(redirectMigratedResourceArticle);
  app.use(redirectLegacyProductUrl);
  app.use(redirectLegacyStandardsProductUrl);

  // Administrative interfaces are functional application routes, not public search landing pages.
  // Prevent indexing and avoid reusing a stale administrative shell in shared caches.
  app.use((req, res, next) => {
    if (req.path === '/admin' || req.path.startsWith('/admin/')) {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
      res.setHeader('Cache-Control', 'no-store, private, max-age=0, must-revalidate');
    }
    next();
  });

  // Core static routes must be intercepted before express.static can serve the
  // root index.html. Otherwise `/` bypasses route-specific SEO metadata.
  app.use(async (req, res, next) => {
    if (req.method !== "GET") return next();
    const requestPath = req.originalUrl.split("?")[0];
    if (!Object.prototype.hasOwnProperty.call(STATIC_PAGE_SEO, requestPath)) {
      return next();
    }

    try {
      const indexPath = path.resolve(distPath, "index.html");
      let template = await fs.promises.readFile(indexPath, "utf-8");
      template = await injectSeoMetaTags(template, req, requestPath);
      return res.status(200).set({ "Content-Type": "text/html" }).send(template);
    } catch (error) {
      console.error("[SSR] Error injecting static-page SEO metadata:", error);
      return next();
    }
  });

  // Do not let express.static serve index.html for `/` before the SSR/SEO
  // middleware below has a chance to inject route-specific metadata.
  // Everything Vite emits under /assets/ carries a content hash in its name, so
  // it can be cached for a year. Unhashed images get a week. `index.html` keeps
  // the default revalidation, because it points at the new hashes after a deploy.
  app.use(
    express.static(distPath, {
      index: false,
      setHeaders(res, filePath) {
        const normalized = filePath.replace(/\\/g, "/");
        if (normalized.includes("/assets/")) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        } else if (normalized.includes("/images/")) {
          res.setHeader("Cache-Control", "public, max-age=604800");
        } else if (normalized.includes("/downloads/")) {
          // Catalogue PDFs. The filenames carry the release version, so a long
          // TTL is safe and keeps repeat downloads off the origin.
          res.setHeader("Cache-Control", "public, max-age=2592000");
          res.setHeader("Content-Disposition", `inline; filename="${path.basename(filePath)}"`);
        }
      },
    }),
  );

  // ── PRODUCTION SSR: Serve index.html with dynamic meta tag injection ──
  // This is the KEY fix for Soft 404 problem in Google Search Console.
  // Previously, res.sendFile() returned a static index.html with empty <div id="root">,
  // causing Google to classify 1,182 product pages as Soft 404.
  // Now we read the file, inject product/article meta tags, then send the response.
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    if (url.startsWith('/api/') || url === '/sitemap.xml' || url === '/robots.txt') {
      return next();
    }

    try {
      const indexPath = path.resolve(distPath, "index.html");
      
      // NOTE: Must use req.originalUrl instead of req.path here!
      // When using app.use("*", handler), req.path is always "/" (relative to mount point),
      // but req.originalUrl contains the actual full path like "/products/695775-742".
      const requestPath = req.originalUrl.split('?')[0].replace(/\/+$/, '') || '/'; // Remove query string and normalize trailing slash
      const dynamicRouteStatus = await getDynamicRouteStatus(requestPath);
      if (dynamicRouteStatus === "missing" || dynamicRouteStatus === "gone") {
        let template = await fs.promises.readFile(indexPath, "utf-8");
        const statusCode = dynamicRouteStatus === "gone" ? 410 : 404;
        template = renderNotFoundTemplate(template, requestPath, statusCode);
        return res.status(statusCode).set({ "Content-Type": "text/html" }).send(template);
      }
      if (dynamicRouteStatus === "unavailable") {
        let template = await fs.promises.readFile(indexPath, "utf-8");
        template = renderSsrUnavailableTemplate(template);
        return res.status(503).set({ "Content-Type": "text/html", "Retry-After": "300" }).send(template);
      }

      if (!isKnownPublicSpaRoute(requestPath)) {
        let template = await fs.promises.readFile(indexPath, "utf-8");
        template = renderNotFoundTemplate(template, requestPath, 404);
        return res.status(404).set({ "Content-Type": "text/html" }).send(template);
      }

      // Every indexable public SPA route receives one normalized canonical tag,
      // including standards categories/search, Learning Center articles and
      // author routes that previously fell through to a generic static shell.
      const needsMetaInjection = isIndexablePublicSpaRoute(requestPath);
      
      if (needsMetaInjection) {
        // Read the file, inject meta tags, send as string
        let template = await fs.promises.readFile(indexPath, "utf-8");
        // IMPORTANT: Do NOT spread req object! Express req.get() is a prototype method
        // and will be lost when spread with { ...req }. Instead, pass req directly
        // and override path separately via the overridePath parameter.
        template = await injectSeoMetaTags(template, req, requestPath);
        res.status(200).set({ "Content-Type": "text/html" }).send(template);
      } else {
        // For routes without a defined SEO profile, use the fast static response.
        let template = await fs.promises.readFile(indexPath, "utf-8");
        if (requestPath === "/inquiry") {
          template = template.replace(
            /(<head[^>]*>)/i,
            '$1\n<meta name="robots" content="noindex, nofollow" />',
          );
        }
        res.status(200).set({ "Content-Type": "text/html" }).send(template);
      }
    } catch (error) {
      console.error("[SSR] Error serving index.html:", error);
      // Never convert an SSR dependency/rendering error into a 200 empty SPA
      // shell. It creates an ambiguous response that search engines label as a
      // soft 404 and gives visitors no reliable state.
      try {
        const fallbackTemplate = await fs.promises.readFile(path.resolve(distPath, "index.html"), "utf-8");
        return res.status(error instanceof SsrDependencyUnavailableError ? 503 : 500)
          .set({ "Content-Type": "text/html", "Retry-After": "300" })
          .send(renderSsrUnavailableTemplate(fallbackTemplate));
      } catch {
        return res.status(500).set({ "Content-Type": "text/plain" }).send("Temporarily unavailable");
      }
    }
  });
}
