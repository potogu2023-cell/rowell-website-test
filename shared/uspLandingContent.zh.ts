import type { USPLandingCopy } from "./uspLandingContent";

/**
 * USP L-code landing copy in Chinese.
 *
 * Kept as a separate table rather than a field on the English profile so the
 * English source stays readable and a half-finished translation cannot leak into
 * a page: resolveUSPLanding() only reads a language whose table covers every
 * code, and the page otherwise falls back to the English document as a whole.
 *
 * The wording keeps the site's standing caveat: an L-code is a stationary-phase
 * classification, not an approval, certification or method-transfer conclusion.
 */
const METHOD_NOTICE =
  "L 编号只标识固定相分类，并不构成 USP 批准、认证，也不代表在某一具体方法中可直接替代。使用前请核对完整方法、准确货号、尺寸、操作限值以及系统适用性要求。";

export const USP_PROFILES_ZH: Record<string, USPLandingCopy> = {
  l1: {
    name: "十八烷基硅烷（C18）",
    heading: "USP L1 C18 色谱柱分类：方法评估参考",
    summary:
      "浏览已记录为 USP L1 十八烷基硅烷（C18）固定相分类的在售目录产品，并在方法评估前逐项比较具体规格。",
    overview:
      "L1 用于十八烷基硅烷（C18）固定相的分类。在审阅反相方法时，它可以帮助实验室快速起步检索目录，但该分类本身并不能确定色谱等效性。请将准确货号、柱尺寸、粒径、孔径、柱硬件以及厂家声明的操作限值与完整方法逐一对照。",
    selectionPoints: [
      "把 L1 分类当作检索目录的起点，随后核对具体固定相与产品文档。",
      "将内径、柱长、粒径与孔径与现有方法及仪器限值对齐。",
      "确认在售产品类型与准确货号：目录结果可能同时包含分析柱、保护柱或样品前处理产品。",
    ],
    faq: [
      {
        question: "USP L1 描述的是什么？",
        answer:
          "L1 是 USP 用于十八烷基硅烷（C18）的固定相分类。它是选型辅助信息，不是产品批准或方法转移的结论。",
      },
      {
        question: "任何 L1 产品都能在已验证方法中替换 C18 柱吗？",
        answer: METHOD_NOTICE,
      },
      {
        question: "找到 L1 产品后应核对哪些信息？",
        answer:
          "请核对准确货号、固定相描述、柱尺寸、粒径、孔径、柱硬件形式、操作限值，以及方法自身的系统适用性判定标准。",
      },
    ],
  },
  l7: {
    name: "辛基硅烷（C8）",
    heading: "USP L7 C8 色谱柱分类：方法评估参考",
    summary:
      "浏览已记录为 USP L7 辛基硅烷（C8）固定相分类的在售目录产品，并比较具体规格以便方法评估。",
    overview:
      "L7 用于辛基硅烷（C8）固定相的分类。对于正在评估 C8 固定相的实验室，它提供了一个明确的目录筛选入口；但最终选型仍是方法层面的判断。请核对厂家声明的具体化学性质与操作条件，不要假定所有 C8 产品表现一致。",
    selectionPoints: [
      "将文档记载的 C8 化学性质与分析目标、现有方法条件进行对照。",
      "针对所选货号，审阅柱尺寸、粒径、孔径、耐压限值与配套硬件。",
      "在改变已验证流程之前，先在预期条件下验证方法性能。",
    ],
    faq: [
      {
        question: "USP L7 描述的是什么？",
        answer:
          "L7 是 USP 用于辛基硅烷（C8）的固定相分类。它有助于缩小目录检索范围，但不为某一产品在特定方法中的使用提供认证。",
      },
      {
        question: "所有 C8 产品都可以互换吗？",
        answer:
          "不能。键合化学、柱硬件、柱尺寸、粒径与声明的操作限值都可能不同。请依据具体产品文档与方法的适用性判定标准。",
      },
      {
        question: "可以只凭 L 编号选择 L7 产品吗？",
        answer: METHOD_NOTICE,
      },
    ],
  },
  l11: {
    name: "苯基硅烷",
    heading: "USP L11 苯基柱分类：方法评估参考",
    summary:
      "浏览已记录为 USP L11 苯基硅烷固定相分类的在售目录产品，并比较具体产品信息以供分析方法审阅。",
    overview:
      "L11 用于苯基硅烷固定相的分类。当方法团队在评估苯基类选择性时，它可以支持目录检索，但各产品的化学性质与色谱行为可能存在差异。最终选择应以具体产品文档与方法证据为依据。",
    selectionPoints: [
      "在比较产品之前，先确认产品文档中标注的具体苯基化学性质。",
      "将柱尺寸、粒径、孔径与操作限值同目标仪器及方法进行对照。",
      "使用实际方法条件与预先设定的适用性标准来评估固定相的更换。",
    ],
    faq: [
      {
        question: "USP L11 描述的是什么？",
        answer:
          "L11 是 USP 用于苯基硅烷的固定相分类。它便于目录归类，但不能单独确认方法适用性。",
      },
      {
        question: "L11 分类能证明选择性等效吗？",
        answer: METHOD_NOTICE,
      },
      {
        question: "审阅苯基柱时应比较哪些内容？",
        answer:
          "请比较具体固定相描述、柱尺寸、粒径与孔径、柱硬件、操作限值、分析物与基质条件，以及系统适用性结果。",
      },
    ],
  },
  l43: {
    name: "五氟苯基（PFP）",
    heading: "USP L43 PFP 色谱柱：型号对比与询价",
    summary:
      "查找记录为 USP L43 的 PFP 色谱柱，对比不同品牌的粒径、孔径与柱尺寸，再把具体货号发给我们确认货期与价格。",
    overview:
      "L43 是 USP 用于五氟苯基（PFP）固定相的分类。本页列出记录为 L43 的目录产品，便于你在选柱时对比具体固定相、柱尺寸与操作限值，而不是假定某支 PFP 柱就能复现另一支的分离结果。最终选择需结合你的方法与仪器限值确认；确定货号后可发给我们确认货期与价格。",
    selectionPoints: [
      "用 L43 找出候选产品，再逐一确认每个货号的具体 PFP 化学性质与厂家文档。",
      "将粒径、孔径、内径、柱长与声明的操作限值同现有方法对照。",
      "把更换固定相视为方法评估工作，并在预期条件下验证系统适用性。",
    ],
    faq: [
      {
        question: "USP L43 描述的是什么？",
        answer:
          "L43 是 USP 用于五氟苯基（PFP）化学的固定相分类。它支持目录检索，不构成认证或可替代性声明。",
      },
      {
        question: "PFP 产品可以不经方法工作直接替换 C18 产品吗？",
        answer:
          "不能。更换固定相会改变保留与选择性。请在实际方法条件与可接受标准下评估具体产品。",
      },
      {
        question: "为什么使用 L43 页面？",
        answer:
          "该页面提供了直达已记录为 L43 的在售目录产品的入口，并引导用户在询价或开始方法工作之前比较具体产品规格。",
      },
    ],
  },
  l60: {
    name: "HILIC",
    heading: "USP L60 HILIC 柱分类：方法评估参考",
    summary:
      "浏览已记录为 USP L60 HILIC 固定相分类的在售目录产品，并核对具体产品文档，用于极性分析物的方法审阅。",
    overview:
      "L60 用于 HILIC 固定相的分类。当方法需要极性分析物的保留行为时，它可以作为目录筛选条件；但不同 HILIC 产品的固定相化学与声明的操作条件各不相同。最终选择应基于所选货号与完整方法。",
    selectionPoints: [
      "在确定流动相条件之前，先审阅具体固定相与厂家使用指引。",
      "将柱尺寸、粒径、孔径与仪器耐压限值同预期方法规模对照。",
      "确认所选产品与流程所需的平衡、样品溶剂及系统适用性要求。",
    ],
    faq: [
      {
        question: "USP L60 描述的是什么？",
        answer:
          "L60 是 USP 用于 HILIC 的固定相分类。它属于信息与检索辅助，不构成方法批准或等效性声明。",
      },
      {
        question: "所有 L60 产品都使用相同的方法条件吗？",
        answer:
          "不是。固定相化学与厂家声明的条件因产品而异。在选择溶剂、添加剂或操作参数之前，请核对准确货号。",
      },
      {
        question: "L60 分类能确认方法转移吗？",
        answer: METHOD_NOTICE,
      },
    ],
  },
};
