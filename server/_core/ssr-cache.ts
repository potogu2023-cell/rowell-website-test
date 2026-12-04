/**
 * Short-lived in-process cache for SSR route and product lookups.
 *
 * A single catalogue page render costs one to three round trips to the remote
 * TiDB cluster, and a measured round trip is roughly 300 ms, so repeated
 * lookups dominate TTFB long before rendering does. Entries here hold
 * read-only route facts only: whether a URL exists, its status, and the
 * product row needed for meta tags. A stale entry can delay a newly published
 * record from becoming visible for one TTL window, but it can never return a
 * different record for an established URL.
 *
 * Unknown outcomes are never cached: when the database is unreachable the
 * caller gets a fresh attempt on the next request instead of a cached
 * "missing" that would turn a transient outage into a wave of 404s.
 */

type Entry = { value: unknown; expiresAt: number };

const MAX_ENTRIES = 400;
const DEFAULT_TTL_MS = 300_000;

const store = new Map<string, Entry>();
const inflight = new Map<string, Promise<unknown>>();

function configuredTtlMs(): number {
  const raw = process.env.SSR_LOOKUP_CACHE_MS;
  if (raw === undefined) return DEFAULT_TTL_MS;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : DEFAULT_TTL_MS;
}

function storeEntry(key: string, value: unknown, ttlMs: number): void {
  if (store.size >= MAX_ENTRIES) {
    const oldest = store.keys().next().value;
    if (oldest !== undefined) store.delete(oldest);
  }
  store.set(key, { value, expiresAt: Date.now() + ttlMs });
}

export interface CacheOptions<T> {
  ttlMs?: number;
  /** Return false to skip storing this particular outcome. */
  cacheable?: (value: T) => boolean;
}

export async function cachedLookup<T>(
  key: string,
  loader: () => Promise<T>,
  options: CacheOptions<T> = {},
): Promise<T> {
  const ttlMs = options.ttlMs ?? configuredTtlMs();
  if (ttlMs <= 0) return loader();

  const now = Date.now();
  const hit = store.get(key);
  if (hit) {
    if (hit.expiresAt > now) return hit.value as T;
    store.delete(key);
  }

  // Collapse concurrent misses so a burst of crawler requests for the same URL
  // costs one round trip instead of one per request.
  const running = inflight.get(key);
  if (running) return running as Promise<T>;

  const promise = (async () => {
    try {
      const value = await loader();
      if (!options.cacheable || options.cacheable(value)) {
        storeEntry(key, value, ttlMs);
      }
      return value;
    } finally {
      inflight.delete(key);
    }
  })();

  inflight.set(key, promise);
  return promise;
}

/** Drops every entry. Call after a write that changes what a URL returns. */
export function clearSsrLookupCache(): void {
  store.clear();
  inflight.clear();
}
