/**
 * Structured 8-language summary HTML paths for the published application notes.
 * Generated from the hreflang clusters in client/public/application-notes/*.html
 * (see 官网增长/data-fix/gen_note_summaries.py). Both the sitemap and the note
 * detail page read this table, so alternates never drift from the real files.
 */
export const NOTE_SUMMARY_LANGUAGES = ['en', 'zh', 'ja', 'ko', 'ru', 'es', 'pt', 'ar'] as const;
export type NoteSummaryLanguage = (typeof NOTE_SUMMARY_LANGUAGES)[number];

export interface NoteSummaryPaths {
  noteId: string;
  /** English canonical summary page. */
  en: string;
  /** All 8 published summary pages, keyed by language. */
  byLanguage: Record<NoteSummaryLanguage, string>;
}

export const APPLICATION_NOTE_SUMMARIES: NoteSummaryPaths[] = [
  {
    noteId: 'pfas-drinking-water',
    en: '/application-notes/pfas-drinking-water.html',
    byLanguage: {
      en: '/application-notes/pfas-drinking-water.html',
      zh: '/application-notes/rowell-application-pfas-drinking-water.zh.html',
      ja: '/application-notes/rowell-application-pfas-drinking-water.ja.html',
      ko: '/application-notes/rowell-application-pfas-drinking-water.ko.html',
      ru: '/application-notes/rowell-application-pfas-drinking-water.ru.html',
      es: '/application-notes/rowell-application-pfas-drinking-water.es.html',
      pt: '/application-notes/rowell-application-pfas-drinking-water.pt.html',
      ar: '/application-notes/rowell-application-pfas-drinking-water.ar.html',
    },
  },
  {
    noteId: 'brazil-herbal-pesticides',
    en: '/application-notes/brazil-herbal-pesticides.html',
    byLanguage: {
      en: '/application-notes/brazil-herbal-pesticides.html',
      zh: '/application-notes/rowell-application-herbal-pesticides-brazil.zh.html',
      ja: '/application-notes/rowell-application-herbal-pesticides-brazil.ja.html',
      ko: '/application-notes/rowell-application-herbal-pesticides-brazil.ko.html',
      ru: '/application-notes/rowell-application-herbal-pesticides-brazil.ru.html',
      es: '/application-notes/rowell-application-herbal-pesticides-brazil.es.html',
      pt: '/application-notes/rowell-application-herbal-pesticides-brazil.pt.html',
      ar: '/application-notes/rowell-application-herbal-pesticides-brazil.ar.html',
    },
  },
  {
    noteId: 'pharmacopoeia-update-column-transfer',
    en: '/application-notes/pharmacopoeia-update-column-transfer.html',
    byLanguage: {
      en: '/application-notes/pharmacopoeia-update-column-transfer.html',
      zh: '/application-notes/rowell-application-pharmacopoeia-update-column-transfer.zh.html',
      ja: '/application-notes/rowell-application-pharmacopoeia-update-column-transfer.ja.html',
      ko: '/application-notes/rowell-application-pharmacopoeia-update-column-transfer.ko.html',
      ru: '/application-notes/rowell-application-pharmacopoeia-update-column-transfer.ru.html',
      es: '/application-notes/rowell-application-pharmacopoeia-update-column-transfer.es.html',
      pt: '/application-notes/rowell-application-pharmacopoeia-update-column-transfer.pt.html',
      ar: '/application-notes/rowell-application-pharmacopoeia-update-column-transfer.ar.html',
    },
  },
  {
    noteId: 'biopharma-sec-mab-2027',
    en: '/application-notes/biopharma-sec-mab-2027.html',
    byLanguage: {
      en: '/application-notes/biopharma-sec-mab-2027.html',
      zh: '/application-notes/rowell-application-biopharma-sec-mab-2027.zh.html',
      ja: '/application-notes/rowell-application-biopharma-sec-mab-2027.ja.html',
      ko: '/application-notes/rowell-application-biopharma-sec-mab-2027.ko.html',
      ru: '/application-notes/rowell-application-biopharma-sec-mab-2027.ru.html',
      es: '/application-notes/rowell-application-biopharma-sec-mab-2027.es.html',
      pt: '/application-notes/rowell-application-biopharma-sec-mab-2027.pt.html',
      ar: '/application-notes/rowell-application-biopharma-sec-mab-2027.ar.html',
    },
  },
];

export function noteSummaryFor(noteId: string): NoteSummaryPaths | undefined {
  return APPLICATION_NOTE_SUMMARIES.find((s) => s.noteId === noteId);
}
