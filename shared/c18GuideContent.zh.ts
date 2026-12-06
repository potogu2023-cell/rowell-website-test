import type { C18GuideCopy } from "./c18GuideContent";

export const C18_GUIDE_ZH: C18GuideCopy = {
  title: "C18 SPE 小柱选择：填料量与储液体积 | ROWELL",
  description:
    "一份实用的 C18 SPE 方法开发指南，覆盖填料量、储液体积、上样、淋洗、洗脱与验证边界。",
  h1: "C18 SPE 小柱选择：填料量与储液体积",
  eyebrow: "技术指南",
  lede: "一份用于比较填料量、储液体积、上样、淋洗、洗脱与验证边界的实用方法开发框架。",
  byline:
    "由 ROWELL 技术编辑部编写。本指南属通用选型信息，不能替代厂家文档或实验室验证。",
  breadcrumb: {
    home: "首页",
    resources: "技术资源",
    current: "C18 SPE 小柱选择",
  },
  sections: [
    {
      heading: "从方法问题开始",
      paragraphs: [
        "在选择小柱配置之前，先明确目标分析物组、样品基质、上样目标与净化要求。目录中的尺寸只是方法开发的起点，不构成结果保证的证据。",
      ],
    },
    {
      heading: "填料量与储液体积",
      paragraphs: [
        "当方法可能受吸附剂容量或基质上样量限制时，填料量是应当评估的变量之一。储液体积影响操作方式与上样流程。尺寸与方法性能之间的关系，必须结合所选产品、代表性样品和既定溶剂体系来核实。",
        "更大规格并不自动等于更好规格。它会改变溶剂用量、蒸发工作量、样品处理方式，以及实验室控制上样与洗脱的实际做法。这些取舍应在筛选阶段记录，而不是仅凭规格推断性能。",
      ],
    },
    {
      heading: "已记录系列的参考",
      paragraphs: [
        "以下 ROWELL 矩阵页面汇总了目录中已收录的规格变体。在方法中使用任何记录之前，请先核对确切货号与厂家文档。",
      ],
      links: [
        { href: "/products/matrix/hypersep-c18", label: "HyperSep C18 已记录矩阵" },
        { href: "/products/matrix/bond-elut-c18", label: "Bond Elut C18 已记录矩阵" },
        { href: "/products/matrix/bakerbond-c18", label: "BAKERBOND C18 已记录矩阵" },
      ],
    },
    {
      heading: "实用核查清单",
      steps: [
        "确认确切货号、记录的尺寸、吸附剂描述与厂家说明。",
        "在比较不同配置之前，先定义活化、上样、淋洗与洗脱步骤。",
        "使用与目标方法相同的材料和处理路径，检查空白与背景信号。",
        "用代表性样品评估穿透、回收率、重复性与基质效应。",
        "记录所选配置，以及支持最终方法选择的证据。",
      ],
    },
    {
      heading: "技术询价",
      paragraphs: [
        "如需技术性产品询价，请提供确切货号、样品基质、目标分析物组与预期流程，以便准确核对目录记录。",
      ],
      cta: { href: "/contact", label: "联系 ROWELL" },
    },
  ],
};
