import type { SeoLanguage } from "./static-seo";

/**
 * Display-only product family mapping (Batch B2).
 *
 * The catalogue stores "Other" for most rows in `category`, while `productType`
 * still carries the real family. This module maps the recorded `productType`
 * (plus an optional `phaseType`) to a display family and the matching category
 * landing page. It NEVER changes the database, tRPC inputs/outputs, filter
 * parameters or the recorded values: unknown types fall back to the recorded
 * string and filters keep submitting the original `productType`.
 */
export type ProductFamilyKey =
  | "hplc-columns"
  | "gc-columns"
  | "guard-columns"
  | "spe-cartridges"
  | "filters"
  | "vials"
  | "caps-septa"
  | "chromatography-syringes"
  | "hplc-fittings-tubing"
  | "gc-inlet"
  | "other";

export const FAMILY_LABELS: Record<ProductFamilyKey, Record<SeoLanguage, string>> = {
  "hplc-columns": {
    en: "HPLC / UHPLC Columns",
    zh: "液相色谱柱",
    ja: "HPLC / UHPLC カラム",
    ko: "HPLC / UHPLC 컬럼",
    ru: "Колонки HPLC / UHPLC",
    es: "Columnas HPLC / UHPLC",
    pt: "Colunas HPLC / UHPLC",
    ar: "أعمدة HPLC / UHPLC",
  },
  "gc-columns": {
    en: "GC Columns",
    zh: "气相色谱柱",
    ja: "GC カラム",
    ko: "GC 컬럼",
    ru: "Колонки GC",
    es: "Columnas GC",
    pt: "Colunas GC",
    ar: "أعمدة GC",
  },
  "guard-columns": {
    en: "Guard Columns",
    zh: "保护柱",
    ja: "ガードカラム",
    ko: "가드 컬럼",
    ru: "Защитные колонки",
    es: "Columnas de guarda",
    pt: "Colunas de guarda",
    ar: "أعمدة الحماية",
  },
  "spe-cartridges": {
    en: "SPE Cartridges",
    zh: "固相萃取柱",
    ja: "SPE カートリッジ",
    ko: "SPE 카트리지",
    ru: "Картриджи SPE",
    es: "Cartuchos SPE",
    pt: "Cartuchos SPE",
    ar: "خراطيش SPE",
  },
  filters: {
    en: "Syringe & Membrane Filters",
    zh: "针式过滤器与滤膜",
    ja: "シリンジフィルター・メンブレンフィルター",
    ko: "주사기 필터 및 멤브레인 필터",
    ru: "Шприцевые и мембранные фильтры",
    es: "Filtros de jeringa y membrana",
    pt: "Filtros de seringa e membrana",
    ar: "مرشحات الحقن والغشاء",
  },
  vials: {
    en: "Chromatography Vials",
    zh: "色谱样品瓶",
    ja: "クロマトグラフィーバイアル",
    ko: "크로마토그래피 바이알",
    ru: "Виалы для хроматографии",
    es: "Viales de cromatografía",
    pt: "Frascos de cromatografia",
    ar: "قوارير الكروماتوغرافيا",
  },
  "caps-septa": {
    en: "Vial Caps & Septa",
    zh: "瓶盖与隔垫",
    ja: "バイアルキャップ・セプタム",
    ko: "바이알 캡 및 셉텀",
    ru: "Крышки и септы для виал",
    es: "Tapones y septos para viales",
    pt: "Tampas e septos para frascos",
    ar: "أغطية وحواجز القوارير",
  },
  "chromatography-syringes": {
    en: "Chromatography Syringes",
    zh: "色谱进样针",
    ja: "クロマトグラフィー用シリンジ",
    ko: "크로마토그래피 주사기",
    ru: "Шприцы для хроматографии",
    es: "Jeringas de cromatografía",
    pt: "Seringas de cromatografia",
    ar: "محاقن الكروماتوغرافيا",
  },
  "hplc-fittings-tubing": {
    en: "Flow Path & Fittings",
    zh: "管路与接头",
    ja: "流路・継手",
    ko: "유로 및 피팅",
    ru: "Тракт и фитинги",
    es: "Vía de flujo y conexiones",
    pt: "Caminho de fluxo e conexões",
    ar: "مسار التدفق والتوصيلات",
  },
  "gc-inlet": {
    en: "GC Inlet Consumables",
    zh: "GC 进样口耗材",
    ja: "GC 注入口消耗品",
    ko: "GC 주입구 소모품",
    ru: "Расходные материалы инжектора GC",
    es: "Consumibles de inyector GC",
    pt: "Consumíveis de injetor GC",
    ar: "مستهلكات مدخل GC",
  },
  other: {
    en: "Other",
    zh: "其他",
    ja: "その他",
    ko: "기타",
    ru: "Прочее",
    es: "Otros",
    pt: "Outros",
    ar: "أخرى",
  },
};

const FAMILY_SLUG: Record<ProductFamilyKey, string> = {
  "hplc-columns": "hplc-columns",
  "gc-columns": "gc-columns",
  "guard-columns": "guard-columns",
  "spe-cartridges": "spe-cartridges",
  filters: "filters",
  vials: "vials",
  "caps-septa": "caps-septa",
  "chromatography-syringes": "chromatography-syringes",
  "hplc-fittings-tubing": "hplc-fittings-tubing",
  "gc-inlet": "gc-columns",
  other: "",
};

