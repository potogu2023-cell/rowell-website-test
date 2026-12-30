import express, { type Express } from "express";
import fs from "fs";
import { type Server } from "http";
import { nanoid } from "nanoid";
import path from "path";
import { createServer as createViteServer } from "vite";
import viteConfig from "../../vite.config";
import { getDb } from "../db";
import { resources, products, articles, literature, authors } from "../../drizzle/schema";
import { and, desc, eq, or } from "drizzle-orm";
import { ENV } from "./env";
import {
  CATEGORY_LANDING_PROFILES,
  CATEGORY_LANDING_SLUGS,
  categoryLandingLanguages,
  categoryPageChrome,
  fillCategoryChrome,
  resolveCategoryLanding,
} from "../../shared/categoryLandingContent";
import {
  resolveUSPLanding,
  uspLandingLanguages,
  USP_LANDING_CODES,
} from "../../shared/uspLandingContent";
import { uspChromeText, uspPageChrome } from "../../shared/uspPageChrome";
import {
  c18GuideCopy,
  c18GuideLanguage,
  c18GuideLanguages,
  type C18GuideCopy,
} from "../../shared/c18GuideContent";
import { canonicalUrlForPath, normalizeCanonicalPath, ROWELL_CANONICAL_ORIGIN } from "../../shared/canonical";
import { STANDARDS_LEGACY_REDIRECTS } from "../../shared/standardsLegacyRedirects";
import { buildStandardMeta } from "../../shared/seoInquiry";
import { getSpeMatrixSeries } from "../../shared/speMatrixData";
import { fillSeriesName, speMatrixChrome } from "../../shared/speMatrixChrome";
import { productFallbackCopy, fallbackDropsEnglishProse } from "../../shared/productFallbackCopy";
import { localiseProductName } from "../../shared/productTypeNames";
import { phaseTypeName } from "../../shared/phaseTypeNames";
import { articleCategoryName } from "../../shared/articleCategoryNames";
import { seoListLabel, seoListLabelSeparator } from "../../shared/seoListChrome";
import {
  ARTICLE_COPY_LANGUAGES,
  articleCopyLanguage,
  articleSummary,
  resolveArticleCopy,
  type ArticleCopyMap,
} from "../../shared/articleI18n";
import { renderMarkdownToHtml } from "./markdown-ssr";
import { prepareArticleMarkdown } from "../../shared/articleContent";
import { getArticleInternalLinks, getCategoryInternalLinks } from "../internal-links";
import { cachedLookup } from "./ssr-cache";
import { isStaticSeoPath, normalizeSeoLanguage, staticSeoFor, type SeoLanguage } from "../../shared/static-seo";
import { ABOUT_AT_A_GLANCE } from "../../shared/aboutAtAGlance";
import {
  applicationNoteBodyHtml,
  applicationNotesChrome,
  getPublishedApplicationNote,
} from "../../shared/applicationNotes";
import { noteSummaryFor, NOTE_SUMMARY_LANGUAGES } from "../../shared/applicationNoteSummaries";
import { isApplicationIndustrySlug } from "../../shared/applicationIndustries";
import { APPLICATION_INDUSTRY_SEO } from "../../shared/applicationIndustrySeo";
import { standardsPageSeo } from "../../shared/standardsPageSeo";
import { categoryMountsChrome, resolveCategoryMounts, resolveUspMounts } from "../../shared/categoryMounts";
import { localizedCatalogueTitle } from "../../shared/cataloguesPageCopy";
import { staticPageRichBody } from "./static-rich-body";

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

function extractApplicationNoteId(urlPath: string): string | null {
  const match = urlPath.match(/^\/applications\/notes\/([^\/\?]+)/);
  return match ? decodePathSegment(match[1]) : null;
}

