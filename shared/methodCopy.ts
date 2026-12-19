/**
 * Static, language-neutral copy for the "selection by method" entry page.
 *
 * Used by BOTH the server-side first-screen injection (server/_core/vite.ts)
 * and the client page, so crawlers that never execute JavaScript and browsers
 * read the same method list and the same boundaries.
 *
 * Values mirror the published rows in the methods table. Deliberately honest:
 *  - EN-17892 has no per-part links in the catalog; say so, do not invent them.
 *  - ANVISA rows are catalog candidates / selection directions, not a
 *    pharmacopoeia-certified or method-specified part (pharmacopoeia params GAP-02).
 *  - No price, stock, lead time, authorization, warranty or exclusivity claims.
 */

export type MethodSummary = {
  id: string;
  name: string;
  scope: string;
  status: string;
  evidence: string;
  note: string;
};

export const METHOD_COPY: Record<string, MethodSummary> = {
  "EPA-533": {
    id: "EPA-533",
    name: "EPA Method 533",
    scope: "Drinking water, 47 PFAS, anion-exchange SPE",
    status: "published",
    evidence: "L1/L2 method",
    note: "Selection links for the sample-preparation, SPE, LC and detection steps are listed below.",
  },
  "EPA-537.1": {
    id: "EPA-537.1",
    name: "EPA Method 537.1 v2.0",
    scope: "Drinking water, SDVB SPE",
    status: "published",
    evidence: "L1/L2 method",
    note: "Selection links are listed below; confirm each part for your method before ordering.",
  },
  "EN-17892": {
    id: "EN-17892",
    name: "EN 17892:2024 Part A/B",
    scope: "EU drinking water, LC-MS/MS",
    status: "published",
    evidence: "L1/L2 method",
    note: "No per-part selection links are published yet for this method. Enquire for a documented cross-reference.",
  },
  "USP-621-2026": {
    id: "USP-621-2026",
    name: "USP <621> Chromatography - tailing factor & system sensitivity",
    scope: "SST re-validation after column transfer/change; organic impurities and assay; effective 2026-06-01",
    status: "content draft",
    evidence: "L1: USP <621> Revision Bulletin",
    note: "Selection directions only; none is a USP-specified part. Confirm system suitability per your own method.",
  },
  "CHP-0512-SPP-2025": {
    id: "CHP-0512-SPP-2025",
    name: "ChP 2025 General Chapter 0512 - SPP-for-TPP & parameter adjustments",
    scope: "HPLC method transfer: SPP (core-shell) substituting TPP; N and (tR/Wh/2)^2 within -25%..+50%; effective 2025-10-01",
    status: "content draft",
    evidence: "L1: ChP 2025 ed. General Chapter 0512",
    note: "Selection directions only; the injection-volume formula may not apply to SPP-for-TPP; verify per ChP 0512 text.",
  },
  "EP-2.5.43-SEC-2027": {
    id: "EP-2.5.43-SEC-2027",
    name: "Ph. Eur. 2.5.43 - SEC of recombinant therapeutic monoclonal antibodies",
    scope: "mAb monomer/HMWP; Procedure A (HPLC) and Procedure B (UHPLC); effective 2027-01-01",
    status: "content draft",
    evidence: "L1: Ph. Eur. 13.1 General Chapter 2.5.43",
    note: "Selection directions only; none is a pharmacopoeia-specified part. SEC does not map to USP L-code equivalence.",
  },
  "ANVISA-IN411-2025": {
    id: "ANVISA-IN411-2025",
    name: "IN ANVISA 411/2025 + Brazilian Pharmacopoeia 8th ed",
    scope: "Herbal raw material pesticide residues, 245-item Annex, QuEChERS LC/GC-MS/MS",
    status: "content audited",
    evidence: "L1 clause / L2 pointer / L3 practice",
    note: "Lines are catalog candidates and selection directions only; pharmacopoeia parameters were not obtained and no part is claimed as method-certified.",
  },
};

export const METHOD_ORDER = [
  "EPA-533",
  "EPA-537.1",
  "EN-17892",
  "ANVISA-IN411-2025",
  "USP-621-2026",
  "CHP-0512-SPP-2025",
  "EP-2.5.43-SEC-2027",
];

