/**
 * Titles, descriptions and H1s for the public static routes, in every language
 * the site publishes.
 *
 * This lives in shared/ because two consumers must agree on the exact string:
 * the server injects it into the SSR document (so a crawler that does not run
 * JavaScript still sees the right language), and SEOHead sets it again when
 * React mounts (otherwise the English client value would overwrite the SSR one
 * within a second). One table, one wording.
 *
 * `?lng=<code>` is the only language signal the site uses; English keeps the
 * clean path. Unknown or missing codes fall back to English.
 */

export const SEO_LANGUAGES = [
  "en",
  "zh",
  "ru",
  "ja",
  "es",
  "pt",
  "ar",
  "ko",
] as const;

export type SeoLanguage = (typeof SEO_LANGUAGES)[number];

export interface StaticSeoCopy {
  title: string;
  description: string;
  heading: string;
}

export interface StaticPageSeo {
  type: "WebSite" | "WebPage";
  /**
   * A page may be published in fewer languages than the site as a whole. The
   * English entry is the fallback for every language it does not list.
   */
  copy: Partial<Record<SeoLanguage, StaticSeoCopy>>;
}

export const STATIC_PAGE_SEO: Record<string, StaticPageSeo> = {
  "/methods": {
    type: "WebPage",
    copy: {
      en: {
        title: "Select Chromatography Consumables by Method | ROWELL",
        description:
          "Map an EPA, EN or ANVISA method to recorded chromatography consumables: sample preparation, SPE, columns and detection. Confirm every part in an inquiry.",
        heading: "Select consumables by method",
      },
      zh: {
        title: "按方法选择色谱耗材 | ROWELL",
        description:
          "把 EPA、EN 或 ANVISA 方法映射到已记录的色谱耗材：样品前处理、SPE、色谱柱与检测。每个货号均在询价中确认。",
        heading: "按方法选择耗材",
      },
      ja: {
        title: "メソッド別にクロマトグラフィー消耗品を選択 | ROWELL",
        description:
          "EPA、EN、ANVISAのメソッドを記録済みのクロマトグラフィー消耗品に対応付け：前処理、SPE、カラム、検出。各品番は問い合わせで確認します。",
        heading: "メソッド別に消耗品を選択",
      },
      ko: {
        title: "메서드별 크로마토그래피 소모품 선택 | ROWELL",
        description:
          "EPA, EN, ANVISA 메서드를 기록된 크로마토그래피 소모품에 매핑하세요: 시료 전처리, SPE, 컬럼, 검출. 모든 품번은 문의 시 확인합니다.",
        heading: "메서드별 소모품 선택",
      },
      ru: {
        title: "Подбор расходных материалов для хроматографии по методике | ROWELL",
        description:
          "Сопоставьте методику EPA, EN или ANVISA с учтёнными расходными материалами: пробоподготовка, ТФЭ, колонки и детектирование. Каждый артикул подтверждается в запросе.",
        heading: "Подбор расходных материалов по методике",
      },
      es: {
        title: "Seleccionar consumibles de cromatografía por método | ROWELL",
        description:
          "Asigne un método EPA, EN o ANVISA a consumibles de cromatografía registrados: preparación de muestra, SPE, columnas y detección. Cada referencia se confirma en la consulta.",
        heading: "Seleccionar consumibles por método",
      },
      pt: {
        title: "Selecionar consumíveis de cromatografia por método | ROWELL",
        description:
          "Mapeie um método EPA, EN ou ANVISA para consumíveis de cromatografia registrados: preparo de amostra, SPE, colunas e detecção. Cada referência é confirmada na consulta.",
        heading: "Selecionar consumíveis por método",
      },
      ar: {
        title: "اختيار مستهلكات الكروماتوغرافيا حسب الطريقة | ROWELL",
        description:
          "اربط طريقة EPA أو EN أو ANVISA بمستهلكات الكروماتوغرافيا المسجلة: تجهيز العينة، SPE، الأعمدة، والكشف. يُؤكَّد كل رقم قطعة عند الاستفسار.",
        heading: "اختيار المستهلكات حسب الطريقة",
      },
    },
  },
  "/": {
    type: "WebSite",
    copy: {
      en: {
        title: "HPLC & GC Columns by Method and Spec | ROWELL",
        description:
          "Browse HPLC columns, GC columns, and chromatography consumables and submit product inquiries for analytical laboratory applications.",
        heading: "Chromatography Consumables for Analytical Laboratories",
      },
      zh: {
        title: "ROWELL | 色谱耗材目录",
        description:
          "浏览 HPLC 色谱柱、GC 色谱柱与色谱耗材，并针对分析方法需求提交产品询价。",
        heading: "面向分析实验室的色谱耗材",
      },
      ru: {
        title: "ROWELL | Каталог расходных материалов для хроматографии",
        description:
          "Просматривайте колонки ВЭЖХ, ГХ и расходные материалы для хроматографии и отправляйте запросы по продуктам для аналитических лабораторий.",
        heading:
          "Расходные материалы для хроматографии для аналитических лабораторий",
      },
      ja: {
        title: "ROWELL｜クロマトグラフィー消耗品カタログ",
        description:
          "HPLCカラム、GCカラム、クロマトグラフィー消耗品を閲覧し、分析ラボの用途に合わせて製品の見積依頼を送信できます。",
        heading: "分析ラボ向けクロマトグラフィー消耗品",
      },
      es: {
        title: "ROWELL | Catálogo de consumibles de cromatografía",
        description:
          "Consulte columnas HPLC, columnas GC y consumibles de cromatografía, y envíe consultas de productos para aplicaciones de laboratorio analítico.",
        heading: "Consumibles de cromatografía para laboratorios analíticos",
      },
      pt: {
        title: "ROWELL | Catálogo de consumíveis para cromatografia",
        description:
          "Consulte colunas HPLC, colunas GC e consumíveis para cromatografia e envie pedidos de cotação para aplicações de laboratório analítico.",
        heading: "Consumíveis para cromatografia para laboratórios analíticos",
      },
      ar: {
        title: "ROWELL | كتالوج مستهلكات الكروماتوغرافيا",
        description:
          "تصفح أعمدة HPLC وأعمدة GC ومستهلكات الكروماتوغرافيا وقدّم استفسارات عن المنتجات لتطبيقات المختبرات التحليلية.",
        heading: "مستهلكات الكروماتوغرافيا للمختبرات التحليلية",
      },
      ko: {
        title: "ROWELL | 크로마토그래피 소모품 카탈로그",
        description:
          "HPLC 컬럼, GC 컬럼 및 크로마토그래피 소모품을 살펴보고 분석 실험실 응용에 맞춰 제품 문의를 제출하세요.",
        heading: "분석 실험실을 위한 크로마토그래피 소모품",
      },
    },
  },
  "/products": {
    type: "WebPage",
    copy: {
      en: {
        title: "HPLC & GC Columns and Chromatography Consumables | ROWELL",
        description:
          "Search chromatography consumables by description, recorded specifications or USP L-class, and confirm the part number, dimensions and method suitability before ordering.",
        heading: "Chromatography Columns and Laboratory Consumables",
      },
      zh: {
        title: "HPLC 与 GC 色谱柱及色谱耗材 | ROWELL",
        description:
          "按描述、记录参数或 USP L 分类检索色谱耗材，并在订购前核对货号、尺寸与方法适用性。",
        heading: "色谱柱与实验室耗材",
      },
      ru: {
        title: "Колонки ВЭЖХ и ГХ, расходные материалы | ROWELL",
        description:
          "Ищите расходные материалы для хроматографии по описанию, записанным параметрам или классу USP L и уточняйте номер, размеры и применимость к методике перед заказом.",
        heading:
          "Хроматографические колонки и лабораторные расходные материалы",
      },
      ja: {
        title: "HPLC・GCカラムとクロマトグラフィー消耗品｜ROWELL",
        description:
          "説明、記録された仕様、USP L 分類からクロマトグラフィー消耗品を検索し、注文前に品番・寸法・メソッド適合性を確認してください。",
        heading: "クロマトグラフィーカラムとラボ消耗品",
      },
      es: {
        title: "Columnas HPLC y GC y consumibles de cromatografía | ROWELL",
        description:
          "Busque consumibles de cromatografía por descripción, especificaciones registradas o clase USP L y confirme el número de parte, las dimensiones y la idoneidad del método antes de pedir.",
        heading: "Columnas de cromatografía y consumibles de laboratorio",
      },
      pt: {
        title: "Colunas HPLC e GC e consumíveis para cromatografia | ROWELL",
        description:
          "Pesquise consumíveis de cromatografia por descrição, especificações registradas ou classe USP L e confirme o número de peça, as dimensões e a adequação ao método antes de encomendar.",
        heading: "Colunas de cromatografia e consumíveis de laboratório",
      },
      ar: {
        title: "أعمدة HPLC وGC ومستهلكات الكروماتوغرافيا | ROWELL",
        description:
          "ابحث في مستهلكات الكروماتوغرافيا حسب الوصف أو المواصفات المسجلة أو فئة USP L، وتأكد من رقم القطعة والأبعاد وملاءمة الطريقة قبل الطلب.",
        heading: "أعمدة الكروماتوغرافيا ومستهلكات المختبرات",
      },
      ko: {
        title: "HPLC·GC 컬럼 및 크로마토그래피 소모품 | ROWELL",
        description:
          "설명, 기록된 사양 또는 USP L 등급으로 크로마토그래피 소모품을 검색하고 주문 전에 품번, 치수, 방법 적합성을 확인하세요.",
        heading: "크로마토그래피 컬럼과 실험실 소모품",
      },
    },
  },
  "/catalogues": {
    type: "WebPage",
    copy: {
      en: {
        title: "Download Chromatography Catalogues | ROWELL",
        description:
          "Download ROWELL's customer-facing technical catalogues for HPLC, UHPLC, GC, SPE, filtration, vials, syringes, and flow-path consumables.",
        heading: "Download Chromatography Catalogues",
      },
      zh: {
        title: "下载色谱目录 | ROWELL",
        description:
          "下载 ROWELL 面向客户的 HPLC、UHPLC、GC、SPE、过滤、样品瓶、注射器与流路耗材技术目录。",
        heading: "下载色谱目录",
      },
      ja: {
        title: "クロマトグラフィーカタログのダウンロード｜ROWELL",
        description:
          "HPLC、UHPLC、GC、SPE、ろ過、バイアル、シリンジ、流路消耗品に関する ROWELL の顧客向け技術カタログをダウンロードできます。",
        heading: "クロマトグラフィーカタログのダウンロード",
      },
      ko: {
        title: "크로마토그래피 카탈로그 다운로드 | ROWELL",
        description:
          "HPLC, UHPLC, GC, SPE, 여과, 바이알, 주사기, 유로 소모품에 관한 ROWELL의 고객용 기술 카탈로그를 다운로드하세요.",
        heading: "크로마토그래피 카탈로그 다운로드",
      },
      ru: {
        title: "Скачать каталоги по хроматографии | ROWELL",
        description:
          "Скачивайте технические каталоги ROWELL для клиентов по расходным материалам HPLC, UHPLC, GC, SPE, фильтрации, виалам, шприцам и жидкостному тракту.",
        heading: "Скачать каталоги по хроматографии",
      },
      es: {
        title: "Descargar catálogos de cromatografía | ROWELL",
        description:
          "Descargue los catálogos técnicos de ROWELL para clientes sobre consumibles HPLC, UHPLC, GC, SPE, filtración, viales, jeringas y vía de flujo.",
        heading: "Descargar catálogos de cromatografía",
      },
      pt: {
        title: "Baixar catálogos de cromatografia | ROWELL",
        description:
          "Baixe os catálogos técnicos da ROWELL para clientes sobre consumíveis HPLC, UHPLC, GC, SPE, filtração, frascos, seringas e caminho de fluxo.",
        heading: "Baixar catálogos de cromatografia",
      },
      ar: {
        title: "تنزيل كتالوجات الكروماتوغرافيا | ROWELL",
        description:
          "حمّل كتالوجات ROWELL الفنية للعملاء حول مستهلكات HPLC وUHPLC وGC وSPE والترشيح والقوارير والمحاقن ومسار التدفق.",
        heading: "تنزيل كتالوجات الكروماتوغرافيا",
      },
    },
  },
  "/original-packaging": {
    type: "WebPage",
    copy: {
      en: {
        title: "Manufacturer-Sealed Packaging: As Received | ROWELL",
        description:
          "How ROWELL records manufacturer-sealed chromatography consumables as received from the supply channel, with catalogue number and specification confirmed per inquiry.",
        heading: "Manufacturer-Sealed Packaging: As Received",
      },
      zh: {
        title: "制造商密封包装：收货状态 | ROWELL",
        description:
          "ROWELL 如何记录按供货渠道收货状态的制造商密封色谱耗材，料号与规格按每次询价确认。",
        heading: "制造商密封包装：收货状态",
      },
      ja: {
        title: "メーカー密封包装：受領時の状態｜ROWELL",
        description:
          "供給経路から受領した状態のメーカー密封クロマトグラフィー消耗品を ROWELL がどのように記録するかを説明します。カタログ番号と仕様はお問い合わせごとに確認します。",
        heading: "メーカー密封包装：受領時の状態",
      },
      ko: {
        title: "제조사 밀봉 포장: 입고 상태 | ROWELL",
        description:
          "공급 경로에서 입고된 제조사 밀봉 크로마토그래피 소모품을 ROWELL이 어떻게 기록하는지 설명합니다. 카탈로그 번호와 사양은 문의 시 확인합니다.",
        heading: "제조사 밀봉 포장: 입고 상태",
      },
      ru: {
        title: "Упаковка производителя: в состоянии поставки | ROWELL",
        description:
          "Как ROWELL фиксирует герметичную упаковку производителя для расходных материалов, полученных по каналу поставки; каталожный номер и спецификация подтверждаются по запросу.",
        heading: "Упаковка производителя: в состоянии поставки",
      },
      es: {
        title: "Envase sellado por el fabricante: tal como se recibe | ROWELL",
        description:
          "Cómo ROWELL registra los consumibles de cromatografía en envase sellado del fabricante tal como se reciben del canal de suministro, con número de catálogo y especificación confirmados en cada consulta.",
        heading: "Envase sellado por el fabricante: tal como se recibe",
      },
      pt: {
        title: "Embalagem lacrada pelo fabricante: como recebida | ROWELL",
        description:
          "Como a ROWELL registra os consumíveis de cromatografia em embalagem lacrada pelo fabricante, tal como recebidos do canal de suprimento, com número de catálogo e especificação confirmados a cada consulta.",
        heading: "Embalagem lacrada pelo fabricante: como recebida",
      },
      ar: {
        title: "عبوة المصنع المغلقة: كما وردت | ROWELL",
        description:
          "كيف تسجل ROWELL مستهلكات الكروماتوغرافيا في عبوة المصنع المغلقة كما وردت من قناة التوريد، مع تأكيد الرقم الكتالوجي والمواصفات عند كل استفسار.",
        heading: "عبوة المصنع المغلقة: كما وردت",
      },
    },
  },
  "/singapore": {
    type: "WebPage",
    copy: {
      en: {
        title: "HPLC Column Supplier for Singapore Laboratories | ROWELL",
        description:
          "HPLC, GC columns and lab consumables supplied to Singapore laboratories, shipped from Shanghai. Send a catalogue number to confirm price and availability.",
        heading: "HPLC Column Supplier for Singapore Laboratories",
      },
      zh: {
        title: "新加坡实验室 HPLC 色谱柱供应商 | ROWELL",
        description:
          "ROWELL 为新加坡实验室供应 HPLC、GC 色谱柱、SPE 小柱与实验室耗材，自上海发运。发来料号即可确认价格、货期与发运条款。",
        heading: "新加坡实验室 HPLC 色谱柱供应商",
      },
      ja: {
        title: "シンガポールのラボ向け HPLC カラム供給｜ROWELL",
        description:
          "ROWELL はシンガポールのラボ向けに HPLC・GC カラム、SPE カートリッジ、消耗品を上海から出荷しています。型番をお知らせいただければ価格・在庫・出荷条件を確認します。",
        heading: "シンガポールのラボ向け HPLC カラム供給",
      },
      ko: {
        title: "싱가포르 실험실 HPLC 컬럼 공급 | ROWELL",
        description:
          "ROWELL은 싱가포르 실험실에 HPLC·GC 컬럼, SPE 카트리지, 소모품을 상하이에서 출하합니다. 카탈로그 번호를 보내주시면 가격·재고·출하 조건을 확인합니다.",
        heading: "싱가포르 실험실 HPLC 컬럼 공급",
      },
      ru: {
        title: "Поставка колонок ВЭЖХ для лабораторий Сингапура | ROWELL",
        description:
          "Колонки ВЭЖХ и ГХ, картриджи ТФЭ и лабораторные расходники для Сингапура, отгрузка из Шанхая. Пришлите номер для подтверждения цены и наличия.",
        heading: "Поставка колонок ВЭЖХ для лабораторий Сингапура",
      },
      es: {
        title: "Proveedor de columnas HPLC para Singapur | ROWELL",
        description:
          "Columnas HPLC y GC, cartuchos SPE y consumibles para laboratorios de Singapur, con envío desde Shanghái. Envíe su referencia para precio y disponibilidad.",
        heading: "Proveedor de columnas HPLC para laboratorios de Singapur",
      },
      pt: {
        title: "Fornecedor de colunas HPLC para Singapura | ROWELL",
        description:
          "Colunas HPLC e GC, cartuchos SPE e consumíveis para laboratórios em Singapura, com envio de Xangai. Envie a referência para confirmar preço e disponibilidade.",
        heading: "Fornecedor de colunas HPLC para laboratórios de Singapura",
      },
      ar: {
        title: "مورّد أعمدة HPLC لمختبرات سنغافورة | ROWELL",
        description:
          "تورّد ROWELL أعمدة HPLC و GC وخراطيش SPE ومستهلكات المختبرات إلى سنغافورة بشحن من شنغهاي. أرسل الرقم الكتالوجي لتأكيد السعر والتوفر وشروط الشحن.",
        heading: "مورّد أعمدة HPLC لمختبرات سنغافورة",
      },
    },
  },
  "/resources": {
    type: "WebPage",
    copy: {
      en: {
        title: "Chromatography Technical Guides & Application Notes | ROWELL",
        description:
          "Browse practical chromatography technical guides, application notes, column selection advice, and troubleshooting resources from ROWELL.",
        heading: "Chromatography Technical Resources",
      },
      zh: {
        title: "色谱技术指南与应用说明 | ROWELL",
        description:
          "浏览 ROWELL 的色谱技术指南、应用说明、色谱柱选型建议与故障排查资料。",
        heading: "色谱技术资源",
      },
      ja: {
        title: "クロマトグラフィー技術ガイドとアプリケーションノート｜ROWELL",
        description:
          "ROWELL の実践的なクロマトグラフィー技術ガイド、アプリケーションノート、カラム選定の助言、トラブルシューティング資料を閲覧できます。",
        heading: "クロマトグラフィー技術リソース",
      },
      ko: {
        title: "크로마토그래피 기술 가이드 및 응용 노트 | ROWELL",
        description:
          "ROWELL의 실용적인 크로마토그래피 기술 가이드, 응용 노트, 컬럼 선택 조언, 문제 해결 자료를 살펴보세요.",
        heading: "크로마토그래피 기술 리소스",
      },
      ru: {
        title: "Технические руководства и примечания по применению | ROWELL",
        description:
          "Просматривайте практические технические руководства по хроматографии, примечания по применению, рекомендации по выбору колонок и материалы по устранению неполадок от ROWELL.",
        heading: "Технические ресурсы по хроматографии",
      },
      es: {
        title: "Guías técnicas y notas de aplicación de cromatografía | ROWELL",
        description:
          "Consulte guías técnicas prácticas de cromatografía, notas de aplicación, consejos de selección de columnas y recursos de solución de problemas de ROWELL.",
        heading: "Recursos técnicos de cromatografía",
      },
      pt: {
        title: "Guias técnicos e notas de aplicação de cromatografia | ROWELL",
        description:
          "Consulte guias técnicos práticos de cromatografia, notas de aplicação, orientações de seleção de colunas e recursos de solução de problemas da ROWELL.",
        heading: "Recursos técnicos de cromatografia",
      },
      ar: {
        title: "أدلة فنية وملاحظات تطبيق للكروماتوغرافيا | ROWELL",
        description:
          "تصفح أدلة كروماتوغرافيا فنية عملية وملاحظات تطبيق ونصائح لاختيار الأعمدة وموارد لاستكشاف الأخطاء من ROWELL.",
        heading: "موارد الكروماتوغرافيا الفنية",
      },
    },
  },
  "/guides/c18-spe-cartridge-selection": {
    type: "WebPage",
    // The guide body is now translated, so the route publishes one entry per
    // language it exists in. Keep this table in step with
    // shared/c18GuideContent.ts: the SSR injector reads that file for the body
    // and this one for a route that is indexable at all.
    copy: {
      en: {
        title: "C18 SPE Cartridge Selection: Bed Mass & Volume | ROWELL",
        description:
          "A practical C18 SPE method-development guide covering bed mass, reservoir volume, loading, washing, elution, and verification boundaries.",
        heading: "C18 SPE Cartridge Selection",
      },
      zh: {
        title: "C18 SPE 小柱选择：填料量与储液体积 | ROWELL",
        description:
          "一份实用的 C18 SPE 方法开发指南，覆盖填料量、储液体积、上样、淋洗、洗脱与验证边界。",
        heading: "C18 SPE 小柱选择：填料量与储液体积",
      },
      ru: {
        title: "Выбор картриджей C18 SPE: масса сорбента и объём резервуара | ROWELL",
        description:
          "Практическое руководство по разработке метода C18 SPE: масса сорбента, объём резервуара, нанесение, промывка, элюирование и границы проверки.",
        heading: "Выбор картриджей C18 SPE: масса сорбента и объём резервуара",
      },
      ja: {
        title: "C18 SPE カートリッジ選定：充填量とリザーバー容量｜ROWELL",
        description:
          "充填量、リザーバー容量、ローディング、洗浄、溶出、検証の境界を扱う実践的な C18 SPE メソッド開発ガイド。",
        heading: "C18 SPE カートリッジ選定：充填量とリザーバー容量",
      },
      es: {
        title: "Selección de cartuchos C18 SPE: masa de lecho y volumen | ROWELL",
        description:
          "Guía práctica de desarrollo de métodos C18 SPE que abarca masa de lecho, volumen de reservorio, carga, lavado, elución y límites de verificación.",
        heading: "Selección de cartuchos C18 SPE: masa de lecho y volumen de reservorio",
      },
      pt: {
        title: "Seleção de cartuchos C18 SPE: massa de leito e volume | ROWELL",
        description:
          "Guia prático de desenvolvimento de métodos C18 SPE que abrange massa de leito, volume do reservatório, carregamento, lavagem, eluição e limites de verificação.",
        heading: "Seleção de cartuchos C18 SPE: massa de leito e volume do reservatório",
      },
      ar: {
        title: "اختيار خراطيش C18 SPE: كتلة الطبقة وحجم الخزان | ROWELL",
        description:
          "دليل عملي لتطوير طرق C18 SPE يغطي كتلة الطبقة وحجم الخزان والتحميل والغسل والإزاحة وحدود التحقق.",
        heading: "اختيار خراطيش C18 SPE: كتلة الطبقة وحجم الخزان",
      },
      ko: {
        title: "C18 SPE 카트리지 선택: 충전량과 저장 용량 | ROWELL",
        description:
          "충전량, 저장 용량, 로딩, 세척, 용출, 검증 경계를 다루는 실무형 C18 SPE 방법 개발 가이드입니다.",
        heading: "C18 SPE 카트리지 선택: 충전량과 저장 용량",
      },
    },
  },
  "/learning": {
    type: "WebPage",
    copy: {
      en: {
        title: "Chromatography Learning Center | ROWELL",
        description:
          "Access practical chromatography learning resources, application notes, technical guides, and laboratory troubleshooting advice.",
        heading: "Chromatography Learning Center",
      },
      zh: {
        title: "色谱学习中心 | ROWELL",
        description:
          "获取实用的色谱学习资源、应用报告、技术指南与实验室故障排查建议。",
        heading: "色谱学习中心",
      },
      ru: {
        title: "Учебный центр по хроматографии | ROWELL",
        description:
          "Практические учебные материалы по хроматографии, прикладные заметки, технические руководства и советы по устранению неполадок.",
        heading: "Учебный центр по хроматографии",
      },
      ja: {
        title: "クロマトグラフィー学習センター｜ROWELL",
        description:
          "実践的なクロマトグラフィー学習リソース、アプリケーションノート、技術ガイド、ラボのトラブルシューティングをご利用ください。",
        heading: "クロマトグラフィー学習センター",
      },
      es: {
        title: "Centro de aprendizaje de cromatografía | ROWELL",
        description:
          "Acceda a recursos prácticos de aprendizaje, notas de aplicación, guías técnicas y consejos de solución de problemas de laboratorio.",
        heading: "Centro de aprendizaje de cromatografía",
      },
      pt: {
        title: "Centro de aprendizagem em cromatografia | ROWELL",
        description:
          "Acesse recursos práticos de aprendizagem, notas de aplicação, guias técnicos e dicas de solução de problemas de laboratório.",
        heading: "Centro de aprendizagem em cromatografia",
      },
      ar: {
        title: "مركز تعلّم الكروماتوغرافيا | ROWELL",
        description:
          "اطّلع على موارد تعليمية عملية في الكروماتوغرافيا وملاحظات تطبيقية وأدلة تقنية ونصائح لاستكشاف أعطال المختبر.",
        heading: "مركز تعلّم الكروماتوغرافيا",
      },
      ko: {
        title: "크로마토그래피 학습 센터 | ROWELL",
        description:
          "실무 크로마토그래피 학습 자료, 응용 노트, 기술 가이드 및 실험실 문제 해결 조언을 이용하세요.",
        heading: "크로마토그래피 학습 센터",
      },
    },
  },
  "/applications": {
    type: "WebPage",
    copy: {
      en: {
        title: "Chromatography Applications by Industry | ROWELL",
        description:
          "Explore chromatography applications for pharmaceutical, environmental, food safety, chemical, and analytical laboratory workflows.",
        heading: "Chromatography Applications by Industry",
      },
      zh: {
        title: "按行业划分的色谱应用 | ROWELL",
        description:
          "探索制药、环境、食品安全、化工及分析实验室工作流程中的色谱应用。",
        heading: "按行业划分的色谱应用",
      },
      ru: {
        title: "Применение хроматографии по отраслям | ROWELL",
        description:
          "Применение хроматографии в фармацевтике, экологии, контроле пищевой безопасности, химической промышленности и аналитических лабораториях.",
        heading: "Применение хроматографии по отраслям",
      },
      ja: {
        title: "業界別クロマトグラフィーアプリケーション｜ROWELL",
        description:
          "製薬、環境、食品安全、化学、分析ラボのワークフローにおけるクロマトグラフィーの用途をご紹介します。",
        heading: "業界別クロマトグラフィーアプリケーション",
      },
      es: {
        title: "Aplicaciones de cromatografía por sector | ROWELL",
        description:
          "Descubra aplicaciones de cromatografía para flujos de trabajo farmacéuticos, ambientales, de seguridad alimentaria, químicos y de laboratorio analítico.",
        heading: "Aplicaciones de cromatografía por sector",
      },
      pt: {
        title: "Aplicações de cromatografia por setor | ROWELL",
        description:
          "Conheça aplicações de cromatografia para fluxos de trabalho farmacêuticos, ambientais, de segurança alimentar, químicos e de laboratório analítico.",
        heading: "Aplicações de cromatografia por setor",
      },
      ar: {
        title: "تطبيقات الكروماتوغرافيا حسب القطاع | ROWELL",
        description:
          "استكشف تطبيقات الكروماتوغرافيا في سير العمل الصيدلاني والبيئي وسلامة الغذاء والكيميائي ومختبرات التحليل.",
        heading: "تطبيقات الكروماتوغرافيا حسب القطاع",
      },
      ko: {
        title: "산업별 크로마토그래피 응용 | ROWELL",
        description:
          "제약, 환경, 식품 안전, 화학 및 분석 실험실 워크플로에 적용되는 크로마토그래피 응용을 살펴보세요.",
        heading: "산업별 크로마토그래피 응용",
      },
    },
  },
  "/about": {
    type: "WebPage",
    copy: {
      en: {
        title: "About ROWELL | Independent Technical Chromatography Distributor",
        description:
          "Learn about ROWELL's commitment to reliable chromatography consumables, technical expertise, and global laboratory support.",
        heading: "About ROWELL",
      },
      zh: {
        title: "关于 ROWELL | 全球色谱耗材供应商",
        description:
          "了解 ROWELL 在可靠色谱耗材、专业技术与全球实验室支持方面的承诺。",
        heading: "关于 ROWELL",
      },
      ru: {
        title: "О компании ROWELL | Поставщик расходных материалов",
        description:
          "Узнайте о приверженности ROWELL надёжным расходным материалам для хроматографии, технической экспертизе и поддержке лабораторий по всему миру.",
        heading: "О компании ROWELL",
      },
      ja: {
        title:
          "ROWELLについて｜クロマトグラフィー消耗品のグローバルサプライヤー",
        description:
          "信頼性の高いクロマトグラフィー消耗品、技術力、世界各地のラボ支援に対するROWELLの取り組みをご紹介します。",
        heading: "ROWELLについて",
      },
      es: {
        title: "Sobre ROWELL | Proveedor global de consumibles",
        description:
          "Conozca el compromiso de ROWELL con consumibles de cromatografía fiables, experiencia técnica y soporte global a laboratorios.",
        heading: "Sobre ROWELL",
      },
      pt: {
        title: "Sobre a ROWELL | Fornecedor global de consumíveis",
        description:
          "Conheça o compromisso da ROWELL com consumíveis de cromatografia confiáveis, expertise técnica e suporte global a laboratórios.",
        heading: "Sobre a ROWELL",
      },
      ar: {
        title: "عن ROWELL | مورّد عالمي لمستهلكات الكروماتوغرافيا",
        description:
          "تعرّف على التزام ROWELL بمستهلكات كروماتوغرافيا موثوقة وخبرة تقنية ودعم للمختبرات حول العالم.",
        heading: "عن ROWELL",
      },
      ko: {
        title: "ROWELL 소개 | 글로벌 크로마토그래피 소모품 공급사",
        description:
          "신뢰할 수 있는 크로마토그래피 소모품, 기술 전문성 및 글로벌 실험실 지원에 대한 ROWELL의 약속을 확인하세요.",
        heading: "ROWELL 소개",
      },
    },
  },
  "/contact": {
    type: "WebPage",
    copy: {
      en: {
        title: "Contact ROWELL | Chromatography Consumables Support",
        description:
          "Contact ROWELL for product sourcing, chromatography column selection, technical support, and quotation requests.",
        heading: "Contact ROWELL",
      },
      zh: {
        title: "联系 ROWELL | 色谱耗材支持",
        description:
          "如需产品采购、色谱柱选型、技术支持或报价请求，请联系 ROWELL。",
        heading: "联系 ROWELL",
      },
      ru: {
        title: "Связаться с ROWELL | Поддержка по расходным материалам",
        description:
          "Свяжитесь с ROWELL по вопросам закупки продукции, выбора хроматографических колонок, технической поддержки и запросов коммерческих предложений.",
        heading: "Связаться с ROWELL",
      },
      ja: {
        title: "ROWELLへのお問い合わせ｜クロマトグラフィー消耗品サポート",
        description:
          "製品調達、カラム選定、技術サポート、見積依頼についてはROWELLまでお問い合わせください。",
        heading: "ROWELLへのお問い合わせ",
      },
      es: {
        title: "Contacto con ROWELL | Soporte de consumibles",
        description:
          "Contacte con ROWELL para compra de productos, selección de columnas de cromatografía, soporte técnico y solicitudes de cotización.",
        heading: "Contacto con ROWELL",
      },
      pt: {
        title: "Fale com a ROWELL | Suporte em consumíveis",
        description:
          "Fale com a ROWELL para compra de produtos, seleção de colunas de cromatografia, suporte técnico e pedidos de cotação.",
        heading: "Fale com a ROWELL",
      },
      ar: {
        title: "اتصل بـ ROWELL | دعم مستهلكات الكروماتوغرافيا",
        description:
          "تواصل مع ROWELL لتوريد المنتجات واختيار أعمدة الكروماتوغرافيا والدعم الفني وطلبات عروض الأسعار.",
        heading: "اتصل بـ ROWELL",
      },
      ko: {
        title: "ROWELL 문의 | 크로마토그래피 소모품 지원",
        description:
          "제품 소싱, 크로마토그래피 컬럼 선택, 기술 지원 및 견적 요청은 ROWELL로 문의하세요.",
        heading: "ROWELL 문의",
      },
    },
  },
  "/inquiry": {
    type: "WebPage",
    copy: {
      en: {
        title: "Request a Quote from ROWELL | Chromatography Consumables",
        description:
          "Submit a product or technical quotation request to ROWELL without creating an account.",
        heading: "Request a Quote from ROWELL",
      },
      zh: {
        title: "向 ROWELL 询价 | 色谱耗材",
        description: "无需注册账户，即可向 ROWELL 提交产品或技术报价请求。",
        heading: "向 ROWELL 询价",
      },
      ru: {
        title: "Запрос цены в ROWELL | Расходные материалы",
        description:
          "Отправьте запрос цены на продукцию или техническое предложение в ROWELL без создания учётной записи.",
        heading: "Запрос цены в ROWELL",
      },
      ja: {
        title: "ROWELLへの見積依頼｜クロマトグラフィー消耗品",
        description:
          "アカウントを作成せずに、製品または技術に関する見積依頼をROWELLへ送信できます。",
        heading: "ROWELLへの見積依頼",
      },
      es: {
        title: "Solicite una cotización a ROWELL | Consumibles",
        description:
          "Envíe a ROWELL una solicitud de cotización de producto o técnica sin crear una cuenta.",
        heading: "Solicite una cotización a ROWELL",
      },
      pt: {
        title: "Solicite uma cotação à ROWELL | Consumíveis",
        description:
          "Envie à ROWELL um pedido de cotação de produto ou técnico sem criar uma conta.",
        heading: "Solicite uma cotação à ROWELL",
      },
      ar: {
        title: "اطلب عرض سعر من ROWELL | مستهلكات الكروماتوغرافيا",
        description:
          "أرسل طلب عرض سعر لمنتج أو طلبًا فنيًا إلى ROWELL دون إنشاء حساب.",
        heading: "اطلب عرض سعر من ROWELL",
      },
      ko: {
        title: "ROWELL 견적 요청 | 크로마토그래피 소모품",
        description:
          "계정을 만들지 않고도 ROWELL에 제품 또는 기술 견적을 요청할 수 있습니다.",
        heading: "ROWELL 견적 요청",
      },
    },
  },
  "/standards": {
    type: "WebPage",
    copy: {
      en: {
        title: "Reference Standards Catalog | ROWELL",
        description:
          "Browse reference standards and certified reference materials by application category, and confirm part numbers, CAS numbers and specifications before method use.",
        heading: "Reference Standards for Analytical Methods",
      },
      zh: {
        title: "标准品目录 | ROWELL",
        description:
          "按应用类别浏览标准品与有证标准物质，并在方法使用前核对货号、CAS 号与规格。",
        heading: "面向分析方法的标准品",
      },
      ja: {
        title: "標準品カタログ｜ROWELL",
        description:
          "用途別カテゴリから標準品および認証標準物質を探し、メソッド適用前に品番、CAS 番号、規格を確認できます。",
        heading: "分析法のための標準品",
      },
      ko: {
        title: "표준품 카탈로그 | ROWELL",
        description:
          "용도별 카테고리로 표준품과 인증 표준물질을 살펴보고, 방법 적용 전에 품번, CAS 번호, 규격을 확인하세요.",
        heading: "분석법을 위한 표준품",
      },
      ru: {
        title: "Каталог стандартных образцов | ROWELL",
        description:
          "Просматривайте стандартные образцы и сертифицированные стандартные материалы по категориям применения и уточняйте номера по каталогу, номера CAS и характеристики до использования методики.",
        heading: "Стандартные образцы для аналитических методик",
      },
      es: {
        title: "Catálogo de estándares de referencia | ROWELL",
        description:
          "Consulte estándares de referencia y materiales de referencia certificados por categoría de aplicación y confirme números de parte, números CAS y especificaciones antes de aplicar el método.",
        heading: "Estándares de referencia para métodos analíticos",
      },
      pt: {
        title: "Catálogo de padrões de referência | ROWELL",
        description:
          "Consulte padrões de referência e materiais de referência certificados por categoria de aplicação e confirme números de peça, números CAS e especificações antes de usar o método.",
        heading: "Padrões de referência para métodos analíticos",
      },
      ar: {
        title: "كتالوج المعايير المرجعية | ROWELL",
        description:
          "تصفح المعايير المرجعية والمواد المرجعية المعتمدة حسب فئة التطبيق، وتأكد من أرقام الأجزاء وأرقام CAS والمواصفات قبل استخدام الطريقة.",
        heading: "المعايير المرجعية للطرق التحليلية",
      },
    },
  },
  "/usp-standards": {
    type: "WebPage",
    copy: {
      en: {
        title: "USP Column Classification (L-Codes) | ROWELL",
        description:
          "Browse chromatography catalog products by recorded USP stationary-phase classification (L-codes) and compare exact product specifications for method evaluation.",
        heading: "USP Column Classification (L-Codes)",
      },
      zh: {
        title: "USP 色谱柱分类（L 代码）| ROWELL",
        description:
          "按已记录的 USP 固定相分类（L 代码）浏览色谱目录产品，并比较具体规格以评估方法。",
        heading: "USP 色谱柱分类（L 代码）",
      },
      ja: {
        title: "USP カラム分類（L コード）｜ROWELL",
        description:
          "記録された USP 固定相分類（L コード）でクロマトグラフィー製品を閲覧し、手法評価のために正確な仕様を比較できます。",
        heading: "USP カラム分類（L コード）",
      },
      ko: {
        title: "USP 컬럼 분류(L 코드) | ROWELL",
        description:
          "기록된 USP 정지상 분류(L 코드)로 크로마토그래피 제품을 살펴보고 방법 평가를 위해 정확한 사양을 비교하세요.",
        heading: "USP 컬럼 분류(L 코드)",
      },
      ru: {
        title: "Классификация колонок USP (коды L) | ROWELL",
        description:
          "Просматривайте продукты для хроматографии по записанной классификации неподвижной фазы USP (коды L) и сравнивайте точные характеристики для оценки методики.",
        heading: "Классификация колонок USP (коды L)",
      },
      es: {
        title: "Clasificación de columnas USP (códigos L) | ROWELL",
        description:
          "Consulte productos de cromatografía por la clasificación de fase estacionaria USP registrada (códigos L) y compare especificaciones exactas para evaluar el método.",
        heading: "Clasificación de columnas USP (códigos L)",
      },
      pt: {
        title: "Classificação de colunas USP (códigos L) | ROWELL",
        description:
          "Consulte produtos de cromatografia pela classificação de fase estacionária USP registrada (códigos L) e compare especificações exatas para avaliação do método.",
        heading: "Classificação de colunas USP (códigos L)",
      },
      ar: {
        title: "تصنيف أعمدة USP (رموز L) | ROWELL",
        description:
          "تصفح منتجات الكروماتوغرافيا حسب تصنيف الطور الثابت USP المسجّل (رموز L) وقارن المواصفات الدقيقة لتقييم الطريقة.",
        heading: "تصنيف أعمدة USP (رموز L)",
      },
    },
  },
};

