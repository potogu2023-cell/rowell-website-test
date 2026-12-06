import { useEffect, useState } from "react";
import {
  articleCopyLanguage,
  articleCopyUrl,
  articleSummaryUrl,
  type ArticleCopy,
  type ArticleCopyLanguage,
  type ArticleCopyMap,
} from "@shared/articleI18n";

/**
 * Two-stage loading, one request per language per session.
 *
 * The full maps are 0.8-1.9 MB because they carry every article body. A list
 * page only needs titles and excerpts, so a ~100 KB companion file arrives
 * first and localises the cards on the first frame; the full map follows in
 * the background for detail pages. Detail pages additionally start from the
 * copy that SSR inlines in <script id="article-copy">, so their body never
 * flashes English while the summary file is in flight.
 */
type ArticleSummaryMap = Record<string, { title: string; excerpt: string }>;

const inflightFull = new Map<string, Promise<ArticleCopyMap | null>>();
const resolvedFull = new Map<string, ArticleCopyMap>();
const resolvedSummary = new Map<string, ArticleCopyMap>();

function inlineMap(language: ArticleCopyLanguage): ArticleCopyMap | null {
  if (typeof document === "undefined") return null;
  const node = document.getElementById("article-copy");
  if (!node || node.getAttribute("data-lang") !== language) return null;
  try {
    const parsed = JSON.parse(node.textContent || "{}");
    return parsed && typeof parsed === "object"
      ? (parsed as ArticleCopyMap)
      : null;
  } catch {
    return null;
  }
}

function loadJson<T>(url: string): Promise<T | null> {
  return fetch(url)
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((data) => (data && typeof data === "object" ? (data as T) : null))
    .catch(() => null);
}

function loadFull(language: ArticleCopyLanguage): Promise<ArticleCopyMap | null> {
  const cached = inflightFull.get(language);
  if (cached) return cached;
  const request = loadJson<ArticleCopyMap>(articleCopyUrl(language)).then((map) => {
    if (map) {
      resolvedFull.set(language, map);
    } else {
      // A transient failure must never be cached: one dropped 2 MB response
      // would otherwise leave the whole session in English with no retry.
      inflightFull.delete(language);
      resolvedFull.delete(language);
    }
    return map;
  });
  inflightFull.set(language, request);
  return request;
}

function loadSummary(language: ArticleCopyLanguage): Promise<ArticleCopyMap | null> {
  const cached = resolvedSummary.get(language);
  if (cached) return Promise.resolve(cached);
  return loadJson<ArticleSummaryMap>(articleSummaryUrl(language)).then((data) => {
    if (!data) return null;
    const map: ArticleCopyMap = {};
    for (const [slug, entry] of Object.entries(data)) {
      map[slug] = { title: entry.title, excerpt: entry.excerpt, content: "" };
    }
    resolvedSummary.set(language, map);
    return map;
  });
}

/** Overlay must not erase a body that SSR already inlined for a detail page. */
function mergeKeepingContent(
  base: ArticleCopyMap | null,
  overlay: ArticleCopyMap,
): ArticleCopyMap {
  if (!base) return overlay;
  const merged: ArticleCopyMap = { ...base };
  for (const [slug, entry] of Object.entries(overlay)) {
    const existing = base[slug];
    merged[slug] = existing?.content
      ? { ...entry, content: existing.content }
      : entry;
  }
  return merged;
}

export function useArticleCopyMap(
  language: string | null | undefined,
): ArticleCopyMap | null {
  const lang = articleCopyLanguage(language);
  const [map, setMap] = useState<ArticleCopyMap | null>(
    () => (lang ? inlineMap(lang) ?? resolvedFull.get(lang) ?? null : null),
  );

  useEffect(() => {
    if (!lang) {
      setMap(null);
      return;
    }
    const full = resolvedFull.get(lang);
    if (full) {
      setMap(full);
      return;
    }

    // Drop any stale copy left over from a previously selected language.
    setMap(inlineMap(lang) ?? resolvedSummary.get(lang) ?? null);

    let active = true;
    loadSummary(lang).then((summary) => {
      if (!active || !summary) return;
      setMap((previous) => mergeKeepingContent(previous, summary));
    });
    loadFull(lang).then((fullMap) => {
      if (active && fullMap) setMap(fullMap);
    });
    return () => { active = false; };
  }, [lang]);

  return map;
}

export function useArticleCopy(
  slug: string | null | undefined,
  language: string | null | undefined,
): ArticleCopy | null {
  const map = useArticleCopyMap(language);
  if (!map || !slug) return null;
  return map[slug] ?? null;
}