export const METHOD_INTRO = {
  title: "Select consumables by method",
  lead:
    "Start from the method your laboratory runs. We map the method's steps to recorded consumables, so you can move from a regulation or a method number to a part number, then confirm the details in an inquiry.",
  boundary:
    "ROWELL is not a manufacturer and not an authorized distributor or official agent of any brand. Selection references only - price, stock, lead time and availability are confirmed for each inquiry.",
  notCertified:
    "A method link is a selection reference, not a certification or a claim that a part is specified by the method. Suitability is confirmed per inquiry.",
  enquire: "Enquire about a part number",
  viewPart: "View part details",
};

/** Human-readable step labels; the legacy name column holds stripped CJK for two steps. */
export const STEP_LABELS: Record<string, string> = {
  sampling: "Sampling & sample preparation",
  spe: "Solid-phase extraction",
  lc: "Liquid chromatography",
  detection: "Detection & reporting",
  cleanup: "Extraction & cleanup",
  separation_lc: "Separation - LC path",
  separation_gc: "Separation - GC path",
  guard: "Guard protection",
};

/**
 * Localised method page frame and summaries. English is the source copy; the
 * other seven languages carry the same meaning. Method names and scope terms
 * (EPA-533, ANVISA, QuEChERS …) are proper nouns and stay as recorded.
 */
export type MethodLanguage = "en" | "zh" | "ja" | "ko" | "ru" | "es" | "pt" | "ar";

export interface MethodIntroCopy {
  title: string;
  lead: string;
  boundary: string;
  notCertified: string;
  enquire: string;
  viewPart: string;
}