function extractApplicationIndustrySlug(urlPath: string): string | null {
  const match = urlPath.match(/^\/applications\/([^\/\?]+)/);
  if (!match || match[1] === "notes") return null;
  return decodePathSegment(match[1]);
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

// GEO entity facts. Only values already published on the site are listed:
// legal name/founding year from /about, team tenure from /about, catalog scale
// from the homepage, contact details from /contact. No authorization claim,
// certification, price, stock, lead time or customer case is added.
const ROWELL_AT_A_GLANCE: ReadonlyArray<readonly [string, string]> = [
  ["Legal entity", "Shanghai Luweimei E-commerce Co., Ltd."],
  ["Founded", "2020"],
  ["Team experience", "Over 10 years in HPLC"],
  ["Multi-brand catalog", "11+ chromatography brands"],
  ["Technical resources", "350+ resources"],
  ["Service model", "Multi-brand catalog with part-number cross-reference; product status, specifications and suitability are confirmed for each inquiry"],
  ["Contact", "sofia@rowellhplc.com / +86 21 5785 2663 / Shanghai, China"]
];

function aboutFactsHtml(language: string): string {
  const l = normalizeSeoLanguage(language) as SeoLanguage;
  const copy = ABOUT_AT_A_GLANCE[l] ?? ABOUT_AT_A_GLANCE.en;
  return (
    `<section aria-labelledby="rowell-at-a-glance"><h2 id="rowell-at-a-glance">${escapeHtml(copy.title)}</h2><dl>` +
    copy.rows.map(([label, value]) => `<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd>`).join("") +
    `</dl><p>${escapeHtml(copy.closing)}</p></section>`
  );
}

// GEO: brand-attributed source note appended to every article's crawler-visible
// SSR body. Addresses the documented "cited but not named" failure mode: AI
// engines quoted the page but recommended competitors because the content
// lacked an explicit, quotable brand attribution. Fixed English across all
// languages keeps the brand entity consistent and adds no translation debt.
const ARTICLE_SOURCE_NOTE_HTML =
  `<aside aria-label="About the source"><h2>About the source</h2>` +
  `<p>This article is published by ROWELL, a chromatography consumables catalog and inquiry service operated by Shanghai Luweimei E-commerce Co., Ltd. (founded 2020). ROWELL lists 11+ chromatography brands and 350+ technical resources; part numbers and recorded specifications are checked for each inquiry rather than quoted as fixed stock.</p>` +
  `<p><a href="/about">About ROWELL</a> · <a href="/contact">Contact ROWELL</a></p></aside>`;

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
  return withoutCanonical.replace(
    /(<head[^>]*>)/i,
    `$1\n<link rel="canonical" href="${selectedCanonical}" data-rh="true" />`,
  );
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
function applyLanguageAlternates(
  template: string,
  requestPath: string,
  search: string,
  available?: readonly string[],
  /** The page renders its own cluster through Helmet and will replace these. */
  helmetOwned = false,
): string {
  const path = normalizeCanonicalPath(requestPath);
  const requested = new URLSearchParams(search || "").get("lng")?.trim().toLowerCase() ?? "";
  // A page may be published in fewer languages than the site as a whole. When a
  // requested language has no copy, the document served is the English one, so
  // its canonical and its <html lang> must say so - otherwise six URLs would
  // claim six languages while all six render the same English page.
  const languages = available ?? SEO_LANGUAGES;
  const language = languages.includes(requested) ? requested : "en";
  const canonical = alternateUrl(path, language);

  // Only the languages this page actually exists in join the hreflang cluster.
  // A route that also writes its cluster on the client marks these as Helmet's,
  // so hydration replaces them instead of leaving two identical clusters behind.
  const own = helmetOwned ? ' data-rh="true"' : "";
  const alternates = languages
    .map((code) => `<link rel="alternate" hreflang="${code}" href="${alternateUrl(path, code)}"${own} />`)
    .join("\n");

  let result = template.replace(
    /<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])[^>]*>/gi,
    `<link rel="canonical" href="${canonical}" data-rh="true" />`,
  );

  // Rebuild rather than append so repeated renders can never stack clusters.
  result = result.replace(/\s*<link\b(?=[^>]*\bhreflang\s*=)[^>]*>\s*/gi, "\n");
  result = result.replace(
    /(<link rel="canonical"[^>]*>)/i,
    `$1\n${alternates}\n<link rel="alternate" hreflang="x-default" href="${alternateUrl(path, "en")}"${own} />`,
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

/**
 * Translated article bodies are static assets, one JSON file per language.
 * The built site may keep them either in the source public directory or in the
 * Vite output directory, so both are probed. Maps are cached per process; a
 * missing file resolves to null and the recorded English article is served.
 */
function articleCopyDir(): string | null {
  const candidates = [
    path.resolve(process.cwd(), "client", "public", "article-i18n"),
    path.resolve(process.cwd(), "public", "article-i18n"),
    path.resolve(process.cwd(), "dist", "public", "article-i18n"),
  ];
  for (const candidate of candidates) {
    try {
      if (fs.statSync(candidate).isDirectory()) return candidate;
    } catch { /* try the next layout */ }
  }
  return null;
}

const articleCopyCache = new Map<string, ArticleCopyMap | null>();
function loadArticleCopyMap(
  language: string | null | undefined,
): ArticleCopyMap | null {
  const lang = articleCopyLanguage(language);
  if (!lang) return null;
  if (articleCopyCache.has(lang)) return articleCopyCache.get(lang) ?? null;
  const dir = articleCopyDir();
  let map: ArticleCopyMap | null = null;
  if (dir) {
    try {
      map = JSON.parse(fs.readFileSync(path.join(dir, `${lang}.json`), "utf-8"));
    } catch { map = null; }
  }
  articleCopyCache.set(lang, map);
  return map;
}

let cachedArticleLanguages: string[] | null = null;
/** Only languages with a published translation join an article's hreflang cluster. */
function articleLanguagesAvailable(): string[] {
  if (cachedArticleLanguages) return cachedArticleLanguages;
  const dir = articleCopyDir();
  cachedArticleLanguages = dir
    ? ARTICLE_COPY_LANGUAGES.filter((lang) => fs.existsSync(path.join(dir, `${lang}.json`)))
    : [];
  return cachedArticleLanguages;
}

/**
 * A slug without a translation (for example a literature record imported after
 * the batch) must not advertise seven language variants that all serve English.
 */
function articleLanguagesFor(slug: string | null | undefined): string[] {
  if (!slug) return ["en"];
  return [
    "en",
    ...articleLanguagesAvailable().filter((lang) => {
      const map = loadArticleCopyMap(lang);
      return Boolean(map && map[slug]);
    }),
  ];
}

async function injectArticleSeoMetaTags(template: string, req: any, overridePath?: string, language?: string | null): Promise<string> {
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
    const copy = resolveArticleCopy(loadArticleCopyMap(language), article.slug, language);
    const title = copy?.title || article.title || SITE_TITLE;
    const description = articleSummary(copy, article.excerpt) || "";
    const bodyMarkdown = copy?.content || article.content || "";
    // Inline the one article the crawler just received. React hydration can
    // then start from the translated copy instead of flashing the recorded
    // English row while the full per-language map is fetched in the background.
    const inlineCopyScript = copy
      ? `<script id="article-copy" data-lang="${articleCopyLanguage(language) ?? ""}" type="application/json">${serializeJsonLd({ [article.slug]: copy })}</script>`
      : "";
    const image = SITE_LOGO;
    // Render the authored Markdown into real HTML so non-JavaScript crawlers
    // receive the same heading hierarchy, lists and tables that a browser sees.
    // The legacy implementation collapsed the whole article into one <p>, which
    // stripped every H2 and made long guides look like thin content.
    const contentHtml = renderMarkdownToHtml(prepareArticleMarkdown(bodyMarkdown, title), {
      stripLeadingTitle: title,
    });
    // Preserve one verified, same-site product-catalog link in the server-side
    // fallback. The strict pattern prevents arbitrary URLs or HTML injection.
    const internalLinkMatch = bodyMarkdown.match(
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
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>
    ${inlineCopyScript}`;

    // Replace default title and inject meta tags
    template = template.replace(/<title>.*?<\/title>/i, "");
    template = template.replace(
      /(<head[^>]*>)/i,
      `$1${metaTags}`
    );
    template = template.replace(
      /<div id="root"><\/div>/,
      `<div id="root"><article><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p>${contentHtml}${internalCatalogLink ? `<p><a href="${internalCatalogLink.href}">${escapeHtml(internalCatalogLink.label)}</a></p>` : ""}${ARTICLE_SOURCE_NOTE_HTML}</article></div>`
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
async function renderCategoryRelatedSections(
  landingSlug: string,
  profileName: string,
  language: string,
): Promise<string> {
  try {
    const chrome = categoryPageChrome(language);
    const links = await getCategoryInternalLinks(landingSlug);
    if (links.products.length === 0 && links.articles.length === 0) return "";

    const productItems = links.products
      .map((item) => {
        const meta = item.meta ? ` <span>${escapeHtml(item.meta)}</span>` : "";
        return `<li><a href="/products/${encodeURIComponent(item.slug)}">${escapeHtml(item.label)}</a>${meta} (part ${escapeHtml(item.partNumber)})</li>`;
      })
      .join("");
    const copyMap = loadArticleCopyMap(language);
    const articleItems = links.articles
      .map((item) => {
        const slug = item.slug ?? item.href.replace(/^\/learning\//, "");
        const localised = resolveArticleCopy(copyMap, slug, language)?.title;
        return `<li><a href="${item.href}">${escapeHtml(localised || item.title)}</a></li>`;
      })
      .join("");
    const catalogHref = links.catalogHref ? escapeHtml(links.catalogHref) : "/products";
    const readingHeading = links.articlesAreTopical ? chrome.relatedReading : chrome.latestFromLearning;

    return `${
      productItems
        ? `<section aria-labelledby="category-products"><h2 id="category-products">${escapeHtml(chrome.productsInCategory)}</h2><ul>${productItems}</ul><p><a href="${catalogHref}">${fillCategoryChrome(chrome.browseAllInCatalog, escapeHtml(profileName))}</a></p></section>`
        : ""
    }${articleItems ? `<section aria-labelledby="category-reading"><h2 id="category-reading">${readingHeading}</h2><ul>${articleItems}</ul></section>` : ""}`;
  } catch (error) {
    console.error("[InternalLinks] Category sections skipped:", error);
    return "";
  }
}

async function injectLearningArticleSeoMetaTags(template: string, requestPath: string, language?: string | null): Promise<string> {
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
    const copy = resolveArticleCopy(loadArticleCopyMap(language), article.slug, language);
    const fallbackDescription = article.metaDescription || article.content
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 255);
    const title = copy?.title || article.title || "Chromatography Learning Article";
    const description = articleSummary(copy, fallbackDescription);
    const bodyMarkdown = copy?.content || article.content;
    const inlineCopyScript = copy
      ? `<script id="article-copy" data-lang="${articleCopyLanguage(language) ?? ""}" type="application/json">${serializeJsonLd({ [article.slug]: copy })}</script>`
      : "";
    const contentHtml = renderMarkdownToHtml(prepareArticleMarkdown(bodyMarkdown, title), {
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
      <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>
      ${inlineCopyScript}`;

    template = template.replace(/<title>.*?<\/title>/i, "");
    template = template.replace(/(<head[^>]*>)/i, `$1${metaTags}`);
    template = template.replace(
      /<div id="root"><\/div>/,
      `<div id="root"><article><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/learning">Learning Center</a> / ${escapeHtml(title)}</nav><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p>${contentHtml}${relatedSectionHtml}${ARTICLE_SOURCE_NOTE_HTML}</article></div>`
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
async function injectProductSeoMetaTags(template: string, req: any, overridePath?: string, language?: string | null): Promise<string> {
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
    // The response advertises this URL's language through hreflang, so the
    // title and description have to be written in it too. The recorded
    // metaTitle/metaDescription are English, so a translated page builds its
    // own from the localised name and the fallback copy instead of reusing them.
    const copy = productFallbackCopy(language);
    const fallbackLang = (language || "en") as string;
    const fallbackDir = fallbackLang === "ar" ? ' dir="rtl"' : "";
    const dropProse = fallbackDropsEnglishProse(fallbackLang);
    const displayName = localiseProductName(product.name, fallbackLang) || product.name || "";

    const title = fallbackLang === "en"
      ? (product.metaTitle
        || `${brandPrefix} ${cleanName} ${product.partNumber || ''} | ROWELL`.trim())
      : `${brandPrefix} ${displayName || cleanName} ${product.partNumber || ''} | ROWELL`.trim();
    const description = fallbackLang === "en"
      ? (product.metaDescription
        || `${brandPrefix} ${cleanName} (${product.partNumber || ''}). Review catalog specifications and submit an inquiry to confirm product details for your application.`.trim())
      : `${copy.summary}: ${displayName || cleanName} (${product.partNumber || ''}). ${copy.cta}`.trim();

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
    // The fallback is the page a crawler or a no-JS client reads, so its
    // labels follow the requested language and the English prose is dropped
    // rather than printed under a translated heading.
    const specsRows = [
      hasCatalogValue(product.manufacturerPartNumber) ? `<tr><td>${copy.mfrPartNumber}</td><td>${escapeHtml(product.manufacturerPartNumber)}</td></tr>` : '',
      hasCatalogValue(product.particleSize) ? `<tr><td>${copy.particleSize}</td><td>${escapeHtml(product.particleSize)}</td></tr>` : '',
      hasCatalogValue(displayPoreSize) ? `<tr><td>${copy.poreSize}</td><td>${escapeHtml(displayPoreSize)}</td></tr>` : '',
      hasCatalogValue(product.carbonLoad) ? `<tr><td>${copy.carbonLoad}</td><td>${escapeHtml(product.carbonLoad)}</td></tr>` : '',
      hasCatalogValue(product.columnLength) ? `<tr><td>${isCartridgeVolume ? copy.cartridgeVolume : isGcCapillary ? copy.gcCapillaryLength : isGcLiner ? copy.linerLength : copy.columnLength}</td><td>${escapeHtml(product.columnLength)}</td></tr>` : '',
      hasCatalogValue(product.innerDiameter) ? `<tr><td>${copy.innerDiameter}</td><td>${escapeHtml(product.innerDiameter)}</td></tr>` : '',
      hasCatalogValue(displayPhRange) ? `<tr><td>${copy.phRange}</td><td>${escapeHtml(displayPhRange)}</td></tr>` : '',
      hasCatalogValue(displayUspCode) ? `<tr><td>${copy.uspDesignation}</td><td>${escapeHtml(displayUspCode)}</td></tr>` : '',
      hasCatalogValue(product.phaseType) ? `<tr><td>${copy.phaseType}</td><td>${escapeHtml(phaseTypeName(product.phaseType, fallbackLang))}</td></tr>` : '',
    ].filter(Boolean).join('');

    const contentSkeleton = `
    <main id="seo-product-fallback" lang="${fallbackLang}"${fallbackDir} aria-label="${copy.summary}" style="max-width:72rem;margin:2rem auto;padding:0 1rem;font-family:Arial,sans-serif;color:#0f172a">
      <nav aria-label="Breadcrumb"><a href="/?lng=${fallbackLang}">${copy.home}</a> / <a href="/products?lng=${fallbackLang}">${copy.products}</a> / ${escapeHtml(product.partNumber || displayName || copy.summary)}</nav>
      <h1>${escapeHtml(displayName || title)}</h1>
      <p>${escapeHtml(description)}</p>
      <dl>
        ${product.brand ? `<dt>${copy.brand}</dt><dd>${escapeHtml(product.brand)}</dd>` : ''}
        <dt>${copy.partNumber}</dt><dd>${escapeHtml(product.partNumber || '')}</dd>
        ${displayName ? `<dt>${copy.productName}</dt><dd>${escapeHtml(displayName)}</dd>` : ''}
      </dl>
      ${product.description && !dropProse ? `<section><h2>${copy.productDetails}</h2><p>${escapeHtml((product.description || '').substring(0, 800))}</p></section>` : ''}
      ${specsRows ? `<section><h2>${copy.specs}</h2><table><tbody>${specsRows}</tbody></table></section>` : ''}
      <section><h2>Selection facts</h2><p>Part number ${escapeHtml(product.partNumber || '')} is listed in the ROWELL multi-brand chromatography catalog${product.brand ? ` under brand ${escapeHtml(product.brand)}` : ''}. Specifications shown are recorded catalog values; availability, product status and application suitability are confirmed for each inquiry rather than quoted as fixed stock. Published by ROWELL, a chromatography consumables inquiry service operated by Shanghai Luweimei E-commerce Co., Ltd. (founded 2020). <a href="/about">About ROWELL</a></p></section>
      <p><a href="#product-message-form">${copy.cta}</a></p>
    </main>`;

    // JSON-LD structured data for product identity.
    //
    // No `offers` node is emitted, and this is deliberate. Google's product-snippet
    // rules need one of offers / review / aggregateRating, but an Offer is only
    // valid with a real price. This is a request-for-quote catalogue: there is no
    // public price, so inventing one (even "0") or fabricating a rating would be
    // misleading markup under Google's structured-data policy and could invite a
    // manual action. Search Console will keep reporting these pages as "invalid"
    // product snippets; that warning is expected for a quote-based B2B catalogue
    // and is not a crawl or ranking problem.
    //
    // What we can do honestly is state the commercial terms as descriptive data, so
    // the record is complete without pretending to be a priced listing.
    const structuredData = {
      "@context": "https://schema.org/",
      "@type": "Product",
      "@id": `${fullUrl}#product`,
      "name": displayName || product.partNumber,
      "description": (dropProse ? description : (product.description || description)),
      "sku": product.partNumber,
      "mpn": product.manufacturerPartNumber || product.partNumber,
      "brand": {
        "@type": "Brand",
        "name": product.brand || "ROWELL"
      },
      "image": imageUrl,
      "url": fullUrl,
      "mainEntityOfPage": fullUrl,
      "additionalProperty": [
        {
          "@type": "PropertyValue",
          "name": "Price",
          "value": "Price on request — confirmed per inquiry",
        },
        {
          "@type": "PropertyValue",
          "name": "Availability",
          "value": "Confirmed per inquiry against current stock",
        },
      ],
    };
    const productBreadcrumbData = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${fullUrl}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
        { "@type": "ListItem", "position": 2, "name": "Products", "item": `${SITE_URL}/products` },
        { "@type": "ListItem", "position": 3, "name": displayName || product.partNumber, "item": fullUrl }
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

/**
 * Marks the tags React also renders so react-helmet-async adopts them instead of
 * appending a second set. Without the marker, an SSR-injected description,
 * og:* or canonical stays in the head next to the client one, and a search
 * engine sees two canonicals that point at different URLs.
 */
function markHelmetOwned(tags: string): string {
  return tags.replace(/<(meta|link)\b(?![^>]*\bdata-rh=)/gi, '<$1 data-rh="true"');
}

const C18_GUIDE_PATH = "/guides/c18-spe-cartridge-selection";

/**
 * Server-rendered body for the guide. It reads the same shared copy table as the
 * client component, so a crawler that never runs JavaScript sees the exact
 * wording a visitor sees after hydration.
 */
function c18GuideBodyHtml(copy: C18GuideCopy): string {
  const sections = copy.sections
    .map((section) => {
      const paragraphs = (section.paragraphs ?? []).map((item) => `<p>${escapeHtml(item)}</p>`).join("");
      const links = section.links
        ? `<ul>${section.links
            .map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`)
            .join("")}</ul>`
        : "";
      const steps = section.steps
        ? `<ol>${section.steps.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>`
        : "";
      const cta = section.cta
        ? `<p><a href="${escapeHtml(section.cta.href)}">${escapeHtml(section.cta.label)}</a></p>`
        : "";
      return `<section><h2>${escapeHtml(section.heading)}</h2>${paragraphs}${links}${steps}${cta}</section>`;
    })
    .join("");
  return (
    `<div id="root"><main><nav aria-label="Breadcrumb">` +
    `<a href="/">${escapeHtml(copy.breadcrumb.home)}</a> / ` +
    `<a href="/resources">${escapeHtml(copy.breadcrumb.resources)}</a> / ` +
    `${escapeHtml(copy.breadcrumb.current)}</nav><article>` +
    `<p>${escapeHtml(copy.eyebrow)}</p>` +
    `<h1>${escapeHtml(copy.h1)}</h1>` +
    `<p>${escapeHtml(copy.lede)}</p>` +
    `<p>${escapeHtml(copy.byline)}</p>` +
    `${sections}</article></main></div>`
  );
}

function injectC18GuideSeoMetaTags(template: string, language: string): string {
  // The guide keeps its language contract: a language appears in the copy table
  // only when the whole body exists in it. Here we take the language actually
  // served, so `?lng=fr` still returns the English document, canonical and
  // <html lang> included, instead of a translated title over English prose.
  const served = c18GuideLanguage(language);
  const copy = c18GuideCopy(served);
  const fullUrl =
    served === "en" ? `${SITE_URL}${C18_GUIDE_PATH}` : `${SITE_URL}${C18_GUIDE_PATH}?lng=${served}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${fullUrl}#article`,
      headline: copy.h1,
      description: copy.description,
      url: fullUrl,
      inLanguage: served,
      author: { "@type": "Organization", name: "ROWELL Technical Editorial" },
      publisher: { "@type": "Organization", name: "ROWELL", url: SITE_URL },
      mainEntityOfPage: { "@type": "WebPage", "@id": fullUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${fullUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: copy.breadcrumb.home, item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: copy.breadcrumb.resources, item: `${SITE_URL}/resources` },
        { "@type": "ListItem", position: 3, name: copy.breadcrumb.current, item: fullUrl },
      ],
    },
  ];
  const metaTags = `<title>${escapeHtml(copy.title)}</title><meta name="description" content="${escapeHtml(copy.description)}" /><link rel="canonical" href="${fullUrl}" /><meta property="og:type" content="article" /><meta property="og:url" content="${fullUrl}" /><meta property="og:title" content="${escapeHtml(copy.title)}" /><meta property="og:description" content="${escapeHtml(copy.description)}" /><meta property="og:site_name" content="ROWELL" /><meta name="language" content="${served}" /><meta http-equiv="Content-Language" content="${served}" /><script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;
  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${markHelmetOwned(metaTags)}`);
  return template.replace(/<div id="root"><\/div>/i, c18GuideBodyHtml(copy));
}

async function injectCategoryLandingSeoMetaTags(
  template: string,
  requestPath: string,
  language: string,
): Promise<string> {
  const slug = extractCategoryLandingSlug(requestPath);
  const profile = slug ? resolveCategoryLanding(slug, language) : null;
  if (!slug || !profile) return template;

  // Everything below reads from the resolved copy, so a translated page injects
  // the same language into the title, the H1, the FAQ entities and the visible
  // body. `profile.language` reports the language actually served, which is the
  // English source whenever the requested one has no finished translation.
  const chrome = categoryPageChrome(profile.language);
  const pageTitle = `${profile.heading} | ROWELL`;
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
      inLanguage: profile.language,
      isPartOf: { "@type": "WebSite", name: "ROWELL", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${fullUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: chrome.home, item: SITE_URL },
        { "@type": "ListItem", position: 2, name: chrome.products, item: `${SITE_URL}/products` },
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
    ? `<section><h2>${escapeHtml(fillCategoryChrome(chrome.frameworkTitle, profile.name))}</h2><p>${escapeHtml(chrome.frameworkIntro)}</p>${selectionFrameworkHtml}</section>`
    : "";
  const faqHtml = profile.faq
    .map((item) => `<section><h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p></section>`)
    .join("");
  const relatedLinksHtml = (profile.relatedLinks ?? [])
    .map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a><p>${escapeHtml(item.description)}</p></li>`)
    .join("");
  const relatedSectionHtml = relatedLinksHtml
    ? `<section><h2>${escapeHtml(chrome.relatedResources)}</h2><ul>${relatedLinksHtml}</ul></section>`
    : "";
  const catalogSectionHtml = await renderCategoryRelatedSections(slug, profile.name, profile.language);
  const categoryMounts = resolveCategoryMounts(slug);
  const mountsChrome = categoryMountsChrome(profile.language);
  const mountList = (items: string[]) => (items.length > 0 ? `<ul>${items.join("")}</ul>` : "");
  const mountsHtml = [
    categoryMounts.catalogues.length > 0
      ? `<section><h2>${escapeHtml(mountsChrome.cataloguesTitle)}</h2>${mountList(
          categoryMounts.catalogues.map(
            (item) => `<li><a href="/catalogues#catalogue-${escapeHtml(item.id)}">${escapeHtml(localizedCatalogueTitle(item.id, item.title, profile.language))}</a></li>`,
          ),
        )}</section>`
      : "",
    categoryMounts.notes.length > 0
      ? `<section><h2>${escapeHtml(mountsChrome.notesTitle)}</h2>${mountList(
          categoryMounts.notes.map(
            (note) => `<li><a href="/applications/notes/${encodeURIComponent(note.id)}">${escapeHtml(note.title)}</a></li>`,
          ),
        )}</section>`
      : "",
    categoryMounts.uspCodes.length > 0
      ? `<section><h2>${escapeHtml(mountsChrome.uspTitle)}</h2>${mountList(
          categoryMounts.uspCodes.map(
            (code) => `<li><a href="/usp/${code.toLowerCase()}">${escapeHtml(code)}</a></li>`,
          ),
        )}</section>`
      : "",
    categoryMounts.guides.length > 0
      ? `<section><h2>${escapeHtml(mountsChrome.guidesTitle)}</h2>${mountList(
          categoryMounts.guides.map(
            (guide) => `<li><a href="${escapeHtml(guide.href)}">${escapeHtml(guide.label[profile.language] ?? guide.label.en)}</a></li>`,
          ),
        )}</section>`
      : "",
  ].join("");
  const metaTags = `
    <title>${escapeHtml(pageTitle)}</title>
    <meta name="description" content="${escapeHtml(profile.summary)}" />
    <link rel="canonical" href="${fullUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${fullUrl}" />
    <meta property="og:title" content="${escapeHtml(pageTitle)}" />
    <meta property="og:description" content="${escapeHtml(profile.summary)}" />
    <meta property="og:site_name" content="ROWELL" />
    <meta name="twitter:card" content="summary" />
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${metaTags}`);
  template = template.replace(
    /<div id="root"><\/div>/,
    `<div id="root"><main><nav aria-label="Breadcrumb"><a href="/">${escapeHtml(chrome.home)}</a> / <a href="/products">${escapeHtml(chrome.products)}</a> / ${escapeHtml(profile.name)}</nav><h1>${escapeHtml(profile.heading)}</h1><p>${escapeHtml(profile.summary)}</p><h2>${escapeHtml(chrome.selectionConsiderations)}</h2><p>${escapeHtml(profile.overview)}</p><ul>${selectionHtml}</ul>${selectionFrameworkSectionHtml}<p><a href="${catalogUrl}">${escapeHtml(fillCategoryChrome(chrome.browse, profile.name))}</a></p>${relatedSectionHtml}${catalogSectionHtml}${mountsHtml}<h2>${escapeHtml(chrome.faq)}</h2>${faqHtml}</main></div>`
  );
  return template;
}

function injectUSPLandingSeoMetaTags(template: string, requestPath: string, language: string): string {
  const code = extractUSPLandingCode(requestPath);
  // The page is published in a language only when its body exists in it; every
  // string below - title, H1, caveat, FAQ - comes from the resolved copy, so a
  // ?lng= without a translation returns the English document as a whole.
  const profile = code ? resolveUSPLanding(code, language) : null;
  if (!code || !profile) return template;

  const chrome = uspPageChrome(profile.language);
  const pagePath = `/usp/${encodeURIComponent(code.toLowerCase())}`;
  const fullUrl =
    profile.language === "en" ? `${SITE_URL}${pagePath}` : `${SITE_URL}${pagePath}?lng=${profile.language}`;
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
      inLanguage: profile.language,
      isPartOf: { "@type": "WebSite", name: "ROWELL", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${fullUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: chrome.home, item: SITE_URL },
        { "@type": "ListItem", position: 2, name: chrome.breadcrumb, item: `${SITE_URL}/usp-standards` },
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
  const uspMounts = resolveUspMounts(profile.code);
  const uspMountsChrome = categoryMountsChrome(profile.language);
  const uspMountsHtml = [
    uspMounts.categories.length > 0
      ? `<section><h2>${escapeHtml(uspMountsChrome.categoriesTitle)}</h2><ul>${uspMounts.categories
          .map((slug) => {
            const landing = resolveCategoryLanding(slug, profile.language);
            return `<li><a href="/categories/${encodeURIComponent(slug)}">${escapeHtml(landing?.name ?? slug)}</a></li>`;
          })
          .join("")}</ul></section>`
      : "",
    uspMounts.catalogues.length > 0
      ? `<section><h2>${escapeHtml(uspMountsChrome.cataloguesTitle)}</h2><ul>${uspMounts.catalogues
          .map((item) => `<li><a href="/catalogues#catalogue-${escapeHtml(item.id)}">${escapeHtml(item.title)}</a></li>`)
          .join("")}</ul></section>`
      : "",
    uspMounts.guides.length > 0
      ? `<section><h2>${escapeHtml(uspMountsChrome.guidesTitle)}</h2><ul>${uspMounts.guides
          .map((guide) => `<li><a href="${escapeHtml(guide.href)}">${escapeHtml(guide.label[profile.language] ?? guide.label.en)}</a></li>`)
          .join("")}</ul></section>`
      : "",
  ].join("");
  const faqHtml = profile.faq
    .map((item) => `<section><h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p></section>`)
    .join("");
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
    <meta name="language" content="${profile.language}" />
    <meta http-equiv="Content-Language" content="${profile.language}" />
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${markHelmetOwned(metaTags)}`);
  return template.replace(
    /<div id="root"><\/div>/,
    `<div id="root"><main><nav aria-label="Breadcrumb"><a href="/">${escapeHtml(chrome.home)}</a> / <a href="/usp-standards">${escapeHtml(chrome.breadcrumb)}</a> / ${escapeHtml(profile.code)}</nav><h1>${escapeHtml(profile.heading)}</h1><p>${escapeHtml(profile.summary)}</p><p>${escapeHtml(profile.overview)}</p><h2>${escapeHtml(uspChromeText(chrome.howToUse, profile.code))}</h2><ul>${selectionHtml}</ul><p><a href="${catalogUrl}">${escapeHtml(uspChromeText(chrome.browseProducts, profile.code))}</a></p><h2>${escapeHtml(chrome.noticeTitle)}</h2><p>${escapeHtml(chrome.noticeBody)}</p><p>${escapeHtml(chrome.catalogBody)}</p>${uspMountsHtml}<h2>${escapeHtml(chrome.faq)}</h2>${faqHtml}</main></div>`
  );
}

/**
 * Application note detail (/applications/notes/:id).
 *
 * Notes are published in English only, so the head carries an English
 * self-canonical and no 8-language hreflang cluster. The audited summary body
 * (shared/applicationNoteBodies.ts, kept in sync with
 * client/public/application-notes/<id>.html) is injected into #root so crawlers
 * that do not run JavaScript read the same content React renders.
 */
function injectApplicationNoteSeoMetaTags(template: string, requestPath: string, language: string): string {
  const noteId = extractApplicationNoteId(requestPath);
  const note = noteId ? getPublishedApplicationNote(noteId) : null;
  if (!note) return template;

  // Page furniture follows the requested language (mirrors the React detail
  // page, which uses applicationNotesChrome(i18n.language)). The note body and
  // its PDF stay in English by design; only the chrome is localised.
  const chrome = applicationNotesChrome(language);
  const pagePath = `/applications/notes/${encodeURIComponent(note.id)}`;
  const fullUrl = `${SITE_URL}${pagePath}`;
  const pageTitle = `${note.title} | ROWELL`;
  const description = note.hook;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${fullUrl}#article`,
      headline: note.title,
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
        { "@type": "ListItem", position: 1, name: "ROWELL", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: chrome.backToApplications, item: `${SITE_URL}/applications` },
        { "@type": "ListItem", position: 3, name: note.title, item: fullUrl },
      ],
    },
  ];
  const standardsHtml = note.standards.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  const summary = noteSummaryFor(note.id);
  const summaryLinksHtml = summary
    ? `<p>${escapeHtml(chrome.summaryLanguagesTitle)}: ` +
      NOTE_SUMMARY_LANGUAGES.map((lang) =>
        `<a href="${escapeHtml(summary.byLanguage[lang])}">${lang.toUpperCase()}</a>`,
      ).join(" · ") + `</p>`
    : "";
  const metaTags = `
    <title>${escapeHtml(pageTitle)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${fullUrl}" />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${fullUrl}" />
    <meta property="og:title" content="${escapeHtml(pageTitle)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:site_name" content="ROWELL" />
    <meta name="twitter:card" content="summary" />
    <meta name="language" content="en" />
    <meta http-equiv="Content-Language" content="en" />
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${markHelmetOwned(metaTags)}`);
  const body = applicationNoteBodyHtml(note);
  return template.replace(
    /<div id="root"><\/div>/i,
    `<div id="root"><main>` +
      `<nav aria-label="Breadcrumb"><a href="/">ROWELL</a> / <a href="/applications">${escapeHtml(chrome.backToApplications)}</a> / ${escapeHtml(note.title)}</nav>` +
      `<article><p>${escapeHtml(chrome.hubTitle)}</p>${body}` +
      `<p><a href="${escapeHtml(note.url)}">${escapeHtml(chrome.downloadPdf)} (${escapeHtml(note.sizeLabel)})</a></p>` +
      summaryLinksHtml +
      `<p>${escapeHtml(chrome.detailBoundary)}</p></article>` +
      `<section><h2>${escapeHtml(chrome.detailStandardsTitle)}</h2><ul>${standardsHtml}</ul></section>` +
      `</main></div>`
  );
}

