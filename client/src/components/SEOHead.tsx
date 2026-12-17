import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { canonicalUrlForLanguage } from "@shared/canonical";
import { normalizeSeoLanguage, staticSeoFor } from "@shared/static-seo";

const DEFAULT_TITLE = "Rowell HPLC - High-Performance Liquid Chromatography Columns & Accessories";
const DEFAULT_DESCRIPTION =
  "Chromatography consumables catalog with HPLC columns, GC columns, SPE products, and recorded specifications. Submit an inquiry to confirm current product details for your application.";

interface SEOHeadProps {
  /** Static route whose title, description and language live in shared/static-seo.ts. */
  path?: string;
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: "website" | "article";
  publishedTime?: string;
  author?: string;
  /** Language-neutral canonical path (e.g. English-only application notes). */
  canonicalPath?: string;
  /** Overrides the language reported in canonical and meta tags. */
  contentLanguage?: string;
}

export function SEOHead({
  path,
  title,
  description,
  keywords = "HPLC columns, chromatography, analytical chemistry, laboratory equipment, Agilent columns, Waters columns",
  image = "https://www.rowellhplc.com/og-image.jpg",
  url,
  type = "website",
  publishedTime,
  author = "Rowell HPLC",
  canonicalPath,
  contentLanguage
}: SEOHeadProps) {
  // Reading the language through i18n also subscribes this component to
  // languageChanged, so a language switch rewrites the head instead of leaving
  // the previously rendered language in place.
  const { i18n } = useTranslation();
  const localized = path ? staticSeoFor(path, i18n.language) : undefined;

  const resolvedTitle = localized?.title ?? title ?? DEFAULT_TITLE;
  const resolvedDescription = localized?.description ?? description ?? DEFAULT_DESCRIPTION;
  const language = contentLanguage ?? (localized?.language ?? normalizeSeoLanguage(i18n.language));
  const ogLocale = localized?.ogLocale ?? "en_US";

  // Canonicals must use one HTTPS host, never inherit a fragment or a duplicate
  // path, and must point at this language version: the plain path would claim the
  // translation is a duplicate of the English page. When a page does not pass its
  // own path, the browser path is used rather than defaulting to the home page.
  const currentPath = url ?? (typeof window === "undefined" ? "/" : window.location.pathname);
  const fullUrl = canonicalPath
    ? canonicalUrlForLanguage(canonicalPath, "en")
    : canonicalUrlForLanguage(currentPath, language);
  const fullTitle = (resolvedTitle.includes("Rowell HPLC") || resolvedTitle.includes("ROWELL")) ? resolvedTitle : `${resolvedTitle} | ROWELL`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={resolvedDescription} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="Rowell HPLC" />
      <meta property="og:locale" content={ogLocale} />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {author && <meta property="article:author" content={author} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={resolvedDescription} />
      <meta name="twitter:image" content={image} />

      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      <meta name="language" content={language} />
      <meta httpEquiv="Content-Language" content={language} />
    </Helmet>
  );
}
