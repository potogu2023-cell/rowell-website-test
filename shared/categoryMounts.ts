import type { SeoLanguage } from "./static-seo";
import { applicationNotesForLines, type ApplicationNote } from "./applicationNotes";
import { CATALOGUE_DOWNLOADS, type CatalogueDownload } from "../client/src/lib/catalogueDownloads";

/**
 * Category landing page mounts (Batch B3) and USP backlinks (Batch B4).
 *
 * Every link here is derived from a recorded line number or an explicit
 * stationary-phase relationship. Categories or standards without a genuine
 * match get an empty list rather than an invented one.
 */
export interface CategoryMount {
  /** Catalogue ids (see client/src/lib/catalogueDownloads.ts). */
  catalogueIds: string[];
  /** Product-line numbers used to match application notes. */
  lines: string[];
  /** USP L-codes genuinely tied to this category. */
  uspCodes: string[];
  /** Guide ids from GUIDE_CATALOGUE. */
  guideIds?: string[];
}

export const GUIDE_CATALOGUE: Record<
  string,
  { href: string; label: Record<SeoLanguage, string> }
> = {
  "c18-spe-cartridge-selection": {
    href: "/guides/c18-spe-cartridge-selection",
    label: {
      en: "C18 SPE cartridge selection guide",
      zh: "C18 SPE 小柱选型指南",
      ja: "C18 SPE カートリッジ選定ガイド",
      ko: "C18 SPE 카트리지 선택 가이드",
      ru: "Руководство по выбору картриджей C18 SPE",
      es: "Guía de selección de cartuchos SPE C18",
      pt: "Guia de seleção de cartuchos SPE C18",
      ar: "دليل اختيار خراطيش C18 SPE",
    },
  },
};

const HPLC_PHASE_USP: Record<string, string[]> = {
  "c18-columns": ["L1"],
  "c8-hplc-columns": ["L7"],
  "phenyl-hplc-columns": ["L11"],
  "pfp-columns": ["L43"],
  "kinetex-pfp-columns": ["L43"],
  "hilic-hplc-columns": ["L60"],
};

const HPLC_PHASE_SLUGS = [
  "c18-columns",
  "c8-hplc-columns",
  "phenyl-hplc-columns",
  "pfp-columns",
  "cyano-columns",
  "amino-columns",
  "c4-columns",
  "silica-columns",
  "hilic-hplc-columns",
  "chiral-hplc-columns",
  "diol-columns",
  "c30-columns",
  "other-columns",
  "kinetex-hplc-columns",
  "agilent-poroshell-columns",
  "kinetex-pfp-columns",
];

const CATEGORY_MOUNTS: Record<string, CategoryMount> = {
  "hplc-columns": {
    catalogueIds: ["08-analytical-columns", "06-guard-columns"],
    lines: ["08", "06"],
    uspCodes: ["L1", "L7", "L11", "L43", "L60"],
  },
  "gc-columns": {
    catalogueIds: ["01-gc-capillary", "02-gc-inlet-gas-path", "03-gc-sample-introduction"],
    lines: ["01", "02", "03"],
    uspCodes: [],
  },
  "capillary-gc-columns": {
    catalogueIds: ["01-gc-capillary"],
    lines: ["01"],
    uspCodes: [],
  },
  "gc-guard-columns": {
    catalogueIds: ["06-guard-columns"],
    lines: ["06"],
    uspCodes: [],
  },
  "guard-columns": {
    catalogueIds: ["06-guard-columns"],
    lines: ["06"],
    uspCodes: [],
  },
  "spe-cartridges": {
    catalogueIds: ["14-spe"],
    lines: ["14"],
    uspCodes: [],
    guideIds: ["c18-spe-cartridge-selection"],
  },
  "filters": {
    catalogueIds: ["04-filtration", "12-sample-filtration"],
    lines: ["04", "12"],
    uspCodes: [],
  },
  "vials": {
    catalogueIds: ["05-vials-caps-septa"],
    lines: ["05"],
    uspCodes: [],
  },
  "caps-septa": {
    catalogueIds: ["05-vials-caps-septa"],
    lines: ["05"],
    uspCodes: [],
  },
  "chromatography-syringes": {
    catalogueIds: ["09-syringes-needles"],
    lines: ["09"],
    uspCodes: [],
  },
  "hplc-fittings-tubing": {
    catalogueIds: ["10-flow-path"],
    lines: ["10"],
    uspCodes: [],
  },
};

