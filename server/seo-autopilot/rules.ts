/**
 * Pure text helpers for the SEO autopilot.
 *
 * Every helper here is deterministic and reversible: the same input always
 * produces the same output, nothing is fetched, and no claim is invented from
 * thin air. That property is what allows the fix stage to run unattended.
 */

const MARKDOWN_NOISE = [
  /```[\s\S]*?```/g,
  /`[^`]*`/g,
  /!\[[^\]]*\]\([^)]*\)/g,
  /\[([^\]]+)\]\([^)]*\)/g,
  /^#{1,6}[^\n]*$/gm,
  /^>\s?/gm,
  /^\s*[-*+]\s+/gm,
  /^\s*\d+\.\s+/gm,
  /\|/g,
  /\*\*|__|\*|_/g,
  /<[^>]+>/g,
];

export function plainText(value: string | null | undefined): string {
  if (!value) return "";
  // Keep the anchor text of a markdown link: the words carry the meaning, the
  // destination does not belong in a meta description.
  let text = value.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
  for (const pattern of MARKDOWN_NOISE) text = text.replace(pattern, " ");
  return text.replace(/\s+/g, " ").trim();
}

/** Strips the leading H1 or repeated title so a description never opens by restating the headline. */
function dropLeadingTitle(text: string, title: string | null | undefined): string {
  const headline = plainText(title).toLowerCase();
  if (!headline) return text;
  const lower = text.toLowerCase();
  if (!lower.startsWith(headline)) return text;
  return text.slice(headline.length).replace(/^[\s.,:;–—-]+/, "");
}

function cutAtBoundary(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const window = text.slice(0, maxLength);
  const sentenceEnd = Math.max(window.lastIndexOf(". "), window.lastIndexOf("? "), window.lastIndexOf("! "));
  if (sentenceEnd >= 70) return window.slice(0, sentenceEnd + 1).trim();
  const wordEnd = window.lastIndexOf(" ");
  return (wordEnd >= 70 ? window.slice(0, wordEnd) : window).replace(/[,;:\s]+$/, "").trim();
}

/**
 * Builds a meta description from article body text.
 *
 * Returns null when the source cannot support a description of at least 80
 * characters, because a padded or truncated fragment is worse than leaving the
 * field for an editor.
 */
export function deriveMetaDescription(input: {
  content: string | null | undefined;
  title: string | null | undefined;
  excerpt?: string | null;
  maxLength?: number;
}): string | null {
  const maxLength = Math.min(input.maxLength ?? 155, 160);
  const body = dropLeadingTitle(plainText(input.content), input.title);
  const excerpt = plainText(input.excerpt);

  for (const candidate of [excerpt, body]) {
    const cleaned = candidate.replace(/\s+/g, " ").trim();
    if (cleaned.length < 80) continue;
    const cut = cutAtBoundary(cleaned, maxLength);
    if (cut.length >= 80) return cut;
  }
  return null;
}

/**
 * Removes a redundant trailing brand suffix from an over-long title.
 *
 * The part number is the identity of a catalogue page, so a title is only
 * rewritten when the suffix comes after it and enough descriptive text remains.
 * Anything else is left untouched and reported instead of guessed at.
 */
export function trimRedundantTitleSuffix(input: {
  title: string | null | undefined;
  partNumber: string | null | undefined;
  maxLength?: number;
}): string | null {
  const title = (input.title || "").trim();
  const maxLength = input.maxLength ?? 60;
  if (!title || title.length <= maxLength) return null;

  const suffixPattern = /\s*[|–—-]\s*ROWELL\s*$/i;
  if (!suffixPattern.test(title)) return null;

  const trimmed = title.replace(suffixPattern, "").trim();
  if (trimmed.length < 30) return null;

  const partNumber = (input.partNumber || "").trim();
  if (partNumber && !trimmed.toLowerCase().includes(partNumber.toLowerCase())) return null;
  if (trimmed.length > maxLength) return null;
  return trimmed;
}

export type Severity = "high" | "medium" | "low";

export type AutopilotFinding = {
  scope: "product" | "category" | "article" | "site";
  targetKey: string;
  url: string | null;
  code: string;
  severity: Severity;
  detail: string | null;
};

const SEVERITY_ORDER: Record<Severity, number> = { high: 0, medium: 1, low: 2 };

export function sortFindings(findings: AutopilotFinding[]): AutopilotFinding[] {
  return [...findings].sort((a, b) => {
    const bySeverity = SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity];
    if (bySeverity !== 0) return bySeverity;
    return a.code.localeCompare(b.code);
  });
}
