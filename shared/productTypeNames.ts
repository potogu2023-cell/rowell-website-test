import type { SeoLanguage } from "./static-seo";

/**
 * Display names for the `products.productType` / `products.category` values.
 *
 * These strings are free-text columns in the catalogue, not slugs, so the
 * lookup key is the value itself normalised to lower case. Translating them at
 * render time keeps the stored data untouched: filters, share links and
 * `?productTypes=HPLC%20Column` URLs keep using the English value, and only the
 * label the visitor reads changes.
 *
 * A value that is not listed here falls back to the recorded English string —
 * never to a machine translation and never to an invented label.
 */
export const PRODUCT_TYPE_NAMES: Record<string, Partial<Record<SeoLanguage, string>>> = {
  "hplc column": {
    zh: "HPLC色谱柱",
    en: "HPLC Column",
    ja: "HPLCカラム",
    ko: "HPLC 컬럼",
    ru: "Колонки ВЭЖХ",
    es: "Columnas HPLC",
    pt: "Colunas HPLC",
    ar: "أعمدة HPLC",
  },
  "gc column": {
    zh: "气相色谱柱",
    en: "GC Column",
    ja: "GCカラム",
    ko: "GC 컬럼",
    ru: "Колонки ГХ",
    es: "Columnas GC",
    pt: "Colunas GC",
    ar: "أعمدة GC",
  },
  "spe cartridge": {
    zh: "固相萃取柱",
    en: "SPE Cartridge",
    ja: "SPEカートリッジ",
    ko: "SPE 카트리지",
    ru: "SPE картриджи",
    es: "Cartuchos SPE",
    pt: "Cartuchos SPE",
    ar: "خراطيش SPE",
  },
  "guard cartridge": {
    zh: "保护柱芯",
    en: "Guard Cartridge",
    ja: "ガードカートリッジ",
    ko: "가드 카트리지",
    ru: "Защитные картриджи",
    es: "Cartuchos de guarda",
    pt: "Cartuchos de guarda",
    ar: "خراطيش الحماية",
  },
  "hplc guard column": {
    zh: "HPLC保护柱",
    en: "HPLC Guard Column",
    ja: "HPLCガードカラム",
    ko: "HPLC 가드 컬럼",
    ru: "Защитные колонки ВЭЖХ",
    es: "Columnas de guarda HPLC",
    pt: "Colunas de guarda HPLC",
    ar: "أعمدة حماية HPLC",
  },
  "syringe filter": {
    zh: "针式过滤器",
    en: "Syringe Filter",
    ja: "シリンジフィルター",
    ko: "시린지 필터",
    ru: "Шприцевые фильтры",
    es: "Filtros de jeringa",
    pt: "Filtros de seringa",
    ar: "مرشحات المحاقن",
  },
  "analytical column": {
    zh: "分析柱",
    en: "Analytical Column",
    ja: "分析カラム",
    ko: "분석 컬럼",
    ru: "Аналитические колонки",
    es: "Columnas analíticas",
    pt: "Colunas analíticas",
    ar: "أعمدة تحليلية",
  },
  "chiral column": {
    zh: "手性柱",
    en: "Chiral Column",
    ja: "キラルカラム",
    ko: "키랄 컬럼",
    ru: "Хиральные колонки",
    es: "Columnas quirales",
    pt: "Colunas quirais",
    ar: "أعمدة كيرالية",
  },
  "gc capillary column": {
    zh: "气相毛细管柱",
    en: "GC Capillary Column",
    ja: "キャピラリーGCカラム",
    ko: "GC 모세관 컬럼",
    ru: "Капиллярные колонки ГХ",
    es: "Columnas capilares GC",
    pt: "Colunas capilares GC",
    ar: "أعمدة GC الشعرية",
  },
  "capillary gc column": {
    zh: "毛细管气相色谱柱",
    en: "Capillary GC Column",
    ja: "キャピラリーGCカラム",
    ko: "모세관 GC 컬럼",
    ru: "Капиллярные колонки ГХ",
    es: "Columnas capilares GC",
    pt: "Colunas capilares GC",
    ar: "أعمدة GC الشعرية",
  },
  "chromatography syringe": {
    zh: "色谱进样针",
    en: "Chromatography Syringe",
    ja: "クロマトグラフィー用シリンジ",
    ko: "크로마토그래피 주사기",
    ru: "Хроматографические шприцы",
    es: "Jeringas de cromatografía",
    pt: "Seringas de cromatografia",
    ar: "محاقن كروماتوغرافيا",
  },
  "chromatography vial": {
    zh: "色谱样品瓶",
    en: "Chromatography Vial",
    ja: "クロマトグラフィーバイアル",
    ko: "크로마토그래피 바이알",
    ru: "Хроматографические флаконы",
    es: "Viales de cromatografía",
    pt: "Frascos de cromatografia",
    ar: "قوارير كروماتوغرافيا",
  },
  "chromatography fitting and tubing": {
    zh: "色谱接头与管路",
    en: "Chromatography Fitting and Tubing",
    ja: "クロマトグラフィー用継手・配管",
    ko: "크로마토그래피 피팅 및 튜빙",
    ru: "Хроматографические фитинги и трубки",
    es: "Conexiones y tubos de cromatografía",
    pt: "Conexões e tubos de cromatografia",
    ar: "وصلات وأنابيب كروماتوغرافيا",
  },
  "fittings & tubing": {
    zh: "接头与管路",
    en: "Fittings & Tubing",
    ja: "継手・配管",
    ko: "피팅 및 튜빙",
    ru: "Фитинги и трубки",
    es: "Conexiones y tubos",
    pt: "Conexões e tubos",
    ar: "الوصلات والأنابيب",
  },
  "syringes": {
    zh: "注射器",
    en: "Syringes",
    ja: "シリンジ",
    ko: "주사기",
    ru: "Шприцы",
    es: "Jeringas",
    pt: "Seringas",
    ar: "المحاقن",
  },
  "tubing": {
    zh: "管路",
    en: "Tubing",
    ja: "チュービング",
    ko: "튜빙",
    ru: "Трубки",
    es: "Tubos",
    pt: "Tubos",
    ar: "الأنابيب",
  },
  "kit": {
    zh: "套装",
    en: "Kit",
    ja: "キット",
    ko: "키트",
    ru: "Набор",
    es: "Kit",
    pt: "Kit",
    ar: "طقم",
  },
  "vial cap and septum": {
    zh: "样品瓶盖与隔垫",
    en: "Vial Cap and Septum",
    ja: "バイアルキャップ・セプタ",
    ko: "바이알 캡 및 격막",
    ru: "Крышки и септы для флаконов",
    es: "Tapas y septos para viales",
    pt: "Tampas e septos para frascos",
    ar: "أغطية وحواجز القوارير",
  },
  "solid phase extraction cartridge": {
    zh: "固相萃取小柱",
    en: "Solid Phase Extraction Cartridge",
    ja: "固相抽出カートリッジ",
    ko: "고체상 추출 카트리지",
    ru: "Картриджи для ТФЭ",
    es: "Cartuchos de extracción en fase sólida",
    pt: "Cartuchos de extração em fase sólida",
    ar: "خراطيش الاستخلاص بالطور الصلب",
  },
  "vials": {
    zh: "样品瓶",
    en: "Vials",
    ja: "バイアル",
    ko: "바이알",
    ru: "Флаконы",
    es: "Viales",
    pt: "Frascos",
    ar: "القوارير",
  },
  "gc inlet liner": {
    zh: "气相进样口衬管",
    en: "GC Inlet Liner",
    ja: "GC注入口ライナー",
    ko: "GC 주입구 라이너",
    ru: "Лайнеры ввода ГХ",
    es: "Revestimientos de entrada GC",
    pt: "Revestimentos de entrada GC",
    ar: "بطانات مدخل GC",
  },
  "uplc/uhplc column": {
    zh: "UPLC/UHPLC色谱柱",
    en: "UPLC/UHPLC Column",
    ja: "UPLC/UHPLCカラム",
    ko: "UPLC/UHPLC 컬럼",
    ru: "Колонки UPLC/UHPLC",
    es: "Columnas UPLC/UHPLC",
    pt: "Colunas UPLC/UHPLC",
    ar: "أعمدة UPLC/UHPLC",
  },
  "caps & septa": {
    zh: "瓶盖与隔垫",
    en: "Caps & Septa",
    ja: "キャップ・セプタ",
    ko: "캡 및 격막",
    ru: "Крышки и септы",
    es: "Tapas y septos",
    pt: "Tampas e septos",
    ar: "الأغطية والحواجز",
  },
  "chromatography union fitting": {
    zh: "色谱转接接头",
    en: "Chromatography Union Fitting",
    ja: "クロマトグラフィー用ユニオン継手",
    ko: "크로마토그래피 유니온 피팅",
    ru: "Хроматографические соединительные фитинги",
    es: "Conexiones de unión de cromatografía",
    pt: "Conexões de união de cromatografia",
    ar: "وصلات توصيل كروماتوغرافيا",
  },
  "uplc column": {
    zh: "UPLC色谱柱",
    en: "UPLC Column",
    ja: "UPLCカラム",
    ko: "UPLC 컬럼",
    ru: "Колонки UPLC",
    es: "Columnas UPLC",
    pt: "Colunas UPLC",
    ar: "أعمدة UPLC",
  },
  "chromatography vial cap and septum": {
    zh: "色谱瓶盖与隔垫",
    en: "Chromatography Vial Cap and Septum",
    ja: "クロマトグラフィーバイアルキャップ・セプタ",
    ko: "크로마토그래피 바이알 캡 및 격막",
    ru: "Крышки и септы для хроматографических флаконов",
    es: "Tapas y septos para viales de cromatografía",
    pt: "Tampas e septos para frascos de cromatografia",
    ar: "أغطية وحواجز قوارير كروماتوغرافيا",
  },
  "capillary hplc column": {
    zh: "毛细管HPLC柱",
    en: "Capillary HPLC Column",
    ja: "キャピラリーHPLCカラム",
    ko: "모세관 HPLC 컬럼",
    ru: "Капиллярные колонки ВЭЖХ",
    es: "Columnas HPLC capilares",
    pt: "Colunas HPLC capilares",
    ar: "أعمدة HPLC الشعرية",
  },
  "semi-preparative hplc column": {
    zh: "半制备HPLC柱",
    en: "Semi-Preparative HPLC Column",
    ja: "半分取HPLCカラム",
    ko: "반분취 HPLC 컬럼",
    ru: "Полупрепаративные колонки ВЭЖХ",
    es: "Columnas HPLC semipreparativas",
    pt: "Colunas HPLC semipreparativas",
    ar: "أعمدة HPLC شبه تحضيرية",
  },
  "semi-preparative guard cartridges": {
    zh: "半制备保护柱芯",
    en: "Semi-Preparative Guard Cartridges",
    ja: "半分取ガードカートリッジ",
    ko: "반분취 가드 카트리지",
    ru: "Полупрепаративные защитные картриджи",
    es: "Cartuchos de guarda semipreparativos",
    pt: "Cartuchos de guarda semipreparativos",
    ar: "خراطيش حماية شبه تحضيرية",
  },
  "column coupler": {
    zh: "柱连接器",
    en: "Column Coupler",
    ja: "カラムカプラー",
    ko: "컬럼 커플러",
    ru: "Соединители колонок",
    es: "Acopladores de columna",
    pt: "Acopladores de coluna",
    ar: "وصلات الأعمدة",
  },
  "hplc guard cartridge": {
    zh: "HPLC保护柱芯",
    en: "HPLC Guard Cartridge",
    ja: "HPLCガードカートリッジ",
    ko: "HPLC 가드 카트리지",
    ru: "Защитные картриджи ВЭЖХ",
    es: "Cartuchos de guarda HPLC",
    pt: "Cartuchos de guarda HPLC",
    ar: "خراطيش حماية HPLC",
  },
  "solid phase extraction": {
    zh: "固相萃取",
    en: "Solid Phase Extraction",
    ja: "固相抽出",
    ko: "고체상 추출",
    ru: "Твёрдофазная экстракция",
    es: "Extracción en fase sólida",
    pt: "Extração em fase sólida",
    ar: "الاستخلاص بالطور الصلب",
  },
  "chromatography vial kit": {
    zh: "色谱样品瓶套装",
    en: "Chromatography Vial Kit",
    ja: "クロマトグラフィーバイアルキット",
    ko: "크로마토그래피 바이알 키트",
    ru: "Наборы хроматографических флаконов",
    es: "Kits de viales de cromatografía",
    pt: "Kits de frascos de cromatografia",
    ar: "أطقم قوارير كروماتوغرافيا",
  },
  "gc autosampler syringe": {
    zh: "气相自动进样针",
    en: "GC Autosampler Syringe",
    ja: "GCオートサンプラ用シリンジ",
    ko: "GC 자동 시린지",
    ru: "Шприцы для ГХ автосемплеров",
    es: "Jeringas para automuestreador GC",
    pt: "Seringas para autoamostrador GC",
    ar: "محاقن أخذ العينات الآلي GC",
  },
  "hplc autosampler syringe": {
    zh: "HPLC自动进样针",
    en: "HPLC Autosampler Syringe",
    ja: "HPLCオートサンプラ用シリンジ",
    ko: "HPLC 자동 시린지",
    ru: "Шприцы для ВЭЖХ автосемплеров",
    es: "Jeringas para automuestreador HPLC",
    pt: "Seringas para autoamostrador HPLC",
    ar: "محاقن أخذ العينات الآلي HPLC",
  },
  "chromatography reducing union fitting": {
    zh: "色谱变径接头",
    en: "Chromatography Reducing Union Fitting",
    ja: "クロマトグラフィー用レデューシングユニオン",
    ko: "크로마토그래피 리듀싱 유니온 피팅",
    ru: "Хроматографические переходные фитинги",
    es: "Conexiones reductoras de cromatografía",
    pt: "Conexões redutoras de cromatografia",
    ar: "وصلات تصغير كروماتوغرافيا",
  },
  "other": {
    zh: "其他",
    en: "Other",
    ja: "その他",
    ko: "기타",
    ru: "Прочее",
    es: "Otros",
    pt: "Outros",
    ar: "أخرى",
  },
};

