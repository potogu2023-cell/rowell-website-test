import type { USPLandingLanguage } from "./uspLandingContent";

/**
 * Page furniture around the USP copy: the labels, the standing caveat and the
 * not-found text. It lives beside the content table rather than in the locale
 * JSON so the SSR injector and the React page cannot drift apart, and so a
 * language appears here only once its landing copy exists.
 */
export interface USPPageChrome {
  home: string;
  breadcrumb: string;
  eyebrow: string;
  /** `{code}` is replaced with the L-code, e.g. "L1". */
  browseProducts: string;
  viewAll: string;
  howToUse: string;
  noticeTitle: string;
  noticeBody: string;
  catalogTitle: string;
  catalogBody: string;
  openFilter: string;
  faq: string;
  notFoundTitle: string;
  notFoundBody: string;
  browseClassifications: string;
}

export const USP_PAGE_CHROME: Record<USPLandingLanguage, USPPageChrome> = {
  en: {
    home: "Home",
    breadcrumb: "USP Column Classification",
    eyebrow: "USP stationary-phase classification",
    browseProducts: "Browse products recorded with {code}",
    viewAll: "View all USP classifications",
    howToUse: "How to use the {code} classification",
    noticeTitle: "Classification is not product certification",
    noticeBody:
      "The USP L-code is a stationary-phase classification. It does not mean USP approval, endorsement, certification, or automatic suitability as a method replacement.",
    catalogTitle: "Review current catalog products",
    catalogBody:
      "The catalog can include different product formats. Check the exact product type and part number before requesting a quote or starting method work.",
    openFilter: "Open {code} product filter",
    faq: "Frequently Asked Questions",
    notFoundTitle: "USP Classification Not Found",
    notFoundBody:
      "Browse ROWELL's recorded USP stationary-phase classifications and current chromatography catalog.",
    browseClassifications: "Browse USP classifications",
  },
  zh: {
    home: "首页",
    breadcrumb: "USP 色谱柱分类",
    eyebrow: "USP 固定相分类",
    browseProducts: "浏览记录为 {code} 的产品",
    viewAll: "查看全部 USP 分类",
    howToUse: "如何使用 {code} 分类",
    noticeTitle: "分类不等于产品认证",
    noticeBody:
      "USP L 编号是一种固定相分类，并不代表 USP 批准、背书、认证，也不代表可直接作为方法替代品。",
    catalogTitle: "查看当前目录产品",
    catalogBody:
      "目录中可能包含不同产品形态。在询价或开始方法工作之前，请核对准确的产品类型与货号。",
    openFilter: "打开 {code} 产品筛选",
    faq: "常见问题",
    notFoundTitle: "未找到该 USP 分类",
    notFoundBody: "浏览 ROWELL 已记录的 USP 固定相分类与当前色谱产品目录。",
    browseClassifications: "浏览 USP 分类",
  },
  ja: {
    home: "ホーム",
    breadcrumb: "USP カラム分類",
    eyebrow: "USP 固定相分類",
    browseProducts: "{code} として記録された製品を見る",
    viewAll: "USP 分類をすべて見る",
    howToUse: "{code} 分類の使い方",
    noticeTitle: "分類は製品認証ではありません",
    noticeBody:
      "USP の L コードは固定相の分類です。USP による承認、推奨、認証、または分析法の代替としての自動的な適合を意味するものではありません。",
    catalogTitle: "現在のカタログ製品を確認する",
    catalogBody:
      "カタログには異なる製品形態が含まれる場合があります。見積依頼や分析法の着手前に、正確な製品タイプと品番を確認してください。",
    openFilter: "{code} の製品フィルターを開く",
    faq: "よくある質問",
    notFoundTitle: "USP 分類が見つかりません",
    notFoundBody:
      "ROWELL が記録した USP 固定相分類と現在のクロマトグラフィー製品カタログをご覧ください。",
    browseClassifications: "USP 分類を見る",
  },
  ko: {
    home: "홈",
    breadcrumb: "USP 컬럼 분류",
    eyebrow: "USP 고정상 분류",
    browseProducts: "{code}(으)로 기록된 제품 보기",
    viewAll: "모든 USP 분류 보기",
    howToUse: "{code} 분류 사용 방법",
    noticeTitle: "분류는 제품 인증이 아닙니다",
    noticeBody:
      "USP L 코드는 고정상 분류입니다. USP 승인, 보증, 인증 또는 방법 대체품으로서의 자동 적합성을 의미하지 않습니다.",
    catalogTitle: "현재 카탈로그 제품 검토",
    catalogBody:
      "카탈로그에는 서로 다른 제품 형태가 포함될 수 있습니다. 견적 요청이나 방법 착수 전에 정확한 제품 유형과 품번을 확인하십시오.",
    openFilter: "{code} 제품 필터 열기",
    faq: "자주 묻는 질문",
    notFoundTitle: "USP 분류를 찾을 수 없습니다",
    notFoundBody:
      "ROWELL이 기록한 USP 고정상 분류와 현재 크로마토그래피 카탈로그를 살펴보십시오.",
    browseClassifications: "USP 분류 보기",
  },
  ru: {
    home: "Главная",
    breadcrumb: "Классификация колонок USP",
    eyebrow: "Классификация неподвижной фазы USP",
    browseProducts: "Смотреть продукты с записью {code}",
    viewAll: "Все классификации USP",
    howToUse: "Как использовать классификацию {code}",
    noticeTitle: "Классификация — не сертификация продукта",
    noticeBody:
      "Код L по USP — это классификация неподвижной фазы. Он не означает одобрение, поддержку или сертификацию USP, а также автоматическую пригодность в качестве замены в методике.",
    catalogTitle: "Проверить актуальные продукты каталога",
    catalogBody:
      "В каталоге могут быть представлены разные форматы продукции. До запроса цены или начала работы над методикой проверьте точный тип продукта и номер по каталогу.",
    openFilter: "Открыть фильтр продуктов {code}",
    faq: "Частые вопросы",
    notFoundTitle: "Классификация USP не найдена",
    notFoundBody:
      "Просмотрите зарегистрированные ROWELL классификации неподвижных фаз USP и актуальный каталог хроматографии.",
    browseClassifications: "Смотреть классификации USP",
  },
  es: {
    home: "Inicio",
    breadcrumb: "Clasificación de columnas USP",
    eyebrow: "Clasificación de fase estacionaria USP",
    browseProducts: "Ver productos registrados con {code}",
    viewAll: "Ver todas las clasificaciones USP",
    howToUse: "Cómo utilizar la clasificación {code}",
    noticeTitle: "Una clasificación no es una certificación de producto",
    noticeBody:
      "El código L de USP es una clasificación de fase estacionaria. No implica aprobación, aval, certificación de USP ni idoneidad automática como sustitución de un método.",
    catalogTitle: "Revisar los productos actuales del catálogo",
    catalogBody:
      "El catálogo puede incluir distintos formatos de producto. Compruebe el tipo exacto de producto y el número de referencia antes de solicitar una cotización o iniciar el trabajo de método.",
    openFilter: "Abrir el filtro de productos {code}",
    faq: "Preguntas frecuentes",
    notFoundTitle: "Clasificación USP no encontrada",
    notFoundBody:
      "Consulte las clasificaciones de fase estacionaria USP registradas por ROWELL y el catálogo actual de cromatografía.",
    browseClassifications: "Ver clasificaciones USP",
  },
  pt: {
    home: "Início",
    breadcrumb: "Classificação de colunas USP",
    eyebrow: "Classificação de fase estacionária USP",
    browseProducts: "Ver produtos registrados com {code}",
    viewAll: "Ver todas as classificações USP",
    howToUse: "Como usar a classificação {code}",
    noticeTitle: "Classificação não é certificação de produto",
    noticeBody:
      "O código L da USP é uma classificação de fase estacionária. Ele não significa aprovação, endosso, certificação da USP ou adequação automática como substituição de método.",
    catalogTitle: "Revisar os produtos atuais do catálogo",
    catalogBody:
      "O catálogo pode incluir diferentes formatos de produto. Verifique o tipo exato de produto e o número de referência antes de solicitar cotação ou iniciar o trabalho de método.",
    openFilter: "Abrir filtro de produtos {code}",
    faq: "Perguntas frequentes",
    notFoundTitle: "Classificação USP não encontrada",
    notFoundBody:
      "Consulte as classificações de fase estacionária USP registradas pela ROWELL e o catálogo atual de cromatografia.",
    browseClassifications: "Ver classificações USP",
  },
  ar: {
    home: "الرئيسية",
    breadcrumb: "تصنيف أعمدة USP",
    eyebrow: "تصنيف الطور الثابت وفق USP",
    browseProducts: "استعرض المنتجات المسجّلة بـ {code}",
    viewAll: "عرض جميع تصنيفات USP",
    howToUse: "كيفية استخدام تصنيف {code}",
    noticeTitle: "التصنيف ليس اعتمادًا للمنتج",
    noticeBody:
      "رمز L في USP هو تصنيف للطور الثابت، ولا يعني موافقة USP أو تأييدها أو اعتمادها أو الصلاحية التلقائية كبديل في طريقة ما.",
    catalogTitle: "راجع منتجات الكتالوج الحالية",
    catalogBody:
      "قد يتضمن الكتالوج أشكالًا مختلفة من المنتجات. تحقّق من نوع المنتج الدقيق ورقم القطعة قبل طلب عرض سعر أو بدء العمل على الطريقة.",
    openFilter: "فتح مرشّح منتجات {code}",
    faq: "الأسئلة الشائعة",
    notFoundTitle: "لم يتم العثور على تصنيف USP",
    notFoundBody:
      "استعرض تصنيفات الطور الثابت وفق USP المسجّلة لدى ROWELL وكتالوج الكروماتوغرافيا الحالي.",
    browseClassifications: "استعرض تصنيفات USP",
  },
};

export function uspPageChrome(language?: string | null): USPPageChrome {
  const value = (language ?? "").trim().toLowerCase().split(/[-_]/)[0];
  return (
    (USP_PAGE_CHROME as Record<string, USPPageChrome>)[value] ?? USP_PAGE_CHROME.en
  );
}

/** Fill the `{code}` placeholder in a chrome string. */
export function uspChromeText(template: string, code: string): string {
  return template.replace(/\{code\}/g, code);
}
