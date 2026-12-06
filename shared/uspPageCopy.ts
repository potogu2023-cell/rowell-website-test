import type { SeoLanguage } from "./static-seo";

/**
 * Frame text for the USP L-code index page. The card body - description, common
 * applications - is catalogue data and stays in its recorded form; what is
 * translated here is the page's own explanation of what an L-code does and does
 * not mean. The standard names have their own display table in
 * shared/uspStandardNames.ts, which falls back to the recorded name.
 */
export interface UspPageCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  intro: string;
  notice: string;
  loading: string;
  error: string;
  popular: string;
  formula: string;
  applications: string;
  productsAvailable: string;
  noProducts: string;
  viewGuide: string;
  viewProducts: string;
  empty: string;
}

export const USP_PAGE_COPY: Partial<Record<SeoLanguage, UspPageCopy>> = {
  en: {
    eyebrow: "Chromatography method discovery",
    title: "USP Column Classification (L-Codes)",
    subtitle: "Browse catalog products by recorded USP stationary-phase classification and compare exact product specifications before method evaluation.",
    intro: "Use L-codes as a stationary-phase classification and catalog-discovery aid. Each product must still be reviewed by exact part number, product format, dimensions, operating limits, and method requirements.",
    notice: "USP L-codes do not mean USP approval, endorsement, certification, or automatic suitability as a method replacement. Confirm the complete method and system-suitability requirements before use.",
    loading: "Loading USP Standards...",
    error: "Failed to load USP Standards. Please try again later.",
    popular: "Popular",
    formula: "Formula:",
    applications: "Applications:",
    productsAvailable: "{{count}} products available",
    noProducts: "No products yet",
    viewGuide: "View Guide",
    viewProducts: "View Products",
    empty: "No USP Standards available at the moment.",
  },
  zh: {
    eyebrow: "色谱方法发现",
    title: "USP 色谱柱分类（L 代码）",
    subtitle: "按已记录的 USP 固定相分类浏览目录产品，并在方法评估前比较具体产品规格。",
    intro: "把 L 代码当作固定相分类与目录检索的辅助工具。每个产品仍需按具体货号、产品形式、尺寸、操作限值与方法要求逐项核对。",
    notice: "USP L 代码不代表 USP 批准、认可、认证，也不代表可作为方法替代而自动适用。使用前请确认完整方法与系统适用性要求。",
    loading: "正在加载 USP 标准…",
    error: "加载 USP 标准失败，请稍后重试。",
    popular: "常用",
    formula: "化学式：",
    applications: "应用：",
    productsAvailable: "{{count}} 件在售产品",
    noProducts: "暂无产品",
    viewGuide: "查看指南",
    viewProducts: "查看产品",
    empty: "当前暂无 USP 标准。",
  },
  ja: {
    eyebrow: "クロマトグラフィー手法の探索",
    title: "USP カラム分類（L コード）",
    subtitle: "記録された USP 固定相分類でカタログ製品を閲覧し、手法評価の前に正確な製品仕様を比較できます。",
    intro: "L コードは固定相の分類とカタログ検索の補助として使用してください。各製品は、正確な品番、製品形態、寸法、使用限界、手法要件に照らして個別に確認する必要があります。",
    notice: "USP L コードは、USP の承認、推奨、認証、または手法代替としての自動的な適合性を意味するものではありません。使用前に完全な手法とシステム適合性の要件を確認してください。",
    loading: "USP 標準を読み込み中…",
    error: "USP 標準を読み込めませんでした。後でもう一度お試しください。",
    popular: "よく使われる",
    formula: "化学式：",
    applications: "用途：",
    productsAvailable: "{{count}} 件の製品",
    noProducts: "製品はまだありません",
    viewGuide: "ガイドを見る",
    viewProducts: "製品を見る",
    empty: "現在利用できる USP 標準はありません。",
  },
  ko: {
    eyebrow: "크로마토그래피 방법 탐색",
    title: "USP 컬럼 분류(L 코드)",
    subtitle: "기록된 USP 정지상 분류로 카탈로그 제품을 살펴보고, 방법 평가 전에 정확한 제품 사양을 비교하세요.",
    intro: "L 코드는 정지상 분류와 카탈로그 검색을 돕는 도구로 사용하세요. 각 제품은 정확한 품번, 제품 형식, 치수, 작동 한계 및 방법 요구 사항에 따라 개별적으로 검토해야 합니다.",
    notice: "USP L 코드는 USP 승인, 보증, 인증 또는 방법 대체품으로서의 자동 적합성을 의미하지 않습니다. 사용 전에 전체 방법과 시스템 적합성 요구 사항을 확인하세요.",
    loading: "USP 표준을 불러오는 중…",
    error: "USP 표준을 불러오지 못했습니다. 나중에 다시 시도하세요.",
    popular: "자주 사용",
    formula: "화학식:",
    applications: "응용:",
    productsAvailable: "제품 {{count}}개",
    noProducts: "아직 제품이 없습니다",
    viewGuide: "가이드 보기",
    viewProducts: "제품 보기",
    empty: "현재 사용 가능한 USP 표준이 없습니다.",
  },
  ru: {
    eyebrow: "Поиск методик для хроматографии",
    title: "Классификация колонок USP (коды L)",
    subtitle: "Просматривайте продукты каталога по записанной классификации неподвижной фазы USP и сравнивайте точные характеристики перед оценкой методики.",
    intro: "Используйте коды L как вспомогательный инструмент классификации неподвижной фазы и поиска по каталогу. Каждый продукт всё равно необходимо проверять по точному номеру детали, формату продукта, размерам, рабочим ограничениям и требованиям методики.",
    notice: "Коды L USP не означают одобрение, поддержку, сертификацию USP или автоматическую пригодность в качестве замены методики. Перед использованием подтвердите полную методику и требования к системной пригодности.",
    loading: "Загрузка стандартов USP…",
    error: "Не удалось загрузить стандарты USP. Повторите попытку позже.",
    popular: "Популярное",
    formula: "Формула:",
    applications: "Применение:",
    productsAvailable: "Доступно продуктов: {{count}}",
    noProducts: "Продуктов пока нет",
    viewGuide: "Открыть руководство",
    viewProducts: "Посмотреть продукты",
    empty: "Стандарты USP сейчас недоступны.",
  },
  es: {
    eyebrow: "Descubrimiento de métodos de cromatografía",
    title: "Clasificación de columnas USP (códigos L)",
    subtitle: "Consulte productos del catálogo por la clasificación de fase estacionaria USP registrada y compare especificaciones exactas antes de evaluar el método.",
    intro: "Use los códigos L como ayuda de clasificación de fase estacionaria y de descubrimiento en el catálogo. Cada producto debe revisarse igualmente por número de pieza exacto, formato, dimensiones, límites de operación y requisitos del método.",
    notice: "Los códigos L de USP no significan aprobación, respaldo, certificación ni adecuación automática como reemplazo de un método. Confirme el método completo y los requisitos de aptitud del sistema antes de usarlos.",
    loading: "Cargando estándares USP...",
    error: "No se pudieron cargar los estándares USP. Inténtelo de nuevo más tarde.",
    popular: "Popular",
    formula: "Fórmula:",
    applications: "Aplicaciones:",
    productsAvailable: "{{count}} productos disponibles",
    noProducts: "Aún no hay productos",
    viewGuide: "Ver guía",
    viewProducts: "Ver productos",
    empty: "No hay estándares USP disponibles en este momento.",
  },
  pt: {
    eyebrow: "Descoberta de métodos de cromatografia",
    title: "Classificação de colunas USP (códigos L)",
    subtitle: "Consulte produtos do catálogo pela classificação de fase estacionária USP registrada e compare especificações exatas antes da avaliação do método.",
    intro: "Use os códigos L como auxílio de classificação de fase estacionária e de descoberta no catálogo. Cada produto ainda deve ser revisado pelo número de peça exato, formato, dimensões, limites de operação e requisitos do método.",
    notice: "Os códigos L da USP não significam aprovação, endosso, certificação ou adequação automática como substituição de método. Confirme o método completo e os requisitos de aptidão do sistema antes de usar.",
    loading: "Carregando padrões USP...",
    error: "Não foi possível carregar os padrões USP. Tente novamente mais tarde.",
    popular: "Popular",
    formula: "Fórmula:",
    applications: "Aplicações:",
    productsAvailable: "{{count}} produtos disponíveis",
    noProducts: "Ainda não há produtos",
    viewGuide: "Ver guia",
    viewProducts: "Ver produtos",
    empty: "Nenhum padrão USP disponível no momento.",
  },
  ar: {
    eyebrow: "استكشاف طرق الكروماتوغرافيا",
    title: "تصنيف أعمدة USP (رموز L)",
    subtitle: "تصفح منتجات الكتالوج حسب تصنيف الطور الثابت USP المسجّل، وقارن المواصفات الدقيقة قبل تقييم الطريقة.",
    intro: "استخدم رموز L كأداة مساعدة لتصنيف الطور الثابت والبحث في الكتالوج. يظل كل منتج بحاجة إلى مراجعة حسب رقم القطعة الدقيق وشكل المنتج والأبعاد وحدود التشغيل ومتطلبات الطريقة.",
    notice: "لا تعني رموز L الخاصة بـ USP الموافقة أو التأييد أو الاعتماد أو الملاءمة التلقائية كبديل للطريقة. تأكد من الطريقة الكاملة ومتطلبات ملاءمة النظام قبل الاستخدام.",
    loading: "جارٍ تحميل معايير USP…",
    error: "تعذّر تحميل معايير USP. يرجى المحاولة لاحقًا.",
    popular: "شائع",
    formula: "الصيغة:",
    applications: "التطبيقات:",
    productsAvailable: "{{count}} منتج متاح",
    noProducts: "لا توجد منتجات بعد",
    viewGuide: "عرض الدليل",
    viewProducts: "عرض المنتجات",
    empty: "لا تتوفر معايير USP في الوقت الحالي.",
  },
};

export const USP_PAGE_LANGUAGES = Object.keys(USP_PAGE_COPY) as SeoLanguage[];

export function uspPageCopy(language?: string | null): UspPageCopy {
  const requested = (language ?? "").trim().toLowerCase().split("-")[0] as SeoLanguage;
  return USP_PAGE_COPY[requested] ?? USP_PAGE_COPY.en!;
}
