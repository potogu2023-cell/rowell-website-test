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
 * detail pages take a single slug out of the same cached map.
 */
const inflight = new Map<string, Promise<ArticleCopyMap | null>>();
const resolved = new Map<string, ArticleCopyMap | null>();

function load(language: ArticleCopyLanguage): Promise<ArticleCopyMap | null> {
  const cached = inflight.get(language);
  if (cached) return cached;
  const request = fetch(articleCopyUrl(language))
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => (data && typeof data === "object" ? data as ArticleCopyMap : null))
    .catch(() => null);
  inflight.set(language, request);
  return request;
}

export function useArticleCopyMap(
  language: string | null | undefined,
): ArticleCopyMap | null {
  const lang = articleCopyLanguage(language);
  const [map, setMap] = useState<ArticleCopyMap | null>(
    () => (lang ? resolved.get(lang) ?? null : null),
  );

  useEffect(() => {
    if (!lang) {
      setMap(null);
      return;
    }
    if (resolved.has(lang)) {
      setMap(resolved.get(lang) ?? null);
      return;
    }
    let active = true;
    load(lang).then((result) => {
      resolved.set(lang, result);
      if (active) setMap(result);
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