/**
 * Plural and near-duplicate spellings that occur in the catalogue map onto the
 * canonical key, so "HPLC Columns" and "Guard Columns" do not fall back to
 * English while their singular forms are translated.
 */
const PRODUCT_TYPE_ALIASES: Record<string, string> = {
  "hplc columns": "hplc column",
  "spe cartridges": "spe cartridge",
  "guard columns": "guard cartridge",
  "guard column": "guard cartridge",
  "analytical columns": "analytical column",
  "chiral columns": "chiral column",
  "gc columns": "gc column",
  "vials, caps & septa": "caps & septa",
};

/** Language codes this table can serve. */
export function productTypeLanguages(): SeoLanguage[] {
  const seen = new Set<SeoLanguage>();
  for (const entry of Object.values(PRODUCT_TYPE_NAMES)) {
    for (const key of Object.keys(entry) as SeoLanguage[]) seen.add(key);
  }
  return Array.from(seen);
}

function languageKey(language: string | null | undefined): string {
  return (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
}

/**
 * Resolves one catalogue type value for display. Returns the recorded string
 * when the value is unknown, which keeps an unlisted SKU readable instead of
 * showing an empty cell.
 */
export function productTypeName(
  value: string | null | undefined,
  language: string | null | undefined,
): string {
  const raw = (value ?? "").replace(/\s+/g, " ").trim();
  if (!raw) return "";
  const normalised = raw.toLowerCase();
  const canonical = PRODUCT_TYPE_ALIASES[normalised] ?? normalised;
  const entry = PRODUCT_TYPE_NAMES[canonical];
  if (!entry) return raw;
  const localised = entry[languageKey(language) as SeoLanguage];
  return localised || entry.en || raw;
}

/**
 * Joins a list of type values for a filter summary badge. The Arabic comma is
 * used for Arabic so the sentence keeps its own punctuation.
 */
export function productTypeList(
  values: Array<string | null | undefined>,
  language: string | null | undefined,
): string {
  const separator = languageKey(language) === "ar" ? "، " : ", ";
  return values
    .map((value) => productTypeName(value, language))
    .filter(Boolean)
    .join(separator);
}

/**
 * Phrases inside a product name, longest first. The product name is
 * "Bond Elut C18 SPE Cartridge, 500 mg, 3 mL": the model number and the
 * dimensions are the identity and must survive untouched, while the type words
 * are what a non-English reader cannot parse. Sorting by length keeps
 * "HPLC Guard Column" from being cut down by "HPLC Column" first, and keeping
 * "other" out of the list avoids rewriting the ordinary English word.
 */
const NAME_PHRASES = (() => {
  const phrases = new Set<string>();
  for (const key of Object.keys(PRODUCT_TYPE_NAMES)) {
    if (key !== "other") phrases.add(key);
  }
  for (const alias of Object.keys(PRODUCT_TYPE_ALIASES)) {
    if (alias !== "other") phrases.add(alias);
  }
  return Array.from(phrases).sort((left, right) => right.length - left.length);
})();

/**
 * Compound spellings that occur in names before the type words themselves do.
 * Folding them onto a listed phrase first keeps "HPLC Guard Column Cartridge"
 * from being half-translated into "HPLC保护柱 Cartridge".
 */
const NAME_FOLDING: Array<[RegExp, string]> = [
  [/(?<![\w-])hplc guard column cartridges?(?![\w-])/gi, "hplc guard cartridge"],
  [/(?<![\w-])guard column cartridges?(?![\w-])/gi, "guard cartridge"],
];

/**
 * Replaces the type words inside a recorded product name with their localised
 * form, leaving brand, series, part number and dimensions as recorded. Returns
 * the name unchanged for English, and for any name that holds no type phrase.
 */
export function localiseProductName(
  name: string | null | undefined,
  language: string | null | undefined,
): string {
  const raw = (name ?? "").trim();
  if (!raw) return "";
  const lang = languageKey(language);
  if (lang === "en") return raw;

  let result = raw;
  for (const [pattern, replacement] of NAME_FOLDING) {
    result = result.replace(pattern, replacement);
  }
  for (const phrase of NAME_PHRASES) {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`(?<![\\w-])${escaped}(?![\\w-])`, "gi");
    if (!pattern.test(result)) continue;
    result = result.replace(pattern, (match) => productTypeName(match, lang) || match);
  }
  return result.replace(/\s{2,}/g, " ").replace(/\s+([,;])/g, "$1").trim();
}
