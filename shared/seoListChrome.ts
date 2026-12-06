/**
 * Short labels used inside the SSR no-JS fallbacks for list pages.
 *
 * These blocks are what a crawler that does not execute JavaScript reads, so
 * they must follow the served language just like <title> and the article
 * bodies do. Keeping the table here (instead of inline in the injector) makes
 * it reusable by the daily SEO audit.
 */
export type SeoListLabelKey =
  | "latestResources"
  | "latestChromatographyResources"
  | "home"
  | "resources"
  | "selectionGuide"
  | "featuredCategories";

type Labels = Record<SeoListLabelKey, Record<string, string>>;

const LABELS: Labels = {
  latestResources: {
    en: "Latest Technical Resources",
    zh: "最新技术资源",
    ja: "最新技術資料",
    ko: "최신 기술 자료",
    ru: "Последние технические материалы",
    es: "Recursos técnicos recientes",
    pt: "Recursos técnicos recentes",
    ar: "أحدث الموارد التقنية",
  },
  latestChromatographyResources: {
    en: "Latest Chromatography Resources",
    zh: "最新色谱技术资源",
    ja: "最新クロマトグラフィー技術資料",
    ko: "최신 크로마토그래피 기술 자료",
    ru: "Последние материалы по хроматографии",
    es: "Recursos recientes de cromatografía",
    pt: "Recursos recentes de cromatografia",
    ar: "أحدث موارد الكروماتوغرافيا",
  },
  home: {
    en: "Home",
    zh: "首页",
    ja: "ホーム",
    ko: "홈",
    ru: "Главная",
    es: "Inicio",
    pt: "Início",
    ar: "الرئيسية",
  },
  resources: {
    en: "Resources",
    zh: "技术资源",
    ja: "技術資料",
    ko: "기술 자료",
    ru: "Материалы",
    es: "Recursos",
    pt: "Recursos",
    ar: "الموارد",
  },
  selectionGuide: {
    en: "selection guide",
    zh: "选型指南",
    ja: "選定ガイド",
    ko: "선정 가이드",
    ru: "руководство по выбору",
    es: "guía de selección",
    pt: "guia de seleção",
    ar: "دليل الاختيار",
  },
  featuredCategories: {
    en: "Featured product category guides",
    zh: "推荐产品分类指南",
    ja: "注目の製品カテゴリガイド",
    ko: "추천 제품 카테고리 가이드",
    ru: "Руководства по категориям продуктов",
    es: "Guías de categorías de productos destacadas",
    pt: "Guias de categorias de produtos em destaque",
    ar: "أدلة فئات المنتجات المميزة",
  },
};

export function seoListLabel(
  key: SeoListLabelKey,
  language: string | null | undefined,
): string {
  const short = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  return LABELS[key][short] || LABELS[key].en;
}

/** CJK labels sit directly against the category name; others need a space. */
export function seoListLabelSeparator(language: string | null | undefined): string {
  const short = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  return short === "zh" || short === "ja" || short === "ko" ? "" : " ";
}
