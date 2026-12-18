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
};
