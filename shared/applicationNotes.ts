import type { SeoLanguage } from "./static-seo";
import { APPLICATION_NOTE_BODIES } from "./applicationNoteBodies";

/**
 * Application notes published on the ROWELL site.
 *
 * Each note reuses the audited one-page PDF and its audited HTML summary
 * byte-for-byte (see client/public/downloads and client/public/application-notes).
 * The summary body stays in English; only the page furniture is translated.
 *
 * `published` is the publication switch. Both notes were approved for release
 * under the 2026-12-17 full authorisation from the user.
 */
export interface ApplicationNote {
  /** URL slug: /applications/notes/:id */
  id: string;
  title: string;
  hook: string;
  /** Standards / regulations cited in the note (plain text). */
  standards: string[];
  /** Product-line numbers covered, e.g. "04" for LINE 04 Filtration Products. */
  lines: string[];
  fileName: string;
  /** Site-relative PDF path under /downloads. */
  url: string;
  /** Audited HTML summary stored under client/public/application-notes. */
  summaryPath: string;
  sizeLabel: string;
  pages: number;
  published: boolean;
}

export const APPLICATION_NOTES: ApplicationNote[] = [
  {
    id: "pfas-drinking-water",
    title: "PFAS in EU Drinking Water",
    hook: "EU drinking water: 0.10 µg/L Sum of PFAS and 0.50 µg/L PFAS Total — in force since 12 Jan 2026. A 9-line consumables selection map for EN 17892:2024 and equivalent LC-MS/MS workflows.",
    standards: [
      "Directive (EU) 2020/2184 Art.25",
      "EN 17892:2024",
      "EPA 533",
      "EPA 537.1 v2.0",
    ],
    lines: ["04", "05", "06", "08", "09", "10", "12", "13", "14"],
    fileName: "rowell-application-pfas-drinking-water.pdf",
    url: "/downloads/rowell-application-pfas-drinking-water.pdf",
    summaryPath: "/application-notes/pfas-drinking-water.html",
    sizeLabel: "361 KB · 3 pages",
    pages: 3,
    published: true,
  },
  {
    id: "brazil-herbal-pesticides",
    title: "Pesticide Residues in Herbal Raw Materials (Brazil)",
    hook: "Brazil: 245 pesticides must be tested in herbal raw materials — align residue lists to the current IN 411/2025 Annex. A 13-line consumables selection map for pharmacopoeial pesticide-residue workflows.",
    standards: [
      "Anvisa IN 411/2025 Art.12",
      "Farmacopeia Brasileira 8th ed. (RDC 1.026/2026)",
      "RDC 105/2016 (legacy until 22 Dec 2026)",
      "RDC 511/2021",
    ],
    lines: ["01", "02", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14"],
    fileName: "rowell-application-herbal-pesticides-brazil.pdf",
    url: "/downloads/rowell-application-herbal-pesticides-brazil.pdf",
    summaryPath: "/application-notes/brazil-herbal-pesticides.html",
    sizeLabel: "344 KB · 3 pages",
    pages: 3,
    published: true,
  },
  {
    id: "pharmacopoeia-update-column-transfer",
    title: "Pharmacopoeia Update — Column Transfer under USP <621> & ChP 0512",
    hook: "USP <621> tailing factor 0.8–1.8 is effective since 1 Jun 2026; ChP 2025 General Chapter 0512 opens SPP-for-TPP substitution. A column-change checklist for system suitability re-verification.",
    standards: [
      "USP <621> (effective 2026-06-01)",
      "ChP 2025 General Chapter 0512 (effective 2025-10-01)",
    ],
    lines: ["06", "08"],
    fileName: "rowell-application-pharmacopoeia-update-column-transfer.pdf",
    url: "/downloads/rowell-application-pharmacopoeia-update-column-transfer.pdf",
    summaryPath: "/application-notes/pharmacopoeia-update-column-transfer.html",
    sizeLabel: "220 KB · 1 page",
    pages: 1,
    published: true,
  },
  {
    id: "biopharma-sec-mab-2027",
    title: "Biopharma SEC — Ph. Eur. 2.5.43 Monoclonal Antibody SEC (2027 Readiness)",
    hook: "Ph. Eur. 2.5.43 (size-exclusion chromatography of recombinant monoclonal antibodies) takes effect on 1 Jan 2027. A SEC column and system-suitability checklist for 2027 readiness.",
    standards: [
      "Ph. Eur. 13.1 General Chapter 2.5.43 (effective 2027-01-01)",
      "Ph. Eur. Procedure A (HPLC) / Procedure B (UHPLC)",
    ],
    lines: ["06", "08"],
    fileName: "rowell-application-biopharma-sec-mab-2027.pdf",
    url: "/downloads/rowell-application-biopharma-sec-mab-2027.pdf",
    summaryPath: "/application-notes/biopharma-sec-mab-2027.html",
    sizeLabel: "135 KB · 1 page",
    pages: 1,
    published: true,
  },
  {
    id: "pfas-us-epa-533-5371-selection-map",
    title: "EPA 533 and 537.1 for PFAS in US Drinking Water: Compliance Map and Consumable Selection",
    hook: "US drinking-water PFAS compliance under EPA 533 / 537.1 and UCMR5, with an 8-line consumable selection map from SPE to LC-MS/MS.",
    standards: [
      "EPA 533 (2019)",
      "EPA 537.1 Ver. 2.0 (2020)",
      "UCMR5 (2023-2025)",
      "PFAS NPDWR (2024; amendments proposed May 2026)",
    ],
    lines: ["04", "05", "06", "08", "09", "10", "12", "13", "14"],
    fileName: "rowell-application-pfas-us-epa-533-5371-selection-map.pdf",
    url: "/downloads/rowell-application-pfas-us-epa-533-5371-selection-map.pdf",
    summaryPath: "/application-notes/pfas-us-epa-533-5371-selection-map.html",
    sizeLabel: "119 KB · 3 pages",
    pages: 3,
    published: true,
  },
  {
    id: "quechers-pesticide-multiresidue-food",
    title: "QuEChERS Multiresidue Pesticides in Food: Consumables for GC-MS/MS and LC-MS/MS Workflows",
    hook: "EN 15662 and AOAC 2007.01 QuEChERS variants mapped to extraction salts, dSPE cleanup and GC/LC consumables for food pesticide residues.",
    standards: [
      "EN 15662",
      "AOAC Official Method 2007.01",
      "Regulation (EC) No 396/2005",
      "SANTE/11312/2021 (v2026)",
    ],
    lines: ["01", "02", "04", "05", "06", "07", "08", "09", "12", "14"],
    fileName: "rowell-application-quechers-pesticide-multiresidue-food.pdf",
    url: "/downloads/rowell-application-quechers-pesticide-multiresidue-food.pdf",
    summaryPath: "/application-notes/quechers-pesticide-multiresidue-food.html",
    sizeLabel: "118 KB · 3 pages",
    pages: 3,
    published: true,
  },
  {
    id: "usp-ep-impurity-profiling-column-transfer",
    title: "Small-Molecule Impurity Profiling Under ICH Q3A/Q3B and USP/EP: LOQ Targets and Column Transfer",
    hook: "ICH Q3A/Q3B reporting thresholds and USP <621> / Ph. Eur. 2.2.46 column-transfer checks, mapped to a consumable selection checklist.",
    standards: [
      "ICH Q3A(R2)",
      "ICH Q3B(R2)",
      "ICH Q3C",
      "ICH Q3D(R2)",
      "ICH M7(R2)",
      "USP <621>",
      "USP <467>",
      "USP <1226>",
      "Ph. Eur. 2.2.46",
    ],
    lines: ["06", "08"],
    fileName: "rowell-application-usp-ep-impurity-profiling-column-transfer.pdf",
    url: "/downloads/rowell-application-usp-ep-impurity-profiling-column-transfer.pdf",
    summaryPath: "/application-notes/usp-ep-impurity-profiling-column-transfer.html",
    sizeLabel: "118 KB · 3 pages",
    pages: 3,
    published: true,
  },
  {
    id: "mab-aggregation-sec-method-setup-usp-129",
    title: "mAb Aggregation by SEC: A USP <129>-Based Method Setup and Troubleshooting Guide",
    hook: "USP <129>-based SEC method setup for monoclonal-antibody aggregation, with column class, system-suitability and troubleshooting guidance.",
    standards: [
      "USP <129> (PF 49(3) revision)",
      "USP <1226>",
      "ICH Q6B",
      "ICH Q5C",
    ],
    lines: ["04", "06", "08"],
    fileName: "rowell-application-mab-aggregation-sec-method-setup-usp-129.pdf",
    url: "/downloads/rowell-application-mab-aggregation-sec-method-setup-usp-129.pdf",
    summaryPath: "/application-notes/mab-aggregation-sec-method-setup-usp-129.html",
    sizeLabel: "118 KB · 3 pages",
    pages: 3,
    published: true,
  },
  {
    id: "water-pah-phthalates-nitrosamines-gc-lc-ms",
    title: "PAHs, Phthalates and Nitrosamines in Water: Consumables for GC-MS and LC-MS Workflows",
    hook: "EPA and EU drinking-water workflows for PAHs, phthalates and nitrosamines, with SPE, GC/LC column and low-background consumable selection.",
    standards: [
      "Directive (EU) 2020/2184",
      "EPA 550.1",
      "EPA 525.2",
      "EPA 606",
      "EPA 8061A",
      "EPA 8270E",
      "EPA 521",
    ],
    lines: ["01", "04", "05", "06", "08", "14"],
    fileName: "rowell-application-water-pah-phthalates-nitrosamines-gc-lc-ms.pdf",
    url: "/downloads/rowell-application-water-pah-phthalates-nitrosamines-gc-lc-ms.pdf",
    summaryPath: "/application-notes/water-pah-phthalates-nitrosamines-gc-lc-ms.html",
    sizeLabel: "118 KB · 3 pages",
    pages: 3,
    published: true,
  },
  {
    id: "cannabis-botanical-potency-terpenes",
    title: "Cannabis and Botanical Potency: HPLC Cannabinoid and GC Terpene Workflows",
    hook: "Cannabinoid potency by HPLC and terpene profiling by GC, mapped to extraction, column and consumable selection for botanical testing labs.",
    standards: [
      "AOAC Official Method 2018.11",
      "USP HMC Cannabis Species Inflorescence monograph (2025)",
      "ANVISA RDC 327/2019, RDC 660/2022",
      "ISO/IEC 17025",
    ],
    lines: ["01", "04", "05", "06", "08", "12", "14"],
    fileName: "rowell-application-cannabis-botanical-potency-terpenes.pdf",
    url: "/downloads/rowell-application-cannabis-botanical-potency-terpenes.pdf",
    summaryPath: "/application-notes/cannabis-botanical-potency-terpenes.html",
    sizeLabel: "118 KB · 3 pages",
    pages: 3,
    published: true,
  },
];

export function publishedApplicationNotes(): ApplicationNote[] {
  return APPLICATION_NOTES.filter((note) => note.published);
}

export function getPublishedApplicationNote(id: string | null | undefined): ApplicationNote | null {
  const key = (id ?? "").trim();
  if (!key) return null;
  return APPLICATION_NOTES.find((note) => note.id === key && note.published) ?? null;
}

/** Notes whose covered lines intersect the given line numbers. */
export function applicationNotesForLines(lines: string[]): ApplicationNote[] {
  const wanted = new Set(lines.map((line) => line.trim().toUpperCase()));
  if (wanted.size === 0) return [];
  return publishedApplicationNotes().filter((note) => note.lines.some((line) => wanted.has(line.toUpperCase())));
}

export interface ApplicationNotesChrome {
  hubTitle: string;
  hubIntro: string;
  viewSummary: string;
  downloadPdf: string;
  standardsLabel: string;
  linesLabel: string;
  emptyNote: string;
  backToApplications: string;
  backToNotes: string;
  detailStandardsTitle: string;
  detailSummaryTitle: string;
  summaryLanguagesTitle: string;
  detailDownloadTitle: string;
  detailDownloadNote: string;
  detailInquiryCta: string;
  detailInquiryHint: string;
  detailEnglishNote: string;
  detailBoundary: string;
  notFoundTitle: string;
  notFoundBody: string;
  homeTitle: string;
  homeIntro: string;
  homeViewAll: string;
  metaDescriptionSuffix: string;
}

export const APPLICATION_NOTES_CHROME: Record<SeoLanguage, ApplicationNotesChrome> = {
  en: {
    hubTitle: "Application notes",
    hubIntro: "Method-and-regulation notes that map a published requirement to the consumable lines used to meet it. Each note is a short English summary with a downloadable PDF.",
    viewSummary: "Read the summary",
    downloadPdf: "Download PDF",
    standardsLabel: "Standards & regulations",
    linesLabel: "Product lines covered",
    emptyNote: "More application notes are being prepared.",
    backToApplications: "All applications",
    backToNotes: "Application notes",
    detailStandardsTitle: "Standards and clauses referenced",
    detailSummaryTitle: "Summary",
    summaryLanguagesTitle: "Read the summary in other languages",
    detailDownloadTitle: "Full selection map (PDF)",
    detailDownloadNote: "Part numbers are selection references, not a quotation. Price, stock, lead time and MOQ are confirmed per inquiry.",
    detailInquiryCta: "Request a quote for this selection map",
    detailInquiryHint: "Send us the standard, workflow or part numbers from this note and we will confirm availability, lead time and pricing per inquiry.",
    detailEnglishNote: "The summary and PDF are published in English. The page interface follows your selected language.",
    detailBoundary: "This note summarizes publicly available regulatory and method sources for selection guidance. The official published text prevails, and ROWELL is not an authorized distributor or official agent of any brand.",
    notFoundTitle: "Application note not found",
    notFoundBody: "This application note is not published. Browse the published application notes and industry applications instead.",
    homeTitle: "Application notes",
    homeIntro: "Regulation-to-consumable selection maps, each with a short summary and a PDF.",
    homeViewAll: "View all application notes",
    metaDescriptionSuffix: "Application note with standards, affected workflows and a consumables selection map.",
  },
  zh: {
    hubTitle: "应用单页",
    hubIntro: "把已发布的法规与方法要求映射到对应耗材产品线的技术单页。每篇提供英文摘要与可下载 PDF。",
    viewSummary: "查看摘要",
    downloadPdf: "下载 PDF",
    standardsLabel: "标准与法规",
    linesLabel: "覆盖产品线",
    emptyNote: "更多应用单页正在整理中。",
    backToApplications: "全部应用",
    backToNotes: "应用单页",
    detailStandardsTitle: "引用的标准与条款",
    detailSummaryTitle: "摘要",
    summaryLanguagesTitle: "阅读其他语言摘要",
    detailDownloadTitle: "完整选型地图（PDF）",
    detailDownloadNote: "货号仅作选型参考，不构成报价。价格、库存、交期与起订量按每次询价确认。",
    detailInquiryCta: "按此选型地图询价",
    detailInquiryHint: "把本单页中的标准、方法或货号发给我们，我们按每次询价确认库存、交期与价格。",
    detailEnglishNote: "摘要与 PDF 以英文发布；页面界面跟随你选择的语言。",
    detailBoundary: "本单页汇总公开的法规与方法资料，用于选型参考；以官方正式文本为准。ROWELL 并非任何品牌的授权经销商或官方代理。",
    notFoundTitle: "未找到该应用单页",
    notFoundBody: "该应用单页尚未发布。请浏览已发布的应用单页与行业应用。",
    homeTitle: "应用单页",
    homeIntro: "从法规要求到耗材选型的映射，每篇附简短摘要与 PDF。",
    homeViewAll: "查看全部应用单页",
    metaDescriptionSuffix: "应用单页：相关标准、受影响工作流与耗材选型地图。",
  },
  ja: {
    hubTitle: "アプリケーションノート",
    hubIntro: "公表された規制・メソッド要件を、対応する消耗品ラインに結び付ける技術ノートです。各ノートは英語の要約とダウンロード可能な PDF で構成されます。",
    viewSummary: "要約を読む",
    downloadPdf: "PDF をダウンロード",
    standardsLabel: "標準・規制",
    linesLabel: "対象製品ライン",
    emptyNote: "追加のアプリケーションノートを準備中です。",
    backToApplications: "すべてのアプリケーション",
    backToNotes: "アプリケーションノート",
    detailStandardsTitle: "参照している標準と条項",
    detailSummaryTitle: "要約",
    summaryLanguagesTitle: "他の言語の要約を読む",
    detailDownloadTitle: "選定マップ全文（PDF）",
    detailDownloadNote: "品番は選定参考であり、見積ではありません。価格、在庫、納期、MOQ はお問い合わせごとに確認します。",
    detailInquiryCta: "この選定マップについて見積を依頼",
    detailInquiryHint: "本ノートの規格・手法・品番をお送りください。在庫、納期、価格はお問い合わせごとに確認します。",
    detailEnglishNote: "要約と PDF は英語で公開されています。ページのインターフェースは選択した言語に従います。",
    detailBoundary: "本ノートは公開されている規制・メソッド資料を選定参考として要約したものです。公式な公表文が優先され、ROWELL はいかなるブランドの正規代理店・公式代理店でもありません。",
    notFoundTitle: "アプリケーションノートが見つかりません",
    notFoundBody: "このアプリケーションノートは公開されていません。公開済みのアプリケーションノートと業界別アプリケーションをご覧ください。",
    homeTitle: "アプリケーションノート",
    homeIntro: "規制から消耗品選定への対応マップ。各ノートに短い要約と PDF があります。",
    homeViewAll: "すべてのアプリケーションノートを見る",
    metaDescriptionSuffix: "標準、対象ワークフロー、消耗品選定マップをまとめたアプリケーションノート。",
  },
  ko: {
    hubTitle: "애플리케이션 노트",
    hubIntro: "공개된 규제·메서드 요구사항을 해당 소모품 라인에 연결하는 기술 노트입니다. 각 노트는 영어 요약과 다운로드 가능한 PDF로 구성됩니다.",
    viewSummary: "요약 보기",
    downloadPdf: "PDF 다운로드",
    standardsLabel: "표준 및 규정",
    linesLabel: "대상 제품 라인",
    emptyNote: "추가 애플리케이션 노트를 준비 중입니다.",
    backToApplications: "전체 애플리케이션",
    backToNotes: "애플리케이션 노트",
    detailStandardsTitle: "참조 표준 및 조항",
    detailSummaryTitle: "요약",
    summaryLanguagesTitle: "다른 언어로 요약 읽기",
    detailDownloadTitle: "전체 선택 맵(PDF)",
    detailDownloadNote: "품번은 선택 참고 자료이며 견적이 아닙니다. 가격, 재고, 납기, MOQ는 문의 시 확인합니다.",
    detailInquiryCta: "이 선택 맵으로 견적 요청",
    detailInquiryHint: "이 노트의 규격·방법·품번을 보내주시면 재고, 납기, 가격은 문의 시 확인해 드립니다.",
    detailEnglishNote: "요약과 PDF는 영어로 제공됩니다. 페이지 인터페이스는 선택한 언어를 따릅니다.",
    detailBoundary: "이 노트는 공개된 규제·메서드 자료를 선택 참고용으로 요약한 것입니다. 공식 공표문이 우선하며, ROWELL은 어떤 브랜드의 공인 대리점이나 공식 에이전트도 아닙니다.",
    notFoundTitle: "애플리케이션 노트를 찾을 수 없습니다",
    notFoundBody: "이 애플리케이션 노트는 게시되지 않았습니다. 게시된 애플리케이션 노트와 산업별 애플리케이션을 살펴보세요.",
    homeTitle: "애플리케이션 노트",
    homeIntro: "규제에서 소모품 선택으로 이어지는 매핑. 각 노트에 짧은 요약과 PDF가 있습니다.",
    homeViewAll: "모든 애플리케이션 노트 보기",
    metaDescriptionSuffix: "표준, 대상 워크플로, 소모품 선택 맵을 담은 애플리케이션 노트.",
  },
  ru: {
    hubTitle: "Прикладные заметки",
    hubIntro: "Технические заметки, связывающие опубликованные требования нормативов и методик с линейками расходных материалов. Каждая заметка содержит краткое резюме на английском и PDF.",
    viewSummary: "Читать резюме",
    downloadPdf: "Скачать PDF",
    standardsLabel: "Стандарты и нормативы",
    linesLabel: "Охваченные линейки",
    emptyNote: "Готовятся новые прикладные заметки.",
    backToApplications: "Все применения",
    backToNotes: "Прикладные заметки",
    detailStandardsTitle: "Указанные стандарты и пункты",
    detailSummaryTitle: "Резюме",
    summaryLanguagesTitle: "Резюме на других языках",
    detailDownloadTitle: "Полная карта подбора (PDF)",
    detailDownloadNote: "Номера деталей — справочные для подбора, а не коммерческое предложение. Цена, наличие, срок и MOQ подтверждаются по запросу.",
    detailInquiryCta: "Запросить расчёт по этой карте подбора",
    detailInquiryHint: "Пришлите стандарт, метод или номера деталей из этой заметки — наличие, срок и цену подтвердим по запросу.",
    detailEnglishNote: "Резюме и PDF опубликованы на английском языке. Интерфейс страницы следует выбранному языку.",
    detailBoundary: "Заметка обобщает публично доступные нормативные и методические источники для справки по подбору. Приоритет имеет официальный опубликованный текст; ROWELL не является авторизованным или официальным дистрибьютором каких-либо брендов.",
    notFoundTitle: "Прикладная заметка не найдена",
    notFoundBody: "Эта прикладная заметка не опубликована. Просмотрите опубликованные заметки и отраслевые применения.",
    homeTitle: "Прикладные заметки",
    homeIntro: "Карты соответствия от норматива к расходным материалам: краткое резюме и PDF в каждой заметке.",
    homeViewAll: "Все прикладные заметки",
    metaDescriptionSuffix: "Прикладная заметка: стандарты, затронутые процессы и карта подбора расходных материалов.",
  },
  es: {
    hubTitle: "Notas de aplicación",
    hubIntro: "Notas técnicas que relacionan un requisito normativo o de método publicado con las líneas de consumibles correspondientes. Cada nota incluye un resumen en inglés y un PDF descargable.",
    viewSummary: "Leer el resumen",
    downloadPdf: "Descargar PDF",
    standardsLabel: "Normas y reglamentos",
    linesLabel: "Líneas de producto cubiertas",
    emptyNote: "Se están preparando más notas de aplicación.",
    backToApplications: "Todas las aplicaciones",
    backToNotes: "Notas de aplicación",
    detailStandardsTitle: "Normas y cláusulas citadas",
    detailSummaryTitle: "Resumen",
    summaryLanguagesTitle: "Leer el resumen en otros idiomas",
    detailDownloadTitle: "Mapa de selección completo (PDF)",
    detailDownloadNote: "Los números de pieza son referencias de selección, no una cotización. Precio, existencias, plazo y MOQ se confirman por consulta.",
    detailInquiryCta: "Solicitar cotización de este mapa de selección",
    detailInquiryHint: "Envíenos la norma, el método o los números de pieza de esta nota; confirmamos disponibilidad, plazo y precio por consulta.",
    detailEnglishNote: "El resumen y el PDF se publican en inglés. La interfaz de la página sigue el idioma seleccionado.",
    detailBoundary: "Esta nota resume fuentes normativas y de método disponibles públicamente como orientación de selección. Prevalece el texto oficial publicado y ROWELL no es distribuidor autorizado ni agente oficial de ninguna marca.",
    notFoundTitle: "Nota de aplicación no encontrada",
    notFoundBody: "Esta nota de aplicación no está publicada. Consulte las notas publicadas y las aplicaciones por sector.",
    homeTitle: "Notas de aplicación",
    homeIntro: "Mapas de requisitos normativos a consumibles, con un resumen breve y un PDF.",
    homeViewAll: "Ver todas las notas de aplicación",
    metaDescriptionSuffix: "Nota de aplicación con normas, flujos afectados y mapa de selección de consumibles.",
  },
  pt: {
    hubTitle: "Notas de aplicação",
    hubIntro: "Notas técnicas que relacionam um requisito regulatório ou de método publicado às linhas de consumíveis correspondentes. Cada nota traz um resumo em inglês e um PDF para download.",
    viewSummary: "Ler o resumo",
    downloadPdf: "Baixar PDF",
    standardsLabel: "Normas e regulamentos",
    linesLabel: "Linhas de produto cobertas",
    emptyNote: "Mais notas de aplicação estão em preparação.",
    backToApplications: "Todas as aplicações",
    backToNotes: "Notas de aplicação",
    detailStandardsTitle: "Normas e cláusulas citadas",
    detailSummaryTitle: "Resumo",
    summaryLanguagesTitle: "Ler o resumo em outros idiomas",
    detailDownloadTitle: "Mapa de seleção completo (PDF)",
    detailDownloadNote: "Os números de peça são referências de seleção, não uma cotação. Preço, estoque, prazo e MOQ são confirmados por consulta.",
    detailInquiryCta: "Solicitar orçamento deste mapa de seleção",
    detailInquiryHint: "Envie a norma, o método ou os números de peça desta nota; confirmamos disponibilidade, prazo e preço por consulta.",
    detailEnglishNote: "O resumo e o PDF são publicados em inglês. A interface da página segue o idioma selecionado.",
    detailBoundary: "Esta nota resume fontes regulatórias e de método disponíveis publicamente como orientação de seleção. Prevalece o texto oficial publicado e a ROWELL não é distribuidora autorizada nem agente oficial de nenhuma marca.",
    notFoundTitle: "Nota de aplicação não encontrada",
    notFoundBody: "Esta nota de aplicação não está publicada. Consulte as notas publicadas e as aplicações por setor.",
    homeTitle: "Notas de aplicação",
    homeIntro: "Mapas de requisitos regulatórios para consumíveis, com resumo curto e PDF.",
    homeViewAll: "Ver todas as notas de aplicação",
    metaDescriptionSuffix: "Nota de aplicação com normas, fluxos afetados e mapa de seleção de consumíveis.",
  },
  ar: {
    hubTitle: "ملاحظات التطبيق",
    hubIntro: "ملاحظات فنية تربط متطلبًا تنظيميًا أو منهجيًا منشورًا بخطوط المستهلكات المقابلة. تتضمن كل ملاحظة ملخصًا بالإنجليزية وملف PDF للتنزيل.",
    viewSummary: "قراءة الملخص",
    downloadPdf: "تنزيل PDF",
    standardsLabel: "المعايير واللوائح",
    linesLabel: "خطوط المنتجات المشمولة",
    emptyNote: "يجري إعداد المزيد من ملاحظات التطبيق.",
    backToApplications: "جميع التطبيقات",
    backToNotes: "ملاحظات التطبيق",
    detailStandardsTitle: "المعايير والبنود المشار إليها",
    detailSummaryTitle: "الملخص",
    summaryLanguagesTitle: "اقرأ الملخص بلغات أخرى",
    detailDownloadTitle: "خريطة الاختيار الكاملة (PDF)",
    detailDownloadNote: "أرقام القطع مراجع للاختيار وليست عرض سعر. يُؤكد السعر والمخزون ومدة التسليم والحد الأدنى للطلب عند كل استفسار.",
    detailInquiryCta: "اطلب عرض سعر لهذه الخريطة",
    detailInquiryHint: "أرسل لنا المعيار أو الطريقة أو أرقام القطع الواردة في هذه الملاحظة، ونؤكد التوفر والمدة والسعر عند كل استفسار.",
    detailEnglishNote: "الملخص وملف PDF منشوران بالإنجليزية، وتتبع واجهة الصفحة اللغة المختارة.",
    detailBoundary: "تلخص هذه الملاحظة مصادر تنظيمية ومنهجية متاحة للعموم لأغراض الاختيار. النص الرسمي المنشور هو المرجع، وROWELL ليست موزعًا معتمدًا أو وكيلًا رسميًا لأي علامة تجارية.",
    notFoundTitle: "ملاحظة التطبيق غير موجودة",
    notFoundBody: "ملاحظة التطبيق هذه غير منشورة. تصفح ملاحظات التطبيق المنشورة وتطبيقات القطاعات.",
    homeTitle: "ملاحظات التطبيق",
    homeIntro: "خرائط من المتطلبات التنظيمية إلى المستهلكات، مع ملخص قصير وملف PDF لكل ملاحظة.",
    homeViewAll: "عرض جميع ملاحظات التطبيق",
    metaDescriptionSuffix: "ملاحظة تطبيق مع المعايير وسير العمل المتأثر وخريطة اختيار المستهلكات.",
  },
};

export function applicationNotesChrome(language?: string | null): ApplicationNotesChrome {
  const code = (language ?? "").trim().toLowerCase().split("-")[0] as SeoLanguage;
  return APPLICATION_NOTES_CHROME[code] ?? APPLICATION_NOTES_CHROME.en;
}

/**
 * Summary body of a note, ready to render in both the SSR shell and the React
 * detail page: the audited footer is dropped (the site footer already follows)
 * and the PDF link is rewritten from the sibling file name to /downloads/... so
 * it resolves from /applications/notes/<id> as well.
 */
export function applicationNoteBodyHtml(note: ApplicationNote): string {
  const raw = APPLICATION_NOTE_BODIES[note.id] ?? "";
  const withoutFooter = raw.replace(/<footer>[\s\S]*?<\/footer>\s*/i, "");
  return withoutFooter
    .split(`href="${note.fileName}"`).join(`href="${note.url}"`)
    .split(`href='${note.fileName}'`).join(`href="${note.url}"`);
}
