import type { SeoLanguage } from "./static-seo";

/**
 * Copy for the Singapore sourcing page.
 *
 * Why this page exists: Search Console shows Singapore with 671 impressions and a
 * single click over 91 days (CTR 0.15%), while the query "hplc column supplier
 * singapore" alone drew 292 impressions and "which suppliers provide gc guard
 * columns in singapore?" ranked 9.0. Demand is real and we already rank for it,
 * but no page addressed the region, so the impressions never became visits.
 *
 * What this page may NOT claim: ROWELL is a Shanghai-based distributor
 * (Shanghai Luweimei E-commerce Co., Ltd., established 2020). We have no
 * Singapore office, no local warehouse, and no local stock. The page therefore
 * frames us as a supplier that serves Singapore buyers through export, and it
 * states plainly that delivery times and terms are confirmed per inquiry rather
 * than advertising a local inventory position we do not have.
 *
 * Every buyer-facing detail (prices, stock, lead time, certificates of analysis,
 * customs handling) is deferred to an inquiry. Nothing here invents a claim.
 */
export interface SingaporeFaqItem {
  question: string;
  answer: string;
}

export interface SingaporePageCopy {
  title: string;
  eyebrow: string;
  hero: string;
  /** short factual positioning statement, repeated in the meta description */
  positioning: string;
  whyTitle: string;
  whyBody: string;
  productTitle: string;
  productIntro: string;
  products: Array<{ heading: string; body: string; brands: string }>;
  processTitle: string;
  processSteps: Array<{ heading: string; body: string }>;
  faqTitle: string;
  faq: SingaporeFaqItem[];
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  ctaSecondary: string;
  disclaimer: string;
  /** labels used for the supporting blocks */
  labels: {
    brands: string;
    catalogue: string;
    contact: string;
  };
}