const METHOD_INTRO_BY_LANG: Record<MethodLanguage, MethodIntroCopy> = {
  en: METHOD_INTRO,
  zh: {
    title: "按方法选择耗材",
    lead:
      "从您实验室正在运行的方法出发。我们把方法的各个步骤映射到已记录的耗材，让您从法规或方法号走到货号，再在询价中确认细节。",
    boundary:
      "ROWELL 不是生产商，也不是任何品牌的授权经销商或官方代理。仅作选型参考——价格、库存、交期与可供情况按每次询价确认。",
    notCertified:
      "方法关联只是选型参考，不构成认证，也不代表某个货号由该方所规定。适用性按每次询价确认。",
    enquire: "咨询该货号",
    viewPart: "查看货号详情",
  },
  ja: {
    title: "メソッド別に消耗品を選択",
    lead:
      "ラボで実施しているメソッドから出発します。メソッドの各ステップを記録済みの消耗品に対応付け、規制やメソッド番号から品番へ進み、問い合わせで詳細を確認できます。",
    boundary:
      "ROWELLはメーカーではなく、いかなるブランドの正規代理店・公式代理店でもありません。選定参考のみ——価格、在庫、納期、供給可否は問い合わせごとに確認します。",
    notCertified:
      "メソッドとの関連は選定参考であり、認証や、当該メソッドが品番を指定しているという主張ではありません。適合性は問い合わせごとに確認します。",
    enquire: "この品番について問い合わせる",
    viewPart: "品番の詳細を見る",
  },
  ko: {
    title: "메서드별 소모품 선택",
    lead:
      "실험실에서 실행하는 메서드에서 시작합니다. 메서드 단계를 기록된 소모품에 매핑하여 규정이나 메서드 번호에서 품번으로 이동하고, 문의 시 세부 사항을 확인합니다.",
    boundary:
      "ROWELL은 제조사가 아니며, 어떤 브랜드의 공인 대리점이나 공식 에이전트도 아닙니다. 선택 참고용이며 가격, 재고, 납기, 공급 가능 여부는 문의 시 확인합니다.",
    notCertified:
      "메서드 연결은 선택 참고일 뿐 인증이 아니며, 해당 메서드가 특정 품번을 지정한다는 주장도 아닙니다. 적합성은 문의 시 확인합니다.",
    enquire: "이 품번 문의하기",
    viewPart: "품번 상세 보기",
  },
  ru: {
    title: "Подбор расходных материалов по методике",
    lead:
      "Начните с методики, по которой работает ваша лаборатория. Мы сопоставляем шаги методики с учтёнными расходными материалами, чтобы перейти от регламента или номера методики к артикулу, а детали подтвердить в запросе.",
    boundary:
      "ROWELL не является производителем и не является авторизованным дистрибьютором или официальным агентом какой-либо марки. Только справочные материалы для подбора — цена, наличие, срок и доступность подтверждаются по каждому запросу.",
    notCertified:
      "Связь с методикой — это справочный материал для подбора, а не сертификация и не утверждение, что артикул предписан методикой. Пригодность подтверждается по каждому запросу.",
    enquire: "Запросить артикул",
    viewPart: "Посмотреть артикул",
  },
  es: {
    title: "Seleccionar consumibles por método",
    lead:
      "Parta del método que ejecuta su laboratorio. Asignamos los pasos del método a consumibles registrados para pasar de una regulación o número de método a una referencia, y confirmar los detalles en una consulta.",
    boundary:
      "ROWELL no es fabricante ni distribuidor autorizado ni agente oficial de ninguna marca. Solo referencias de selección: precio, existencias, plazo y disponibilidad se confirman en cada consulta.",
    notCertified:
      "La vinculación con un método es una referencia de selección, no una certificación ni una afirmación de que el método especifique la referencia. La idoneidad se confirma en cada consulta.",
    enquire: "Consultar una referencia",
    viewPart: "Ver detalles de la referencia",
  },
  pt: {
    title: "Selecionar consumíveis por método",
    lead:
      "Comece pelo método que o seu laboratório executa. Mapeamos as etapas do método para consumíveis registrados, para passar de uma regulamentação ou número de método a uma referência e confirmar os detalhes numa consulta.",
    boundary:
      "A ROWELL não é fabricante nem distribuidora autorizada ou agente oficial de nenhuma marca. Apenas referências de seleção — preço, estoque, prazo e disponibilidade são confirmados a cada consulta.",
    notCertified:
      "A ligação ao método é uma referência de seleção, não uma certificação nem uma afirmação de que o método especifica a referência. A adequação é confirmada a cada consulta.",
    enquire: "Consultar uma referência",
    viewPart: "Ver detalhes da referência",
  },
  ar: {
    title: "اختيار المستهلكات حسب الطريقة",
    lead:
      "ابدأ من الطريقة التي ينفّذها مختبرك. نربط خطوات الطريقة بمستهلكات مسجلة لتنتقل من لائحة أو رقم طريقة إلى رقم قطعة، ثم تؤكّد التفاصيل عبر استفسار.",
    boundary:
      "ROWELL ليست مصنّعًا وليست موزعًا معتمدًا أو وكيلًا رسميًا لأي علامة تجارية. مراجع اختيار فقط — يُؤكد السعر والمخزون ومدة التسليم والتوفر عند كل استفسار.",
    notCertified:
      "الربط بالطريقة مرجع اختيار فقط، وليس شهادةً ولا ادعاءً بأن الطريقة تحدد رقم القطعة. تُؤكَّد الملاءمة عند كل استفسار.",
    enquire: "استفسر عن رقم قطعة",
    viewPart: "عرض تفاصيل القطعة",
  },
};

export interface MethodSummaryCopy {
  name: string;
  scope: string;
  note: string;
  status: string;
  evidence: string;
}

