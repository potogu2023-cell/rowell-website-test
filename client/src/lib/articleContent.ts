/**
 * Legacy article records embed a metadata block at the top of the Markdown body
 * ("Article ID / Category / Subcategory / Author / Published Date"). That block
 * frequently disagrees with the database fields and with the Article JSON-LD, and
 * it exposes the import tool as the author ("Author: Manus AI"). Rendering it as
 * page content produces contradictory dates and authorship on the same URL.
 *
 * The pages already render the authoritative author and date from the database,
 * so the in-body copy is removed at render time. Fixing 400+ records in the
 * database is a separate data migration; this keeps the rendered output correct
 * in the meantime and is a no-op for records that never had the block.
 */

const META_FIELD = /^(?:Article ID|Category|Subcategory|Author|Published Date|Published|Last Updated|Updated Date|Updated|Reading Time|Estimated Reading Time|Keywords|Tags|Reviewed By)\s*:/i;

function normalize(value: string): string {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}

export function prepareArticleMarkdown(raw: string | null | undefined, title?: string): string {
  if (!raw) return "";

  let text = raw.replace(/\r\n?/g, "\n");

  // 1. A leading H1 repeats the page title and creates a second H1 on the page.
  text = text.replace(/^\s*#\s+([^\n]*)\n+/, (match, heading: string) => {
    if (!title) return match;
    return normalize(heading) === normalize(title) ? "" : match;
  });

  // 2. Drop the legacy in-body metadata block, which duplicates (and often
  //    contradicts) the author and date the page already renders. The block is
  //    always at the top and may use newlines or <br> as its separator.
  const HEAD = 900;
  const headRaw = text.slice(0, HEAD);
  const headLines = headRaw.replace(/<br\s*\/?>/gi, "\n").split("\n");

  let cursor = 0;
  let metaFields = 0;
  while (cursor < headLines.length && cursor < 14) {
    const probe = headLines[cursor]
      .replace(/\*\*/g, "")
      .replace(/^#{1,6}\s*/, "")
      .trim();

    if (!probe) {
      cursor += 1;
      continue;
    }
    if (META_FIELD.test(probe)) {
      metaFields += 1;
      cursor += 1;
      continue;
    }
    break;
  }

  if (metaFields >= 2) {
    // Skip the horizontal rule that usually separated the block from the body.
    while (cursor < headLines.length && /^\s*(?:-{3,}|\*{3,}|_{3,})?\s*$/.test(headLines[cursor])) {
      cursor += 1;
    }
    text = `${headLines.slice(cursor).join("\n")}${text.slice(HEAD)}`;
  }

  return text.replace(/^\n+/, "").trim();
}
