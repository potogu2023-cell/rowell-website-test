import { productTypeName } from "./productTypeNames";
import { phaseTypeName } from "./phaseTypeNames";

/**
 * The catalogue stores product copy as English free text: a one-line
 * `description`, and a long markdown `detailedDescription` whose prose is
 * unique per SKU (2,338 distinct values across 2,644 rows). Neither can be
 * enumerated into a translation table, and translating 400,000 words of
 * manufacturer prose by hand is not something this repository can honestly
 * claim to have done.
 *
 * What can be localised is the structured part: the type, the stationary
 * phase, the particle and pore size, the dimensions. Those fields already sit
 * on the same row, so a non-English card shows them as a compact specification
 * line instead of an English sentence, and the record's own English copy is
 * kept behind an explicit "manufacturer description" disclosure on the detail
 * page. Nothing is invented and the English page keeps its original copy.
 */

export interface SpecSummarySource {
  category?: string | null;
  productType?: string | null;
  phaseType?: string | null;
  particleSize?: string | null;
  poreSize?: string | null;
  columnLength?: string | null;
  innerDiameter?: string | null;
}

function compact(value: string | null | undefined): string {
  return (value ?? "").replace(/\s+/g, " ").trim();
}

/** The category for display, preferring the type when the category says "Other". */
function typeLabel(source: SpecSummarySource, language: string): string {
  const category = compact(source.category);
  const type = category && category.toLowerCase() !== "other" ? category : compact(source.productType);
  return productTypeName(type || category, language);
}

/**
 * A compact specification line for a card, e.g.
 * "HPLC Column · C18 · 2.7 µm · 120 Å · 100 × 2.1 mm".
 * Returns an empty string when the row carries nothing to say, so the card can
 * fall back to the recorded copy.
 */
export function specSummaryLine(
  source: SpecSummarySource,
  language: string | null | undefined,
): string {
  const parts: string[] = [];
  const type = typeLabel(source, (language ?? "en").toLowerCase().split(/[-_]/)[0]);
  if (type) parts.push(type);

  // A phase type is either a name ("C18", "Biphenyl", "PFP") or a sentence
  // ("C18 organic/inorganic hybrid silica, reversed phase"). Only the name is
  // kept in a compact line: a sentence would put English back into the card.
  // A phase type can also hold a line break and a mode, so split first -
  // collapsing whitespace beforehand would swallow the break.
  const recordedPhase = compact((source.phaseType ?? "").split(/[\n;]/)[0]);
  const phase = phaseTypeName(recordedPhase, language);
  if (recordedPhase && recordedPhase.length <= 22 && !recordedPhase.includes(",")) parts.push(phase);

  const particle = compact(source.particleSize);
  if (particle) parts.push(particle);
  const pore = compact(source.poreSize);
  if (pore) parts.push(pore);

  const length = compact(source.columnLength);
  const diameter = compact(source.innerDiameter);
  if (length && diameter) parts.push(`${length} × ${diameter}`);
  else if (length) parts.push(length);
  else if (diameter) parts.push(diameter);

  return parts.filter(Boolean).join(" · ");
}

/** True when the row has enough structured data to replace the English line. */
export function hasSpecSummary(source: SpecSummarySource): boolean {
  return Boolean(
    compact(source.phaseType) ||
      compact(source.particleSize) ||
      compact(source.poreSize) ||
      compact(source.columnLength) ||
      compact(source.innerDiameter),
  );
}

/** The seven non-English locales share one rule; keep the check in one place. */
export function isEnglishLanguage(language: string | null | undefined): boolean {
  return (language ?? "en").trim().toLowerCase().split(/[-_]/)[0] === "en";
}
