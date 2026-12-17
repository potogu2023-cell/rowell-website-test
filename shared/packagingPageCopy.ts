import type { SeoLanguage } from "./static-seo";

/**
 * Body copy for the packaging page (kept at /original-packaging as a secondary
 * page under About & Cooperation).
 *
 * Neutral wording only: the page explains manufacturer-sealed packaging as
 * received from the supply channel and confirms batch/availability per inquiry.
 * It makes no authorised-distributor, price, stock or lead-time claim, and no
 * brand-marked carton photographs are shown (zero brand visual rule).
 */
export interface PackagingShot {
  /** image file name under /images/packaging/, without extension */
  slug: string;
  brand: string;
  partNumber: string;
  specification: string;
  note: Record<SeoLanguage, string>;
  width: number;
  height: number;
  alt: Record<SeoLanguage, string>;
}

export interface PackagingPageCopy {
  title: string;
  eyebrow: string;
  hero: string;
  whyTitle: string;
  whyBody: string;
  whatTitle: string;
  bullets: string[];
  maskingNote: string;
  galleryTitle: string;
  brandLabel: string;
  partLabel: string;
  specLabel: string;
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  ctaSecondary: string;
  disclaimer: string;
}

/**
 * Brand-marked carton photographs are intentionally hidden: the site follows a
 * zero-brand-visual rule, so packaging is described in text instead of shown.
 */
export function packagingShots(): PackagingShot[] {
  return [];
}

