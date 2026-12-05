import type { SeoLanguage } from "./static-seo";

/**
 * Page furniture for the resource centre. The articles themselves come from the
 * database in their own language, but the search box, the category filter and
 * the pagination were hard-coded English on every language version of the site.
 */
export interface ResourcesPageCopy {
  title: string;
  subtitle: string;
  searchPlaceholder: string;
  search: string;
  categories: string;
  all: string;
  previous: string;
  next: string;
  pageInfo: string;
  noResults: string;
  empty: string;
}

export const RESOURCES_PAGE_COPY: Partial<Record<SeoLanguage, ResourcesPageCopy>> = {
  en: {
    title: "Resource Center",
    subtitle: "Technical articles, tutorials, and guides for chromatography professionals",
    searchPlaceholder: "Search articles...",
    search: "Search",
    categories: "Categories:",
    all: "All",
    previous: "Previous",
    next: "Next",
    pageInfo: "Page {{page}} of {{total}}",
    noResults: 'No articles found for "{{query}}"',
    empty: "No articles available yet",
  },
  zh: {
    title: "资源中心",
    subtitle: "面向色谱从业者的技术文章、教程与指南",
    searchPlaceholder: "搜索文章…",
    search: "搜索",
    categories: "分类：",
    all: "全部",
    previous: "上一页",
    next: "下一页",
    pageInfo: "第 {{page}} 页，共 {{total}} 页",
    noResults: "未找到与“{{query}}”相关的文章",
    empty: "暂无文章",
  },
  ja: {
    title: "リソースセンター",
    subtitle: "クロマトグラフィー従事者向けの技術記事、チュートリアル、ガイド",
    searchPlaceholder: "記事を検索…",
    search: "検索",
    categories: "カテゴリ：",
    all: "すべて",
    previous: "前へ",
    next: "次へ",
    pageInfo: "{{total}} ページ中 {{page}} ページ",
    noResults: "「{{query}}」に一致する記事はありません",
    empty: "記事はまだありません",
  },
  ko: {
    title: "리소스 센터",
    subtitle: "크로마토그래피 전문가를 위한 기술 문서, 튜토리얼 및 가이드",
    searchPlaceholder: "문서 검색…",
    search: "검색",
    categories: "카테고리:",
    all: "전체",
    previous: "이전",
    next: "다음",
    pageInfo: "{{total}}페이지 중 {{page}}페이지",
    noResults: "\"{{query}}\"에 대한 문서가 없습니다",
    empty: "아직 문서가 없습니다",
  },
  ru: {
    title: "Центр ресурсов",
    subtitle: "Технические статьи, руководства и учебные материалы для специалистов по хроматографии",
    searchPlaceholder: "Поиск статей…",
    search: "Поиск",
    categories: "Категории:",
    all: "Все",
    previous: "Назад",
    next: "Далее",
    pageInfo: "Страница {{page}} из {{total}}",
    noResults: "Статьи по запросу «{{query}}» не найдены",
    empty: "Статьи пока недоступны",
  },
  es: {
    title: "Centro de recursos",
    subtitle: "Artículos técnicos, tutoriales y guías para profesionales de cromatografía",
    searchPlaceholder: "Buscar artículos...",
    search: "Buscar",
    categories: "Categorías:",
    all: "Todos",
    previous: "Anterior",
    next: "Siguiente",
    pageInfo: "Página {{page}} de {{total}}",
    noResults: 'No se encontraron artículos para "{{query}}"',
    empty: "Aún no hay artículos disponibles",
  },
  pt: {
    title: "Centro de recursos",
    subtitle: "Artigos técnicos, tutoriais e guias para profissionais de cromatografia",
    searchPlaceholder: "Pesquisar artigos...",
    search: "Pesquisar",
    categories: "Categorias:",
    all: "Todos",
    previous: "Anterior",
    next: "Próxima",
    pageInfo: "Página {{page}} de {{total}}",
    noResults: 'Nenhum artigo encontrado para "{{query}}"',
    empty: "Ainda não há artigos disponíveis",
  },
  ar: {
    title: "مركز الموارد",
    subtitle: "مقالات فنية ودروس أدلة لمتخصصي الكروماتوغرافيا",
    searchPlaceholder: "ابحث عن المقالات…",
    search: "بحث",
    categories: "الفئات:",
    all: "الكل",
    previous: "السابق",
    next: "التالي",
    pageInfo: "الصفحة {{page}} من {{total}}",
    noResults: "لم يتم العثور على مقالات عن \"{{query}}\"",
    empty: "لا توجد مقالات متاحة بعد",
  },
};

export const RESOURCES_PAGE_LANGUAGES = Object.keys(RESOURCES_PAGE_COPY) as SeoLanguage[];

export function resourcesPageCopy(language?: string | null): ResourcesPageCopy {
  const requested = (language ?? "").trim().toLowerCase().split("-")[0] as SeoLanguage;
  return RESOURCES_PAGE_COPY[requested] ?? RESOURCES_PAGE_COPY.en!;
}
