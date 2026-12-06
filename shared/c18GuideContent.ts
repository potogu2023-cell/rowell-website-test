import { C18_GUIDE_EN } from "./c18GuideContent.en";
import { C18_GUIDE_ZH } from "./c18GuideContent.zh";
import { C18_GUIDE_JA } from "./c18GuideContent.ja";
import { C18_GUIDE_KO } from "./c18GuideContent.ko";
import { C18_GUIDE_RU } from "./c18GuideContent.ru";
import { C18_GUIDE_ES } from "./c18GuideContent.es";
import { C18_GUIDE_PT } from "./c18GuideContent.pt";
import { C18_GUIDE_AR } from "./c18GuideContent.ar";

/**
 * The C18 SPE selection guide, in every language it is published in.
 *
 * This page used to be English-only with a translated title withheld on purpose:
 * a translated heading over an English body promises content the page does not
 * have. Now that the body itself is translated, the same rule applies in the
 * other direction — a language is listed here only when the whole guide exists
 * in it, so the SSR injector, the client renderer and the hreflang cluster can
 * all read one table instead of three.
 */

export const C18_GUIDE_LANGUAGES = ["en", "zh", "ja", "ko", "ru", "es", "pt", "ar"] as const;

export type C18GuideLanguage = (typeof C18_GUIDE_LANGUAGES)[number];

export interface C18GuideLink {
  href: string;
  label: string;
}

export interface C18GuideSection {
  heading: string;
  paragraphs?: string[];
  /** Ordered list: the verification checklist. */
  steps?: string[];
  /** Unordered references such as the recorded series matrices. */
  links?: C18GuideLink[];
  cta?: C18GuideLink;
}

export interface C18GuideCopy {
  /** <title>, used by SEOHead and by the SSR injector. */
  title: string;
  description: string;
  h1: string;
  /** Small uppercase label above the H1. */
  eyebrow: string;
  lede: string;
  byline: string;
  breadcrumb: { home: string; resources: string; current: string };
  sections: C18GuideSection[];
}

const BY_LANGUAGE: Record<C18GuideLanguage, C18GuideCopy> = {
  en: C18_GUIDE_EN,
  zh: C18_GUIDE_ZH,
  ja: C18_GUIDE_JA,
  ko: C18_GUIDE_KO,
  ru: C18_GUIDE_RU,
  es: C18_GUIDE_ES,
  pt: C18_GUIDE_PT,
  ar: C18_GUIDE_AR,
};

/** Resolve a requested language, falling back to English for anything unpublished. */
export function c18GuideCopy(language: string | undefined): C18GuideCopy {
  const code = (language ?? "en").split("-")[0].toLowerCase();
  return BY_LANGUAGE[code as C18GuideLanguage] ?? C18_GUIDE_EN;
}

/** The language actually served, which is English whenever the request has no translation. */
export function c18GuideLanguage(language: string | undefined): C18GuideLanguage {
  const code = (language ?? "en").split("-")[0].toLowerCase();
  return (C18_GUIDE_LANGUAGES as readonly string[]).includes(code)
    ? (code as C18GuideLanguage)
    : "en";
}

export function c18GuideLanguages(): C18GuideLanguage[] {
  return [...C18_GUIDE_LANGUAGES];
}

/** `<html lang>` / `dir` for the guide, matching the language actually served. */
export function c18GuideDirection(language: C18GuideLanguage): "ltr" | "rtl" {
  return language === "ar" ? "rtl" : "ltr";
}
