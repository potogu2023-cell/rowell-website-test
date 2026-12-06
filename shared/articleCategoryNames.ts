import type { SeoLanguage } from "./static-seo";

/**
 * Display names for the article / resource categories.
 *
 * Two tables feed this. `articles.category` is a MySQL enum with four values;
 * `resources.category` is a free-text column and holds eleven spellings of the
 * same five families ("Technical Guides", "technical-guides" and "guide" all
 * occur). The lookup normalises both to one small set of groups, so a badge
 * reads the same whatever spelling the row carries, and the resource filter
 * can group the spellings instead of listing them side by side.
 */
export const ARTICLE_CATEGORY_NAMES: Record<string, Partial<Record<SeoLanguage, string>>> = {
  "technical-guides": {
    zh: "技术指南",
    en: "Technical Guides",
    ja: "技術ガイド",
    ko: "기술 가이드",
    ru: "Технические руководства",
    es: "Guías técnicas",
    pt: "Guias técnicos",
    ar: "الأدلة الفنية",
  },
  "application-notes": {
    zh: "应用笔记",
    en: "Application Notes",
    ja: "アプリケーションノート",
    ko: "응용 노트",
    ru: "Прикладные заметки",
    es: "Notas de aplicación",
    pt: "Notas de aplicação",
    ar: "ملاحظات تطبيقية",
  },
  "industry-trends": {
    zh: "行业洞察",
    en: "Industry Insights",
    ja: "業界インサイト",
    ko: "업계 인사이트",
    ru: "Отраслевые обзоры",
    es: "Perspectivas del sector",
    pt: "Insights do setor",
    ar: "رؤى القطاع",
  },
  "literature-reviews": {
    zh: "文献综述",
    en: "Literature Reviews",
    ja: "文献レビュー",
    ko: "문헌 리뷰",
    ru: "Обзоры литературы",
    es: "Revisiones de literatura",
    pt: "Revisões de literatura",
    ar: "مراجعات الأدبيات",
  },
  "troubleshooting": {
    zh: "故障排查",
    en: "Troubleshooting",
    ja: "トラブルシューティング",
    ko: "문제 해결",
    ru: "Устранение неполадок",
    es: "Solución de problemas",
    pt: "Solução de problemas",
    ar: "استكشاف الأخطاء وإصلاحها",
  },
  "technology": {
    zh: "技术原理",
    en: "Technology",
    ja: "技術解説",
    ko: "기술 원리",
    ru: "Технологии",
    es: "Tecnología",
    pt: "Tecnologia",
    ar: "التقنية",
  },
  "regulatory": {
    zh: "法规与合规",
    en: "Regulatory",
    ja: "規制・コンプライアンス",
    ko: "규제 및 컴플라이언스",
    ru: "Нормативные требования",
    es: "Normativa",
    pt: "Regulamentação",
    ar: "اللوائح والامتثال",
  },
};

/**
 * Every spelling that occurs in the two tables, mapped to its group. A value
 * that is already a group key is not repeated here; the resolver checks the
 * canonical table first.
 */
const ARTICLE_CATEGORY_ALIASES: Record<string, string> = {
  "technical guides": "technical-guides",
  "technical guide": "technical-guides",
  "guide": "technical-guides",
  "guides": "technical-guides",
  "application notes": "application-notes",
  "application note": "application-notes",
  "application": "application-notes",
  "industry insights": "industry-trends",
  "industry insight": "industry-trends",
  "industry trend": "industry-trends",
  "literature reviews": "literature-reviews",
  "literature review": "literature-reviews",
  "troubleshooting": "troubleshooting",
  "regulatory affairs": "regulatory",
  "regulation": "regulatory",
};

/** The canonical group for a recorded value, or null when it is unknown. */
export function articleCategoryGroup(value: string | null | undefined): string | null {
  const raw = (value ?? "").replace(/\s+/g, " ").trim().toLowerCase();
  if (!raw) return null;
  if (ARTICLE_CATEGORY_NAMES[raw]) return raw;
  return ARTICLE_CATEGORY_ALIASES[raw] ?? null;
}

/** Every recorded spelling that belongs to one group, for SQL `IN` filters. */
export function articleCategoryVariants(group: string | null | undefined): string[] {
  const key = articleCategoryGroup(group);
  if (!key) return [];
  const values = new Set<string>();
  const add = (value: string) => {
    values.add(value);
    values.add(value.replace(/\b\w/g, (c) => c.toUpperCase()));
  };
  add(key);
  for (const [alias, target] of Object.entries(ARTICLE_CATEGORY_ALIASES)) {
    if (target === key) add(alias);
  }
  return Array.from(values);
}

function languageKey(language: string | null | undefined): string {
  return (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
}

/**
 * Resolves a recorded category for display. An unknown value is shown as
 * recorded, same fallback rule as the other name tables.
 */
export function articleCategoryName(
  value: string | null | undefined,
  language: string | null | undefined,
): string {
  const raw = (value ?? "").replace(/\s+/g, " ").trim();
  if (!raw) return "";
  const group = articleCategoryGroup(raw);
  if (!group) return raw;
  const entry = ARTICLE_CATEGORY_NAMES[group];
  return entry[languageKey(language) as SeoLanguage] || entry.en || raw;
}
