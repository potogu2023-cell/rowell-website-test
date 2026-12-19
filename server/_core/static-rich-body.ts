/**
 * First-screen body for high-value static routes, rendered into the HTML so
 * crawlers that never execute JavaScript can read it. Everything here comes
 * from shared static copy tables — no database, no price/stock/lead-time and
 * no authorization claims. Kept deterministic so all eight locales stay stable.
 */
import type { SeoLanguage } from "../../shared/static-seo";
import { homeCopy } from "../../shared/homeCopy";
import { cataloguesPageCopy } from "../../shared/cataloguesPageCopy";
import { uspPageCopy } from "../../shared/uspPageCopy";
import { METHOD_COPY, METHOD_ORDER, METHOD_INTRO } from "../../shared/methodCopy";

function escapeHtml(text: string): string {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const BOUNDARY_NOTE =
  "ROWELL is not a manufacturer and not an authorized distributor or official agent of any brand. Selection references only - price, stock, lead time and availability are confirmed for each inquiry.";

export function staticPageRichBody(canonicalPath: string, language: SeoLanguage): string {
  const boundary = BOUNDARY_NOTE;

  if (canonicalPath === "/") {
    const c = homeCopy(language);
    return (
      `<section><h2>${escapeHtml(c.heroTitle)}</h2>` +
      `<p>${escapeHtml(c.heroWho)}</p>` +
      `<p>${escapeHtml(c.heroNot)}</p>` +
      `<h2>${escapeHtml(c.selectTitle)}</h2><p>${escapeHtml(c.selectIntro)}</p>` +
      `<ul><li>${escapeHtml(c.paramTitle)}: ${escapeHtml(c.paramBody)}</li>` +
      `<li>${escapeHtml(c.uspTitle)}: ${escapeHtml(c.uspBody)}</li>` +
      `<li><a href="/methods">Select consumables by method</a>: map a published method to recorded parts.</li></ul>` +
      `<h2>${escapeHtml(c.evidenceTitle)}</h2><p>${escapeHtml(c.evidenceIntro)}</p>` +
      `<p>${escapeHtml(c.evidence1Body)} ${escapeHtml(c.evidence2Body)} ${escapeHtml(c.evidence3Body)}</p>` +
      `<p>${escapeHtml(boundary)}</p></section>`
    );
  }

  if (canonicalPath === "/methods") {
    const list = METHOD_ORDER.map((id) => {
      const m = METHOD_COPY[id];
      return `<section><h3>${escapeHtml(m.name)}</h3><p>${escapeHtml(m.scope)}</p><p>${escapeHtml(m.note)}</p></section>`;
    }).join("");
    return (
      `<section><h2>${escapeHtml(METHOD_INTRO.title)}</h2><p>${escapeHtml(METHOD_INTRO.lead)}</p>` +
      `<p>${escapeHtml(METHOD_INTRO.notCertified)}</p>${list}` +
      `<p>${escapeHtml(boundary)}</p></section>`
    );
  }

  if (canonicalPath === "/catalogues") {
    const c = cataloguesPageCopy(language);
    return (
      `<section><h2>${escapeHtml(c.title)}</h2><p>${escapeHtml(c.hero)}</p>` +
      `<ul>${c.stats.map((s) => `<li>${escapeHtml(s.title)}: ${escapeHtml(s.body)}</li>`).join("")}</ul>` +
      `<p>${escapeHtml(c.filesNote)}</p><p>${escapeHtml(c.releaseNote)}</p>` +
      `<p>${escapeHtml(boundary)}</p></section>`
    );
  }

  if (canonicalPath === "/usp-standards") {
    const c = uspPageCopy(language);
    return (
      `<section><h2>${escapeHtml(c.title)}</h2><p>${escapeHtml(c.intro)}</p>` +
      `<p>${escapeHtml(c.notice)}</p>` +
      `<p>${escapeHtml(boundary)}</p></section>`
    );
  }

  if (canonicalPath === "/learning") {
    // The no-JS fallback is what a crawler reads, so its prose must follow the
    // served language. This block is fixed English (kept byte-for-byte for the
    // English locale); the localised H1 and description already come from
    // staticSeoFor(). Printing English prose under ?lng=xx reintroduces the
    // English flash that SSR localisation exists to remove, so non-English
    // locales get no rich body here -- same rule as the resources index fallback.
    if (language !== "en") return "";
    return (
      `<section><h2>Technical learning center</h2>` +
      `<p>Published articles, resources and selection guides on HPLC, GC and SPE consumables: stationary-phase classes, dimensions, method context and workflow boundaries.</p>` +
      `<p><a href="/methods">Select consumables by method</a> for a regulation-to-part-number map.</p>` +
      `<p>${escapeHtml(boundary)}</p></section>`
    );
  }

  return "";
}