export const SINGAPORE_PAGE_COPY: Record<SeoLanguage, SingaporePageCopy> = {
  en: {
    title: "HPLC Column Supplier for Singapore Laboratories",
    eyebrow: "Serving Singapore buyers",
    hero: "ROWELL supplies HPLC columns, GC columns, SPE cartridges, syringe filters and flow-path consumables to laboratories in Singapore. Send the exact catalogue number and we confirm availability, price and shipping terms for your order.",
    positioning:
      "ROWELL is a Shanghai-based chromatography consumables distributor that serves Singapore customers through export. We are not a Singapore-registered company and hold no local warehouse.",
    whyTitle: "What \"supplier for Singapore\" means here",
    whyBody:
      "We are honest about the arrangement, because it affects your planning. ROWELL operates from Shanghai and ships to Singapore; we do not run a local office or stock inventory in Singapore. What that means in practice: you deal with one supplier that can source across several manufacturers, you get the catalogue number confirmed against the manufacturer record, and shipping method, transit time and any import documentation are agreed per order instead of assumed. If you need goods held locally or delivered same-day, tell us and we will say plainly whether we can meet it.",
    productTitle: "What Singapore laboratories order from us",
    productIntro:
      "The catalogue covers the consumable categories most Singapore QC, pharma, food-testing and research labs order repeatedly. Exact part numbers are confirmed against the manufacturer record before anything is quoted.",
    products: [
      {
        heading: "HPLC and UHPLC columns",
        body: "Reversed-phase C18 and C8, phenyl and PFP phases, HILIC, ion-exchange and chiral columns across the major manufacturers. Particle sizes from sub-2 µm UHPLC through 5 µm legacy methods, in analytical, guard and preparative formats.",
        brands: "Waters, Agilent, Phenomenex, Daicel, YMC, Avantor (ACE), GL Sciences",
      },
      {
        heading: "GC columns and accessories",
        body: "Capillary GC columns, packed columns, guard columns and inlet consumables including liners, septa and ferrules. Both new columns and the replacement parts that keep an installed method running.",
        brands: "Agilent (J&W), Restek, Shimadzu, GL Sciences",
      },
      {
        heading: "SPE and sample preparation",
        body: "SPE cartridges and 96-well plates in silica, C18, polymeric and mixed-mode chemistries, plus syringe filters and filtration plates for sample clean-up before injection.",
        brands: "Waters (Oasis), Agilent (Bond Elut), Phenomenex (Strata), Avantor",
      },
      {
        heading: "Vials, syringes and flow path",
        body: "Autosampler vials, caps and septa, syringes and needles, tubing, fittings, frits and check valves — the low-value items that stop a run when they are missing.",
        brands: "Agilent, Waters, Shimadzu, Hamilton, Restek",
      },
    ],
    processTitle: "How an order from Singapore works",
    processSteps: [
      {
        heading: "Send the part number or the method",
        body: "Give us the exact catalogue number if you have it. If you only have the method conditions — phase, dimensions, particle size — send those and we will identify the matching catalogue lines.",
      },
      {
        heading: "We confirm against the manufacturer record",
        body: "Before quoting, we check the part number, specification and product status. If a number has been superseded, we say so and give the current equivalent rather than shipping an obsolete part.",
      },
      {
        heading: "You receive price, availability and shipping terms",
        body: "Price and current availability are confirmed per item, together with the shipping method and expected transit time to Singapore. Any documentation you need for import is agreed at this stage.",
      },
      {
        heading: "Order ships from Shanghai",
        body: "Goods are packed and shipped from Shanghai. Tracking is provided, and we stay reachable if the shipment or the paperwork needs attention.",
      },
    ],
    faqTitle: "Questions Singapore buyers ask",
    faq: [
      {
        question: "Is ROWELL a Singapore company?",
        answer:
          "No. ROWELL is operated by Shanghai Luweimei E-commerce Co., Ltd., established 2020 and based in Shanghai, China. We supply Singapore laboratories through export and do not have a Singapore office or local inventory.",
      },
      {
        question: "How long does delivery to Singapore take?",
        answer:
          "Transit time depends on the item, the shipping method and customs clearance, so we confirm it per order rather than publishing a fixed figure. Send your part number and the date you need it and we will tell you what is achievable before you commit.",
      },
      {
        question: "Do you supply GC guard columns in Singapore?",
        answer:
          "Yes. GC guard columns and the associated inlet consumables are part of the catalogue. Send the instrument model and the column you are currently running, and we will confirm the matching guard configuration.",
      },
      {
        question: "Can you provide a certificate of analysis?",
        answer:
          "Documentation availability depends on the manufacturer and the specific lot. Tell us which documents your quality system requires and we will confirm what can be supplied with your order — we do not promise documents before checking.",
      },
      {
        question: "Can you supply equivalents when the exact part is unavailable?",
        answer:
          "We can identify alternatives by specification across the brands we carry. A substitution is a method decision that remains yours; we provide the specification comparison so you can evaluate it.",
      },
    ],
    ctaTitle: "Send your part number for a Singapore quote",
    ctaBody:
      "Include the catalogue number, the quantity and the date you need the goods. If you are unsure of the number, describe the method or the instrument and we will work from that.",
    ctaButton: "Request a quote",
    ctaSecondary: "See the catalogue",
    disclaimer:
      "ROWELL is a distributor of chromatography consumables operated by Shanghai Luweimei E-commerce Co., Ltd. (Shanghai, China, established 2020). Brand names and catalogue numbers are the property of their respective manufacturers and are used only to identify products. This page does not state authorised-distributor status, fixed pricing, local stock holdings or guaranteed transit times; those are confirmed per inquiry.",
    labels: {
      brands: "Typical brands",
      catalogue: "Browse the catalogue",
      contact: "Contact us",
    },
  },
  zh: {
    title: "新加坡实验室 HPLC 色谱柱供应商",
    eyebrow: "服务新加坡客户",
    hero: "ROWELL 为新加坡实验室供应 HPLC 色谱柱、GC 色谱柱、SPE 小柱、针式过滤器与流路耗材。将具体料号发给我们，即可确认货期、价格与发运条款。",
    positioning:
      "ROWELL 是位于上海的色谱耗材经销商，通过出口方式服务新加坡客户。我们不是新加坡注册公司，在当地没有仓库。",
    whyTitle: "「新加坡供应商」在这里的具体含义",
    whyBody:
      "我们把合作方式说清楚，因为这直接影响你的计划。ROWELL 从上海发货至新加坡，在当地没有办公室、也不备本地库存。实际意味着：你对接的是一个可跨多个品牌采购的供应商，料号会对着原厂记录核对，发运方式、在途时间与进口所需单证都按订单确认，而不是想当然。如果你需要本地备货或当日达，直接告诉我们，能做到或做不到我们会明说。",
    productTitle: "新加坡实验室常向我们采购的品类",
    productIntro:
      "目录覆盖新加坡质控、制药、食品检测与科研实验室最常复购的耗材品类。报价前，每个料号都会对照原厂记录核实。",
    products: [
      {
        heading: "HPLC 与 UHPLC 色谱柱",
        body: "反相 C18、C8、苯基与 PFP 固定相、HILIC、离子交换与手性柱，覆盖主流品牌。粒径从亚 2 µm UHPLC 到 5 µm 传统方法，含分析柱、保护柱与制备柱规格。",
        brands: "Waters、Agilent、Phenomenex、Daicel、YMC、Avantor（ACE）、GL Sciences",
      },
      {
        heading: "GC 色谱柱与配件",
        body: "毛细管柱、填充柱、保护柱，以及衬管、隔垫、密封圈等进样口耗材。既有新柱，也有维持现有方法运转的更换件。",
        brands: "Agilent（J&W）、Restek、Shimadzu、GL Sciences",
      },
      {
        heading: "SPE 与样品前处理",
        body: "硅胶、C18、聚合物与混合型 SPE 小柱及 96 孔板，另有针式过滤器与过滤板，用于进样前的样品净化。",
        brands: "Waters（Oasis）、Agilent（Bond Elut）、Phenomenex（Strata）、Avantor",
      },
      {
        heading: "样品瓶、注射器与流路",
        body: "自动进样瓶、盖垫、注射器与针头、管路、接头、筛板与单向阀——这些低值件往往正是让一针样品停下来的原因。",
        brands: "Agilent、Waters、Shimadzu、Hamilton、Restek",
      },
    ],
    processTitle: "从新加坡下单的流程",
    processSteps: [
      {
        heading: "发料号，或描述方法",
        body: "有准确料号就直接给。只有方法条件——固定相、柱尺寸、粒径——也可以发来，我们据此确认对应的目录型号。",
      },
      {
        heading: "对照原厂记录核实",
        body: "报价前核对料号、规格与产品状态。若该料号已被替代，我们会说明并给出当前对应型号，而不是发一个停产件。",
      },
      {
        heading: "确认价格、货期与发运条款",
        body: "逐项确认价格与当前货期，同时说明发运方式与预计到新加坡的在途时间。进口所需单证在这一步一并确认。",
      },
      {
        heading: "自上海发出",
        body: "货物在上海打包发运，提供追踪号。运输或单证环节若有问题，我们保持可联系。",
      },
    ],
    faqTitle: "新加坡客户常问的问题",
    faq: [
      {
        question: "ROWELL 是新加坡公司吗？",
        answer:
          "不是。ROWELL 由上海鲁威美电子商务有限公司运营，公司成立于 2020 年，位于中国上海。我们通过出口方式服务新加坡实验室，在当地没有办公室，也不备本地库存。",
      },
      {
        question: "到新加坡的货期多久？",
        answer:
          "在途时间取决于货品、发运方式与清关，因此我们按订单确认，而不是公布固定天数。把料号和需要的日期发来，我们会在你决定前告知可行的时效。",
      },
      {
        question: "你们在新加坡供应 GC 保护柱吗？",
        answer:
          "供应。GC 保护柱及相关进样口耗材都在目录内。告知仪器型号与当前在用的色谱柱，我们会确认匹配的保护柱配置。",
      },
      {
        question: "能提供 COA 吗？",
        answer:
          "单证能否提供取决于原厂与具体批次。请说明你的质量体系要求哪些文件，我们会核实本次订单可随货提供的范围——未核实前不做承诺。",
      },
      {
        question: "料号缺货时能提供等效替代吗？",
        answer:
          "可以按规格在我们经营的品牌间找出替代方案。是否替代属于方法决策，由你判断；我们提供规格对照便于评估。",
      },
    ],
    ctaTitle: "把料号发来，获取新加坡报价",
    ctaBody: "请附上料号、数量与需要到货的日期。若不确定料号，描述方法或仪器型号即可，我们从那里开始。",
    ctaButton: "提交询价",
    ctaSecondary: "查看目录",
    disclaimer:
      "ROWELL 是由上海鲁威美电子商务有限公司（中国上海，成立于 2020 年）运营的色谱耗材经销商。品牌名称与料号归各自制造商所有，此处仅用于标识产品。本页不声明授权经销商身份、固定价格、本地库存或保证时效，上述内容均按询盘逐项确认。",
    labels: {
      brands: "常见品牌",
      catalogue: "浏览产品目录",
      contact: "联系我们",
    },
  },
  ja: {
    title: "シンガポールのラボ向け HPLC カラム供給",
    eyebrow: "シンガポールのお客様へ",
    hero: "ROWELL は、シンガポールのラボ向けに HPLC カラム、GC カラム、SPE カートリッジ、シリンジフィルター、流路消耗品を供給しています。カタログ番号をお知らせいただければ、在庫状況・価格・出荷条件を確認します。",
    positioning:
      "ROWELL は上海に拠点を置くクロマトグラフィー消耗品の販売代理店で、輸出によりシンガポールのお客様に対応しています。シンガポール法人ではなく、現地倉庫も保有していません。",
    whyTitle: "「シンガポール向け供給」の意味",
    whyBody:
      "お客様の計画に影響するため、取引形態を明示します。ROWELL は上海から出荷し、シンガポールに事務所や在庫はありません。実務上は、複数メーカーを横断して調達できる一つの窓口であること、カタログ番号をメーカー記録と照合して確認すること、出荷方法・輸送日数・輸入書類は注文ごとに取り決めることを意味します。現地保管や即日納品が必要な場合は、対応可能か率直にお伝えします。",
    productTitle: "シンガポールのラボが当社に発注する主な品目",
    productIntro:
      "品質管理、製薬、食品検査、研究ラボが継続的に発注する消耗品カテゴリーを網羅しています。見積前に型番はメーカー記録と照合します。",
    products: [
      {
        heading: "HPLC・UHPLC カラム",
        body: "逆相 C18／C8、フェニル、PFP、HILIC、イオン交換、キラルカラムを主要メーカーで取り扱います。粒子径は sub-2 µm の UHPLC から 5 µm の既存法まで、分析用・ガード・分取用に対応します。",
        brands: "Waters、Agilent、Phenomenex、Daicel、YMC、Avantor（ACE）、GL Sciences",
      },
      {
        heading: "GC カラムと関連部品",
        body: "キャピラリーカラム、充填カラム、ガードカラム、およびライナー・セプタム・フェラルなどの注入口消耗品。新規カラムと、稼働中の分析法を維持するための交換部品の両方を扱います。",
        brands: "Agilent（J&W）、Restek、Shimadzu、GL Sciences",
      },
      {
        heading: "SPE と前処理",
        body: "シリカ、C18、ポリマー、混合モードの SPE カートリッジと 96 ウェルプレート、さらに試料の浄化に用いるシリンジフィルターとろ過プレート。",
        brands: "Waters（Oasis）、Agilent（Bond Elut）、Phenomenex（Strata）、Avantor",
      },
      {
        heading: "バイアル・シリンジ・流路",
        body: "オートサンプラーバイアル、キャップとセプタム、シリンジと針、チューブ、継手、フリット、チェックバルブ。分析を止めてしまう低額部品も含みます。",
        brands: "Agilent、Waters、Shimadzu、Hamilton、Restek",
      },
    ],
    processTitle: "シンガポールからのご注文の流れ",
    processSteps: [
      {
        heading: "型番またはメソッドをお知らせください",
        body: "カタログ番号があればそのままお送りください。固定相・寸法・粒子径などの条件のみでも、該当するカタログ品を特定します。",
      },
      {
        heading: "メーカー記録と照合します",
        body: "見積前に型番、仕様、製品ステータスを確認します。代替品番に変わっている場合は、廃番品を出荷せず現行の相当品をご案内します。",
      },
      {
        heading: "価格・在庫・出荷条件をご案内します",
        body: "価格と現在の在庫状況を品目ごとに確認し、出荷方法とシンガポールまでの輸送日数の目安を併せてお伝えします。輸入に必要な書類もこの段階で取り決めます。",
      },
      {
        heading: "上海から出荷します",
        body: "上海で梱包・出荷し、追跡番号をご提供します。輸送や書類に問題が生じた場合も連絡可能な体制を保ちます。",
      },
    ],
    faqTitle: "シンガポールのお客様からのご質問",
    faq: [
      {
        question: "ROWELL はシンガポール企業ですか？",
        answer:
          "いいえ。ROWELL は上海魯威美電子商務有限公司（2020 年設立、中国・上海）が運営しています。輸出によりシンガポールのラボに供給しており、現地事務所や在庫はありません。",
      },
      {
        question: "シンガポールまでの納期はどのくらいですか？",
        answer:
          "輸送日数は品目・出荷方法・通関状況により変わるため、固定日数は提示せず注文ごとに確認します。型番とご希望日をお知らせいただければ、ご発注前に実現可能な日程をお伝えします。",
      },
      {
        question: "シンガポールで GC ガードカラムを供給できますか？",
        answer:
          "はい。GC ガードカラムと関連する注入口消耗品はカタログに含まれます。装置型式と現在お使いのカラムをお知らせください。適合するガード構成を確認します。",
      },
      {
        question: "COA は提供できますか？",
        answer:
          "書類の提供可否はメーカーとロットにより異なります。品質システム上必要な書類をお知らせください。確認のうえ、ご注文に同梱可能な範囲をご案内します。確認前の約束はいたしません。",
      },
      {
        question: "型番が入手できない場合、同等品を提案できますか？",
        answer:
          "取り扱いブランド間で仕様に基づく代替品をご提案できます。代替の可否はメソッド上の判断であり、お客様のご決定事項です。判断材料として仕様比較をご提供します。",
      },
    ],
    ctaTitle: "型番をお送りいただければシンガポール向けにお見積りします",
    ctaBody:
      "カタログ番号、数量、必要なお届け日をお知らせください。型番が不明な場合は、メソッドや装置の情報から進めます。",
    ctaButton: "見積を依頼",
    ctaSecondary: "カタログを見る",
    disclaimer:
      "ROWELL は上海魯威美電子商務有限公司（中国・上海、2020 年設立）が運営するクロマトグラフィー消耗品の販売代理店です。ブランド名およびカタログ番号は各メーカーに帰属し、製品識別のみに使用しています。本ページは正規代理店資格、固定価格、現地在庫、輸送日数の保証を表明するものではなく、これらはお問い合わせごとに確認します。",
    labels: {
      brands: "主なブランド",
      catalogue: "カタログを見る",
      contact: "お問い合わせ",
    },
  },
  ko: {
    title: "싱가포르 실험실을 위한 HPLC 컬럼 공급",
    eyebrow: "싱가포르 고객 대상",
    hero: "ROWELL은 싱가포르 실험실에 HPLC 컬럼, GC 컬럼, SPE 카트리지, 시린지 필터, 유로 소모품을 공급합니다. 카탈로그 번호를 보내주시면 재고, 가격, 출하 조건을 확인해 드립니다.",
    positioning:
      "ROWELL은 상하이에 기반을 둔 크로마토그래피 소모품 유통사로, 수출을 통해 싱가포르 고객을 대응합니다. 싱가포르 법인이 아니며 현지 창고도 보유하지 않습니다.",
    whyTitle: "여기서 말하는 '싱가포르 공급'의 의미",
    whyBody:
      "고객의 계획에 영향을 주는 부분이므로 거래 방식을 분명히 밝힙니다. ROWELL은 상하이에서 출하하며 싱가포르에 사무소나 재고를 두지 않습니다. 실무적으로는 여러 제조사를 아우르는 단일 창구라는 점, 카탈로그 번호를 제조사 기록과 대조해 확인한다는 점, 출하 방법·운송 기간·수입 서류를 주문별로 합의한다는 점을 뜻합니다. 현지 보관이나 당일 납품이 필요하면 말씀해 주십시오. 가능 여부를 솔직하게 알려드립니다.",
    productTitle: "싱가포르 실험실이 당사에 주문하는 품목",
    productIntro:
      "품질관리, 제약, 식품검사, 연구 실험실이 반복 주문하는 소모품 카테고리를 포함합니다. 견적 전 품번은 제조사 기록과 대조합니다.",
    products: [
      {
        heading: "HPLC 및 UHPLC 컬럼",
        body: "역상 C18·C8, 페닐, PFP, HILIC, 이온교환, 키랄 컬럼을 주요 제조사에서 취급합니다. 입자 크기는 sub-2 µm UHPLC부터 5 µm 기존법까지, 분석용·가드·분취용을 포함합니다.",
        brands: "Waters, Agilent, Phenomenex, Daicel, YMC, Avantor(ACE), GL Sciences",
      },
      {
        heading: "GC 컬럼 및 부품",
        body: "모세관 컬럼, 충전 컬럼, 가드 컬럼과 라이너·셉텀·페룰 등 주입구 소모품. 신규 컬럼과 가동 중인 분석법을 유지하기 위한 교체 부품을 모두 취급합니다.",
        brands: "Agilent(J&W), Restek, Shimadzu, GL Sciences",
      },
      {
        heading: "SPE 및 시료 전처리",
        body: "실리카, C18, 폴리머, 혼합형 SPE 카트리지와 96웰 플레이트, 그리고 시료 정제용 시린지 필터와 여과 플레이트.",
        brands: "Waters(Oasis), Agilent(Bond Elut), Phenomenex(Strata), Avantor",
      },
      {
        heading: "바이알·시린지·유로",
        body: "오토샘플러 바이알, 캡과 셉텀, 시린지와 니들, 튜브, 피팅, 프릿, 체크밸브. 분석을 멈추게 하는 저가 부품까지 포함합니다.",
        brands: "Agilent, Waters, Shimadzu, Hamilton, Restek",
      },
    ],
    processTitle: "싱가포르에서 주문하는 절차",
    processSteps: [
      {
        heading: "품번 또는 분석법을 보내주십시오",
        body: "정확한 카탈로그 번호가 있으면 그대로 보내주십시오. 고정상·규격·입자 크기 등 조건만 있어도 해당 카탈로그 품목을 확인해 드립니다.",
      },
      {
        heading: "제조사 기록과 대조합니다",
        body: "견적 전 품번, 사양, 제품 상태를 확인합니다. 단종되어 대체 품번이 있으면 단종품을 보내지 않고 현행 대응품을 안내합니다.",
      },
      {
        heading: "가격·재고·출하 조건을 안내합니다",
        body: "가격과 현재 재고를 품목별로 확인하고, 출하 방법과 싱가포르까지 예상 운송 기간을 함께 안내합니다. 수입에 필요한 서류도 이 단계에서 합의합니다.",
      },
      {
        heading: "상하이에서 출하합니다",
        body: "상하이에서 포장·출하하며 추적 번호를 제공합니다. 운송이나 서류에 문제가 생기면 연락 가능한 상태를 유지합니다.",
      },
    ],
    faqTitle: "싱가포르 고객이 자주 묻는 질문",
    faq: [
      {
        question: "ROWELL은 싱가포르 회사입니까?",
        answer:
          "아닙니다. ROWELL은 상하이루웨이메이전자상거래유한공사(2020년 설립, 중국 상하이)가 운영합니다. 수출을 통해 싱가포르 실험실에 공급하며 현지 사무소나 재고는 없습니다.",
      },
      {
        question: "싱가포르까지 배송 기간은 얼마나 걸립니까?",
        answer:
          "운송 기간은 품목, 출하 방법, 통관 상황에 따라 달라 고정 일수를 제시하지 않고 주문별로 확인합니다. 품번과 희망 납기를 알려주시면 발주 전에 가능한 일정을 안내합니다.",
      },
      {
        question: "싱가포르에 GC 가드 컬럼을 공급할 수 있습니까?",
        answer:
          "네. GC 가드 컬럼과 관련 주입구 소모품은 카탈로그에 포함됩니다. 기기 모델과 현재 사용 중인 컬럼을 알려주시면 맞는 가드 구성을 확인합니다.",
      },
      {
        question: "COA를 제공할 수 있습니까?",
        answer:
          "서류 제공 여부는 제조사와 로트에 따라 다릅니다. 품질 시스템에서 요구하는 서류를 알려주시면 확인 후 주문에 동봉 가능한 범위를 안내합니다. 확인 전에는 약속하지 않습니다.",
      },
      {
        question: "품번이 없을 때 동등품을 제안할 수 있습니까?",
        answer:
          "취급 브랜드 간에 사양 기준 대체품을 제안할 수 있습니다. 대체 여부는 분석법 판단이며 결정은 고객에게 있습니다. 판단 자료로 사양 비교를 제공합니다.",
      },
    ],
    ctaTitle: "품번을 보내주시면 싱가포르 견적을 드립니다",
    ctaBody: "카탈로그 번호, 수량, 필요한 납기를 포함해 주십시오. 품번이 불확실하면 분석법이나 기기 정보로 시작할 수 있습니다.",
    ctaButton: "견적 요청",
    ctaSecondary: "카탈로그 보기",
    disclaimer:
      "ROWELL은 상하이루웨이메이전자상거래유한공사(중국 상하이, 2020년 설립)가 운영하는 크로마토그래피 소모품 유통사입니다. 브랜드명과 카탈로그 번호는 각 제조사에 귀속되며 제품 식별 목적으로만 사용됩니다. 본 페이지는 정식 대리점 자격, 고정 가격, 현지 재고, 운송 기간 보장을 진술하지 않으며 이는 문의 시 확인합니다.",
    labels: {
      brands: "주요 브랜드",
      catalogue: "카탈로그 보기",
      contact: "문의하기",
    },
  },
  ru: {
    title: "Поставка колонок ВЭЖХ для лабораторий Сингапура",
    eyebrow: "Работаем с покупателями в Сингапуре",
    hero: "ROWELL поставляет колонки ВЭЖХ, колонки ГХ, картриджи ТФЭ, шприцевые фильтры и расходные материалы жидкостного тракта лабораториям Сингапура. Пришлите каталожный номер — подтвердим наличие, цену и условия отгрузки.",
    positioning:
      "ROWELL — дистрибьютор расходных материалов для хроматографии со штаб-квартирой в Шанхае, работающий с покупателями в Сингапуре через экспорт. Мы не сингапурская компания и не имеем местного склада.",
    whyTitle: "Что здесь означает «поставщик для Сингапура»",
    whyBody:
      "Мы прямо описываем схему работы, потому что она влияет на ваше планирование. ROWELL отгружает из Шанхая и не имеет офиса или запаса в Сингапуре. На практике это значит: вы работаете с одним поставщиком, который закупает у нескольких производителей; каталожный номер сверяется с заводской записью; способ отгрузки, срок в пути и документы для импорта согласуются по каждому заказу, а не подразумеваются. Если нужен местный запас или доставка в тот же день — скажите, и мы прямо ответим, возможно ли это.",
    productTitle: "Что лаборатории Сингапура заказывают у нас",
    productIntro:
      "Каталог охватывает категории расходных материалов, которые лаборатории контроля качества, фармацевтики, испытания пищевой продукции и научных исследований заказывают регулярно. Номера сверяются с заводской записью до выставления предложения.",
    products: [
      {
        heading: "Колонки ВЭЖХ и УВЭЖХ",
        body: "Обращённо-фазовые C18 и C8, фенильные и PFP-фазы, HILIC, ионообменные и хиральные колонки основных производителей. Размер частиц от sub-2 µm для УВЭЖХ до 5 µm для классических методик, в аналитическом, защитном и препаративном исполнении.",
        brands: "Waters, Agilent, Phenomenex, Daicel, YMC, Avantor (ACE), GL Sciences",
      },
      {
        heading: "Колонки ГХ и комплектующие",
        body: "Капиллярные и насадочные колонки, защитные колонки, а также расходные материалы узла ввода: лайнеры, септы, ферулы. И новые колонки, и сменные детали для поддержания действующей методики.",
        brands: "Agilent (J&W), Restek, Shimadzu, GL Sciences",
      },
      {
        heading: "ТФЭ и пробоподготовка",
        body: "Картриджи и 96-луночные планшеты ТФЭ на силикагеле, C18, полимерных и смешанных сорбентах, а также шприцевые фильтры и фильтровальные планшеты для очистки пробы перед вводом.",
        brands: "Waters (Oasis), Agilent (Bond Elut), Phenomenex (Strata), Avantor",
      },
      {
        heading: "Виалы, шприцы и жидкостный тракт",
        body: "Виалы для автосамплера, крышки и септы, шприцы и иглы, трубки, фитинги, фритты и обратные клапаны — те недорогие детали, из-за которых останавливается анализ.",
        brands: "Agilent, Waters, Shimadzu, Hamilton, Restek",
      },
    ],
    processTitle: "Как проходит заказ из Сингапура",
    processSteps: [
      {
        heading: "Пришлите номер или опишите методику",
        body: "Если есть точный каталожный номер — сообщите его. Если есть только условия методики (фаза, геометрия, размер частиц), пришлите их, и мы определим подходящие позиции каталога.",
      },
      {
        heading: "Сверяем с заводской записью",
        body: "Перед предложением проверяем номер, спецификацию и статус продукта. Если номер заменён, мы сообщим об этом и дадим актуальный аналог вместо снятой с производства позиции.",
      },
      {
        heading: "Вы получаете цену, наличие и условия отгрузки",
        body: "Цена и текущее наличие подтверждаются по каждой позиции вместе со способом отгрузки и ожидаемым сроком до Сингапура. Необходимые для импорта документы согласуются на этом этапе.",
      },
      {
        heading: "Отгрузка из Шанхая",
        body: "Товар упаковывается и отгружается из Шанхая. Мы предоставляем трек-номер и остаёмся на связи, если потребуется решить вопрос по доставке или документам.",
      },
    ],
    faqTitle: "Вопросы покупателей из Сингапура",
    faq: [
      {
        question: "ROWELL — сингапурская компания?",
        answer:
          "Нет. ROWELL управляется Shanghai Luweimei E-commerce Co., Ltd. (основана в 2020 году, Шанхай, Китай). Мы поставляем лабораториям Сингапура через экспорт и не имеем офиса или склада в Сингапуре.",
      },
      {
        question: "Сколько идёт доставка в Сингапур?",
        answer:
          "Срок зависит от позиции, способа отгрузки и таможенного оформления, поэтому мы не публикуем фиксированное число, а подтверждаем его по заказу. Пришлите номер и нужную дату — до оформления заказа сообщим реальный срок.",
      },
      {
        question: "Поставляете ли вы защитные колонки ГХ в Сингапур?",
        answer:
          "Да. Защитные колонки ГХ и расходные материалы узла ввода входят в каталог. Сообщите модель прибора и используемую колонку — подтвердим подходящую конфигурацию защиты.",
      },
      {
        question: "Можете предоставить сертификат анализа?",
        answer:
          "Возможность предоставления документов зависит от производителя и партии. Укажите, какие документы требует ваша система качества, и мы подтвердим, что может быть приложено к заказу. До проверки мы не даём обещаний.",
      },
      {
        question: "Можете предложить аналог, если нужной позиции нет?",
        answer:
          "Мы можем подобрать альтернативы по спецификации среди представленных брендов. Замена — это решение по методике, и оно остаётся за вами; мы предоставляем сравнение спецификаций для оценки.",
      },
    ],
    ctaTitle: "Пришлите номер — подготовим предложение для Сингапура",
    ctaBody:
      "Укажите каталожный номер, количество и требуемую дату поставки. Если номер неизвестен, опишите методику или прибор — начнём с этого.",
    ctaButton: "Отправить запрос",
    ctaSecondary: "Смотреть каталог",
    disclaimer:
      "ROWELL — дистрибьютор расходных материалов для хроматографии, управляемый Shanghai Luweimei E-commerce Co., Ltd. (Шанхай, Китай, основана в 2020 г.). Названия брендов и каталожные номера принадлежат их производителям и используются только для идентификации товара. Страница не заявляет статус авторизованного дистрибьютора, фиксированные цены, местный запас или гарантированные сроки доставки — это подтверждается по запросу.",
    labels: {
      brands: "Основные бренды",
      catalogue: "Смотреть каталог",
      contact: "Связаться с нами",
    },
  },
  es: {
    title: "Proveedor de columnas HPLC para laboratorios de Singapur",
    eyebrow: "Atendemos a compradores en Singapur",
    hero: "ROWELL suministra columnas HPLC, columnas GC, cartuchos SPE, filtros de jeringa y consumibles de vía de flujo a laboratorios de Singapur. Envíe el número de catálogo y confirmamos disponibilidad, precio y condiciones de envío.",
    positioning:
      "ROWELL es un distribuidor de consumibles de cromatografía con sede en Shanghái que atiende a clientes de Singapur mediante exportación. No somos una empresa registrada en Singapur ni disponemos de almacén local.",
    whyTitle: "Qué significa aquí «proveedor para Singapur»",
    whyBody:
      "Explicamos el esquema con claridad porque afecta a su planificación. ROWELL envía desde Shanghái y no tiene oficina ni existencias en Singapur. En la práctica significa que trabaja con un único proveedor que puede abastecer de varios fabricantes, que el número de catálogo se contrasta con el registro del fabricante y que el método de envío, el plazo de tránsito y la documentación de importación se acuerdan pedido a pedido en lugar de darse por supuestos. Si necesita mercancía almacenada localmente o entrega el mismo día, díganoslo y le diremos con franqueza si podemos cumplirlo.",
    productTitle: "Qué piden a ROWELL los laboratorios de Singapur",
    productIntro:
      "El catálogo cubre las categorías de consumibles que los laboratorios de control de calidad, farmacéutica, análisis de alimentos e investigación de Singapur piden de forma recurrente. Las referencias se contrastan con el registro del fabricante antes de cotizar.",
    products: [
      {
        heading: "Columnas HPLC y UHPLC",
        body: "Fases inversas C18 y C8, fenilo y PFP, HILIC, intercambio iónico y columnas quirales de los principales fabricantes. Tamaños de partícula desde sub-2 µm para UHPLC hasta 5 µm para métodos clásicos, en formato analítico, de guarda y preparativo.",
        brands: "Waters, Agilent, Phenomenex, Daicel, YMC, Avantor (ACE), GL Sciences",
      },
      {
        heading: "Columnas GC y accesorios",
        body: "Columnas capilares, empaquetadas, de guarda y consumibles del inyector como liners, septa y férulas. Tanto columnas nuevas como los repuestos que mantienen operativo un método instalado.",
        brands: "Agilent (J&W), Restek, Shimadzu, GL Sciences",
      },
      {
        heading: "SPE y preparación de muestra",
        body: "Cartuchos SPE y placas de 96 pocillos en química de sílice, C18, polimérica y modo mixto, además de filtros de jeringa y placas de filtración para limpiar la muestra antes de la inyección.",
        brands: "Waters (Oasis), Agilent (Bond Elut), Phenomenex (Strata), Avantor",
      },
      {
        heading: "Viales, jeringas y vía de flujo",
        body: "Viales para autosampler, tapones y septa, jeringas y agujas, tubos, conexiones, fritas y válvulas de retención: las piezas de bajo coste que detienen una secuencia cuando faltan.",
        brands: "Agilent, Waters, Shimadzu, Hamilton, Restek",
      },
    ],
    processTitle: "Cómo funciona un pedido desde Singapur",
    processSteps: [
      {
        heading: "Envíe la referencia o el método",
        body: "Si tiene el número de catálogo exacto, indíquelo. Si solo dispone de las condiciones del método —fase, dimensiones, tamaño de partícula—, envíelas e identificaremos las líneas de catálogo correspondientes.",
      },
      {
        heading: "Contrastamos con el registro del fabricante",
        body: "Antes de cotizar verificamos la referencia, la especificación y el estado del producto. Si un número ha sido sustituido, lo indicamos y damos el equivalente vigente en lugar de enviar una pieza obsoleta.",
      },
      {
        heading: "Recibe precio, disponibilidad y condiciones de envío",
        body: "El precio y la disponibilidad actual se confirman por artículo, junto con el método de envío y el plazo estimado a Singapur. La documentación que necesite para la importación se acuerda en esta fase.",
      },
      {
        heading: "El pedido sale de Shanghái",
        body: "La mercancía se embala y se envía desde Shanghái. Facilitamos el número de seguimiento y seguimos disponibles si el envío o los documentos requieren atención.",
      },
    ],
    faqTitle: "Preguntas habituales de compradores en Singapur",
    faq: [
      {
        question: "¿ROWELL es una empresa de Singapur?",
        answer:
          "No. ROWELL está operada por Shanghai Luweimei E-commerce Co., Ltd., constituida en 2020 y con sede en Shanghái, China. Suministramos a laboratorios de Singapur mediante exportación y no tenemos oficina ni existencias locales en Singapur.",
      },
      {
        question: "¿Cuánto tarda la entrega a Singapur?",
        answer:
          "El plazo depende del artículo, del método de envío y del despacho aduanero, por lo que lo confirmamos pedido a pedido en lugar de publicar una cifra fija. Envíe su referencia y la fecha que necesita y le diremos qué es viable antes de comprometerse.",
      },
      {
        question: "¿Suministran columnas de guarda GC en Singapur?",
        answer:
          "Sí. Las columnas de guarda GC y los consumibles del inyector asociados forman parte del catálogo. Indique el modelo del instrumento y la columna que utiliza y confirmaremos la configuración de guarda correspondiente.",
      },
      {
        question: "¿Pueden facilitar un certificado de análisis?",
        answer:
          "La disponibilidad de documentación depende del fabricante y del lote concreto. Díganos qué documentos exige su sistema de calidad y confirmaremos qué puede acompañar su pedido; no prometemos documentos antes de verificarlo.",
      },
      {
        question: "¿Pueden ofrecer equivalentes si la referencia exacta no está disponible?",
        answer:
          "Podemos identificar alternativas por especificación entre las marcas que distribuimos. La sustitución es una decisión de método que le corresponde a usted; facilitamos la comparación de especificaciones para evaluarla.",
      },
    ],
    ctaTitle: "Envíe su referencia para una cotización a Singapur",
    ctaBody:
      "Incluya el número de catálogo, la cantidad y la fecha en que necesita la mercancía. Si no está seguro de la referencia, describa el método o el instrumento y partiremos de ahí.",
    ctaButton: "Solicitar cotización",
    ctaSecondary: "Ver el catálogo",
    disclaimer:
      "ROWELL es un distribuidor de consumibles de cromatografía operado por Shanghai Luweimei E-commerce Co., Ltd. (Shanghái, China, constituida en 2020). Las marcas y números de catálogo pertenecen a sus respectivos fabricantes y se usan solo para identificar productos. Esta página no declara condición de distribuidor autorizado, precios fijos, existencias locales ni plazos garantizados; todo ello se confirma por consulta.",
    labels: {
      brands: "Marcas habituales",
      catalogue: "Ver el catálogo",
      contact: "Contactar",
    },
  },
  pt: {
    title: "Fornecedor de colunas HPLC para laboratórios de Singapura",
    eyebrow: "Atendemos compradores em Singapura",
    hero: "A ROWELL fornece colunas HPLC, colunas GC, cartuchos SPE, filtros de seringa e consumíveis de caminho de fluxo a laboratórios em Singapura. Envie o número de catálogo e confirmamos disponibilidade, preço e condições de envio.",
    positioning:
      "A ROWELL é uma distribuidora de consumíveis de cromatografia sediada em Xangai que atende clientes em Singapura por exportação. Não somos uma empresa registada em Singapura nem dispomos de armazém local.",
    whyTitle: "O que significa aqui «fornecedor para Singapura»",
    whyBody:
      "Explicamos o modelo com clareza porque afeta o seu planeamento. A ROWELL envia de Xangai e não tem escritório nem stock em Singapura. Na prática, significa que trabalha com um único fornecedor que pode abastecer de vários fabricantes, que o número de catálogo é conferido com o registo do fabricante e que o método de envio, o prazo de trânsito e a documentação de importação são acordados por encomenda em vez de assumidos. Se precisar de mercadoria armazenada localmente ou entrega no mesmo dia, diga-nos e responderemos com franqueza se conseguimos cumprir.",
    productTitle: "O que os laboratórios de Singapura encomendam",
    productIntro:
      "O catálogo cobre as categorias de consumíveis que laboratórios de controlo de qualidade, farmacêutica, análise alimentar e investigação em Singapura encomendam repetidamente. As referências são conferidas com o registo do fabricante antes de qualquer cotação.",
    products: [
      {
        heading: "Colunas HPLC e UHPLC",
        body: "Fases inversas C18 e C8, fenilo e PFP, HILIC, troca iónica e colunas quirais dos principais fabricantes. Tamanhos de partícula desde sub-2 µm para UHPLC até 5 µm para métodos clássicos, em formato analítico, de guarda e preparativo.",
        brands: "Waters, Agilent, Phenomenex, Daicel, YMC, Avantor (ACE), GL Sciences",
      },
      {
        heading: "Colunas GC e acessórios",
        body: "Colunas capilares, empacotadas, de guarda e consumíveis do injetor como liners, septa e ferrules. Tanto colunas novas como peças de substituição que mantêm um método instalado a funcionar.",
        brands: "Agilent (J&W), Restek, Shimadzu, GL Sciences",
      },
      {
        heading: "SPE e preparação de amostra",
        body: "Cartuchos SPE e placas de 96 poços em química de sílica, C18, polimérica e modo misto, além de filtros de seringa e placas de filtração para limpeza da amostra antes da injeção.",
        brands: "Waters (Oasis), Agilent (Bond Elut), Phenomenex (Strata), Avantor",
      },
      {
        heading: "Frascos, seringas e caminho de fluxo",
        body: "Frascos para autosampler, tampas e septa, seringas e agulhas, tubos, conexões, frits e válvulas de retenção — as peças de baixo custo que param uma sequência quando faltam.",
        brands: "Agilent, Waters, Shimadzu, Hamilton, Restek",
      },
    ],
    processTitle: "Como funciona uma encomenda de Singapura",
    processSteps: [
      {
        heading: "Envie a referência ou o método",
        body: "Se tiver o número de catálogo exato, indique-o. Se tiver apenas as condições do método — fase, dimensões, tamanho de partícula —, envie-as e identificaremos as linhas de catálogo correspondentes.",
      },
      {
        heading: "Conferimos com o registo do fabricante",
        body: "Antes de cotar verificamos a referência, a especificação e o estado do produto. Se um número tiver sido substituído, informamos e damos o equivalente atual em vez de enviar uma peça obsoleta.",
      },
      {
        heading: "Recebe preço, disponibilidade e condições de envio",
        body: "O preço e a disponibilidade atual são confirmados por artigo, juntamente com o método de envio e o prazo estimado para Singapura. A documentação necessária para importação é acordada nesta fase.",
      },
      {
        heading: "A encomenda sai de Xangai",
        body: "A mercadoria é embalada e enviada de Xangai. Fornecemos o número de rastreio e mantemo-nos contactáveis se o envio ou os documentos exigirem atenção.",
      },
    ],
    faqTitle: "Perguntas frequentes de compradores em Singapura",
    faq: [
      {
        question: "A ROWELL é uma empresa de Singapura?",
        answer:
          "Não. A ROWELL é operada pela Shanghai Luweimei E-commerce Co., Ltd., constituída em 2020 e sediada em Xangai, China. Fornecemos laboratórios em Singapura por exportação e não temos escritório nem stock local em Singapura.",
      },
      {
        question: "Quanto tempo demora a entrega em Singapura?",
        answer:
          "O prazo depende do artigo, do método de envio e do desembaraço aduaneiro, pelo que o confirmamos por encomenda em vez de publicar um número fixo. Envie a referência e a data de que precisa e diremos o que é viável antes de se comprometer.",
      },
      {
        question: "Fornecem colunas de guarda GC em Singapura?",
        answer:
          "Sim. As colunas de guarda GC e os consumíveis do injetor associados fazem parte do catálogo. Indique o modelo do instrumento e a coluna que utiliza e confirmaremos a configuração de guarda correspondente.",
      },
      {
        question: "Podem fornecer certificado de análise?",
        answer:
          "A disponibilidade de documentação depende do fabricante e do lote específico. Diga-nos que documentos o seu sistema de qualidade exige e confirmaremos o que pode acompanhar a encomenda; não prometemos documentos antes de verificar.",
      },
      {
        question: "Podem oferecer equivalentes quando a referência exata não está disponível?",
        answer:
          "Podemos identificar alternativas por especificação entre as marcas que distribuímos. A substituição é uma decisão de método que cabe a você; fornecemos a comparação de especificações para avaliação.",
      },
    ],
    ctaTitle: "Envie a sua referência para uma cotação para Singapura",
    ctaBody:
      "Inclua o número de catálogo, a quantidade e a data em que necessita da mercadoria. Se não tiver a certeza da referência, descreva o método ou o instrumento e partimos daí.",
    ctaButton: "Pedir cotação",
    ctaSecondary: "Ver o catálogo",
    disclaimer:
      "A ROWELL é uma distribuidora de consumíveis de cromatografia operada pela Shanghai Luweimei E-commerce Co., Ltd. (Xangai, China, constituída em 2020). Marcas e números de catálogo pertencem aos respetivos fabricantes e são usados apenas para identificar produtos. Esta página não declara condição de distribuidor autorizado, preços fixos, stock local ou prazos garantidos; tudo isso é confirmado por consulta.",
    labels: {
      brands: "Marcas habituais",
      catalogue: "Ver o catálogo",
      contact: "Fale connosco",
    },
  },
  ar: {
    title: "مورّد أعمدة HPLC لمختبرات سنغافورة",
    eyebrow: "نخدم المشترين في سنغافورة",
    hero: "تورّد ROWELL أعمدة HPLC وأعمدة GC وخراطيش SPE ومرشحات المحاقن ومستهلكات مسار التدفق لمختبرات في سنغافورة. أرسل الرقم الكتالوجي ونؤكد التوفر والسعر وشروط الشحن.",
    positioning:
      "ROWELL موزع لمستهلكات الكروماتوغرافيا مقره شنغهاي، ويخدم عملاء سنغافورة عبر التصدير. لسنا شركة مسجلة في سنغافورة ولا نملك مستودعاً محلياً.",
    whyTitle: "ما يعنيه «مورّد لسنغافورة» هنا",
    whyBody:
      "نوضح ترتيب العمل بصراحة لأنه يؤثر في تخطيطك. تشحن ROWELL من شنغهاي وليس لديها مكتب أو مخزون في سنغافورة. عملياً يعني ذلك أنك تتعامل مع مورّد واحد يمكنه التوريد من عدة مصنّعين، وأن الرقم الكتالوجي يُطابق مع سجل المصنع، وأن طريقة الشحن ومدة العبور ومستندات الاستيراد تُتفق لكل طلب بدلاً من افتراضها. إن كنت بحاجة إلى مخزون محلي أو تسليم في اليوم نفسه فأخبرنا، وسنقول بصراحة إن كان ذلك ممكناً.",
    productTitle: "ما تطلبه مختبرات سنغافورة منّا",
    productIntro:
      "يغطي الكتالوج فئات المستهلكات التي تطلبها مختبرات مراقبة الجودة والأدوية وفحص الأغذية والبحث في سنغافورة بصورة متكررة. تُطابق الأرقام مع سجل المصنع قبل تقديم أي عرض سعر.",
    products: [
      {
        heading: "أعمدة HPLC و UHPLC",
        body: "أطوار عكسية C18 و C8 وفينيل و PFP و HILIC وتبادل أيوني وأعمدة كيرالية من المصنّعين الرئيسيين. أحجام حبيبات من أقل من 2 ميكرومتر لتقنيات UHPLC إلى 5 ميكرومتر للطرق التقليدية، بأشكال تحليلية وواقية وتحضيرية.",
        brands: "Waters، Agilent، Phenomenex، Daicel، YMC، Avantor (ACE)، GL Sciences",
      },
      {
        heading: "أعمدة GC وملحقاتها",
        body: "أعمدة شعرية ومعبأة وواقية، ومستهلكات مدخل الحقن مثل البطانات والحشوات والحلقات. أعمدة جديدة وقطع بديلة تُبقي الطريقة القائمة عاملة.",
        brands: "Agilent (J&W)، Restek، Shimadzu، GL Sciences",
      },
      {
        heading: "SPE وتحضير العينة",
        body: "خراطيش SPE وألواح 96 بئراً بكيمياء السيليكا و C18 والبوليمر والطور المختلط، إضافة إلى مرشحات المحاقن وألواح الترشيح لتنظيف العينة قبل الحقن.",
        brands: "Waters (Oasis)، Agilent (Bond Elut)، Phenomenex (Strata)، Avantor",
      },
      {
        heading: "القوارير والمحاقن ومسار التدفق",
        body: "قوارير أخذ العينات الآلي والأغطية والحشوات والمحاقن والإبر والأنابيب والوصلات والمصافي وصمامات الاتجاه الأحادي — القطع منخفضة القيمة التي توقف التحليل عند غيابها.",
        brands: "Agilent، Waters، Shimadzu، Hamilton، Restek",
      },
    ],
    processTitle: "كيف يتم الطلب من سنغافورة",
    processSteps: [
      {
        heading: "أرسل الرقم أو الطريقة",
        body: "إن كان لديك الرقم الكتالوجي الدقيق فأرسله. وإن توفّرت لديك شروط الطريقة فقط — الطور والأبعاد وحجم الحبيبات — فأرسلها وسنحدد بنود الكتالوج المطابقة.",
      },
      {
        heading: "نطابق مع سجل المصنع",
        body: "قبل عرض السعر نتحقق من الرقم والمواصفات وحالة المنتج. وإن كان الرقم قد استُبدل نوضح ذلك ونعطي البديل الحالي بدلاً من شحن قطعة متوقفة.",
      },
      {
        heading: "تستلم السعر والتوفر وشروط الشحن",
        body: "يُؤكد السعر والتوفر الحالي لكل بند، مع طريقة الشحن والمدة المتوقعة إلى سنغافورة. وتُتفق المستندات التي تحتاجها للاستيراد في هذه المرحلة.",
      },
      {
        heading: "الشحنة تنطلق من شنغهاي",
        body: "تُعبأ البضاعة وتُشحن من شنغهاي. نوفّر رقم التتبع ونبقى على تواصل إن احتاجت الشحنة أو المستندات إلى متابعة.",
      },
    ],
    faqTitle: "أسئلة يطرحها المشترون في سنغافورة",
    faq: [
      {
        question: "هل ROWELL شركة سنغافورية؟",
        answer:
          "لا. تدير ROWELL شركة Shanghai Luweimei E-commerce Co., Ltd. المؤسسة عام 2020 ومقرها شنغهاي، الصين. نورّد لمختبرات سنغافورة عبر التصدير وليس لدينا مكتب أو مخزون محلي في سنغافورة.",
      },
      {
        question: "كم تستغرق الإضافة إلى سنغافورة؟",
        answer:
          "تعتمد المدة على الصنف وطريقة الشحن والتخليص الجمركي، لذلك نؤكدها لكل طلب بدلاً من نشر رقم ثابت. أرسل الرقم والتاريخ الذي تحتاجه وسنوضح ما يمكن تحقيقه قبل الالتزام.",
      },
      {
        question: "هل تورّدون أعمدة GC الواقية في سنغافورة؟",
        answer:
          "نعم. أعمدة GC الواقية ومستهلكات مدخل الحقن المرتبطة بها ضمن الكتالوج. أخبرنا بطراز الجهاز والعمود المستخدم حالياً وسنؤكد تكوين العمود الواقي المطابق.",
      },
      {
        question: "هل يمكنكم توفير شهادة تحليل؟",
        answer:
          "يعتمد توفّر المستندات على المصنع والدفعة المحددة. أخبرنا بالمستندات التي يتطلبها نظام الجودة لديك وسنؤكد ما يمكن إرفاقه بطلبك؛ ولا نَعِد بمستندات قبل التحقق.",
      },
      {
        question: "هل يمكنكم اقتراح بدائل عند عدم توفر الرقم الدقيق؟",
        answer:
          "يمكننا تحديد بدائل حسب المواصفات بين العلامات التي نوزعها. الاستبدال قرار منهجي يعود إليك؛ ونوفّر مقارنة المواصفات لتقييمه.",
      },
    ],
    ctaTitle: "أرسل رقمك للحصول على عرض سعر إلى سنغافورة",
    ctaBody:
      "ضمّن الرقم الكتالوجي والكمية والتاريخ الذي تحتاج فيه البضاعة. وإن لم تكن متأكداً من الرقم فصِف الطريقة أو الجهاز وسنبدأ من هناك.",
    ctaButton: "اطلب عرض سعر",
    ctaSecondary: "تصفح الكتالوج",
    disclaimer:
      "ROWELL موزع لمستهلكات الكروماتوغرافيا تديره شركة Shanghai Luweimei E-commerce Co., Ltd. (شنغهاي، الصين، تأسست 2020). أسماء العلامات والأرقام الكتالوجية ملك لأصحابها وتُستخدم للتعريف بالمنتجات فقط. لا تذكر هذه الصفحة صفة موزع معتمد أو أسعاراً ثابتة أو مخزوناً محلياً أو مُدداً مضمونة؛ ويُؤكد ذلك عند الاستفسار.",
    labels: {
      brands: "العلامات الشائعة",
      catalogue: "تصفح الكتالوج",
      contact: "اتصل بنا",
    },
  },
};

export function singaporePageCopy(language: SeoLanguage): SingaporePageCopy {
  return SINGAPORE_PAGE_COPY[language] ?? SINGAPORE_PAGE_COPY.en;
}