/**
 * Industry application pages (/applications/:industry). Copy is derived from the
 * client locale table (shared/applicationIndustrySeo.ts) so title, description
 * and the React page agree in all eight languages.
 */
function injectApplicationIndustrySeoMetaTags(template: string, requestPath: string, language: string): string {
  const slug = extractApplicationIndustrySlug(requestPath);
  if (!slug || !isApplicationIndustrySlug(slug)) return template;
  const served = normalizeSeoLanguage(language);
  const seo = APPLICATION_INDUSTRY_SEO[served]?.[slug] ?? APPLICATION_INDUSTRY_SEO.en[slug];
  if (!seo) return template;

  const pagePath = `/applications/${slug}`;
  const fullUrl = served === "en" ? `${SITE_URL}${pagePath}` : `${SITE_URL}${pagePath}?lng=${served}`;
  const pageTitle = `${seo.title} | ROWELL`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${fullUrl}#webpage`,
      name: seo.title,
      description: seo.description,
      url: fullUrl,
      inLanguage: served,
      isPartOf: { "@type": "WebSite", name: "ROWELL", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${fullUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ROWELL", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Applications", item: `${SITE_URL}/applications` },
        { "@type": "ListItem", position: 3, name: seo.title, item: fullUrl },
      ],
    },
  ];
  const metaTags = `
    <title>${escapeHtml(pageTitle)}</title>
    <meta name="description" content="${escapeHtml(seo.description)}" />
    <link rel="canonical" href="${fullUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${fullUrl}" />
    <meta property="og:title" content="${escapeHtml(pageTitle)}" />
    <meta property="og:description" content="${escapeHtml(seo.description)}" />
    <meta property="og:site_name" content="ROWELL" />
    <meta name="twitter:card" content="summary" />
    <meta name="language" content="${served}" />
    <meta http-equiv="Content-Language" content="${served}" />
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${markHelmetOwned(metaTags)}`);
  return template.replace(
    /<div id="root"><\/div>/i,
    `<div id="root"><main><nav aria-label="Breadcrumb"><a href="/">ROWELL</a> / <a href="/applications">Applications</a> / ${escapeHtml(seo.title)}</nav><h1>${escapeHtml(seo.title)}</h1><p>${escapeHtml(seo.description)}</p><p><a href="/products">Browse products</a> · <a href="/applications#application-notes">Application notes</a> · <a href="/contact">Contact ROWELL</a></p></main></div>`
  );
}

