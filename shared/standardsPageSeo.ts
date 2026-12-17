import type { SeoLanguage } from "./static-seo";

/**
 * SSR metadata for the reference-standards search/category routes and the
 * Learning Center author profile route. These pages are database-backed, so the
 * static-seo table cannot hold them; the templates below only describe the page
 * type and are filled with the recorded category/author name when available.
 * Supplier brand names are intentionally not used in any title or description.
 */
export interface StandardsPageSeoTemplates {
  searchTitle: string;
  searchDescription: string;
  categoryTitle: string;
  categoryDescription: string;
  categoryFallbackName: string;
  authorTitle: string;
  authorDescription: string;
  authorFallbackName: string;
  authorRole: string;
}

export const STANDARDS_PAGE_SEO: Record<SeoLanguage, StandardsPageSeoTemplates> = {
  en: {
    searchTitle: "Reference Standards Search | ROWELL",
    searchDescription:
      "Search reference standards by product name, CAS number or catalog number, and confirm part number, CAS and specification before method use.",
    categoryTitle: "{name} | ROWELL",
    categoryDescription:
      "Browse reference standards and certified reference materials; confirm part number, CAS number and specification before method use.",
    categoryFallbackName: "Reference Standards",
    authorTitle: "{name} | ROWELL",
    authorDescription: "Technical articles, guides and application notes by {name} on ROWELL.",
    authorFallbackName: "ROWELL Author",
    authorRole: "Author",
  },
  zh: {
    searchTitle: "标准品检索 | ROWELL",
    searchDescription:
      "按产品名称、CAS 号或目录号检索标准品，并在方法使用前核对货号、CAS 号与规格。",
    categoryTitle: "{name} | ROWELL",
    categoryDescription:
      "浏览标准品与有证标准物质，并在方法使用前核对货号、CAS 号与规格。",
    categoryFallbackName: "标准品",
    authorTitle: "{name} | ROWELL",
    authorDescription: "{name} 在 ROWELL 发布的技术文章、指南与应用单页。",
    authorFallbackName: "ROWELL 作者",
    authorRole: "作者",
  },
  ja: {
    searchTitle: "標準品検索｜ROWELL",
    searchDescription:
      "製品名、CAS 番号、カタログ番号で標準品を検索し、メソッド適用前に品番、CAS 番号、規格を確認できます。",
    categoryTitle: "{name}｜ROWELL",
    categoryDescription:
      "標準品および認証標準物質をご覧ください。メソッド適用前に品番、CAS 番号、規格を確認してください。",
    categoryFallbackName: "標準品",
    authorTitle: "{name}｜ROWELL",
    authorDescription: "ROWELL に掲載されている {name} の技術記事、ガイド、アプリケーションノート。",
    authorFallbackName: "ROWELL 執筆者",
    authorRole: "執筆者",
  },
  ko: {
    searchTitle: "표준품 검색 | ROWELL",
    searchDescription:
      "제품명, CAS 번호 또는 카탈로그 번호로 표준품을 검색하고 방법 적용 전에 품번, CAS 번호, 규격을 확인하세요.",
    categoryTitle: "{name} | ROWELL",
    categoryDescription:
      "표준품 및 인증 표준물질을 살펴보고 방법 적용 전에 품번, CAS 번호, 규격을 확인하세요.",
    categoryFallbackName: "표준품",
    authorTitle: "{name} | ROWELL",
    authorDescription: "ROWELL에 게재된 {name}의 기술 문서, 가이드 및 애플리케이션 노트.",
    authorFallbackName: "ROWELL 작성자",
    authorRole: "작성자",
  },
  ru: {
    searchTitle: "Поиск стандартных образцов | ROWELL",
    searchDescription:
      "Ищите стандартные образцы по названию продукта, номеру CAS или каталожному номеру и уточняйте номер по каталогу, CAS и характеристики до использования методики.",
    categoryTitle: "{name} | ROWELL",
    categoryDescription:
      "Просматривайте стандартные образцы и сертифицированные стандартные материалы; уточняйте номер по каталогу, номер CAS и характеристики до использования методики.",
    categoryFallbackName: "Стандартные образцы",
    authorTitle: "{name} | ROWELL",
    authorDescription: "Технические статьи, руководства и прикладные заметки автора {name} на ROWELL.",
    authorFallbackName: "Автор ROWELL",
    authorRole: "Автор",
  },
  es: {
    searchTitle: "Búsqueda de estándares de referencia | ROWELL",
    searchDescription:
      "Busque estándares de referencia por nombre de producto, número CAS o número de catálogo y confirme número de parte, CAS y especificación antes de aplicar el método.",
    categoryTitle: "{name} | ROWELL",
    categoryDescription:
      "Consulte estándares de referencia y materiales de referencia certificados; confirme número de parte, número CAS y especificación antes de aplicar el método.",
    categoryFallbackName: "Estándares de referencia",
    authorTitle: "{name} | ROWELL",
    authorDescription: "Artículos técnicos, guías y notas de aplicación de {name} en ROWELL.",
    authorFallbackName: "Autor de ROWELL",
    authorRole: "Autor",
  },
  pt: {
    searchTitle: "Busca de padrões de referência | ROWELL",
    searchDescription:
      "Pesquise padrões de referência por nome do produto, número CAS ou número de catálogo e confirme número de peça, CAS e especificação antes de usar o método.",
    categoryTitle: "{name} | ROWELL",
    categoryDescription:
      "Consulte padrões de referência e materiais de referência certificados; confirme número de peça, número CAS e especificação antes de usar o método.",
    categoryFallbackName: "Padrões de referência",
    authorTitle: "{name} | ROWELL",
    authorDescription: "Artigos técnicos, guias e notas de aplicação de {name} na ROWELL.",
    authorFallbackName: "Autor da ROWELL",
    authorRole: "Autor",
  },
  ar: {
    searchTitle: "البحث في المعايير المرجعية | ROWELL",
    searchDescription:
      "ابحث في المعايير المرجعية حسب اسم المنتج أو رقم CAS أو الرقم الكتالوجي، وتأكد من رقم القطعة ورقم CAS والمواصفات قبل استخدام الطريقة.",
    categoryTitle: "{name} | ROWELL",
    categoryDescription:
      "تصفح المعايير المرجعية والمواد المرجعية المعتمدة، وتأكد من رقم القطعة ورقم CAS والمواصفات قبل استخدام الطريقة.",
    categoryFallbackName: "المعايير المرجعية",
    authorTitle: "{name} | ROWELL",
    authorDescription: "مقالات وأدلة وملاحظات تطبيق فنية بقلم {name} على ROWELL.",
    authorFallbackName: "كاتب ROWELL",
    authorRole: "الكاتب",
  },
};

export function standardsPageSeo(language?: string | null): StandardsPageSeoTemplates {
  const code = (language ?? "").trim().toLowerCase().split("-")[0] as SeoLanguage;
  return STANDARDS_PAGE_SEO[code] ?? STANDARDS_PAGE_SEO.en;
}
