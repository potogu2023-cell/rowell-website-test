/**
 * Internal linking rules shared by the server renderer and the React client.
 *
 * The catalogue has two link problems: content pages never point at the
 * commercial pages, and category pages never point at individual products. The
 * rules below are deterministic and explainable on purpose - every link can be
 * traced back to a stationarity family the article actually discusses, or to a
 * documented default for its application area.
 *
 * Nothing here guesses at facts. A link says "this stationarity family is
 * discussed in this article", which is checkable from the text itself.
 */

export type CatalogSeries = "hplc" | "gc" | "prep" | "consumable";

export interface LinkableCategory {
  /** Landing-page slug under /categories/ */
  slug: string;
  /** Short name used in headings, e.g. "C18 columns" */
  label: string;
  /** Anchor-text variants; several keep the link profile from looking templated. */
  anchors: string[];
  /** Signals that qualify the link */
  patterns: RegExp[];
  /**
   * Strong signals only fire on the title, keywords or repeated body mentions.
   * Without this flag a single passing mention is enough.
   */
  strong: boolean;
}

/**
 * Order matters: earlier entries win ties. Specific families come before the
 * generic reversed-phase families they are often mistaken for.
 */
export const LINKABLE_CATEGORIES: LinkableCategory[] = [
  {
    slug: "kinetex-pfp-columns",
    label: "PFP / F5 columns",
    anchors: [
      "PFP and F5 columns for alternate selectivity",
      "pentafluorophenyl (PFP) columns",
      "Browse PFP / F5 column options",
    ],
    patterns: [/\bpfp\b/i, /pentafluorophenyl/i, /\bf5\b/i, /\bl43\b/i],
    strong: true,
  },
  {
    slug: "phenyl-hplc-columns",
    label: "Phenyl columns",
    anchors: [
      "phenyl stationary phases",
      "phenyl HPLC columns",
      "Browse phenyl column options",
    ],
    patterns: [/\bphenyl\b/i, /\bdiphenyl\b/i, /\bbiphenyl\b/i],
    strong: true,
  },
  {
    slug: "c18-columns",
    label: "C18 columns",
    anchors: [
      "C18 reversed-phase columns",
      "C18 HPLC columns",
      "Browse C18 reversed-phase columns",
      "C18 stationary phases in the catalog",
    ],
    patterns: [/\bc-?18\b/i, /octadecyl/i, /\bods\b/i, /reversed[-\s]?phase/i, /\brp[-\s]?hplc\b/i, /aq-c18/i],
    strong: false,
  },
  {
    slug: "c8-hplc-columns",
    label: "C8 columns",
    anchors: ["C8 HPLC columns", "C8 stationary phases", "Browse C8 column options"],
    patterns: [/\bc-?8\b/i, /\boctyl\b/i],
    strong: true,
  },
  {
    slug: "hilic-hplc-columns",
    label: "HILIC columns",
    anchors: [
      "HILIC columns for polar analytes",
      "HILIC HPLC columns",
      "Browse HILIC column options",
    ],
    patterns: [/\bhilic\b/i, /hydrophilic interaction/i, /\bzic\b/i],
    strong: true,
  },
  {
    slug: "chiral-hplc-columns",
    label: "Chiral columns",
    anchors: [
      "chiral HPLC columns",
      "enantioselective columns",
      "Browse chiral separation columns",
    ],
    patterns: [/chiral/i, /enantio/i, /stereoisomer/i, /racem/i, /cyclodextrin/i, /amylose/i],
    strong: true,
  },
  {
    slug: "gc-columns",
    label: "GC columns",
    anchors: [
      "GC capillary columns",
      "gas chromatography columns",
      "Browse GC column options",
    ],
    patterns: [/gas chromatograph/i, /\bgc\b/i, /gc-ms/i, /capillary column/i],
    strong: true,
  },
  {
    slug: "guard-columns",
    label: "Guard columns",
    anchors: [
      "HPLC guard columns",
      "guard cartridges and precolumns",
      "Browse guard column options",
    ],
    patterns: [/guard column/i, /guard cartridge/i, /\bpre-?column\b/i],
    strong: false,
  },
  {
    slug: "spe-cartridges",
    label: "SPE cartridges",
    anchors: [
      "SPE cartridges for sample cleanup",
      "solid-phase extraction cartridges",
      "Browse SPE cartridge options",
    ],
    patterns: [/solid[-\s]phase extraction/i, /\bspe\b/i, /quechers/i],
    strong: true,
  },
  {
    slug: "silica-columns",
    label: "Silica columns",
    anchors: [
      "bare silica columns for normal-phase work",
      "normal-phase silica columns",
      "Browse silica column options",
    ],
    patterns: [/bare silica/i, /normal[-\s]phase silica/i, /silica gel column/i],
    strong: true,
  },
  {
    slug: "cyano-columns",
    label: "Cyano columns",
    anchors: [
      "cyano (CN) columns",
      "nitrile stationary phases",
      "Browse cyano column options",
    ],
    patterns: [/cyano column/i, /\bcn column/i, /nitrile (?:stationary )?phase/i, /cyanopropyl/i],
    strong: true,
  },
  {
    slug: "amino-columns",
    label: "Amino columns",
    anchors: [
      "amino (NH2) columns",
      "aminopropyl stationary phases",
      "Browse amino column options",
    ],
    patterns: [/amino column/i, /\bnh2 column/i, /aminopropyl/i],
    strong: true,
  },
  {
    slug: "c4-columns",
    label: "C4 columns",
    anchors: [
      "C4 (butyl) columns for proteins",
      "butyl reversed-phase columns",
      "Browse C4 column options",
    ],
    patterns: [/\bc4 column/i, /\bc-4 column/i, /butyl column/i, /butyl phase/i],
    strong: true,
  },
  {
    slug: "filters",
    label: "Syringe filters",
    anchors: [
      "syringe filters for sample preparation",
      "membrane filters for HPLC samples",
      "Browse syringe filter options",
    ],
    patterns: [/syringe filter/i, /membrane filter/i, /filter membrane/i],
    strong: true,
  },
  {
    slug: "kinetex-hplc-columns",
    label: "Kinetex columns",
    anchors: ["Kinetex core-shell columns", "Phenomenex Kinetex columns"],
    patterns: [/kinetex/i],
    strong: true,
  },
  {
    slug: "agilent-poroshell-columns",
    label: "Poroshell columns",
    anchors: ["InfinityLab Poroshell columns", "Agilent Poroshell columns"],
    patterns: [/poroshell/i],
    strong: true,
  },
  {
    slug: "vials",
    label: "Autosampler vials",
    anchors: ["autosampler vials", "HPLC vials and closures", "Browse vial options"],
    patterns: [/\bvials?\b/i],
    strong: true,
  },
  {
    slug: "caps-septa",
    label: "Caps and septa",
    anchors: ["vial caps and septa", "screw and crimp closures", "Browse cap and septum options"],
    patterns: [/\bsepta?\b/i, /\bseptum\b/i, /screw cap/i, /crimp cap/i],
    strong: true,
  },
  {
    slug: "chromatography-syringes",
    label: "Syringes",
    anchors: ["chromatography syringes", "microlitre syringes", "Browse syringe options"],
    patterns: [/syringe/i],
    strong: true,
  },
  {
    slug: "hplc-fittings-tubing",
    label: "Fittings and tubing",
    anchors: ["HPLC fittings and tubing", "PEEK tubing and ferrules", "Browse fittings and tubing"],
    patterns: [/\bfittings?\b/i, /ferrule/i, /\bpeek\b/i, /\btubing\b/i],
    strong: true,
  },
];

