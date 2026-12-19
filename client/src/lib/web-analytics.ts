/**
 * First-party conversion tracking for ROWELL.
 *
 * - Captures the FIRST UTM set into localStorage so attribution survives navigation.
 * - Listens to the existing `data-conversion-action` markers plus catalogue/WhatsApp/email clicks.
 * - Reports through our own tRPC endpoint (no GA4, no third-party cookies).
 * - Best effort only: every failure is swallowed; the visitor's action is never blocked.
 */

const STORE_KEY = "rowell_attribution_v1";

type Attribution = {
  landingPage: string;
  firstUtmSource?: string;
  firstUtmMedium?: string;
  firstUtmCampaign?: string;
  firstUtmContent?: string;
  firstUtmTerm?: string;
  referrer?: string;
  firstSeenAt: string;
};

function readAttribution(): Attribution | null {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    return null;
  }
}

function captureAttribution(): Attribution {
  const existing = readAttribution();
  if (existing?.firstSeenAt) return existing;
  const qs = new URLSearchParams(window.location.search);
  const next: Attribution = {
    landingPage: window.location.pathname + window.location.search,
    firstUtmSource: qs.get("utm_source") || undefined,
    firstUtmMedium: qs.get("utm_medium") || undefined,
    firstUtmCampaign: qs.get("utm_campaign") || undefined,
    firstUtmContent: qs.get("utm_content") || undefined,
    firstUtmTerm: qs.get("utm_term") || undefined,
    referrer: document.referrer || undefined,
    firstSeenAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(next));
  } catch {
    /* storage disabled: keep in-memory for this page view */
  }
  return next;
}

type EventName =
  | "product_quote_open"
  | "inquiry_list_add"
  | "product_quote_submit"
  | "inquiry_list_submit"
  | "general_inquiry_submit"
  | "catalogue_download"
  | "whatsapp_click"
  | "email_click"
  | "product_search";

type TrackPayload = {
  event: EventName;
  landingPage?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  locale?: string;
  referrer?: string;
  path?: string;
  partNumber?: string;
};

/** POST directly to the tRPC endpoint; avoids needing a React hook in a global listener. */
function send(payload: TrackPayload) {
  try {
    const attr = readAttribution() || captureAttribution();
    // tRPC v11 uses the superjson transformer; a direct (non-batched) procedure
    // POST must wrap the input in { json: ... }. Sending a bare object makes the
    // server see `undefined` and silently 400 (BAD_REQUEST), which the catch below
    // swallowed — so no events were ever persisted. See web_events = 0 diagnosis.
    const body = JSON.stringify({
      json: {
        event: payload.event,
        landingPage: attr.landingPage,
        utmSource: attr.firstUtmSource,
        utmMedium: attr.firstUtmMedium,
        utmCampaign: attr.firstUtmCampaign,
        utmContent: attr.firstUtmContent,
        utmTerm: attr.firstUtmTerm,
        locale: payload.locale || document.documentElement.lang || undefined,
        referrer: attr.referrer,
        path: payload.path || window.location.pathname,
        partNumber: payload.partNumber,
      },
    });
    void fetch("/api/trpc/webAnalytics.track", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      keepalive: true,
      credentials: "same-origin",
    }).catch(() => undefined);
  } catch {
    /* never interfere with the user action */
  }
}

const TRACKED = new Set<string>([
  "product_quote_open",
  "inquiry_list_add",
  "product_quote_submit",
  "inquiry_list_submit",
  "general_inquiry_submit",
]);

export function initWebAnalytics() {
  if (typeof window === "undefined") return () => undefined;
  captureAttribution();

  const onClick = (ev: MouseEvent) => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;
    const el = target.closest<HTMLElement>("[data-conversion-action]");
    if (el) {
      const action = el.dataset.conversionAction || "";
      if (TRACKED.has(action)) {
        send({ event: action as EventName, path: window.location.pathname });
      }
      return;
    }
    const link = target.closest<HTMLAnchorElement>("a[href]");
    if (!link) return;
    const href = link.href || "";
    if (/\.pdf(\?|$)/i.test(href)) send({ event: "catalogue_download", path: window.location.pathname });
    else if (/wa\.me\/|api\.whatsapp\.com/i.test(href)) send({ event: "whatsapp_click", path: window.location.pathname });
    else if (/^mailto:/i.test(href)) send({ event: "email_click", path: window.location.pathname });
  };

  document.addEventListener("click", onClick, { passive: true });
  return () => document.removeEventListener("click", onClick);
}

/** Exported so the inquiry form can attach the first-touch source to its submission. */
export function getAttributionSnapshot() {
  return readAttribution() || captureAttribution();
}
