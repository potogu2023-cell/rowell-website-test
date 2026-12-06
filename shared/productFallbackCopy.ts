import type { SeoLanguage } from "./static-seo";

/**
 * Copy for the server-rendered product fallback.
 *
 * The SPA shell carries a short, factual product summary so a crawler or a
 * no-JS client never meets an empty page. That block used to be English on
 * every URL, which contradicts the hreflang the same response advertises, so
 * the labels moved here and the block is rendered in the requested language.
 */
export interface ProductFallbackCopy {
  home: string;
  products: string;
  brand: string;
  partNumber: string;
  productName: string;
  summary: string;
  productDetails: string;
  specs: string;
  cta: string;
  mfrPartNumber: string;
  particleSize: string;
  poreSize: string;
  carbonLoad: string;
  cartridgeVolume: string;
  gcCapillaryLength: string;
  linerLength: string;
  columnLength: string;
  innerDiameter: string;
  phRange: string;
  uspDesignation: string;
  phaseType: string;
}

const COPY: Record<SeoLanguage, ProductFallbackCopy> = {
  en: {
    home: "Home",
    products: "Products",
    brand: "Brand",
    partNumber: "Part Number",
    productName: "Product Name",
    summary: "Product summary",
    productDetails: "Product Details",
    specs: "Recorded Specifications",
    cta: "Submit a product inquiry to discuss your application requirements.",
    mfrPartNumber: "Manufacturer Part Number",
    particleSize: "Particle Size",
    poreSize: "Pore Size",
    carbonLoad: "Carbon Load",
    cartridgeVolume: "Cartridge Volume",
    gcCapillaryLength: "GC Capillary Length",
    linerLength: "Liner Length",
    columnLength: "Column Length",
    innerDiameter: "Inner Diameter",
    phRange: "pH Range",
    uspDesignation: "USP Designation",
    phaseType: "Phase Type",
  },
  zh: {
    home: "首页",
    products: "产品",
    brand: "品牌",
    partNumber: "料号",
    productName: "产品名称",
    summary: "产品摘要",
    productDetails: "产品详情",
    specs: "记录规格",
    cta: "提交产品询价，讨论您的应用需求。",
    mfrPartNumber: "制造商料号",
    particleSize: "粒径",
    poreSize: "孔径",
    carbonLoad: "碳载量",
    cartridgeVolume: "小柱体积",
    gcCapillaryLength: "毛细管柱长",
    linerLength: "衬管长度",
    columnLength: "柱长",
    innerDiameter: "内径",
    phRange: "pH 范围",
    uspDesignation: "USP 分类",
    phaseType: "固定相类型",
  },
  ja: {
    home: "ホーム",
    products: "製品",
    brand: "ブランド",
    partNumber: "品番",
    productName: "製品名",
    summary: "製品概要",
    productDetails: "製品詳細",
    specs: "登録仕様",
    cta: "製品についてのお問い合わせはこちらから。適用条件についてご相談ください。",
    mfrPartNumber: "メーカー品番",
    particleSize: "粒子径",
    poreSize: "細孔径",
    carbonLoad: "カーボン量",
    cartridgeVolume: "カートリッジ容量",
    gcCapillaryLength: "キャピラリー長",
    linerLength: "ライナー長",
    columnLength: "カラム長",
    innerDiameter: "内径",
    phRange: "pH範囲",
    uspDesignation: "USP分類",
    phaseType: "固定相タイプ",
  },
  ko: {
    home: "홈",
    products: "제품",
    brand: "브랜드",
    partNumber: "품번",
    productName: "제품명",
    summary: "제품 요약",
    productDetails: "제품 상세",
    specs: "기록된 사양",
    cta: "제품 문의를 보내 적용 요구 사항을 상담하십시오.",
    mfrPartNumber: "제조사 품번",
    particleSize: "입자 크기",
    poreSize: "기공 크기",
    carbonLoad: "탄소 함량",
    cartridgeVolume: "카트리지 용량",
    gcCapillaryLength: "모세관 길이",
    linerLength: "라이너 길이",
    columnLength: "컬럼 길이",
    innerDiameter: "내경",
    phRange: "pH 범위",
    uspDesignation: "USP 분류",
    phaseType: "고정상 유형",
  },
  ru: {
    home: "Главная",
    products: "Продукция",
    brand: "Бренд",
    partNumber: "Артикул",
    productName: "Наименование",
    summary: "Сводка о продукте",
    productDetails: "Подробности о продукте",
    specs: "Записанные характеристики",
    cta: "Отправьте запрос по продукту, чтобы обсудить требования к применению.",
    mfrPartNumber: "Артикул производителя",
    particleSize: "Размер частиц",
    poreSize: "Размер пор",
    carbonLoad: "Углеродная нагрузка",
    cartridgeVolume: "Объём картриджа",
    gcCapillaryLength: "Длина капиллярной колонки",
    linerLength: "Длина лайнера",
    columnLength: "Длина колонки",
    innerDiameter: "Внутренний диаметр",
    phRange: "Диапазон pH",
    uspDesignation: "Обозначение USP",
    phaseType: "Тип фазы",
  },
  es: {
    home: "Inicio",
    products: "Productos",
    brand: "Marca",
    partNumber: "Número de pieza",
    productName: "Nombre del producto",
    summary: "Resumen del producto",
    productDetails: "Detalles del producto",
    specs: "Especificaciones registradas",
    cta: "Envíe una consulta sobre el producto para analizar los requisitos de su aplicación.",
    mfrPartNumber: "Número de pieza del fabricante",
    particleSize: "Tamaño de partícula",
    poreSize: "Tamaño de poro",
    carbonLoad: "Carga de carbono",
    cartridgeVolume: "Volumen del cartucho",
    gcCapillaryLength: "Longitud capilar GC",
    linerLength: "Longitud del revestimiento",
    columnLength: "Longitud de columna",
    innerDiameter: "Diámetro interno",
    phRange: "Rango de pH",
    uspDesignation: "Designación USP",
    phaseType: "Tipo de fase",
  },
  pt: {
    home: "Início",
    products: "Produtos",
    brand: "Marca",
    partNumber: "Número da peça",
    productName: "Nome do produto",
    summary: "Resumo do produto",
    productDetails: "Detalhes do produto",
    specs: "Especificações registradas",
    cta: "Envie uma consulta sobre o produto para discutir os requisitos da sua aplicação.",
    mfrPartNumber: "Número da peça do fabricante",
    particleSize: "Tamanho de partícula",
    poreSize: "Tamanho de poro",
    carbonLoad: "Carga de carbono",
    cartridgeVolume: "Volume do cartucho",
    gcCapillaryLength: "Comprimento capilar GC",
    linerLength: "Comprimento do revestimento",
    columnLength: "Comprimento da coluna",
    innerDiameter: "Diâmetro interno",
    phRange: "Faixa de pH",
    uspDesignation: "Designação USP",
    phaseType: "Tipo de fase",
  },
  ar: {
    home: "الرئيسية",
    products: "المنتجات",
    brand: "العلامة التجارية",
    partNumber: "رقم القطعة",
    productName: "اسم المنتج",
    summary: "ملخص المنتج",
    productDetails: "تفاصيل المنتج",
    specs: "المواصفات المسجلة",
    cta: "أرسل استفسارًا عن المنتج لمناقشة متطلبات تطبيقك.",
    mfrPartNumber: "رقم قطعة الشركة المصنعة",
    particleSize: "حجم الجسيمات",
    poreSize: "حجم المسام",
    carbonLoad: "تحميل الكربون",
    cartridgeVolume: "حجم الخرطوشة",
    gcCapillaryLength: "طول العمود الشعري GC",
    linerLength: "طول البطانة",
    columnLength: "طول العمود",
    innerDiameter: "القطر الداخلي",
    phRange: "نطاق pH",
    uspDesignation: "تصنيف USP",
    phaseType: "نوع الطور",
  },
};

function languageKey(language: string | null | undefined): SeoLanguage {
  const key = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  return (key in COPY ? key : "en") as SeoLanguage;
}

/** Copy for the server-rendered product fallback in the requested language. */
export function productFallbackCopy(language: string | null | undefined): ProductFallbackCopy {
  return COPY[languageKey(language)];
}

/** True when the fallback should drop the English prose rather than print it. */
export function fallbackDropsEnglishProse(language: string | null | undefined): boolean {
  return languageKey(language) !== "en";
}