/**
 * Documented fallback per application area.
 *
 * These are the consumable families an analytical laboratory is most likely to
 * need for the workflow, not a claim about the specific method in the article.
 * The rendered heading says "Related catalog" precisely because of this.
 */
export const APPLICATION_AREA_DEFAULTS: Record<string, string[]> = {
  pharmaceutical: ["c18-columns", "guard-columns"],
  clinical: ["c18-columns", "guard-columns"],
  chemical: ["c18-columns", "guard-columns"],
  biopharmaceutical: ["c18-columns", "guard-columns"],
  "food-safety": ["spe-cartridges", "c18-columns"],
  environmental: ["spe-cartridges", "c18-columns"],
};

const DEFAULT_AREA_LINKS = ["c18-columns", "guard-columns"];

export interface TopicInput {
  title?: string | null;
  keywords?: string | null;
  excerpt?: string | null;
  applicationArea?: string | null;
}

const CATEGORY_BY_SLUG = new Map(LINKABLE_CATEGORIES.map((entry) => [entry.slug, entry]));

function countMatches(patterns: RegExp[], text: string): number {
  if (!text) return 0;
  let total = 0;
  for (const pattern of patterns) {
    const global = new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`);
    const found = text.match(global);
    if (found) total += found.length;
  }
  return total;
}

function distinctMatches(patterns: RegExp[], text: string): number {
  if (!text) return 0;
  let total = 0;
  for (const pattern of patterns) if (pattern.test(text)) total += 1;
  return total;
}

/**
 * Scores every stationarity family against one article.
 *
 * A title mention is worth far more than a body mention, so a piece titled
 * "chiral separation of ..." is never outranked by a passing reference to C18.
 * Body evidence has to be repeated before it counts at all.
 */
export function scoreTopicCategories(input: TopicInput): Array<{ slug: string; score: number }> {
  const title = input.title || "";
  const keywords = input.keywords || "";
  const excerpt = input.excerpt || "";
  const scored: Array<{ slug: string; score: number }> = [];

  for (const entry of LINKABLE_CATEGORIES) {
    const titleHits = distinctMatches(entry.patterns, title);
    const keywordHits = distinctMatches(entry.patterns, keywords);
    const bodyHits = countMatches(entry.patterns, excerpt);

    if (entry.strong && titleHits === 0 && keywordHits === 0) continue;
    if (titleHits === 0 && keywordHits === 0 && bodyHits < 2) continue;

    const score = titleHits * 9 + keywordHits * 4 + Math.min(6, bodyHits);
    if (score > 0) scored.push({ slug: entry.slug, score });
  }

  scored.sort((left, right) => right.score - left.score || left.slug.localeCompare(right.slug));

  // A PFP hit usually carries a "phenyl" mention with it; showing both is noise.
  const slugs = scored.map((entry) => entry.slug);
  if (slugs.includes("kinetex-pfp-columns")) {
    return scored.filter((entry) => entry.slug !== "phenyl-hplc-columns");
  }
  return scored;
}

/**
 * The two or three catalogue pages an article should link to.
 *
 * Signal-based matches come first. If the text only supports one family, the
 * application-area defaults fill the gap so no article is a dead end.
 */
export function selectTopicCategorySlugs(input: TopicInput, limit = 3): string[] {
  const ranked = scoreTopicCategories(input);
  const chosen: string[] = [];
  for (const entry of ranked) {
    if (chosen.length >= 2) break;
    chosen.push(entry.slug);
  }

  const defaults = APPLICATION_AREA_DEFAULTS[(input.applicationArea || "").toLowerCase()] || DEFAULT_AREA_LINKS;
  for (const slug of defaults) {
    if (chosen.length >= 2) break;
    if (!chosen.includes(slug)) chosen.push(slug);
  }

  // A clearly dominant third family is worth a link; a weak one is not.
  const third = ranked[2];
  if (third && chosen.length === 2 && !chosen.includes(third.slug) && third.score >= 10) {
    chosen.push(third.slug);
  }

  return chosen.slice(0, limit);
}

/** Signal-only matches, used for the reverse index (category page -> articles). */
export function signalCategorySlugs(input: TopicInput, minimumScore = 5): string[] {
  return scoreTopicCategories(input)
    .filter((entry) => entry.score >= minimumScore)
    .slice(0, 3)
    .map((entry) => entry.slug);
}

export function categoryLabel(slug: string): string {
  return CATEGORY_BY_SLUG.get(slug)?.label || "related products";
}

/** Deterministic 32-bit hash so link selection is stable across processes. */
function hashString(value: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Picks `count` distinct positions out of `total`, seeded by the page identity.
 *
 * Different articles therefore send visitors to different representative
 * products instead of every page repeating the same six part numbers.
 */
export function seededIndices(seed: string, count: number, total: number): number[] {
  if (total <= 0 || count <= 0) return [];
  const limit = Math.min(count, total);
  const random = mulberry32(hashString(seed));
  const picked = new Set<number>();
  let guard = 0;
  while (picked.size < limit && guard < total * 4) {
    picked.add(Math.floor(random() * total));
    guard += 1;
  }
  if (picked.size < limit) {
    for (let index = 0; index < total && picked.size < limit; index += 1) picked.add(index);
  }
  return Array.from(picked).sort((left, right) => left - right);
}

export function anchorForCategory(slug: string, seed: string): string {
  const entry = CATEGORY_BY_SLUG.get(slug);
  if (!entry || entry.anchors.length === 0) return categoryLabel(slug);
  return entry.anchors[hashString(`${seed}:${slug}`) % entry.anchors.length];
}

/** Trimmed anchor text for a product link: brand + short descriptor + part number. */
export function productAnchor(product: {
  brand?: string | null;
  name?: string | null;
  partNumber?: string | null;
}): string {
  const name = (product.name || "").replace(/\s+/g, " ").trim();
  const brand = (product.brand || "").trim();
  const part = (product.partNumber || "").trim();

  let base = name;
  if (brand && base.toLowerCase().startsWith(brand.toLowerCase())) {
    base = base.slice(brand.length).replace(/^[\s|,\-]+/, "");
  }
  if (base.length > 78) base = `${base.slice(0, 75).replace(/[\s,;:/-]+$/, "")}...`;
  if (brand && base) return `${brand} ${base}`;
  return base || part || "product";
}
