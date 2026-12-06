/**
 * Translated article copy for the Resource Center and the Learning Center.
 *
 * The English records live in MySQL and are not writable from the site build.
 * Translations are therefore shipped as one static JSON file per language under
 * `client/public/article-i18n/`, keyed by the article slug (the two tables have
 * disjoint slugs). Both the SSR injector and the React pages resolve through
 * this module, so a translated title, excerpt and body always agree.
 *
 * A missing file, a missing slug or an English request resolves to null and the
 * page keeps its recorded English copy. No placeholder text is invented.
 */

export interface ArticleCopy {
  title: string;
  excerpt: string;
  content: string;
}

export type ArticleCopyMap = Record<string, ArticleCopy>;

export const ARTICLE_COPY_LANGUAGES = [
  "zh", "ja", "ko", "ru", "es", "pt", "ar",
] as const;

export type ArticleCopyLanguage = (typeof ARTICLE_COPY_LANGUAGES)[number];

export function articleCopyLanguage(
  language: string | null | undefined,
): ArticleCopyLanguage | null {
  const short = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  return (ARTICLE_COPY_LANGUAGES as readonly string[]).includes(short)
    ? (short as ArticleCopyLanguage)
    : null;
}

export function articleCopyUrl(language: ArticleCopyLanguage): string {
  return `/article-i18n/${language}.json`;
}

/** Titles and excerpts only: small enough for list pages to localise on the first frame. */
export function articleSummaryUrl(language: ArticleCopyLanguage): string {
  return `/article-i18n/${language}.summary.json`;
}

export function resolveArticleCopy(
  map: ArticleCopyMap | null | undefined,
  slug: string | null | undefined,
  language: string | null | undefined,
): ArticleCopy | null {
  const lang = articleCopyLanguage(language);
  if (!map || !slug || !lang) return null;
  const entry = map[slug];
  if (!entry || !entry.title) return null;
  return entry;
}

/**
 * Card / meta description. Resource Center rows carry a recorded excerpt;
 * Learning Center rows do not, so their summary is the first prose paragraph of
 * the translated body rather than an English meta description.
 */
export function articleSummary(
  copy: ArticleCopy | null | undefined,
  fallback: string | null | undefined,
): string {
  if (copy?.excerpt?.trim()) return copy.excerpt.trim();
  if (copy?.content) {
    for (const line of copy.content.split("\n")) {
      const text = line.trim();
      if (!text || /^(#|\||<!--|>|[-*+]|\d+\.)/.test(text)) continue;
      const plain = text
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/[*_`]/g, "")
        .trim();
      // 12 characters is a sentence in Chinese/Japanese but only a few words
      // in English; either is enough to be a useful card description.
      if (plain.length > 12) return plain.slice(0, 200);
    }
  }
  return fallback ?? "";
}