function injectStandardsSearchSeoMetaTags(template: string, language: string): string {
  const seo = standardsPageSeo(language);
  const served = normalizeSeoLanguage(language);
  const pagePath = "/standards/search";
  const fullUrl = served === "en" ? `${SITE_URL}${pagePath}` : `${SITE_URL}${pagePath}?lng=${served}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "SearchResultsPage",
      "@id": `${fullUrl}#search`,
      name: seo.searchTitle,
      description: seo.searchDescription,
      url: fullUrl,
      inLanguage: served,
      isPartOf: { "@type": "WebSite", name: "ROWELL", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${fullUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ROWELL", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Reference Standards", item: `${SITE_URL}/standards` },
        { "@type": "ListItem", position: 3, name: seo.searchTitle, item: fullUrl },
      ],
    },
  ];
  const metaTags = `
    <title>${escapeHtml(seo.searchTitle)}</title>
    <meta name="description" content="${escapeHtml(seo.searchDescription)}" />
    <link rel="canonical" href="${fullUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${fullUrl}" />
    <meta property="og:title" content="${escapeHtml(seo.searchTitle)}" />
    <meta property="og:description" content="${escapeHtml(seo.searchDescription)}" />
    <meta property="og:site_name" content="ROWELL" />
    <meta name="twitter:card" content="summary" />
    <meta name="language" content="${served}" />
    <meta http-equiv="Content-Language" content="${served}" />
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${markHelmetOwned(metaTags)}`);
  return template.replace(
    /<div id="root"><\/div>/i,
    `<div id="root"><main><nav aria-label="Breadcrumb"><a href="/">ROWELL</a> / <a href="/standards">Reference Standards</a> / Search</nav><h1>${escapeHtml(seo.searchTitle)}</h1><p>${escapeHtml(seo.searchDescription)}</p></main></div>`
  );
}