for (const slug of HPLC_PHASE_SLUGS) {
  CATEGORY_MOUNTS[slug] = {
    catalogueIds: ["08-analytical-columns"],
    lines: ["08"],
    uspCodes: HPLC_PHASE_USP[slug] ?? [],
  };
}

export interface ResolvedCategoryMounts {
  catalogues: CatalogueDownload[];
  notes: ApplicationNote[];
  uspCodes: string[];
  guides: Array<{ id: string; href: string; label: Record<SeoLanguage, string> }>;
}

export interface CategoryMountsChrome {
  sectionTitle: string;
  categoriesTitle: string;
  cataloguesTitle: string;
  notesTitle: string;
  uspTitle: string;
  guidesTitle: string;
  downloadPdf: string;
  viewNote: string;
}

export const CATEGORY_MOUNTS_CHROME: Record<SeoLanguage, CategoryMountsChrome> = {
  en: {
    sectionTitle: "Related technical references",
    categoriesTitle: "Related category pages",
    cataloguesTitle: "Corresponding catalogue volumes",
    notesTitle: "Application notes",
    uspTitle: "Related USP classifications",
    guidesTitle: "Guides and selection notes",
    downloadPdf: "Download PDF",
    viewNote: "View note",
  },
  zh: {
    sectionTitle: "相关技术资料",
    categoriesTitle: "相关品类页",
    cataloguesTitle: "对应分册",
    notesTitle: "应用单页",
    uspTitle: "相关 USP 分类",
    guidesTitle: "指南与选型说明",
    downloadPdf: "下载 PDF",
    viewNote: "查看单页",
  },
  ja: {
    sectionTitle: "関連技術資料",
    categoriesTitle: "関連カテゴリページ",
    cataloguesTitle: "対応カタログ分冊",
    notesTitle: "アプリケーションノート",
    uspTitle: "関連する USP 分類",
    guidesTitle: "ガイド・選定ノート",
    downloadPdf: "PDF をダウンロード",
    viewNote: "ノートを見る",
  },
  ko: {
    sectionTitle: "관련 기술 자료",
    categoriesTitle: "관련 카테고리 페이지",
    cataloguesTitle: "해당 카탈로그 분권",
    notesTitle: "애플리케이션 노트",
    uspTitle: "관련 USP 분류",
    guidesTitle: "가이드 및 선택 노트",
    downloadPdf: "PDF 다운로드",
    viewNote: "노트 보기",
  },
  ru: {
    sectionTitle: "Связанные технические материалы",
    categoriesTitle: "Связанные страницы категорий",
    cataloguesTitle: "Соответствующие выпуски каталога",
    notesTitle: "Прикладные заметки",
    uspTitle: "Связанные классификации USP",
    guidesTitle: "Руководства и заметки по выбору",
    downloadPdf: "Скачать PDF",
    viewNote: "Открыть заметку",
  },
  es: {
    sectionTitle: "Referencias técnicas relacionadas",
    categoriesTitle: "Páginas de categoría relacionadas",
    cataloguesTitle: "Volúmenes de catálogo correspondientes",
    notesTitle: "Notas de aplicación",
    uspTitle: "Clasificaciones USP relacionadas",
    guidesTitle: "Guías y notas de selección",
    downloadPdf: "Descargar PDF",
    viewNote: "Ver nota",
  },
  pt: {
    sectionTitle: "Referências técnicas relacionadas",
    categoriesTitle: "Páginas de categoria relacionadas",
    cataloguesTitle: "Volumes de catálogo correspondentes",
    notesTitle: "Notas de aplicação",
    uspTitle: "Classificações USP relacionadas",
    guidesTitle: "Guias e notas de seleção",
    downloadPdf: "Baixar PDF",
    viewNote: "Ver nota",
  },
  ar: {
    sectionTitle: "مراجع فنية ذات صلة",
    categoriesTitle: "صفحات الفئات ذات الصلة",
    cataloguesTitle: "أجزاء الكتالوج المقابلة",
    notesTitle: "ملاحظات التطبيق",
    uspTitle: "تصنيفات USP ذات الصلة",
    guidesTitle: "الأدلة وملاحظات الاختيار",
    downloadPdf: "تنزيل PDF",
    viewNote: "عرض الملاحظة",
  },
};

