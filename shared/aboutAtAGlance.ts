/**
 * Localised About-page "at a glance" facts shared by the SSR injector
 * (server/_core/vite.ts) and the browser page (client/src/pages/About.tsx).
 * Rows are [label, value]; values that are proper nouns (legal entity, contact,
 * founded year, numbers) stay as recorded. Closing statement follows the
 * served language.
 */
import type { SeoLanguage } from "./static-seo";

export interface AtAGlanceCopy {
  title: string;
  rows: ReadonlyArray<readonly [string, string]>;
  closing: string;
}

const VALUES: ReadonlyArray<string> = [
  "Shanghai Luweimei E-commerce Co., Ltd.",
  "2020",
  "Over 10 years in HPLC",
  "11+ chromatography brands",
  "350+ resources",
  "Multi-brand catalog with part-number cross-reference; product status, specifications and suitability are confirmed for each inquiry",
  "sofia@rowellhplc.com / +86 21 5785 2663 / Shanghai, China",
];

const LABELS: Record<SeoLanguage, string[]> = {
  en: ["Legal entity", "Founded", "Team experience", "Multi-brand catalog", "Technical resources", "Service model", "Contact"],
  zh: ["法律主体", "成立年份", "团队经验", "多品牌目录", "技术资源", "服务模式", "联系方式"],
  ja: ["法人", "設立", "チーム経験", "マルチブランドカタログ", "技術リソース", "サービスモデル", "連絡先"],
  ko: ["법인", "설립", "팀 경력", "멀티브랜드 카탈로그", "기술 자료", "서비스 모델", "연락처"],
  ru: ["Юридическое лицо", "Основана", "Опыт команды", "Мультибрендовый каталог", "Технические материалы", "Модель работы", "Контакт"],
  es: ["Entidad legal", "Fundación", "Experiencia del equipo", "Catálogo multimarca", "Recursos técnicos", "Modelo de servicio", "Contacto"],
  pt: ["Entidade legal", "Fundação", "Experiência da equipe", "Catálogo multimarcas", "Recursos técnicos", "Modelo de serviço", "Contato"],
  ar: ["الكيان القانوني", "سنة التأسيس", "خبرة الفريق", "كتالوج متعدد العلامات", "الموارد الفنية", "نموذج الخدمة", "التواصل"],
};

const TITLES: Record<SeoLanguage, string> = {
  en: "ROWELL at a glance",
  zh: "ROWELL 一览",
  ja: "ROWELL 概要",
  ko: "ROWELL 개요",
  ru: "ROWELL вкратце",
  es: "ROWELL en breve",
  pt: "ROWELL em resumo",
  ar: "ROWELL في لمحة",
};

const CLOSING: Record<SeoLanguage, string> = {
  en: "We are not authorized distributors or official agents of the brands listed. Product status, specifications and suitability are confirmed for each inquiry.",
  zh: "我们不是所列品牌的授权经销商或官方代理。产品状态、规格与适用性按每次询价确认。",
  ja: "当社は記載ブランドの正規代理店・公式代理店ではありません。製品の状態、仕様、適合性は問い合わせごとに確認します。",
  ko: "우리는 기재된 브랜드의 공인 대리점이나 공식 에이전트가 아닙니다. 제품 상태, 사양, 적합성은 문의 시 확인합니다.",
  ru: "Мы не являемся авторизованными дистрибьюторами или официальными агентами перечисленных марок. Статус, характеристики и пригодность продуктов подтверждаются по каждому запросу.",
  es: "No somos distribuidores autorizados ni agentes oficiales de las marcas indicadas. El estado, las especificaciones y la idoneidad de los productos se confirman en cada consulta.",
  pt: "Não somos distribuidores autorizados nem agentes oficiais das marcas listadas. O estado, as especificações e a adequação dos produtos são confirmados a cada consulta.",
  ar: "لسنا موزعين معتمدين أو وكلاء رسميين للعلامات المذكورة. تُؤكَّد حالة المنتج ومواصفاته وملاءمته عند كل استفسار.",
};

const LANGS: SeoLanguage[] = ["en", "zh", "ja", "ko", "ru", "es", "pt", "ar"];

function build(): Record<SeoLanguage, AtAGlanceCopy> {
  const out = {} as Record<SeoLanguage, AtAGlanceCopy>;
  for (const l of LANGS) {
    out[l] = {
      title: TITLES[l],
      rows: LABELS[l].map((label, i) => [label, VALUES[i]] as const),
      closing: CLOSING[l],
    };
  }
  return out;
}

export const ABOUT_AT_A_GLANCE: Record<SeoLanguage, AtAGlanceCopy> = build();