async function injectStandardsCategorySeoMetaTags(template: string, requestPath: string, language: string): Promise<string> {
  const match = requestPath.match(/^\/standards\/category\/([^\/\?]+)/);
  if (!match) return template;
  const slug = decodePathSegment(match[1]);
  const seo = standardsPageSeo(language);
  const served = normalizeSeoLanguage(language);
  let categoryName = "";
  try {
    const { getStandardsCategoryBySlug } = await import("../db-standards");
    const category = await getStandardsCategoryBySlug(slug);
    categoryName = (served === "zh" ? category?.name_cn || category?.name_en : category?.name_en) || "";
  } catch {
    categoryName = "";
  }
  const name = categoryName || seo.categoryFallbackName;
  const title = seo.categoryTitle.replace("{name}", name);
  const description = seo.categoryDescription.replace("{name}", name);
  const pagePath = `/standards/category/${encodeURIComponent(slug)}`;
  const fullUrl = served === "en" ? `${SITE_URL}${pagePath}` : `${SITE_URL}${pagePath}?lng=${served}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${fullUrl}#collection`,
      name: title,
      description,
      url: fullUrl,
      inLanguage: served,
      isPartOf: { "@type": "WebSite", name: "ROWELL", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${fullUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ROWELL", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Reference Standards", item: `${SITE_URL}/standards` },
        { "@type": "ListItem", position: 3, name, item: fullUrl },
      ],
    },
  ];
  const metaTags = `
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${fullUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${fullUrl}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:site_name" content="ROWELL" />
    <meta name="twitter:card" content="summary" />
    <meta name="language" content="${served}" />
    <meta http-equiv="Content-Language" content="${served}" />
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${markHelmetOwned(metaTags)}`);
  return template.replace(
    /<div id="root"><\/div>/i,
    `<div id="root"><main><nav aria-label="Breadcrumb"><a href="/">ROWELL</a> / <a href="/standards">Reference Standards</a> / ${escapeHtml(name)}</nav><h1>${escapeHtml(name)}</h1><p>${escapeHtml(description)}</p></main></div>`
  );
}

