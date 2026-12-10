import type { SeoLanguage } from "./static-seo";

/**
 * Body copy for the "Original Packaging" page.
 *
 * Why this page exists: ROWELL is a distributor, and the most common hesitation
 * from a B2B buyer is whether the seller actually holds stock. Manufacturer-sealed
 * cartons photographed in the warehouse answer that better than any claim on an
 * "about" page. The photos are trust evidence, not decoration.
 *
 * Two content rules are enforced here, and both matter for compliance:
 *  1. Every photographed part is named in TEXT with brand / catalogue number /
 *     specification, because batch numbers, lot codes, barcodes and serials are
 *     masked in the images. The text is what a buyer searches for and what they
 *     quote back to us; the photo only proves the goods are physical.
 *  2. The copy states that batch, availability and lead time are confirmed by the
 *     sales team on inquiry. Nothing here may claim price, stock counts, lead times,
 *     certifications, authorised-distributor status, or customer cases.
 */
export interface PackagingShot {
  /** image file name under /images/packaging/, without extension */
  slug: string;
  brand: string;
  partNumber: string;
  specification: string;
  /** what this particular frame demonstrates */
  note: Record<SeoLanguage, string>;
  width: number;
  height: number;
  /** alternative text per language; brand + part + category, never a batch code */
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

const SHOTS: PackagingShot[] = [
  {
    slug: "avantor-ace-c18-ace-121-2546",
    brand: "Avantor (ACE)",
    partNumber: "ACE-121-2546",
    specification: "ACE 5 C18, 250 x 4.6 mm",
    width: 1400,
    height: 1250,
    note: {
      en: "Three sealed cartons of the same catalogue number, held together in one frame — the stock position a buyer usually asks about first.",
      zh: "三个同一料号的原厂密封包装盒，同框呈现——这正是采购方最先关心的备货情况。",
      ja: "同一カタログ番号の未開封箱を3箱まとめて撮影。購買担当が最初に確認する在庫状況を示します。",
      ko: "동일 카탈로그 번호의 미개봉 박스 3개를 한 화면에 담았습니다. 구매 담당자가 가장 먼저 확인하는 재고 상황을 보여줍니다.",
      ru: "Три запечатанные заводские коробки одного каталожного номера в одном кадре — именно это покупатель уточняет первым.",
      es: "Tres cajas selladas del mismo número de catálogo en una sola imagen: justo lo que el comprador suele preguntar primero.",
      pt: "Três caixas lacradas do mesmo número de catálogo na mesma imagem: exatamente o que o comprador costuma perguntar primeiro.",
      ar: "ثلاث علب مصنعية مغلقة بالرقم الكتالوجي نفسه في صورة واحدة، وهو ما يسأل عنه المشتري عادة أولاً.",
    },
    alt: {
      en: "Three sealed Avantor ACE cartons of HPLC column ACE-121-2546, ACE 5 C18 250 x 4.6 mm",
      zh: "三个 Avantor ACE 原厂密封包装盒，HPLC 色谱柱 ACE-121-2546，ACE 5 C18 250 x 4.6 mm",
      ja: "Avantor ACE の未開封箱 3 箱、HPLC カラム ACE-121-2546、ACE 5 C18 250 x 4.6 mm",
      ko: "Avantor ACE 미개봉 박스 3개, HPLC 컬럼 ACE-121-2546, ACE 5 C18 250 x 4.6 mm",
      ru: "Три запечатанные коробки Avantor ACE, колонка ВЭЖХ ACE-121-2546, ACE 5 C18 250 x 4.6 mm",
      es: "Tres cajas selladas Avantor ACE, columna HPLC ACE-121-2546, ACE 5 C18 250 x 4.6 mm",
      pt: "Três caixas lacradas Avantor ACE, coluna HPLC ACE-121-2546, ACE 5 C18 250 x 4.6 mm",
      ar: "ثلاث علب Avantor ACE مغلقة، عمود HPLC ACE-121-2546، ACE 5 C18 250 × 4.6 مم",
    },
  },
  {
    slug: "waters-xbridge-c18-186003943",
    brand: "Waters (XBridge)",
    partNumber: "186003943",
    specification: "XBridge C18, 3.5 µm, 4.6 x 250 mm",
    width: 1381,
    height: 1400,
    note: {
      en: "Four cartons stacked with the label facing the camera, so the catalogue number can be read and matched against your own list.",
      zh: "四盒叠放、标签正对镜头，料号可直接辨读，便于与你手上清单逐条核对。",
      ja: "ラベルを正面に向けて4箱を積み重ね、カタログ番号を読み取って手元のリストと照合できます。",
      ko: "라벨이 정면을 향하도록 박스 4개를 쌓아 카탈로그 번호를 읽고 보유 목록과 대조할 수 있습니다.",
      ru: "Четыре коробки стопкой, этикеткой к камере: каталожный номер читается и сверяется с вашим списком.",
      es: "Cuatro cajas apiladas con la etiqueta hacia la cámara, para leer el número de catálogo y compararlo con su lista.",
      pt: "Quatro caixas empilhadas com o rótulo voltado para a câmera, para ler o número de catálogo e comparar com a sua lista.",
      ar: "أربع علب متراصة والملصق في مواجهة الكاميرا، لتقرأ الرقم الكتالوجي وتطابقه مع قائمتك.",
    },
    alt: {
      en: "Four sealed Waters XBridge C18 cartons, HPLC column 186003943, 3.5 µm 4.6 x 250 mm",
      zh: "四个 Waters XBridge C18 原厂密封包装盒，HPLC 色谱柱 186003943，3.5 µm 4.6 x 250 mm",
      ja: "Waters XBridge C18 の未開封箱 4 箱、HPLC カラム 186003943、3.5 µm 4.6 x 250 mm",
      ko: "Waters XBridge C18 미개봉 박스 4개, HPLC 컬럼 186003943, 3.5 µm 4.6 x 250 mm",
      ru: "Четыре запечатанные коробки Waters XBridge C18, колонка ВЭЖХ 186003943, 3.5 µm 4.6 x 250 mm",
      es: "Cuatro cajas selladas Waters XBridge C18, columna HPLC 186003943, 3.5 µm 4.6 x 250 mm",
      pt: "Quatro caixas lacradas Waters XBridge C18, coluna HPLC 186003943, 3.5 µm 4.6 x 250 mm",
      ar: "أربع علب Waters XBridge C18 مغلقة، عمود HPLC 186003943، 3.5 ميكرومتر 4.6 × 250 مم",
    },
  },
  {
    slug: "avantor-altima-hp-c18-87680",
    brand: "Avantor (Altima)",
    partNumber: "87680",
    specification: "Altima HP C18, 5 µm, 250 x 4.6 mm",
    width: 1400,
    height: 900,
    note: {
      en: "A second Avantor line photographed the same way, showing that supply is not limited to one product family.",
      zh: "同方式拍摄的另一条 Avantor 产品线，说明可供范围不止单一产品系列。",
      ja: "同じ方法で撮影した別の Avantor 製品ライン。供給範囲が単一系列にとどまらないことを示します。",
      ko: "같은 방식으로 촬영한 또 다른 Avantor 제품 라인으로, 공급 범위가 단일 계열에 그치지 않음을 보여줍니다.",
      ru: "Вторая линейка Avantor, снятая так же: поставка не ограничена одним семейством продуктов.",
      es: "Una segunda línea Avantor fotografiada igual, para mostrar que el suministro no se limita a una familia.",
      pt: "Uma segunda linha Avantor fotografada da mesma forma, mostrando que o fornecimento não se limita a uma família.",
      ar: "خط إنتاج Avantor ثانٍ مصوَّر بالطريقة نفسها، لإظهار أن التوريد لا يقتصر على عائلة منتجات واحدة.",
    },
    alt: {
      en: "Sealed Avantor Altima HP C18 carton, HPLC column 87680, 5 µm 250 x 4.6 mm",
      zh: "Avantor Altima HP C18 原厂密封包装盒，HPLC 色谱柱 87680，5 µm 250 x 4.6 mm",
      ja: "Avantor Altima HP C18 の未開封箱、HPLC カラム 87680、5 µm 250 x 4.6 mm",
      ko: "Avantor Altima HP C18 미개봉 박스, HPLC 컬럼 87680, 5 µm 250 x 4.6 mm",
      ru: "Запечатанная коробка Avantor Altima HP C18, колонка ВЭЖХ 87680, 5 µm 250 x 4.6 mm",
      es: "Caja sellada Avantor Altima HP C18, columna HPLC 87680, 5 µm 250 x 4.6 mm",
      pt: "Caixa lacrada Avantor Altima HP C18, coluna HPLC 87680, 5 µm 250 x 4.6 mm",
      ar: "علبة Avantor Altima HP C18 مغلقة، عمود HPLC 87680، 5 ميكرومتر 250 × 4.6 مم",
    },
  },
];

export function packagingShots(): PackagingShot[] {
  return SHOTS;
}

export const PACKAGING_PAGE_COPY: Record<SeoLanguage, PackagingPageCopy> = {
  en: {
    title: "Original Packaging: Photographed Stock",
    eyebrow: "Photographed in our warehouse",
    hero: "Every photo below is a physical carton we handle, sealed by the manufacturer — not a catalogue render or a stock image. Brand, catalogue number and specification are listed with each frame so you can match the exact part you need.",
    whyTitle: "Why we publish these photos",
    whyBody: "When you source chromatography consumables, the real question is not what a product looks like but whether the supplier actually holds it. Sealed manufacturer packaging is the cheapest honest answer we can give: the carton exists, the label is printed by the maker, and the part number is one you can verify.",
    whatTitle: "What each entry tells you",
    bullets: [
      "Brand and catalogue number exactly as printed on the manufacturer label.",
      "Specification — particle size, dimensions and phase — so you can confirm fit before asking.",
      "How many units appear in the frame, where that is meaningful for availability.",
    ],
    maskingNote: "Batch numbers, lot codes, barcodes and serials are deliberately masked in these images. They identify a specific production batch and can be used to trace stock through the channel, so we do not publish them. Current batch, availability and lead time are confirmed by our sales team when you inquire.",
    galleryTitle: "Photographed stock",
    brandLabel: "Brand",
    partLabel: "Catalogue no.",
    specLabel: "Specification",
    ctaTitle: "Have a part number to source?",
    ctaBody: "Send the catalogue number or the application you are running. We supply across several manufacturers and can check equivalents by specification where an exact number is not available.",
    ctaButton: "Send an inquiry",
    ctaSecondary: "Contact us",
    disclaimer: "ROWELL is a distributor of chromatography consumables. Brand names and catalogue numbers are the property of their respective manufacturers and are used here only to identify the product. This page is not a statement of authorised-distributor status, price, stock quantity or lead time.",
  },
  zh: {
    title: "原厂包装实拍：现货实拍",
    eyebrow: "仓库实拍",
    hero: "以下每一张都是我们经手的实物原厂密封包装，不是目录渲染图、也不是素材图。每张都标注了品牌、料号与规格，方便你直接核对所需型号。",
    whyTitle: "为什么公开这些照片",
    whyBody: "采购色谱耗材时，真正的问题不是产品长什么样，而是供应商手上到底有没有货。原厂密封包装是我们能给出的成本最低、也最诚实的回答：盒子真实存在，标签由原厂印制，料号你可以自行核验。",
    whatTitle: "每条记录说明什么",
    bullets: [
      "品牌与料号，与原厂标签印制的完全一致。",
      "规格——粒径、尺寸与键合相，便于你在询价前确认适配性。",
      "画面中出现几只，在能说明备货情况时如实标注。",
    ],
    maskingNote: "这些图片中的批号、L/N、条码与序列号均已刻意遮挡。它们指向具体生产批次，可被用于追溯渠道流通，因此我们不公开。当前批次、现货与交期由业务在你询盘时确认。",
    galleryTitle: "实拍图集",
    brandLabel: "品牌",
    partLabel: "料号",
    specLabel: "规格",
    ctaTitle: "有料号需要找货？",
    ctaBody: "把料号或你正在做的应用发给我们。我们可供应多个品牌，若没有完全对应的料号，也能按规格帮你核对等效替代方案。",
    ctaButton: "提交询价",
    ctaSecondary: "联系我们",
    disclaimer: "ROWELL 是色谱耗材经销商。品牌名称与料号归各自制造商所有，此处仅用于标识产品。本页不构成授权经销商身份、价格、库存数量或交期的声明。",
  },
  ja: {
    title: "純正包装の実写：在庫の実写",
    eyebrow: "当社倉庫での撮影",
    hero: "以下の写真はすべて、当社が取り扱うメーカー純正の未開封包装を実際に撮影したものです。カタログの合成画像やストック写真ではありません。各画像にブランド、カタログ番号、仕様を記載していますので、必要な型番と直接照合できます。",
    whyTitle: "これらの写真を公開する理由",
    whyBody: "クロマトグラフィー消耗品を調達するとき、本当の疑問は「製品がどんな見た目か」ではなく「その供給元が実際に在庫を持っているか」です。メーカー純正の未開封包装は、私たちが示せる最も低コストで誠実な答えです。箱は実在し、ラベルはメーカーが印刷し、型番はご自身で確認できます。",
    whatTitle: "各項目から分かること",
    bullets: [
      "メーカーラベルに印刷されたとおりのブランドとカタログ番号。",
      "仕様（粒子径、寸法、固定相）。問い合わせ前に適合性を確認できます。",
      "在庫状況の判断に意味がある場合、画面に写っている箱数を記載しています。",
    ],
    maskingNote: "これらの画像では、バッチ番号、ロット番号、バーコード、シリアルを意図的にマスクしています。特定の製造ロットを示し、流通経路の追跡に使われ得るため公開していません。現在のロット、在庫、納期はお問い合わせ時に営業が確認します。",
    galleryTitle: "実写ギャラリー",
    brandLabel: "ブランド",
    partLabel: "カタログ番号",
    specLabel: "仕様",
    ctaTitle: "型番から探していますか",
    ctaBody: "カタログ番号、または現在お使いのアプリケーションをお知らせください。複数メーカーを取り扱っており、完全一致の型番がない場合は仕様から同等品をご案内できます。",
    ctaButton: "見積を依頼",
    ctaSecondary: "お問い合わせ",
    disclaimer: "ROWELL はクロマトグラフィー消耗品の販売代理店です。ブランド名およびカタログ番号は各メーカーに帰属し、製品の識別のみを目的として使用しています。本ページは正規代理店資格、価格、在庫数量、納期を表明するものではありません。",
  },
  ko: {
    title: "정품 포장 실사: 재고 실사",
    eyebrow: "당사 창고에서 촬영",
    hero: "아래 사진은 모두 당사가 취급하는 제조사 정품 밀봉 포장을 실제로 촬영한 것입니다. 카탈로그 합성 이미지나 스톡 사진이 아닙니다. 각 사진에 브랜드, 카탈로그 번호, 사양을 표기했으므로 필요한 품번과 바로 대조할 수 있습니다.",
    whyTitle: "이 사진을 공개하는 이유",
    whyBody: "크로마토그래피 소모품을 조달할 때 진짜 문제는 제품이 어떻게 생겼는지가 아니라, 공급사가 실제로 재고를 보유하고 있는지입니다. 제조사 밀봉 포장은 저희가 드릴 수 있는 가장 저렴하고 정직한 답입니다. 박스는 실재하고, 라벨은 제조사가 인쇄했으며, 품번은 직접 확인하실 수 있습니다.",
    whatTitle: "각 항목이 알려주는 것",
    bullets: [
      "제조사 라벨에 인쇄된 그대로의 브랜드와 카탈로그 번호.",
      "사양(입자 크기, 규격, 고정상)으로 문의 전에 적합성을 확인할 수 있습니다.",
      "재고 판단에 의미가 있는 경우 화면에 보이는 수량을 표기합니다.",
    ],
    maskingNote: "이 이미지의 배치 번호, 로트 번호, 바코드, 시리얼은 의도적으로 가렸습니다. 특정 생산 로트를 지시하며 유통 경로 추적에 사용될 수 있어 공개하지 않습니다. 현재 로트, 재고, 납기는 문의 시 영업팀이 확인합니다.",
    galleryTitle: "실사 갤러리",
    brandLabel: "브랜드",
    partLabel: "카탈로그 번호",
    specLabel: "사양",
    ctaTitle: "품번으로 찾고 계신가요?",
    ctaBody: "카탈로그 번호 또는 진행 중인 애플리케이션을 보내주세요. 여러 제조사를 공급하며, 정확히 일치하는 품번이 없을 경우 사양 기준으로 동등품을 확인해 드립니다.",
    ctaButton: "견적 요청",
    ctaSecondary: "문의하기",
    disclaimer: "ROWELL은 크로마토그래피 소모품 유통사입니다. 브랜드명과 카탈로그 번호는 각 제조사에 귀속되며 제품 식별 목적으로만 사용됩니다. 본 페이지는 정식 대리점 자격, 가격, 재고 수량, 납기를 진술하지 않습니다.",
  },
  ru: {
    title: "Заводская упаковка: фотографии со склада",
    eyebrow: "Снято на нашем складе",
    hero: "Каждая фотография ниже — реальная заводская запечатанная коробка, с которой мы работаем, а не рендер из каталога и не стоковое изображение. У каждого кадра указаны бренд, каталожный номер и спецификация, чтобы вы могли сверить нужную позицию.",
    whyTitle: "Зачем мы публикуем эти фотографии",
    whyBody: "Когда вы закупаете расходные материалы для хроматографии, реальный вопрос не в том, как выглядит товар, а в том, есть ли он у поставщика на самом деле. Запечатанная заводская упаковка — самый дешёвый и честный ответ: коробка существует, этикетку напечатал производитель, а номер можно проверить.",
    whatTitle: "Что показывает каждая запись",
    bullets: [
      "Бренд и каталожный номер точно так, как напечатано на заводской этикетке.",
      "Спецификация — размер частиц, геометрия и фаза — чтобы проверить пригодность до запроса.",
      "Количество коробок в кадре там, где это имеет значение для оценки наличия.",
    ],
    maskingNote: "Номера партий, лоты, штрихкоды и серийные номера на этих изображениях намеренно закрыты. Они указывают на конкретную производственную партию и могут использоваться для отслеживания товара в канале, поэтому мы их не публикуем. Актуальную партию, наличие и срок поставки подтверждает отдел продаж при запросе.",
    galleryTitle: "Фотографии со склада",
    brandLabel: "Бренд",
    partLabel: "Каталожный номер",
    specLabel: "Спецификация",
    ctaTitle: "Нужно найти позицию по номеру?",
    ctaBody: "Пришлите каталожный номер или опишите задачу. Мы поставляем продукцию нескольких производителей и можем подобрать аналог по спецификации, если точного номера нет.",
    ctaButton: "Отправить запрос",
    ctaSecondary: "Связаться с нами",
    disclaimer: "ROWELL — дистрибьютор расходных материалов для хроматографии. Названия брендов и каталожные номера принадлежат их производителям и используются только для идентификации товара. Эта страница не является заявлением об авторизованном дистрибьюторстве, цене, количестве на складе или сроках поставки.",
  },
  es: {
    title: "Envase original: existencias fotografiadas",
    eyebrow: "Fotografiado en nuestro almacén",
    hero: "Cada foto es una caja física que manipulamos, sellada por el fabricante, no un render de catálogo ni una imagen de stock. Cada imagen indica marca, número de catálogo y especificación para que pueda comparar la referencia exacta que necesita.",
    whyTitle: "Por qué publicamos estas fotos",
    whyBody: "Al comprar consumibles de cromatografía, la pregunta real no es cómo se ve el producto sino si el proveedor realmente lo tiene. El envase sellado del fabricante es la respuesta más barata y honesta que podemos dar: la caja existe, la etiqueta la imprimió el fabricante y el número se puede verificar.",
    whatTitle: "Qué indica cada entrada",
    bullets: [
      "Marca y número de catálogo tal como aparecen en la etiqueta del fabricante.",
      "Especificación — tamaño de partícula, dimensiones y fase — para confirmar la idoneidad antes de preguntar.",
      "Cuántas unidades aparecen en la imagen, cuando es relevante para la disponibilidad.",
    ],
    maskingNote: "Los números de lote, códigos L/N, códigos de barras y series están deliberadamente ocultos en estas imágenes. Identifican un lote de producción concreto y pueden usarse para rastrear existencias en el canal, por lo que no los publicamos. Nuestro equipo comercial confirma el lote actual, la disponibilidad y el plazo al recibir su consulta.",
    galleryTitle: "Existencias fotografiadas",
    brandLabel: "Marca",
    partLabel: "N.º de catálogo",
    specLabel: "Especificación",
    ctaTitle: "¿Tiene una referencia que localizar?",
    ctaBody: "Envíenos el número de catálogo o la aplicación que está ejecutando. Suministramos varias marcas y podemos verificar equivalentes por especificación cuando no exista el número exacto.",
    ctaButton: "Enviar consulta",
    ctaSecondary: "Contactar",
    disclaimer: "ROWELL es distribuidor de consumibles de cromatografía. Las marcas y números de catálogo pertenecen a sus respectivos fabricantes y se usan aquí solo para identificar el producto. Esta página no declara condición de distribuidor autorizado, precio, cantidad en stock ni plazo de entrega.",
  },
  pt: {
    title: "Embalagem original: estoque fotografado",
    eyebrow: "Fotografado no nosso armazém",
    hero: "Cada foto é uma caixa física que manuseamos, lacrada pelo fabricante — não um render de catálogo nem imagem de banco. Cada imagem traz marca, número de catálogo e especificação para que você compare a referência exata de que precisa.",
    whyTitle: "Por que publicamos estas fotos",
    whyBody: "Ao comprar consumíveis de cromatografia, a pergunta real não é como o produto parece, mas se o fornecedor realmente tem o item. A embalagem lacrada de fábrica é a resposta mais barata e honesta que podemos dar: a caixa existe, o rótulo foi impresso pelo fabricante e o número pode ser verificado.",
    whatTitle: "O que cada registro mostra",
    bullets: [
      "Marca e número de catálogo exatamente como impressos no rótulo do fabricante.",
      "Especificação — tamanho de partícula, dimensões e fase — para confirmar a adequação antes de perguntar.",
      "Quantas unidades aparecem na imagem, quando isso é relevante para disponibilidade.",
    ],
    maskingNote: "Números de lote, códigos L/N, códigos de barras e séries estão deliberadamente ocultos nestas imagens. Eles identificam um lote de produção específico e podem ser usados para rastrear estoque no canal, por isso não os publicamos. O lote atual, a disponibilidade e o prazo são confirmados pela nossa equipe comercial no atendimento.",
    galleryTitle: "Estoque fotografado",
    brandLabel: "Marca",
    partLabel: "N.º de catálogo",
    specLabel: "Especificação",
    ctaTitle: "Tem um número para localizar?",
    ctaBody: "Envie o número de catálogo ou a aplicação que está executando. Fornecemos várias marcas e podemos verificar equivalentes por especificação quando não houver o número exato.",
    ctaButton: "Enviar consulta",
    ctaSecondary: "Fale conosco",
    disclaimer: "A ROWELL é distribuidora de consumíveis de cromatografia. Marcas e números de catálogo pertencem aos respectivos fabricantes e são usados aqui apenas para identificar o produto. Esta página não declara condição de distribuidor autorizado, preço, quantidade em estoque ou prazo de entrega.",
  },
  ar: {
    title: "العبوة الأصلية: صور من المخزون",
    eyebrow: "صُوِّرت في مستودعنا",
    hero: "كل صورة أدناه لعلبة أصلية مغلقة من المصنع نتعامل معها فعلياً، وليست صورة مُولَّدة من الكتالوج ولا صورة من بنك صور. تُدرج مع كل صورة العلامة والرقم الكتالوجي والمواصفات لتطابق القطعة المطلوبة بدقة.",
    whyTitle: "لماذا ننشر هذه الصور",
    whyBody: "عند شراء مستهلكات الكروماتوغرافيا، السؤال الحقيقي ليس كيف يبدو المنتج، بل هل يمتلك المورد هذا الصنف فعلاً. العبوة المغلقة من المصنع هي أرخص إجابة صادقة نستطيع تقديمها: العلبة موجودة، والملصق مطبوع من المصنع، والرقم يمكنك التحقق منه.",
    whatTitle: "ماذا يوضح كل إدخال",
    bullets: [
      "العلامة التجارية والرقم الكتالوجي كما هما مطبوعان على ملصق المصنع.",
      "المواصفات — حجم الحبيبات والأبعاد والطور — للتأكد من الملاءمة قبل السؤال.",
      "عدد العلب الظاهرة في الصورة عندما يكون لذلك معنى في تقدير التوفر.",
    ],
    maskingNote: "أرقام الدفعات ورموز L/N والباركود والأرقام التسلسلية محجوبة عمداً في هذه الصور. فهي تحدد دفعة إنتاج معينة وقد تُستخدم لتتبع تداول المخزون في القناة، لذلك لا ننشرها. وتؤكد فرق البيع الدفعة الحالية والتوفر ومدة التسليم عند الاستفسار.",
    galleryTitle: "صور المخزون",
    brandLabel: "العلامة التجارية",
    partLabel: "الرقم الكتالوجي",
    specLabel: "المواصفات",
    ctaTitle: "هل لديك رقم تبحث عنه؟",
    ctaBody: "أرسل الرقم الكتالوجي أو التطبيق الذي تعمل عليه. نورّد لعدة شركات مصنعة، ويمكننا التحقق من البدائل المكافئة حسب المواصفات عند عدم توفر الرقم الدقيق.",
    ctaButton: "أرسل استفساراً",
    ctaSecondary: "اتصل بنا",
    disclaimer: "ROWELL موزع لمستهلكات الكروماتوغرافيا. أسماء العلامات والأرقام الكتالوجية ملك لأصحابها وتُستخدم هنا للتعريف بالمنتج فقط. لا تعتبر هذه الصفحة إقراراً بصفة موزع معتمد أو بالسعر أو بكمية المخزون أو بمدة التسليم.",
  },
};