export const PACKAGING_PAGE_COPY: Record<SeoLanguage, PackagingPageCopy> = {
  en: {
    title: "Manufacturer-Sealed Packaging: As Received",
    eyebrow: "Packaging as received",
    hero: "Chromatography consumables are supplied in the manufacturer's sealed packaging as received from the supply channel. Each item is identified by its recorded brand, catalogue number and specification; the exact carton, batch and label are confirmed for each inquiry.",
    whyTitle: "What this page explains",
    whyBody: "Packaging can differ between production batches and supply routes. ROWELL records the catalogue number and specification for each item and confirms the packaging condition, batch and availability when you inquire, rather than promising a fixed stock position.",
    whatTitle: "What is recorded for each item",
    bullets: [
      "Brand and catalogue number as recorded for the item.",
      "Specification — particle size, dimensions and phase — so you can confirm fit before asking.",
      "Packaging condition (manufacturer-sealed, as received) confirmed per inquiry.",
    ],
    maskingNote: "Batch numbers, lot codes, barcodes and serial numbers identify a specific production batch and are not published. Current batch, packaging condition, availability and lead time are confirmed by our team on inquiry. Brand-marked carton photographs are not shown on this page.",
    galleryTitle: "Packaging references",
    brandLabel: "Brand",
    partLabel: "Catalogue no.",
    specLabel: "Specification",
    ctaTitle: "Have a part number to source?",
    ctaBody: "Send the catalogue number or the application you are running. We can check the recorded specification and confirm packaging, batch and availability for that item.",
    ctaButton: "Send an inquiry",
    ctaSecondary: "Contact us",
    disclaimer: "ROWELL is a multi-brand catalogue and inquiry service operated by Shanghai Luweimei E-commerce Co., Ltd. Brand names and catalogue numbers belong to their respective owners and are used only to identify the product. This page is not a statement of authorised-distributor status, price, stock quantity or lead time.",
  },
  zh: {
    title: "制造商密封包装：收货状态",
    eyebrow: "收货状态说明",
    hero: "色谱耗材以制造商密封包装、按供货渠道收货时的状态提供。每项以记录的品牌、料号与规格标识；具体包装盒、批次与标签在每次询价时确认。",
    whyTitle: "本页说明什么",
    whyBody: "包装可能因生产批次与供货渠道而不同。ROWELL 记录每项的料号与规格，并在你询价时确认包装状态、批次与可供情况，而不是承诺固定的备货状态。",
    whatTitle: "每项记录的信息",
    bullets: [
      "该条目记录的品牌与料号。",
      "规格——粒径、尺寸与固定相，便于在询价前确认适配性。",
      "包装状态（制造商密封、收货状态）按每次询价确认。",
    ],
    maskingNote: "批号、L/N、条码与序列号指向具体生产批次，本页不公开。当前批次、包装状态、可供情况与交期由我们在你询价时确认。本页不展示带品牌标识的包装实拍图。",
    galleryTitle: "包装说明",
    brandLabel: "品牌",
    partLabel: "料号",
    specLabel: "规格",
    ctaTitle: "有料号需要核对？",
    ctaBody: "把料号或你正在做的应用发给我们。我们可以核对记录规格，并确认该条目的包装、批次与可供情况。",
    ctaButton: "提交询价",
    ctaSecondary: "联系我们",
    disclaimer: "ROWELL 是由上海鲁威美电子商务有限公司运营的多品牌目录与询价服务。品牌名称与料号归各自权利人所有，此处仅用于标识产品。本页不构成授权经销商身份、价格、库存数量或交期的声明。",
  },
  ja: {
    title: "メーカー密封包装：受領時の状態",
    eyebrow: "受領時の包装状態",
    hero: "クロマトグラフィー消耗品は、メーカー密封包装のまま供給経路から受領した状態で提供されます。各品目は記録されたブランド、カタログ番号、仕様で識別され、実際の箱・ロット・ラベルはお問い合わせごとに確認します。",
    whyTitle: "このページで説明する内容",
    whyBody: "包装は製造ロットや供給経路によって異なる場合があります。ROWELL は各品目のカタログ番号と仕様を記録し、お問い合わせ時に包装状態、ロット、供給可否を確認します。固定の在庫状態を約束するものではありません。",
    whatTitle: "各品目の記録内容",
    bullets: [
      "その品目について記録されたブランドとカタログ番号。",
      "仕様（粒子径、寸法、固定相）。問い合わせ前に適合性を確認できます。",
      "包装状態（メーカー密封・受領時）はお問い合わせごとに確認します。",
    ],
    maskingNote: "バッチ番号、ロット番号、バーコード、シリアルは特定の製造ロットを示すため公開していません。現在のロット、包装状態、供給可否、納期はお問い合わせ時に担当者が確認します。ブランド表示のある包装写真は本ページに掲載していません。",
    galleryTitle: "包装に関する説明",
    brandLabel: "ブランド",
    partLabel: "カタログ番号",
    specLabel: "仕様",
    ctaTitle: "型番を確認したいですか",
    ctaBody: "カタログ番号、または現在お使いのアプリケーションをお知らせください。記録仕様を確認し、その品目の包装、ロット、供給可否をご案内します。",
    ctaButton: "見積を依頼",
    ctaSecondary: "お問い合わせ",
    disclaimer: "ROWELL は上海鲁威美电子商务有限公司が運営するマルチブランドのカタログ・問い合わせサービスです。ブランド名およびカタログ番号は各権利者に帰属し、製品の識別のみを目的として使用しています。本ページは正規代理店資格、価格、在庫数量、納期を表明するものではありません。",
  },
  ko: {
    title: "제조사 밀봉 포장: 입고 상태",
    eyebrow: "입고 시 포장 상태",
    hero: "크로마토그래피 소모품은 제조사 밀봉 포장 상태로 공급 경로에서 입고된 그대로 제공됩니다. 각 품목은 기록된 브랜드, 카탈로그 번호, 사양으로 식별되며 실제 박스, 로트, 라벨은 문의 시 확인합니다.",
    whyTitle: "이 페이지의 설명",
    whyBody: "포장은 생산 로트와 공급 경로에 따라 달라질 수 있습니다. ROWELL은 각 품목의 카탈로그 번호와 사양을 기록하고, 문의 시 포장 상태, 로트, 공급 가능 여부를 확인합니다. 고정된 재고 상태를 약속하지 않습니다.",
    whatTitle: "각 품목에 기록된 정보",
    bullets: [
      "해당 품목에 기록된 브랜드와 카탈로그 번호.",
      "사양(입자 크기, 규격, 고정상)으로 문의 전에 적합성을 확인할 수 있습니다.",
      "포장 상태(제조사 밀봉, 입고 상태)는 문의 시 확인합니다.",
    ],
    maskingNote: "배치 번호, 로트 번호, 바코드, 시리얼은 특정 생산 로트를 나타내므로 공개하지 않습니다. 현재 로트, 포장 상태, 공급 가능 여부, 납기는 문의 시 담당자가 확인합니다. 브랜드 표시가 있는 포장 사진은 이 페이지에 게시하지 않습니다.",
    galleryTitle: "포장 안내",
    brandLabel: "브랜드",
    partLabel: "카탈로그 번호",
    specLabel: "사양",
    ctaTitle: "품번을 확인하시겠습니까?",
    ctaBody: "카탈로그 번호 또는 진행 중인 애플리케이션을 보내주세요. 기록된 사양을 확인하고 해당 품목의 포장, 로트, 공급 가능 여부를 안내해 드립니다.",
    ctaButton: "견적 요청",
    ctaSecondary: "문의하기",
    disclaimer: "ROWELL은 상하이 루웨이메이 전자상거래 유한회사가 운영하는 멀티 브랜드 카탈로그 및 문의 서비스입니다. 브랜드명과 카탈로그 번호는 각 권리자에게 귀속되며 제품 식별 목적으로만 사용됩니다. 본 페이지는 정식 대리점 자격, 가격, 재고 수량, 납기를 진술하지 않습니다.",
  },
  ru: {
    title: "Упаковка производителя: в состоянии поставки",
    eyebrow: "Упаковка в состоянии поставки",
    hero: "Расходные материалы для хроматографии поставляются в герметичной упаковке производителя в том виде, в каком они получены по каналу поставки. Каждая позиция обозначена записанными брендом, каталожным номером и спецификацией; конкретная коробка, партия и этикетка подтверждаются при каждом запросе.",
    whyTitle: "Что объясняет эта страница",
    whyBody: "Упаковка может различаться в зависимости от производственной партии и канала поставки. ROWELL фиксирует каталожный номер и спецификацию для каждой позиции и подтверждает состояние упаковки, партию и доступность по запросу, а не обещает фиксированное наличие.",
    whatTitle: "Что указано для каждой позиции",
    bullets: [
      "Бренд и каталожный номер в соответствии с записью о позиции.",
      "Спецификация — размер частиц, геометрия и фаза — чтобы проверить пригодность до запроса.",
      "Состояние упаковки (герметичная упаковка производителя, состояние поставки) подтверждается по запросу.",
    ],
    maskingNote: "Номера партий, лоты, штрихкоды и серийные номера указывают на конкретную производственную партию и не публикуются. Актуальную партию, состояние упаковки, доступность и срок поставки подтверждает наша команда по запросу. Фотографии коробок с обозначениями брендов на этой странице не размещаются.",
    galleryTitle: "Справка об упаковке",
    brandLabel: "Бренд",
    partLabel: "Каталожный номер",
    specLabel: "Спецификация",
    ctaTitle: "Нужно проверить номер?",
    ctaBody: "Пришлите каталожный номер или опишите задачу. Мы проверим записанную спецификацию и подтвердим упаковку, партию и доступность этой позиции.",
    ctaButton: "Отправить запрос",
    ctaSecondary: "Связаться с нами",
    disclaimer: "ROWELL — мультибрендовый каталог и сервис запросов, которым управляет Shanghai Luweimei E-commerce Co., Ltd. Названия брендов и каталожные номера принадлежат их владельцам и используются только для идентификации товара. Эта страница не является заявлением об авторизованном дистрибьюторстве, цене, количестве на складе или сроках поставки.",
  },
  es: {
    title: "Envase sellado por el fabricante: tal como se recibe",
    eyebrow: "Envase en estado de recepción",
    hero: "Los consumibles de cromatografía se suministran en el envase sellado del fabricante tal como se reciben del canal de suministro. Cada artículo se identifica por la marca, el número de catálogo y la especificación registrados; la caja, el lote y la etiqueta concretos se confirman en cada consulta.",
    whyTitle: "Qué explica esta página",
    whyBody: "El envase puede variar entre lotes de producción y rutas de suministro. ROWELL registra el número de catálogo y la especificación de cada artículo y confirma el estado del envase, el lote y la disponibilidad cuando usted consulta, en lugar de prometer una existencia fija.",
    whatTitle: "Qué se registra para cada artículo",
    bullets: [
      "Marca y número de catálogo según lo registrado para el artículo.",
      "Especificación — tamaño de partícula, dimensiones y fase — para confirmar la idoneidad antes de preguntar.",
      "Estado del envase (sellado por el fabricante, tal como se recibe) confirmado en cada consulta.",
    ],
    maskingNote: "Los números de lote, códigos L/N, códigos de barras y series identifican un lote de producción concreto y no se publican. Nuestro equipo confirma el lote actual, el estado del envase, la disponibilidad y el plazo al recibir su consulta. En esta página no se muestran fotografías de cajas con marcas.",
    galleryTitle: "Referencias de envase",
    brandLabel: "Marca",
    partLabel: "N.º de catálogo",
    specLabel: "Especificación",
    ctaTitle: "¿Tiene una referencia que verificar?",
    ctaBody: "Envíenos el número de catálogo o la aplicación que está ejecutando. Podemos verificar la especificación registrada y confirmar el envase, el lote y la disponibilidad de ese artículo.",
    ctaButton: "Enviar consulta",
    ctaSecondary: "Contactar",
    disclaimer: "ROWELL es un catálogo multimarca y servicio de consultas operado por Shanghai Luweimei E-commerce Co., Ltd. Las marcas y números de catálogo pertenecen a sus respectivos propietarios y se usan solo para identificar el producto. Esta página no declara condición de distribuidor autorizado, precio, cantidad en stock ni plazo de entrega.",
  },
  pt: {
    title: "Embalagem lacrada pelo fabricante: como recebida",
    eyebrow: "Embalagem na condição de recebimento",
    hero: "Os consumíveis de cromatografia são fornecidos na embalagem lacrada do fabricante, tal como recebidos do canal de suprimento. Cada item é identificado pela marca, número de catálogo e especificação registrados; a caixa, o lote e o rótulo exatos são confirmados a cada consulta.",
    whyTitle: "O que esta página explica",
    whyBody: "A embalagem pode variar entre lotes de produção e rotas de suprimento. A ROWELL registra o número de catálogo e a especificação de cada item e confirma a condição da embalagem, o lote e a disponibilidade quando você consulta, em vez de prometer uma posição fixa de estoque.",
    whatTitle: "O que é registrado para cada item",
    bullets: [
      "Marca e número de catálogo conforme registrado para o item.",
      "Especificação — tamanho de partícula, dimensões e fase — para confirmar a adequação antes de perguntar.",
      "Condição da embalagem (lacrada pelo fabricante, como recebida) confirmada a cada consulta.",
    ],
    maskingNote: "Números de lote, códigos L/N, códigos de barras e séries identificam um lote de produção específico e não são publicados. Nossa equipe confirma o lote atual, a condição da embalagem, a disponibilidade e o prazo ao receber sua consulta. Fotografias de caixas com marcas não são exibidas nesta página.",
    galleryTitle: "Referências de embalagem",
    brandLabel: "Marca",
    partLabel: "N.º de catálogo",
    specLabel: "Especificação",
    ctaTitle: "Tem um número para verificar?",
    ctaBody: "Envie o número de catálogo ou a aplicação que está executando. Podemos verificar a especificação registrada e confirmar a embalagem, o lote e a disponibilidade desse item.",
    ctaButton: "Enviar consulta",
    ctaSecondary: "Fale conosco",
    disclaimer: "A ROWELL é um catálogo multimarca e serviço de consultas operado pela Shanghai Luweimei E-commerce Co., Ltd. Marcas e números de catálogo pertencem aos respectivos proprietários e são usados apenas para identificar o produto. Esta página não declara condição de distribuidor autorizado, preço, quantidade em estoque ou prazo de entrega.",
  },
  ar: {
    title: "عبوة المصنع المغلقة: كما وردت",
    eyebrow: "العبوة بحالة الاستلام",
    hero: "تُورَّد مستهلكات الكروماتوغرافيا في عبوة المصنع المغلقة كما وردت من قناة التوريد. يُعرَّف كل صنف بالعلامة والرقم الكتالوجي والمواصفات المسجلة، وتُؤكد العلبة والدفعة والملصق الفعلية عند كل استفسار.",
    whyTitle: "ماذا توضح هذه الصفحة",
    whyBody: "قد تختلف العبوة بين دفعات الإنتاج ومسارات التوريد. تسجل ROWELL الرقم الكتالوجي والمواصفات لكل صنف وتؤكد حالة العبوة والدفعة والتوفر عند الاستفسار، بدلاً من الوعد بحالة مخزون ثابتة.",
    whatTitle: "ما يُسجَّل لكل صنف",
    bullets: [
      "العلامة التجارية والرقم الكتالوجي كما هما مسجلان للصنف.",
      "المواصفات — حجم الحبيبات والأبعاد والطور — للتأكد من الملاءمة قبل السؤال.",
      "حالة العبوة (مغلقة من المصنع، بحالة الاستلام) تُؤكد عند كل استفسار.",
    ],
    maskingNote: "أرقام الدفعات ورموز L/N والباركود والأرقام التسلسلية تحدد دفعة إنتاج معينة ولا تُنشر. تؤكد فرقنا الدفعة الحالية وحالة العبوة والتوفر ومدة التسليم عند الاستفسار. لا تُعرض في هذه الصفحة صور علب تحمل علامات تجارية.",
    galleryTitle: "مراجع العبوة",
    brandLabel: "العلامة التجارية",
    partLabel: "الرقم الكتالوجي",
    specLabel: "المواصفات",
    ctaTitle: "هل لديك رقم تريد التحقق منه؟",
    ctaBody: "أرسل الرقم الكتالوجي أو التطبيق الذي تعمل عليه. يمكننا التحقق من المواصفات المسجلة وتأكيد العبوة والدفعة والتوفر لهذا الصنف.",
    ctaButton: "أرسل استفساراً",
    ctaSecondary: "اتصل بنا",
    disclaimer: "ROWELL كتالوج متعدد العلامات وخدمة استفسارات تديرها Shanghai Luweimei E-commerce Co., Ltd. أسماء العلامات والأرقام الكتالوجية ملك لأصحابها وتُستخدم هنا للتعريف بالمنتج فقط. لا تعتبر هذه الصفحة إقراراً بصفة موزع معتمد أو بالسعر أو بكمية المخزون أو بمدة التسليم.",
  },
};
