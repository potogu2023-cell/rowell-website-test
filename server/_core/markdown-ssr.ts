/**
 * Dependency-free Markdown to HTML renderer for server-rendered fallbacks.
 *
 * Background: the legacy fallback for `/resources/*` and `/learning/*` collapsed
 * the whole article into a single `<p>`. Every published guide therefore reached
 * crawlers without a heading hierarchy, without lists and without tables, which
 * made long-form content look like thin duplicated text. This renderer keeps the
 * document structure that the author actually wrote.
 *
 * Supported: ATX headings, paragraphs, unordered/ordered lists, tables,
 * blockquotes, horizontal rules, inline code, bold, italic, and links.
 *
 * All input is HTML-escaped before any transformation, so the output can only
 * contain markup produced here.
 */

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#039;",
};

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char] ?? char);
}

function renderInline(raw: string): string {
  let out = escapeHtml(raw.trim());
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/__([^_]+)__/g, "<strong>$1</strong>");
  out = out.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:!?]|$)/g, "$1<em>$2</em>");
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_match, label: string, href: string) => {
    const safeHref = /^(?:\/|#|https?:\/\/)/i.test(href) ? href : "#";
    return `<a href="${safeHref}">${label}</a>`;
  });
  return out;
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

export interface MarkdownRenderOptions {
  /** Drop a leading `# Title` line when the page already renders its own H1. */
  stripLeadingTitle?: string;
  /** Hard cap on rendered source length so one outlier cannot bloat the HTML. */
  maxInputLength?: number;
}

export function renderMarkdownToHtml(markdown: string, options: MarkdownRenderOptions = {}): string {
  if (!markdown) return "";

  let source = markdown.replace(/\r\n?/g, "\n");

  const titleToStrip = options.stripLeadingTitle?.trim();
  if (titleToStrip) {
    source = source.replace(/^\s*#\s+([^\n]*)\n+/, (match, heading: string) => {
      const normalize = (value: string) => value.replace(/\s+/g, " ").trim().toLowerCase();
      return normalize(heading) === normalize(titleToStrip) ? "" : match;
    });
  }

  // The source records mix Markdown with a little inline HTML. Normalise the
  // tags that carry meaning (line breaks, rules) and drop the rest so the
  // output stays predictable.
  source = source
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<hr\s*\/?>/gi, "\n---\n")
    .replace(/<\/?(?:p|div|span|section|strong|em|b|i)\b[^>]*>/gi, "");

  const limit = options.maxInputLength ?? 14000;
  if (source.length > limit) {
    const cut = source.lastIndexOf("\n\n", limit);
    source = source.slice(0, cut > limit * 0.6 ? cut : limit);
  }

  const lines = source.split("\n");
  const blocks: string[] = [];

  let paragraph: string[] = [];
  let listType: "ul" | "ol" | null = null;
  let listItems: string[] = [];
  let tableRows: string[] = [];
  let quoteLines: string[] = [];

  const flushParagraph = () => {
    if (!paragraph.length) return;
    blocks.push(`<p>${paragraph.map(renderInline).join(" ")}</p>`);
    paragraph = [];
  };

  const flushList = () => {
    if (!listType) return;
    const items = listItems.map((item) => `<li>${renderInline(item)}</li>`).join("");
    blocks.push(`<${listType}>${items}</${listType}>`);
    listType = null;
    listItems = [];
  };

  const flushTable = () => {
    if (!tableRows.length) return;
    const rows = tableRows.map(splitRow);
    const separatorIndex = rows.findIndex((row) => row.length > 0 && row.every((cell) => /^:?-{2,}:?$/.test(cell)));
    const headerIndex = separatorIndex > 0 ? separatorIndex - 1 : 0;
    const header = rows[headerIndex];
    const body = rows.slice(separatorIndex >= 0 ? separatorIndex + 1 : headerIndex + 1);
    const head = `<thead><tr>${header.map((cell) => `<th>${renderInline(cell)}</th>`).join("")}</tr></thead>`;
    const bodyHtml = body.length
      ? `<tbody>${body.map((row) => `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join("")}</tr>`).join("")}</tbody>`
      : "";
    blocks.push(`<div class="ssr-table"><table>${head}${bodyHtml}</table></div>`);
    tableRows = [];
  };

  const flushQuote = () => {
    if (!quoteLines.length) return;
    blocks.push(`<blockquote>${quoteLines.map(renderInline).join(" ")}</blockquote>`);
    quoteLines = [];
  };

  const flushAll = () => {
    flushParagraph();
    flushList();
    flushTable();
    flushQuote();
  };

  for (const rawLine of lines) {
    const line = rawLine.replace(/\s+$/, "");
    const trimmed = line.trim();

    if (!trimmed) {
      flushAll();
      continue;
    }

    if (/^\|.*\|$/.test(trimmed)) {
      flushParagraph();
      flushList();
      flushQuote();
      tableRows.push(trimmed);
      continue;
    }
    if (tableRows.length) flushTable();

    const heading = /^(#{1,6})\s+(.*)$/.exec(trimmed);
    if (heading) {
      flushParagraph();
      flushList();
      flushQuote();
      const level = Math.min(6, Math.max(2, heading[1].length));
      const text = heading[2].replace(/\s*#+\s*$/, "");
      blocks.push(`<h${level}>${renderInline(text)}</h${level}>`);
      continue;
    }

    if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      flushParagraph();
      flushList();
      flushQuote();
      blocks.push("<hr />");
      continue;
    }

    if (/^>\s?/.test(trimmed)) {
      flushParagraph();
      flushList();
      quoteLines.push(trimmed.replace(/^>\s?/, ""));
      continue;
    }
    if (quoteLines.length) flushQuote();

    const unordered = /^[-*+]\s+(.*)$/.exec(trimmed);
    const ordered = /^\d+[.)]\s+(.*)$/.exec(trimmed);
    if (unordered || ordered) {
      flushParagraph();
      const nextType = unordered ? "ul" : "ol";
      if (listType && listType !== nextType) flushList();
      listType = nextType;
      listItems.push((unordered ?? ordered)![1]);
      continue;
    }
    if (listType && /^\s{2,}/.test(line)) {
      listItems[listItems.length - 1] = `${listItems[listItems.length - 1]} ${trimmed}`;
      continue;
    }
    flushList();

    paragraph.push(trimmed);
  }

  flushAll();
  return blocks.join("\n");
}

/** Plain-text projection used for Meta description fallbacks and link checks. */
export function markdownToPlainText(markdown: string, limit = 400): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]*>/g, " ")
    .replace(/[#>*_`|]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, limit);
}