/** og:locale is the one metadata field that wants a territory, not a bare code. */
const OG_LOCALE: Record<SeoLanguage, string> = {
  en: "en_US",
  zh: "zh_CN",
  ru: "ru_RU",
  ja: "ja_JP",
  es: "es_ES",
  pt: "pt_BR",
  ar: "ar_AR",
  ko: "ko_KR",
};

export function normalizeSeoLanguage(
  value: string | null | undefined,
): SeoLanguage {
  const code = (value ?? "").trim().toLowerCase();
  return (SEO_LANGUAGES as readonly string[]).includes(code)
    ? (code as SeoLanguage)
    : "en";
}

export function isStaticSeoPath(path: string): boolean {
  return Object.prototype.hasOwnProperty.call(STATIC_PAGE_SEO, path);
}

/**
 * Resolves the copy for one static route. Returns undefined for paths that have
 * no entry (product, article and category routes carry their own metadata).
 */
export function staticSeoFor(
  path: string,
  language?: string | null,
):
  | (StaticSeoCopy & {
      type: StaticPageSeo["type"];
      language: SeoLanguage;
      ogLocale: string;
    })
  | undefined {
  const normalizedPath = path.split("?")[0].replace(/\/+$/, "") || "/";
  const page = STATIC_PAGE_SEO[normalizedPath];
  if (!page) return undefined;
  const resolved = normalizeSeoLanguage(language);
  const copy = page.copy[resolved] ?? page.copy.en;
  if (!copy) return undefined;
  return {
    ...copy,
    type: page.type,
    language: resolved,
    ogLocale: OG_LOCALE[resolved],
  };
}