/** Lowercased, whitespace-normalised productType → display family. */
const PRODUCT_TYPE_FAMILY: Record<string, ProductFamilyKey> = {
  // HPLC / UHPLC columns
  "hplc column": "hplc-columns",
  "analytical column": "hplc-columns",
  "uhplc column": "hplc-columns",
  "uplc column": "hplc-columns",
  "uplc/uhplc column": "hplc-columns",
  "capillary hplc column": "hplc-columns",
  "semi-preparative hplc column": "hplc-columns",
  // GC columns
  "gc column": "gc-columns",
  "gc capillary column": "gc-columns",
  "capillary gc column": "gc-columns",
  // Guard columns
  "guard cartridge": "guard-columns",
  "hplc guard column": "guard-columns",
  "hplc guard cartridge": "guard-columns",
  "semi-preparative guard cartridges": "guard-columns",
  // SPE
  "spe cartridge": "spe-cartridges",
  "solid phase extraction cartridge": "spe-cartridges",
  "solid phase extraction": "spe-cartridges",
  // Filters
  "syringe filter": "filters",
  "membrane filter": "filters",
  "syringe & membrane filter": "filters",
  "syringe and membrane filter": "filters",
  "syringe filters": "filters",
  "membrane filters": "filters",
  // Vials
  "chromatography vial": "vials",
  "chromatography vials": "vials",
  vials: "vials",
  vial: "vials",
  // Caps & septa
  "vial cap and septum": "caps-septa",
  "caps & septa": "caps-septa",
  "caps and septa": "caps-septa",
  "chromatography vial cap and septum": "caps-septa",
  "chromatography vial kit": "caps-septa",
  // Syringes
  "chromatography syringe": "chromatography-syringes",
  syringes: "chromatography-syringes",
  "gc autosampler syringe": "chromatography-syringes",
  "hplc autosampler syringe": "chromatography-syringes",
  "autosampler syringe": "chromatography-syringes",
  // Flow path
  "chromatography fitting and tubing": "hplc-fittings-tubing",
  "fittings & tubing": "hplc-fittings-tubing",
  "fittings and tubing": "hplc-fittings-tubing",
  tubing: "hplc-fittings-tubing",
  "chromatography union fitting": "hplc-fittings-tubing",
  "chromatography reducing union fitting": "hplc-fittings-tubing",
  "column coupler": "hplc-fittings-tubing",
  kit: "hplc-fittings-tubing",
  // GC inlet
  "gc inlet liner": "gc-inlet",
};

const PHASE_SLUG_RULES: Array<[RegExp, string]> = [
  [/c18|ods|octadecyl/i, "c18-columns"],
  [/\bc8\b|octyl/i, "c8-hplc-columns"],
  [/phenyl/i, "phenyl-hplc-columns"],
  [/pfp|pentafluoro|fluorophenyl/i, "pfp-columns"],
  [/cyano|cn\b/i, "cyano-columns"],
  [/amino/i, "amino-columns"],
  [/\bc4\b|butyl/i, "c4-columns"],
  [/hilic/i, "hilic-hplc-columns"],
  [/chiral/i, "chiral-hplc-columns"],
  [/diol/i, "diol-columns"],
  [/c30/i, "c30-columns"],
  [/silica/i, "silica-columns"],
];

export interface ProductFamilyInput {
  productType?: string | null;
  phaseType?: string | null;
}

export interface ProductFamilyResult {
  key: ProductFamilyKey;
  /** True only when the recorded productType is in the explicit whitelist. */
  matched: boolean;
  /** Category landing slug, or "" when the record is not mapped. */
  slug: string;
  /** Recorded productType exactly as stored (trimmed). */
  rawType: string;
}

function normalizeType(value: string | null | undefined): string {
  return (value ?? "").trim().replace(/\s+/g, " ").toLowerCase();
}

export function resolveProductFamily(input: ProductFamilyInput): ProductFamilyResult {
  const rawType = (input.productType ?? "").trim();
  const normalized = normalizeType(input.productType);
  const key = PRODUCT_TYPE_FAMILY[normalized];
  if (!key) {
    return { key: "other", matched: false, slug: "", rawType };
  }
  let slug = FAMILY_SLUG[key];
  if (key === "hplc-columns") {
    const phase = input.phaseType ?? "";
    const phaseMatch = PHASE_SLUG_RULES.find(([pattern]) => pattern.test(phase));
    if (phaseMatch) slug = phaseMatch[1];
  }
  if (key === "gc-columns") {
    const context = `${input.productType ?? ""} ${input.phaseType ?? ""}`;
    if (/packed/i.test(context)) slug = "packed-gc-columns";
    else if (/capillary/i.test(context)) slug = "capillary-gc-columns";
  }
  return { key, matched: true, slug, rawType };
}

/** Display label: mapped family in the requested language, else recorded text. */
export function productFamilyLabel(input: ProductFamilyInput, language?: string | null): string {
  const code = (language ?? "en").trim().toLowerCase().split("-")[0] as SeoLanguage;
  const result = resolveProductFamily(input);
  if (!result.matched) return result.rawType;
  return FAMILY_LABELS[result.key][code] ?? FAMILY_LABELS[result.key].en;
}

/** Category landing slug for a product record ("" when unknown). */
export function productFamilySlug(input: ProductFamilyInput): string {
  return resolveProductFamily(input).slug;
}
