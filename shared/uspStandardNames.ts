import type { SeoLanguage } from "./static-seo";

/**
 * Localised display names for the USP L-code classifications.
 *
 * The name is recorded catalogue data (usp_standards.name) and stays the
 * fallback: this table only renames a code the record already has, it never
 * adds a classification the catalogue does not carry. Symbols - C18, C8, PFP,
 * NH2, HILIC - are kept verbatim in every language, because a reader looking
 * for a C18 column searches for "C18", not for a translated paraphrase.
 */
export const USP_STANDARD_NAMES: Record<string, Partial<Record<SeoLanguage, string>>> = {
  L1: {
    en: "Octadecylsilane (C18)",
    zh: "十八烷基硅烷 (C18)",
    ja: "オクタデシルシラン (C18)",
    ko: "옥타데실실란 (C18)",
    ru: "Октадецилсилан (C18)",
    es: "Octadecilsilano (C18)",
    pt: "Octadecilsilano (C18)",
    ar: "أوكتاديسيل سيلان (C18)",
  },
  L3: {
    en: "Porous silica",
    zh: "多孔硅胶",
    ja: "多孔性シリカ",
    ko: "다공성 실리카",
    ru: "Пористый силикагель",
    es: "Sílice porosa",
    pt: "Sílica porosa",
    ar: "سيليكا مسامية",
  },
  L7: {
    en: "Octylsilane (C8)",
    zh: "辛基硅烷 (C8)",
    ja: "オクチルシラン (C8)",
    ko: "옥틸실란 (C8)",
    ru: "Октилсилан (C8)",
    es: "Octilsilano (C8)",
    pt: "Octilsilano (C8)",
    ar: "أوكتيل سيلان (C8)",
  },
  L8: {
    en: "Amino (NH2)",
    zh: "氨基 (NH2)",
    ja: "アミノ (NH2)",
    ko: "아미노 (NH2)",
    ru: "Амино (NH2)",
    es: "Amino (NH2)",
    pt: "Amino (NH2)",
    ar: "أمينو (NH2)",
  },
  L10: {
    en: "Nitrile",
    zh: "氰基",
    ja: "ニトリル",
    ko: "니트릴",
    ru: "Нитрил",
    es: "Nitrilo",
    pt: "Nitrila",
    ar: "نيتريل",
  },
  L11: {
    en: "Phenylsilane",
    zh: "苯基硅烷",
    ja: "フェニルシラン",
    ko: "페닐실란",
    ru: "Фенилсилан",
    es: "Fenilsilano",
    pt: "Fenilsilano",
    ar: "فينيل سيلان",
  },
  L20: {
    en: "Diol",
    zh: "二醇基",
    ja: "ジオール",
    ko: "디올",
    ru: "Диол",
    es: "Diol",
    pt: "Diol",
    ar: "ديول",
  },
  L26: {
    en: "Butyl (C4)",
    zh: "丁基 (C4)",
    ja: "ブチル (C4)",
    ko: "부틸 (C4)",
    ru: "Бутил (C4)",
    es: "Butilo (C4)",
    pt: "Butila (C4)",
    ar: "بوتيل (C4)",
  },
  L43: {
    en: "Pentafluorophenyl (PFP)",
    zh: "五氟苯基 (PFP)",
    ja: "ペンタフルオロフェニル (PFP)",
    ko: "펜타플루오로페닐 (PFP)",
    ru: "Пентафторфенил (PFP)",
    es: "Pentafluorofenilo (PFP)",
    pt: "Pentafluorofenila (PFP)",
    ar: "خماسي فلورو فينيل (PFP)",
  },
  L60: {
    en: "HILIC",
    zh: "亲水相互作用 (HILIC)",
    ja: "親水相互作用 (HILIC)",
    ko: "친수성 상호작용 (HILIC)",
    ru: "Гидрофильное взаимодействие (HILIC)",
    es: "Interacción hidrofílica (HILIC)",
    pt: "Interação hidrofílica (HILIC)",
    ar: "تفاعل محب للماء (HILIC)",
  },
  L62: {
    en: "C30",
    zh: "三十烷基 (C30)",
    ja: "トリアコンチル (C30)",
    ko: "트리아콘틸 (C30)",
    ru: "Триаконтил (C30)",
    es: "Triacontilo (C30)",
    pt: "Triacontila (C30)",
    ar: "تراياكونتيل (C30)",
  },
};

/**
 * Picks the name for one code. `recorded` is the value from the catalogue and
 * is what a caller gets for an unknown code or an untranslated language, so the
 * page never invents a classification it has no record for.
 */
export function uspStandardName(
  code: string,
  language: string | null | undefined,
  recorded: string,
): string {
  const key = (language ?? "en").trim().toLowerCase().split(/[-_]/)[0];
  const entry = USP_STANDARD_NAMES[code.trim().toUpperCase()];
  return entry?.[key as SeoLanguage] ?? recorded;
}
