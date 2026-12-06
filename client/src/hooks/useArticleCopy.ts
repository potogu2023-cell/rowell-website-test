import { useEffect, useState } from "react";
import {
  articleCopyLanguage,
  articleCopyUrl,
  type ArticleCopy,
  type ArticleCopyLanguage,
  type ArticleCopyMap,
} from "@shared/articleI18n";

/**
 * One fetch per language per session. List pages read the whole map once;
 * detail pages take a single slug out of the same cached map. The SSR injector
 * also inlines the current article's copy, so hydration begins with the
 * translated title/body instead of flashing the recorded English row.
 */
const inflight = new Map<string, Promise<ArticleCopyMap | null>>();
const resolved = new Map<string, ArticleCopyMap>();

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

function load(language: ArticleCopyLanguage): Promise<ArticleCopyMap | null> {
  const cached = inflight.get(language);
  if (cached) return cached;
  const request = fetch(articleCopyUrl(language))
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((data) => {
      if (!data || typeof data !== "object") {
        throw new Error("invalid translation payload");
      }
      const map = data as ArticleCopyMap;
      resolved.set(language, map);
      return map;
    })
    .catch(() => {
      // A transient failure must never be cached. Otherwise one cold start or
      // one dropped 2 MB response leaves the whole session in English, with no
      // retry, even though the translation file is healthy again.
      inflight.delete(language);
      resolved.delete(language);
      return null;
    });
  inflight.set(language, request);
  return request;
}

export function useArticleCopyMap(
  language: string | null | undefined,
): ArticleCopyMap | null {
  const lang = articleCopyLanguage(language);
  const [map, setMap] = useState<ArticleCopyMap | null>(
    () => (lang ? inlineMap(lang) ?? resolved.get(lang) ?? null : null),
  );

  useEffect(() => {
    if (!lang) {
      setMap(null);
      return;
    }
    const cached = resolved.get(lang);
    if (cached) {
      setMap(cached);
      return;
    }
    let active = true;
    load(lang).then((result) => {
      if (active && result) setMap(result);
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