const METHOD_SUMMARY_BY_LANG: Partial<Record<MethodLanguage, Record<string, MethodSummaryCopy>>> = {
  zh: {
    "EPA-533": {
      name: "EPA Method 533",
      scope: "饮用水，47 种 PFAS，阴离子交换 SPE",
      status: "已发布",
      evidence: "L1/L2 方法",
      note: "样品前处理、SPE、液相与检测各步的选型关联见下方列表。",
    },
    "EPA-537.1": {
      name: "EPA Method 537.1 v2.0",
      scope: "饮用水，SDVB SPE",
      status: "已发布",
      evidence: "L1/L2 方法",
      note: "选型关联见下方；下单前请按您的方法逐个确认货号。",
    },
    "EN-17892": {
      name: "EN 17892:2024 Part A/B",
      scope: "欧盟饮用水，LC-MS/MS",
      status: "已发布",
      evidence: "L1/L2 方法",
      note: "该方法暂未发布逐条货号关联；如需有文档的对标，请来询。",
    },
    "ANVISA-IN411-2025": {
      name: "IN ANVISA 411/2025 + 巴西药典第 8 版",
      scope: "植物药原料农药残留，245 项附件，QuEChERS LC/GC-MS/MS",
      status: "内容已审核",
      evidence: "L1 条款 / L2 指向 / L3 实践",
      note: "各产品线仅为目录候选与选型方向；未取得药典参数，任何货号均不称为该方法指定的产品。",
    },

    "USP-621-2026": {
      name: "USP <621> 色谱法 — 拖尾因子与系统灵敏度",
      scope: "换柱/方法转移后的系统适用性重验；有机杂质与含量测定；2026-06-01 生效",
      status: "内容草稿",
      evidence: "L1：USP <621> 修订公报",
      note: "各货号仅为选型方向，非 USP 指定产品；请按各自方法确认系统适用性。",
    },
    "CHP-0512-SPP-2025": {
      name: "ChP 2025 四部 通则 0512 — 核壳替代全多孔与参数调整",
      scope: "HPLC 方法转移：SPP 替代 TPP；N 与 (tR/Wh/2)² 在 −25%~+50%；2025-10-01 实施",
      status: "内容草稿",
      evidence: "L1：ChP 2025 年版 通则 0512",
      note: "各货号仅为选型方向；进样体积公式可能不适用 SPP 替代 TPP，请按 0512 原文自算。",
    },
    "EP-2.5.43-SEC-2027": {
      name: "Ph. Eur. 2.5.43 — 重组治疗性单抗体积排阻色谱法",
      scope: "单抗单体/HMWP；Procedure A（HPLC）与 Procedure B（UHPLC）；2027-01-01 生效",
      status: "内容草稿",
      evidence: "L1：Ph. Eur. 13.1 通则 2.5.43",
      note: "各货号仅为选型方向，非药典指定产品；SEC 不套 USP L 等效。",
    },
  },
  ja: {
    "EPA-533": {
      name: "EPA Method 533",
      scope: "飲料水、47種PFAS、陰イオン交換SPE",
      status: "公開済み",
      evidence: "L1/L2メソッド",
      note: "サンプル前処理、SPE、LC、検出の各ステップの選定リンクを下に示します。",
    },
    "EPA-537.1": {
      name: "EPA Method 537.1 v2.0",
      scope: "飲料水、SDVB SPE",
      status: "公開済み",
      evidence: "L1/L2メソッド",
      note: "選定リンクは下に示します。ご注文前に各品番をお客様のメソッドでご確認ください。",
    },
    "EN-17892": {
      name: "EN 17892:2024 Part A/B",
      scope: "EU飲料水、LC-MS/MS",
      status: "公開済み",
      evidence: "L1/L2メソッド",
      note: "このメソッドの品番別選定リンクはまだ公開されていません。文書化された互換比較が必要な場合はお問い合わせください。",
    },
    "ANVISA-IN411-2025": {
      name: "IN ANVISA 411/2025 + ブラジル薬局方第8版",
      scope: "生薬原料の残留農薬、245項目の別紙、QuEChERS LC/GC-MS/MS",
      status: "内容確認済み",
      evidence: "L1条項 / L2参照 / L3実務",
      note: "各ラインはカタログ候補と選定方向のみです。薬局方パラメータは取得しておらず、メソッド指定品とは主張しません。",
    },

    "USP-621-2026": {
      name: "USP <621> クロマトグラフィー — テーリングファクターとシステム感度",
      scope: "カラム変更/メソッド移管後のシステム適合性再確認；有機不純物と含量測定；2026-06-01 発効",
      status: "内容ドラフト",
      evidence: "L1: USP <621> 改訂公報",
      note: "各品番は選定方向のみで、USP 指定品ではありません。各自のメソッドでシステム適合性を確認してください。",
    },
    "CHP-0512-SPP-2025": {
      name: "ChP 2025 通則 0512 — SPP による TPP 代替とパラメータ調整",
      scope: "HPLC メソッド移管：SPP が TPP を代替；N と (tR/Wh/2)² が −25%~+50%；2025-10-01 施行",
      status: "内容ドラフト",
      evidence: "L1: ChP 2025 年版 通則 0512",
      note: "各品番は選定方向のみ。注入量の式は SPP 代替に適用されない場合があるため 0512 原文で確認してください。",
    },
    "EP-2.5.43-SEC-2027": {
      name: "Ph. Eur. 2.5.43 — 組換え治療用モノクローナル抗体の SEC",
      scope: "mAb 単量体/HMWP；Procedure A（HPLC）と Procedure B（UHPLC）；2027-01-01 発効",
      status: "内容ドラフト",
      evidence: "L1: Ph. Eur. 13.1 通則 2.5.43",
      note: "各品番は選定方向のみで、薬局方指定品ではありません。SEC は USP L 分類の同等性を主張しません。",
    },
  },
  ko: {
    "EPA-533": {
      name: "EPA Method 533",
      scope: "음용수, 47종 PFAS, 음이온 교환 SPE",
      status: "게시됨",
      evidence: "L1/L2 메서드",
      note: "시료 전처리, SPE, LC, 검출 단계의 선택 링크를 아래에 표시합니다.",
    },
    "EPA-537.1": {
      name: "EPA Method 537.1 v2.0",
      scope: "음용수, SDVB SPE",
      status: "게시됨",
      evidence: "L1/L2 메서드",
      note: "선택 링크는 아래에 있습니다. 주문 전에 각 품번을 귀하의 메서드로 확인하세요.",
    },
    "EN-17892": {
      name: "EN 17892:2024 Part A/B",
      scope: "EU 음용수, LC-MS/MS",
      status: "게시됨",
      evidence: "L1/L2 메서드",
      note: "이 메서드의 품번별 선택 링크는 아직 게시되지 않았습니다. 문서화된 상호 참조가 필요하면 문의하세요.",
    },
    "ANVISA-IN411-2025": {
      name: "IN ANVISA 411/2025 + 브라질 약전 8판",
      scope: "생약 원료 잔류 농약, 245항 부속, QuEChERS LC/GC-MS/MS",
      status: "내용 검토됨",
      evidence: "L1 조항 / L2 참조 / L3 실무",
      note: "각 라인은 카탈로그 후보이자 선택 방향일 뿐입니다. 약전 파라미터는 확보하지 않았으며, 어떤 품번도 해당 메서드 지정품이라고 주장하지 않습니다.",
    },

    "USP-621-2026": {
      name: "USP <621> 크로마토그래피 — 테일링 팩터와 시스템 감도",
      scope: "컬럼 교체/메서드 전환 후 시스템 적합성 재확인; 유기 불순물·함량 측정; 2026-06-01 발효",
      status: "내용 초안",
      evidence: "L1: USP <621> 개정 공고",
      note: "각 품번은 선택 방향일 뿐 USP 지정품이 아닙니다. 자체 메서드로 시스템 적합성을 확인하세요.",
    },
    "CHP-0512-SPP-2025": {
      name: "ChP 2025 통칙 0512 — SPP의 TPP 대체 및 파라미터 조정",
      scope: "HPLC 메서드 전환: SPP가 TPP 대체; N 및 (tR/Wh/2)²가 −25%~+50%; 2025-10-01 시행",
      status: "내용 초안",
      evidence: "L1: ChP 2025年版 통칙 0512",
      note: "각 품번은 선택 방향일 뿐이며, 주입량 공식은 SPP 대체에 적용되지 않을 수 있어 0512 원문으로 확인하세요.",
    },
    "EP-2.5.43-SEC-2027": {
      name: "Ph. Eur. 2.5.43 — 재조합 치료용 단클론항체 SEC",
      scope: "mAb 단량체/HMWP; Procedure A(HPLC)·Procedure B(UHPLC); 2027-01-01 발효",
      status: "내용 초안",
      evidence: "L1: Ph. Eur. 13.1 통칙 2.5.43",
      note: "각 품번은 선택 방향일 뿐 약전 지정품이 아닙니다. SEC는 USP L 등급 동등성을 주장하지 않습니다.",
    },
  },
  ru: {
    "EPA-533": {
      name: "EPA Method 533",
      scope: "Питьевая вода, 47 веществ PFAS, анионообменное ТФЭ",
      status: "опубликовано",
      evidence: "L1/L2 методика",
      note: "Ссылки подбора для пробоподготовки, ТФЭ, ВЭЖХ и детектирования приведены ниже.",
    },
    "EPA-537.1": {
      name: "EPA Method 537.1 v2.0",
      scope: "Питьевая вода, SDVB ТФЭ",
      status: "опубликовано",
      evidence: "L1/L2 методика",
      note: "Ссылки подбора приведены ниже; перед заказом подтвердите каждый артикул для вашей методики.",
    },
    "EN-17892": {
      name: "EN 17892:2024 Part A/B",
      scope: "Питьевая вода ЕС, LC-MS/MS",
      status: "опубликовано",
      evidence: "L1/L2 методика",
      note: "По этой методике пока не опубликованы поартикульные ссылки подбора. Запросите документированное сопоставление.",
    },
    "ANVISA-IN411-2025": {
      name: "IN ANVISA 411/2025 + Бразильская фармакопея 8-е изд.",
      scope: "Остатки пестицидов в растительном сырье, приложение 245 позиций, QuEChERS LC/GC-MS/MS",
      status: "содержание проверено",
      evidence: "L1 пункт / L2 указание / L3 практика",
      note: "Линии — только каталожные кандидаты и направления подбора; параметры фармакопеи не получены, ни один артикул не заявлен как предписанный методикой.",
    },

    "USP-621-2026": {
      name: "USP <621> Хроматография — фактор хвоста и чувствительность системы",
      scope: "Повторная проверка пригодности системы после смены колонки/переноса методики; органические примеси и количественное определение; вступает в силу 2026-06-01",
      status: "черновик контента",
      evidence: "L1: USP <621> Revision Bulletin",
      note: "Артикулы — только направление подбора, не позиции, предписанные USP; подтверждайте пригодность системы по своей методике.",
    },
    "CHP-0512-SPP-2025": {
      name: "ChP 2025 Общая статья 0512 — замена TPP на SPP и корректировка параметров",
      scope: "Перенос методики HPLC: SPP вместо TPP; N и (tR/Wh/2)² в пределах −25%~+50%; действует с 2025-10-01",
      status: "черновик контента",
      evidence: "L1: ChP 2025 Общая статья 0512",
      note: "Артикулы — только направление подбора; формула объёма ввода может не применяться к SPP-замене TPP — проверяйте по тексту 0512.",
    },
    "EP-2.5.43-SEC-2027": {
      name: "Ph. Eur. 2.5.43 — эксклюзионная хроматография рекомбинантных терапевтических моноклональных антител",
      scope: "Мономер/HMWP мАт; Procedure A (HPLC) и Procedure B (UHPLC); вступает в силу 2027-01-01",
      status: "черновик контента",
      evidence: "L1: Ph. Eur. 13.1 Общая статья 2.5.43",
      note: "Артикулы — только направление подбора, не позиции фармакопеи; SEC не заявляется как эквивалент USP L.",
    },
  },
  es: {
    "EPA-533": {
      name: "EPA Method 533",
      scope: "Agua potable, 47 PFAS, SPE de intercambio aniónico",
      status: "publicado",
      evidence: "método L1/L2",
      note: "Los enlaces de selección para preparación, SPE, LC y detección se listan abajo.",
    },
    "EPA-537.1": {
      name: "EPA Method 537.1 v2.0",
      scope: "Agua potable, SPE SDVB",
      status: "publicado",
      evidence: "método L1/L2",
      note: "Los enlaces de selección se listan abajo; confirme cada referencia para su método antes de pedir.",
    },
    "EN-17892": {
      name: "EN 17892:2024 Part A/B",
      scope: "Agua potable UE, LC-MS/MS",
      status: "publicado",
      evidence: "método L1/L2",
      note: "Todavía no hay enlaces de selección por referencia para este método. Solicite una comparación documentada.",
    },
    "ANVISA-IN411-2025": {
      name: "IN ANVISA 411/2025 + Farmacopea Brasileña 8.ª ed.",
      scope: "Residuos de pesticidas en materia vegetal, anexo de 245 ítems, QuEChERS LC/GC-MS/MS",
      status: "contenido auditado",
      evidence: "cláusula L1 / referencia L2 / práctica L3",
      note: "Las líneas son solo candidatas de catálogo y direcciones de selección; no se obtuvieron parámetros de farmacopea y ninguna referencia se declara especificada por el método.",
    },

    "USP-621-2026": {
      name: "USP <621> Cromatografía — factor de cola y sensibilidad del sistema",
      scope: "Revalidación de la aptitud del sistema tras cambio de columna/transferencia; impurezas orgánicas y valoración; vigente 2026-06-01",
      status: "borrador de contenido",
      evidence: "L1: USP <621> Revision Bulletin",
      note: "Las referencias son solo direcciones de selección, no piezas especificadas por USP; confirme la aptitud con su propio método.",
    },
    "CHP-0512-SPP-2025": {
      name: "ChP 2025 Capítulo general 0512 — sustitución SPP por TPP y ajuste de parámetros",
      scope: "Transferencia HPLC: SPP sustituye a TPP; N y (tR/Wh/2)² dentro de −25%~+50%; vigente 2025-10-01",
      status: "borrador de contenido",
      evidence: "L1: ChP 2025 Capítulo general 0512",
      note: "Las referencias son solo direcciones de selección; la fórmula de volumen de inyección puede no aplicar a SPP; verifique con el texto de 0512.",
    },
    "EP-2.5.43-SEC-2027": {
      name: "Ph. Eur. 2.5.43 — SEC de anticuerpos monoclonales terapéuticos recombinantes",
      scope: "Monómero/HMWP de mAb; Procedure A (HPLC) y Procedure B (UHPLC); vigente 2027-01-01",
      status: "borrador de contenido",
      evidence: "L1: Ph. Eur. 13.1 Capítulo general 2.5.43",
      note: "Las referencias son solo direcciones de selección, no piezas de farmacopea; SEC no se declara equivalente USP L.",
    },
  },
  pt: {
    "EPA-533": {
      name: "EPA Method 533",
      scope: "Água potável, 47 PFAS, SPE de troca aniónica",
      status: "publicado",
      evidence: "método L1/L2",
      note: "Os links de seleção para preparo, SPE, LC e detecção estão listados abaixo.",
    },
    "EPA-537.1": {
      name: "EPA Method 537.1 v2.0",
      scope: "Água potável, SPE SDVB",
      status: "publicado",
      evidence: "método L1/L2",
      note: "Os links de seleção estão listados abaixo; confirme cada referência para o seu método antes de encomendar.",
    },
    "EN-17892": {
      name: "EN 17892:2024 Part A/B",
      scope: "Água potável UE, LC-MS/MS",
      status: "publicado",
      evidence: "método L1/L2",
      note: "Ainda não há links de seleção por referência para este método. Solicite uma comparação documentada.",
    },
    "ANVISA-IN411-2025": {
      name: "IN ANVISA 411/2025 + Farmacopeia Brasileira 8.ª ed.",
      scope: "Resíduos de pesticidas em matéria vegetal, anexo de 245 itens, QuEChERS LC/GC-MS/MS",
      status: "conteúdo auditado",
      evidence: "cláusula L1 / referência L2 / prática L3",
      note: "As linhas são apenas candidatas de catálogo e direções de seleção; parâmetros de farmacopeia não foram obtidos e nenhuma referência é declarada especificada pelo método.",
    },

    "USP-621-2026": {
      name: "USP <621> Cromatografia — fator de cauda e sensibilidade do sistema",
      scope: "Revalidação da adequação do sistema após troca de coluna/transferência; impurezas orgânicas e teor; vigente 2026-06-01",
      status: "rascunho de conteúdo",
      evidence: "L1: USP <621> Revision Bulletin",
      note: "As referências são apenas direções de seleção, não peças especificadas pela USP; confirme a adequação com seu próprio método.",
    },
    "CHP-0512-SPP-2025": {
      name: "ChP 2025 Capítulo geral 0512 — substituição SPP por TPP e ajuste de parâmetros",
      scope: "Transferência HPLC: SPP substitui TPP; N e (tR/Wh/2)² dentro de −25%~+50%; vigente 2025-10-01",
      status: "rascunho de conteúdo",
      evidence: "L1: ChP 2025 Capítulo geral 0512",
      note: "As referências são apenas direções de seleção; a fórmula de volume de injeção pode não se aplicar a SPP; verifique no texto da 0512.",
    },
    "EP-2.5.43-SEC-2027": {
      name: "Ph. Eur. 2.5.43 — SEC de anticorpos monoclonais terapêuticos recombinantes",
      scope: "Monômero/HMWP de mAb; Procedure A (HPLC) e Procedure B (UHPLC); vigente 2027-01-01",
      status: "rascunho de conteúdo",
      evidence: "L1: Ph. Eur. 13.1 Capítulo geral 2.5.43",
      note: "As referências são apenas direções de seleção, não peças de farmacopeia; SEC não é declarado equivalente USP L.",
    },
  },
  ar: {
    "EPA-533": {
      name: "EPA Method 533",
      scope: "مياه الشرب، 47 مادة PFAS، استخلاص SPE بالتبادل الأنيوني",
      status: "منشور",
      evidence: "طريقة L1/L2",
      note: "روابط الاختيار لخطوات تجهيز العينة وSPE وLC والكشف مدرجة أدناه.",
    },
    "EPA-537.1": {
      name: "EPA Method 537.1 v2.0",
      scope: "مياه الشرب، SDVB SPE",
      status: "منشور",
      evidence: "طريقة L1/L2",
      note: "روابط الاختيار مدرجة أدناه؛ أكّد كل رقم قطعة لطريقتك قبل الطلب.",
    },
    "EN-17892": {
      name: "EN 17892:2024 Part A/B",
      scope: "مياه الشرب في الاتحاد الأوروبي، LC-MS/MS",
      status: "منشور",
      evidence: "طريقة L1/L2",
      note: "لا توجد بعد روابط اختيار لكل رقم قطعة لهذه الطريقة. استفسر عن مطابقة موثّقة.",
    },
    "ANVISA-IN411-2025": {
      name: "IN ANVISA 411/2025 + دستور الأدوية البرازيلي، الطبعة الثامنة",
      scope: "بقايا المبيدات في المواد النباتية، ملحق 245 بندًا، QuEChERS LC/GC-MS/MS",
      status: "المحتوى مدقق",
      evidence: "بند L1 / إحالة L2 / ممارسة L3",
      note: "الخطوط مرشّحات كتالوج واتجاهات اختيار فقط؛ لم تُحصَّل معايير دستور الأدوية ولا يُدَّعى أن أي رقم قطعة محدد بالطريقة.",
    },

    "USP-621-2026": {
      name: "USP <621> الكروماتوغرافيا — معامل الذيل وحساسية النظام",
      scope: "إعادة التحقق من صلاحية النظام بعد تغيير العمود/نقل الطريقة؛ الشوائب العضوية والتقدير؛ يسري 2026-06-01",
      status: "مسودة محتوى",
      evidence: "L1: USP <621> Revision Bulletin",
      note: "أرقام القطع اتجاهات اختيار فقط وليست قطعًا محددة من USP؛ أكّد صلاحية النظام بطريقتك.",
    },
    "CHP-0512-SPP-2025": {
      name: "ChP 2025 الفصل العام 0512 — استبدال TPP بـ SPP وتعديل المعالم",
      scope: "نقل طريقة HPLC: SPP بدل TPP؛ N و(tR/Wh/2)² ضمن −25%~+50%؛ يسري 2025-10-01",
      status: "مسودة محتوى",
      evidence: "L1: ChP 2025 الفصل العام 0512",
      note: "أرقام القطع اتجاهات اختيار فقط؛ قد لا تنطبق صيغة حجم الحقن على استبدال SPP لـ TPP — تحقق من نص 0512.",
    },
    "EP-2.5.43-SEC-2027": {
      name: "Ph. Eur. 2.5.43 — كروماتوغرافيا الاستبعاد الحجمي للأجسام المضادة وحيدة النسيلة العلاجية المؤتلفة",
      scope: "مونومر/HMWP للأجسام المضادة؛ Procedure A (HPLC) وProcedure B (UHPLC)؛ يسري 2027-01-01",
      status: "مسودة محتوى",
      evidence: "L1: Ph. Eur. 13.1 الفصل العام 2.5.43",
      note: "أرقام القطع اتجاهات اختيار فقط وليست قطعًا من دستور الأدوية؛ لا يُدَّعى تكافؤ SEC مع USP L.",
    },
  },
};

export function methodIntro(language: string): MethodIntroCopy {
  const l = (language || "en").slice(0, 2) as MethodLanguage;
  return METHOD_INTRO_BY_LANG[l] ?? METHOD_INTRO;
}

export function methodCopy(id: string, language: string): MethodSummary {
  const l = (language || "en").slice(0, 2) as MethodLanguage;
  const t = METHOD_SUMMARY_BY_LANG[l]?.[id];
  const s = METHOD_COPY[id];
  if (!t || !s) return s;
  return { ...s, ...t };
}
