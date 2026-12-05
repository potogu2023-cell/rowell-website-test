/**
 * Catalogue rows store `detailedDescription` as markdown. Two renderers need it:
 * the product card shows a short plain-text preview, and the detail page shows
 * the formatted blocks. Stripping the syntax here keeps the card from printing
 * "## Product overview" and stray asterisks into a three-line clamp.
 */

const MD_IMAGE = /!\[[^\]]*\]\([^)]*\)/g;
const MD_LINK = /\[([^\]]*)\]\([^)]*\)/g;
const MD_FENCE = /```[\s\S]*?```/g;
const MD_HEADING = /^#{1,6}\s+/gm;
const MD_BULLET = /^\s*(?:[-*+]|\d+[.)])\s+/gm;
const MD_BOLD = /\*\*([^*]+)\*\*/g;
const MD_UNDERSCORE = /__([^_]+)__/g;
const MD_INLINE = /[*_`>~#]/g;

export function markdownToPlainText(value?: string | null): string {
  if (!value) return "";
  return value
    .replace(/\r\n?/g, "\n")
    .replace(MD_FENCE, " ")
    .replace(MD_IMAGE, " ")
    .replace(MD_LINK, "$1")
    .replace(MD_HEADING, "")
    .replace(MD_BULLET, "")
    .replace(MD_BOLD, "$1")
    .replace(MD_UNDERSCORE, "$1")
    .replace(MD_INLINE, "")
    .replace(/^\s*[-=]{3,}\s*$/gm, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * A single-sentence preview for the catalogue card. The cut is made on a word
 * boundary when one exists, so an English sentence does not end mid-word, and
 * no ellipsis is added when the text already fits.
 */
export function markdownPreview(value?: string | null, maxLength = 200): string {
  const text = markdownToPlainText(value);
  if (text.length <= maxLength) return text;
  const slice = text.slice(0, maxLength);
  const boundary = slice.lastIndexOf(" ");
  const trimmed = (boundary > maxLength * 0.6 ? slice.slice(0, boundary) : slice).replace(/[\s,;:.!?–—-]+$/, "");
  return `${trimmed}…`;
}