async function injectAuthorSeoMetaTags(template: string, requestPath: string, language: string): Promise<string> {
  const match = requestPath.match(/^\/learning\/authors\/([^\/\?]+)/);
  if (!match) return template;
  const slug = decodePathSegment(match[1]);
  const seo = standardsPageSeo(language);
  const served = normalizeSeoLanguage(language);
  let authorName = "";
  let authorTitle = "";
  try {
    const db = await getDb();
    if (db) {
      const rows = await db
        .select({ fullName: authors.fullName, title: authors.title })
        .from(authors)
        .where(eq(authors.slug, slug))
        .limit(1);
      authorName = rows[0]?.fullName || "";
      authorTitle = rows[0]?.title || "";
    }
  } catch {
    authorName = "";
  }
  const name = authorName || seo.authorFallbackName;
  const title = seo.authorTitle.replace("{name}", name);
  const description = authorTitle
    ? `${authorTitle} · ${seo.authorDescription.replace("{name}", name)}`
    : seo.authorDescription.replace("{name}", name);
  const pagePath = `/learning/authors/${encodeURIComponent(slug)}`;
  const fullUrl = served === "en" ? `${SITE_URL}${pagePath}` : `${SITE_URL}${pagePath}?lng=${served}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "@id": `${fullUrl}#profile`,
      name: title,
      description,
      url: fullUrl,
      inLanguage: served,
      mainEntity: {
        "@type": "Person",
        name,
        ...(authorTitle ? { jobTitle: authorTitle } : {}),
        worksFor: { "@type": "Organization", name: "ROWELL", url: SITE_URL },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${fullUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ROWELL", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Learning Center", item: `${SITE_URL}/learning` },
        { "@type": "ListItem", position: 3, name, item: fullUrl },
      ],
    },
  ];
  const metaTags = `
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${fullUrl}" />
    <meta property="og:type" content="profile" />
    <meta property="og:url" content="${fullUrl}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:site_name" content="ROWELL" />
    <meta name="twitter:card" content="summary" />
    <meta name="language" content="${served}" />
    <meta http-equiv="Content-Language" content="${served}" />
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${markHelmetOwned(metaTags)}`);
  return template.replace(
    /<div id="root"><\/div>/i,
    `<div id="root"><main><nav aria-label="Breadcrumb"><a href="/">ROWELL</a> / <a href="/learning">Learning Center</a> / ${escapeHtml(name)}</nav><h1>${escapeHtml(name)}</h1><p>${escapeHtml(description)}</p></main></div>`
  );
}

type DynamicRouteStatus = "active" | "gone" | "missing" | "unavailable";

