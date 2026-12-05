export const ROWELL_CANONICAL_ORIGIN = "https://www.rowellhplc.com";

/**
 * Converts a request path or absolute URL into the single indexable ROWELL path.
 * It intentionally removes query strings and fragments, collapses repeated
 * slashes, and removes a trailing slash except at the root. It never decodes
 * route segments, so encoded product and article identifiers remain stable.
 */
export function normalizeCanonicalPath(value: string | undefined | null): string {
  let raw = (value ?? "/").trim();

  try {
    if (/^https?:\/\//i.test(raw)) {
      raw = new URL(raw).pathname;
    }
  } catch {
    // Treat malformed absolute-looking input as a relative path and normalize
    // it below. Canonical tags must still remain on the ROWELL origin.
  }

  raw = raw.split(/[?#]/, 1)[0] || "/";
  if (!raw.startsWith("/")) raw = `/${raw}`;
  raw = raw.replace(/\/{2,}/g, "/");
  if (raw.length > 1) raw = raw.replace(/\/+$/, "");

  return raw || "/";
}

/** Returns an absolute, query-free, single-host canonical URL. */
export function canonicalUrlForPath(value: string | undefined | null): string {
  return `${ROWELL_CANONICAL_ORIGIN}${normalizeCanonicalPath(value)}`;
}

/**
 * Returns the canonical URL of one language version of a page.
 *
 * English keeps the clean path; every other language carries its own `?lng=`
 * so each translation has a self-referential canonical. Emitting the plain path
 * on a `?lng=ar` document made the translation declare itself a duplicate of the
 * English page, which is the opposite of what the hreflang cluster says.
 */
export function canonicalUrlForLanguage(value: string | undefined | null, language: string): string {
  const base = canonicalUrlForPath(value);
  const code = (language || "en").trim().toLowerCase();
  if (!code || code === "en") return base;
  return `${base}?lng=${encodeURIComponent(code)}`;
}