export function categoryMountsChrome(language?: string | null): CategoryMountsChrome {
  const code = (language ?? "").trim().toLowerCase().split("-")[0] as SeoLanguage;
  return CATEGORY_MOUNTS_CHROME[code] ?? CATEGORY_MOUNTS_CHROME.en;
}

export function resolveCategoryMounts(slug: string): ResolvedCategoryMounts {
  const mount = CATEGORY_MOUNTS[slug];
  if (!mount) return { catalogues: [], notes: [], uspCodes: [], guides: [] };
  return {
    catalogues: mount.catalogueIds
      .map((id) => CATALOGUE_DOWNLOADS.find((catalogue) => catalogue.id === id))
      .filter((catalogue): catalogue is CatalogueDownload => Boolean(catalogue)),
    notes: applicationNotesForLines(mount.lines),
    uspCodes: mount.uspCodes,
    guides: (mount.guideIds ?? [])
      .filter((id) => Boolean(GUIDE_CATALOGUE[id]))
      .map((id) => ({ id, href: GUIDE_CATALOGUE[id].href, label: GUIDE_CATALOGUE[id].label })),
  };
}

/** Categories that explicitly list the given USP L-code. */
export function categoriesForUsp(code: string): string[] {
  const wanted = code.trim().toUpperCase();
  return Object.entries(CATEGORY_MOUNTS)
    .filter(([, mount]) => mount.uspCodes.includes(wanted))
    .map(([slug]) => slug);
}

export interface UspMounts {
  categories: string[];
  catalogues: CatalogueDownload[];
  guides: Array<{ id: string; href: string; label: Record<SeoLanguage, string> }>;
}

export function resolveUspMounts(code: string): UspMounts {
  const wanted = code.trim().toUpperCase();
  const categories = categoriesForUsp(wanted);
  const catalogueIds = new Set<string>();
  const guideIds = new Set<string>();
  for (const slug of categories) {
    const mount = CATEGORY_MOUNTS[slug];
    if (!mount) continue;
    // Only mount-level catalogues for the phase-specific category; the generic
    // hplc-columns entry repeats the same analytical column guide.
    if (slug !== "hplc-columns") {
      for (const id of mount.catalogueIds) catalogueIds.add(id);
      for (const id of mount.guideIds ?? []) guideIds.add(id);
    }
  }
  if (catalogueIds.size === 0) catalogueIds.add("08-analytical-columns");
  // C18 chemistry is also the sorbent family of the C18 SPE guide; only L1 is
  // explicitly a C18 classification, so the guide is offered there.
  if (wanted === "L1") guideIds.add("c18-spe-cartridge-selection");
  return {
    categories,
    catalogues: Array.from(catalogueIds)
      .map((id) => CATALOGUE_DOWNLOADS.find((catalogue) => catalogue.id === id))
      .filter((catalogue): catalogue is CatalogueDownload => Boolean(catalogue)),
    guides: Array.from(guideIds)
      .filter((id) => Boolean(GUIDE_CATALOGUE[id]))
      .map((id) => ({ id, href: GUIDE_CATALOGUE[id].href, label: GUIDE_CATALOGUE[id].label })),
  };
}