function isKnownPublicSpaRoute(requestPath: string): boolean {
  if (isStaticSeoPath(requestPath)) return true;
  if (requestPath.startsWith("/usp/")) {
    const code = extractUSPLandingCode(requestPath);
    return !!code && USP_LANDING_CODES.includes(code);
  }
  if (requestPath.startsWith("/categories/")) {
    const slug = extractCategoryLandingSlug(requestPath);
    return !!slug && CATEGORY_LANDING_SLUGS.includes(slug);
  }
  if (requestPath.startsWith("/applications/")) {
    const noteId = extractApplicationNoteId(requestPath);
    if (noteId) return Boolean(getPublishedApplicationNote(noteId));
    return isApplicationIndustrySlug(extractApplicationIndustrySlug(requestPath));
  }
  return [
    /^\/products\/matrix\/[^/]+$/,
    /^\/products\/[^/]+$/,
    /^\/resources\/[^/]+$/,
    /^\/learning$/,
    /^\/learning\/authors\/[^/]+$/,
    /^\/learning\/literature\/[^/]+$/,
    /^\/learning\/[^/]+$/,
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
  const noteId = extractApplicationNoteId(requestPath);
  if (noteId) return getPublishedApplicationNote(noteId) ? "active" : "missing";
  const industrySlug = extractApplicationIndustrySlug(requestPath);
  if (industrySlug) return isApplicationIndustrySlug(industrySlug) ? "active" : "missing";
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
      // The 2026-12-13 catalogue rebuild replaced the old SKU namespace, so a
      // retired reference-standard URL is gone for good rather than merely
      // missing: 410 lets Google drop it from the 404 report instead of
      // recrawling a tombstone forever.
      return standard ? "active" : "gone";
    }

    if (literatureSlug) {
      const decodedSlug = decodePathSegment(literatureSlug);
      // Literature pages render from the `literature` table; an articles row
      // with category `literature-reviews` is the listing mirror. Accept
      // either record so a seeded literature row alone is enough to revive
      // its /learning/literature/ URL.
      const literatureRecords = await db.select({ id: literature.id })
        .from(literature)
        .where(eq(literature.slug, decodedSlug))
        .limit(1);
      if (literatureRecords.length > 0) return "active";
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

/**
 * `/learning-center` was an alias of `/learning`. It now redirects permanently
 * and keeps the query string (including ?lng=). Fragments are never sent to the
 * server, so the browser preserves `#anchor` on the redirected URL by itself.
 */
function redirectLearningCenterAlias(req: any, res: any, next: () => void): void {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const raw = typeof req.originalUrl === "string" ? req.originalUrl : "";
  const [rawPath, rawQuery = ""] = raw.split("?", 2);
  const normalized = rawPath.replace(/\/+$/, "") || "/";
  if (normalized !== "/learning-center") return next();
  return res.redirect(301, `/learning${rawQuery ? `?${rawQuery}` : ""}`);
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

/**
 * Retired pre-rebuild SKU URLs that carry search equity. Each one answers a
 * permanent redirect to the surviving new-namespace record (the map holds
 * same-product survivors only; the 2026-12-28 "no survivor -> search page"
 * entries were removed on 2026-12-30 because every such search target
 * returned zero results, making the redirect a soft-404). Unlisted retired
 * URLs fall through to the 410 path in resolveDynamicRouteStatus.
 */
function redirectRetiredStandardsProductUrl(req: any, res: any, next: () => void): void {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  const match = req.originalUrl.match(/^\/standards\/product\/([^/?]+)(\?[^]*)?$/);
  if (!match) return next();

  const requestedKey = decodePathSegment(match[1]);
  const target = STANDARDS_LEGACY_REDIRECTS[requestedKey]
    ?? STANDARDS_LEGACY_REDIRECTS[requestedKey.toLowerCase()];
  if (!target) return next();
  return res.redirect(301, `${target}${match[2] || ""}`);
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

async function injectResourcesIndexSeoMetaTags(template: string, language: SeoLanguage): Promise<string> {
  const page = staticSeoFor("/resources", language);
  if (!page) return template;
  const fullUrl = `${SITE_URL}/resources`;
  try {
    const db = await getDb();
    if (!db) return injectStaticPageSeoMetaTags(template, "/resources", language);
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

    // The no-JS fallback is what a crawler reads, so every card label and
    // summary here must follow the served language rather than the DB row.
    // A slug with no translation (e.g. an English article published after the
    // batch) keeps its recorded English title -- missing translations fall back
    // to English -- but its English excerpt is prose: printing it under a
    // ?lng=xx URL reintroduces the exact English block that SSR localisation
    // is meant to remove. English and unsupported-language (fr) requests keep
    // the recorded excerpt exactly as before.
    const copyMap = loadArticleCopyMap(language);
    const localising = articleCopyLanguage(language) !== null;
    const localised = latestResources.map((article) => {
      const copy = resolveArticleCopy(copyMap, article.slug, language);
      return {
        ...article,
        displayTitle: copy?.title || article.title,
        displayExcerpt: localising
          ? (copy ? articleSummary(copy, "") : "")
          : articleSummary(copy, article.excerpt),
        displayCategory: articleCategoryName(article.category, language),
      };
    });
    const itemList = localised.map((article, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: article.displayTitle,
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
        inLanguage: page.language,
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "@id": `${fullUrl}#latest-resources`,
        name: seoListLabel("latestChromatographyResources", language),
        itemListElement: itemList,
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${fullUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: seoListLabel("home", language), item: SITE_URL },
          { "@type": "ListItem", position: 2, name: seoListLabel("resources", language), item: fullUrl },
        ],
      },
    ];
    const articleLinks = localised.map((article) => {
      const articleUrl = `/resources/${encodeURIComponent(article.slug)}`;
      const excerpt = article.displayExcerpt ? `<p>${escapeHtml(article.displayExcerpt)}</p>` : "";
      const category = article.displayCategory ? `<p>${escapeHtml(article.displayCategory)}</p>` : "";
      return `<article><h2><a href="${articleUrl}">${escapeHtml(article.displayTitle)}</a></h2>${category}${excerpt}</article>`;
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
      <meta property="og:locale" content="${page.ogLocale}" />
      <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;
    template = template.replace(/<title>.*?<\/title>/i, "");
    template = template.replace(/(<head[^>]*>)/i, `$1${markHelmetOwned(metaTags)}`);
    return template.replace(
      /<div id="root"><\/div>/,
      `<div id="root"><main><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.description)}</p><section><h2>${escapeHtml(seoListLabel("latestResources", language))}</h2>${articleLinks}</section></main></div>`
    );
  } catch (error) {
    console.error("[SEO] Failed to render resources index:", error);
    return injectStaticPageSeoMetaTags(template, "/resources", language);
  }
}

function injectStaticPageSeoMetaTags(template: string, requestPath: string, language: SeoLanguage): string {
  const canonicalPath = requestPath.split("?")[0].replace(/\/$/, "") || "/";
  const page = staticSeoFor(canonicalPath, language);
  if (!page) return template;

  const fullUrl = `${SITE_URL}${canonicalPath === "/" ? "/" : canonicalPath}`;
  // GEO: /about is the machine-readable entity anchor for the whole site.
  // Expand publisher from a bare name/url/logo into a citable Organization
  // record using only verified facts. sameAs is intentionally omitted because
  // no third-party profile could be confirmed (an unverified profile is worse
  // than none). Keep the values in sync with ROWELL_AT_A_GLANCE below and with
  // client/src/pages/About.tsx, which renders the same facts for browsers.
  const publisher: Record<string, unknown> = canonicalPath === "/about"
    ? {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": "ROWELL",
        "legalName": "Shanghai Luweimei E-commerce Co., Ltd.",
        "foundingDate": "2020",
        "url": SITE_URL,
        "logo": { "@type": "ImageObject", "url": `${SITE_URL}/images/rowell-logo-1024.webp` },
        "description": "Multi-brand catalog and inquiry service for HPLC, GC and SPE chromatography consumables. Product status, specifications and suitability are confirmed for each inquiry.",
        "knowsAbout": [
          "HPLC columns",
          "UHPLC columns",
          "GC columns",
          "SPE cartridges",
          "chromatography vials",
          "syringe filters",
          "reference standards"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "sales",
          "email": "sofia@rowellhplc.com",
          "telephone": "+86-21-57852663",
          "availableLanguage": ["en", "zh", "ja", "ko", "ru", "es", "pt", "ar"]
        }
      }
    : {
        "@type": "Organization",
        "name": "ROWELL",
        "url": SITE_URL,
        "logo": { "@type": "ImageObject", "url": `${SITE_URL}/images/rowell-logo-1024.webp` }
      };
  const structuredData = {
    "@context": "https://schema.org",
    "@type": page.type,
    "name": page.title,
    "description": page.description,
    "url": fullUrl,
    "inLanguage": page.language,
    publisher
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
    <meta property="og:locale" content="${page.ogLocale}" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${markHelmetOwned(metaTags)}`);
  const categoryHubLinks = canonicalPath === "/products"
    ? `<nav aria-label="${escapeHtml(seoListLabel("featuredCategories", language))}"><ul>${CATEGORY_LANDING_SLUGS.map((slug) => {
        const profile = CATEGORY_LANDING_PROFILES[slug];
        const landing = resolveCategoryLanding(slug, language);
        const name = landing?.name || profile.name;
        return `<li><a href="/categories/${encodeURIComponent(slug)}">${escapeHtml(name)}${seoListLabelSeparator(language)}${escapeHtml(seoListLabel("selectionGuide", language))}</a></li>`;
      }).join("")}</ul></nav>`
    : "";
  // GEO: a short, citable fact block for crawlers that never execute React.
  // Values are limited to facts already published on the site, in a
  // language-neutral layout so all eight locales stay byte-identical here.
  // Browsers render the same block in client/src/pages/About.tsx.
  const aboutFacts = canonicalPath === "/about" ? aboutFactsHtml(language) : "";
  const richBody = staticPageRichBody(canonicalPath, language);
  template = template.replace(
    /<div id="root"><\/div>/,
    `<div id="root"><main><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.description)}</p>${richBody}${categoryHubLinks}${aboutFacts}</main></div>`
  );
  return template;
}

function injectMatrixSeriesSeoMetaTags(template: string, requestPath: string, language: string): string {
  const seriesSlug = extractMatrixSeriesSlug(requestPath);
  const series = seriesSlug ? getSpeMatrixSeries(seriesSlug) : undefined;
  if (!series) return template;

  // The series name, part numbers and bed/volume/pore values are recorded data
  // and stay as recorded; the frame around the table follows the served
  // language, and the canonical that applyLanguageAlternates writes later
  // carries the matching ?lng=.
  const chrome = speMatrixChrome(language);
  const title = fillSeriesName(chrome.title, series.seriesName);
  const description = fillSeriesName(chrome.description, series.seriesName);
  const bodyNote = chrome.bodyNote;
  const fullUrl = canonicalUrlForPath(requestPath);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: fullUrl,
    inLanguage: language,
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
    <meta name="language" content="${language}" />
    <meta http-equiv="Content-Language" content="${language}" />
    <script type="application/ld+json">${serializeJsonLd(structuredData)}</script>`;

  template = template.replace(/<title>.*?<\/title>/i, "");
  template = template.replace(/(<head[^>]*>)/i, `$1${markHelmetOwned(metaTags)}`);
  return template.replace(
    /<div id="root"><\/div>/i,
    `<div id="root"><main><h1>${escapeHtml(series.seriesName)}</h1><p>${escapeHtml(description)}</p><p>${escapeHtml(bodyNote)}</p></main></div>`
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
  // Resolve the language once and carry it down: `?lng=<code>` is the only
  // language signal the site publishes, and every static-page injector needs it
  // to emit a title, description and H1 in the language the URL advertises.
  const search = typeof req?.originalUrl === "string"
    ? (req.originalUrl.split("?")[1] ?? "")
    : "";
  const language = normalizeSeoLanguage(new URLSearchParams(search).get("lng"));
  let rendered = template;
  const uspCode = extractUSPLandingCode(effectivePath);
  if (uspCode && USP_LANDING_CODES.includes(uspCode)) {
    rendered = injectUSPLandingSeoMetaTags(template, effectivePath, language);
  } else {
    const categorySlug = extractCategoryLandingSlug(effectivePath);
    if (categorySlug && CATEGORY_LANDING_SLUGS.includes(categorySlug)) {
      rendered = await injectCategoryLandingSeoMetaTags(template, effectivePath, language);
    } else if (effectivePath === "/resources") {
      rendered = await injectResourcesIndexSeoMetaTags(template, language);
    } else if (effectivePath === C18_GUIDE_PATH) {
      rendered = injectC18GuideSeoMetaTags(template, language);
    // Application notes must be checked before the industry slug branch.
    } else if (effectivePath.startsWith('/applications/notes/')) {
      rendered = injectApplicationNoteSeoMetaTags(template, effectivePath, language);
    } else if (effectivePath.startsWith('/applications/')) {
      rendered = injectApplicationIndustrySeoMetaTags(template, effectivePath, language);
    } else if (effectivePath === '/standards/search') {
      rendered = injectStandardsSearchSeoMetaTags(template, language);
    } else if (effectivePath.startsWith('/standards/category/')) {
      rendered = await injectStandardsCategorySeoMetaTags(template, effectivePath, language);
    // Try standard and catalog product pages before generic article/static routes.
    } else if (effectivePath.startsWith('/products/matrix/')) {
      rendered = injectMatrixSeriesSeoMetaTags(template, effectivePath, language);
    } else if (effectivePath.startsWith('/standards/product/')) {
      rendered = await injectStandardsProductSeoMetaTags(template, req, effectivePath);
    } else if (effectivePath.startsWith('/products/')) {
      rendered = await injectProductSeoMetaTags(template, req, effectivePath, language);
    // Then try article pages (/resources/, /learning/, and /learning/literature/).
    } else if (effectivePath.startsWith('/resources/')) {
      rendered = await injectArticleSeoMetaTags(template, req, effectivePath, language);
    } else if (effectivePath.startsWith('/learning/literature/')) {
      rendered = await injectArticleSeoMetaTags(template, req, effectivePath);
    } else if (effectivePath.startsWith('/learning/authors/')) {
      rendered = await injectAuthorSeoMetaTags(template, effectivePath, language);
    } else if (effectivePath.startsWith('/learning/')) {
      rendered = await injectLearningArticleSeoMetaTags(template, effectivePath, language);
    } else {
      rendered = injectStaticPageSeoMetaTags(template, effectivePath, language);
    }
  }

  let finalHtml = enforceSingleCanonical(rendered, effectivePath);

  // Every indexable document declares its language cluster and its own
  // language-specific canonical, so translations never compete as duplicates.
  const categorySlugForLanguages = extractCategoryLandingSlug(effectivePath);
  const isApplicationNotePath = effectivePath.startsWith("/applications/notes/");
  const availableLanguages =
    isApplicationNotePath
      ? // Application notes are published in English only: no 8-language cluster.
        ["en"]
      : categorySlugForLanguages && CATEGORY_LANDING_SLUGS.includes(categorySlugForLanguages)
      ? categoryLandingLanguages(categorySlugForLanguages)
      : effectivePath === C18_GUIDE_PATH
        ? c18GuideLanguages()
        : uspCode && USP_LANDING_CODES.includes(uspCode)
          ? uspLandingLanguages()
          : (effectivePath.startsWith("/resources/") || effectivePath.startsWith("/learning/"))
            ? articleLanguagesFor(
                (extractSlugFromPath(effectivePath) ||
                  extractLiteratureSlugFromPath(effectivePath) ||
                  extractLearningArticleSlug(effectivePath) || "").split("/").pop() || null,
              )
            : undefined;
  finalHtml = applyLanguageAlternates(
    finalHtml,
    effectivePath,
    search,
    availableLanguages,
    Boolean(uspCode && USP_LANDING_CODES.includes(uspCode)),
  );

  // /inquiry is a transactional request page: keep it reachable but out of the
  // index on every route that renders it (static middleware included).
  if (effectivePath === "/inquiry") {
    finalHtml = finalHtml.replace(
      /(<head[^>]*>)/i,
      `$1\n<meta name="robots" content="noindex, nofollow" />`,
    );
  }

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
  app.use(redirectLearningCenterAlias);
  app.use(redirectNonCanonicalPublicPath);
  app.use(redirectLegacyUspIndex);
  app.use(redirectMigratedResourceArticle);
  app.use(redirectLegacyProductUrl);
  app.use(redirectLegacyStandardsProductUrl);
  app.use(redirectRetiredStandardsProductUrl);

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
  app.use(redirectLearningCenterAlias);
  app.use(redirectNonCanonicalPublicPath);
  app.use(redirectLegacyUspIndex);
  app.use(redirectMigratedResourceArticle);
  app.use(redirectLegacyProductUrl);
  app.use(redirectLegacyStandardsProductUrl);
  app.use(redirectRetiredStandardsProductUrl);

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
    if (!isStaticSeoPath(requestPath)) {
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
