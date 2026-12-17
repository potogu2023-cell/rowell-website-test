export interface CatalogueDownload {
  id: string;
  title: string;
  shortDescription: string;
  fileName: string;
  pages: number;
  sizeLabel: string;
  url: string;
  featured?: boolean;
}

/**
 * Customer-facing ROWELL Catalogue Master v3.11 files (line guides v3.3,
 * company profile and leave-behind v4.0).
 * PDF bytes are served from the site itself (/downloads) so the download
 * attribute works and no third-party CDN has to stay reachable.
 */
export const CATALOGUE_RELEASE = {
  name: "ROWELL Catalogue Master v3.11",
  published: "December 2026",
  description: "Customer-facing technical references for professional chromatography consumables.",
  note: "These catalogues are selection references, not quotations, inventory, lead-time, MOQ, or universal-compatibility commitments.",
};

export const CATALOGUE_DOWNLOADS: CatalogueDownload[] = [
  {
    id: "00-master",
    title: "ROWELL Master Product Catalogue",
    shortDescription: "Portfolio overview across HPLC/UHPLC, GC, and SPE consumables.",
    fileName: "ROWELL_Master_Catalogue_EN_v3.11.pdf",
    pages: 26,
    sizeLabel: "1.7 MB",
    featured: true,
    url: "/downloads/ROWELL_Master_Catalogue_EN_v3.11.pdf",
  },
  {
    id: "01-gc-capillary",
    title: "GC Capillary Columns & Retention Gaps",
    shortDescription: "Technical guide for GC capillary columns, retention gaps, and interface selection.",
    fileName: "ROWELL_Line01_GCCapillary_EN_v3.3.pdf",
    pages: 16,
    sizeLabel: "329 KB",
    url: "/downloads/ROWELL_Line01_GCCapillary_EN_v3.3.pdf",
  },
  {
    id: "02-gc-inlet-gas-path",
    title: "GC Inlet & Gas-Path Consumables",
    shortDescription: "Inlet, gas-path, and manufacturer-specific consumable references for GC workflows.",
    fileName: "ROWELL_Line02_GCInlet_EN_v3.3.pdf",
    pages: 16,
    sizeLabel: "263 KB",
    url: "/downloads/ROWELL_Line02_GCInlet_EN_v3.3.pdf",
  },
  {
    id: "03-gc-sample-introduction",
    title: "GC Sample Introduction & Thermal Desorption",
    shortDescription: "Sample introduction and thermal-desorption consumables for analytical GC systems.",
    fileName: "ROWELL_Line03_GCSampleIntroTD_EN_v3.3.pdf",
    pages: 17,
    sizeLabel: "251 KB",
    url: "/downloads/ROWELL_Line03_GCSampleIntroTD_EN_v3.3.pdf",
  },
  {
    id: "04-filtration",
    title: "Chromatography Filtration Products",
    shortDescription: "Selected filtration products and controlled manufacturer references.",
    fileName: "ROWELL_Line04_Filtration_EN_v3.3.pdf",
    pages: 16,
    sizeLabel: "276 KB",
    url: "/downloads/ROWELL_Line04_Filtration_EN_v3.3.pdf",
  },
  {
    id: "05-vials-caps-septa",
    title: "Chromatography Vials, Caps & Septa",
    shortDescription: "Vial, cap, and septum references for chromatography sample handling.",
    fileName: "ROWELL_Line05_VialsCapsSepta_EN_v3.3.pdf",
    pages: 16,
    sizeLabel: "254 KB",
    url: "/downloads/ROWELL_Line05_VialsCapsSepta_EN_v3.3.pdf",
  },
  {
    id: "06-guard-columns",
    title: "HPLC / UHPLC Guard Columns",
    shortDescription: "Guard cartridges, holders, and connection-boundary selection references.",
    fileName: "ROWELL_Line06_GuardColumns_EN_v3.3.pdf",
    pages: 16,
    sizeLabel: "231 KB",
    url: "/downloads/ROWELL_Line06_GuardColumns_EN_v3.3.pdf",
  },
  {
    id: "07-96well-sample-prep",
    title: "HPLC / UHPLC 96-well Sample Preparation",
    shortDescription: "96-well sample-preparation formats and workflow selection references.",
    fileName: "ROWELL_Line07_96WellSamplePrep_EN_v3.3.pdf",
    pages: 16,
    sizeLabel: "526 KB",
    url: "/downloads/ROWELL_Line07_96WellSamplePrep_EN_v3.3.pdf",
  },
  {
    id: "08-analytical-columns",
    title: "HPLC / UHPLC Analytical Columns",
    shortDescription: "Analytical column selection references for HPLC and UHPLC workflows.",
    fileName: "ROWELL_Line08_AnalyticalColumns_EN_v3.3.pdf",
    pages: 16,
    sizeLabel: "282 KB",
    url: "/downloads/ROWELL_Line08_AnalyticalColumns_EN_v3.3.pdf",
  },
  {
    id: "09-syringes-needles",
    title: "Autosampler Syringes & Needles",
    shortDescription: "Syringes, needles, seats, guides, and needle-path accessories.",
    fileName: "ROWELL_Line09_AutosamplerSyringes_EN_v3.3.pdf",
    pages: 16,
    sizeLabel: "230 KB",
    url: "/downloads/ROWELL_Line09_AutosamplerSyringes_EN_v3.3.pdf",
  },
  {
    id: "10-flow-path",
    title: "Flow-Path Accessories",
    shortDescription: "Tubing, fittings, ferrules, and column-connection references.",
    fileName: "ROWELL_Line10_FlowPathAccessories_EN_v3.3.pdf",
    pages: 16,
    sizeLabel: "279 KB",
    url: "/downloads/ROWELL_Line10_FlowPathAccessories_EN_v3.3.pdf",
  },
  {
    id: "11-pump-components",
    title: "HPLC / UHPLC Pump Components",
    shortDescription: "Pump seals, check valves, inlet filters, and service-level components.",
    fileName: "ROWELL_Line11_PumpComponents_EN_v3.3.pdf",
    pages: 16,
    sizeLabel: "293 KB",
    url: "/downloads/ROWELL_Line11_PumpComponents_EN_v3.3.pdf",
  },
  {
    id: "12-sample-filtration",
    title: "HPLC / UHPLC Sample Filtration",
    shortDescription: "Sample-side clarification, membrane selection, and exact-reference guidance.",
    fileName: "ROWELL_Line12_SampleFiltration_EN_v3.3.pdf",
    pages: 16,
    sizeLabel: "305 KB",
    url: "/downloads/ROWELL_Line12_SampleFiltration_EN_v3.3.pdf",
  },
  {
    id: "13-solvent-management",
    title: "Solvent Management",
    shortDescription: "Reservoir-side filtration, degassing, and LC solvent-management references.",
    fileName: "ROWELL_Line13_SolventManagement_EN_v3.3.pdf",
    pages: 16,
    sizeLabel: "266 KB",
    url: "/downloads/ROWELL_Line13_SolventManagement_EN_v3.3.pdf",
  },
  {
    id: "14-spe",
    title: "SPE Consumables",
    shortDescription: "Cartridges, tubes, 96-well plates, and sorbent-family selection references.",
    fileName: "ROWELL_Line14_SPEConsumables_EN_v3.3.pdf",
    pages: 16,
    sizeLabel: "238 KB",
    url: "/downloads/ROWELL_Line14_SPEConsumables_EN_v3.3.pdf",
  },
  {
    id: "15-company-profile",
    title: "Company Profile — Technical Selection & Supply Desk",
    shortDescription: "Company overview: who we are, how we work, product map and scope boundaries.",
    fileName: "ROWELL_Company_Profile_EN_v4.0.pdf",
    pages: 8,
    sizeLabel: "332 KB",
    url: "/downloads/ROWELL_Company_Profile_EN_v4.0.pdf",
  },
  {
    id: "16-leave-behind",
    title: "Leave-Behind — Selection Reference",
    shortDescription: "Selection companion: four-step workflow, phase screen, benchmark P/Ns and boundaries.",
    fileName: "ROWELL_LeaveBehind_EN_v4.0.pdf",
    pages: 10,
    sizeLabel: "299 KB",
    url: "/downloads/ROWELL_LeaveBehind_EN_v4.0.pdf",
  },
];

export type CatalogueGroupKey = "master" | "hplc-columns" | "gc-inlet" | "sample-prep" | "company";

/**
 * Purpose groups used on the /catalogues page and the home download block.
 * Kept separate from the record list so existing ids, titles and URLs stay
 * untouched while the presentation can group the same 17 PDFs by workflow.
 */
export const CATALOGUE_GROUP_MAP: Record<string, CatalogueGroupKey> = {
  "00-master": "master",
  "06-guard-columns": "hplc-columns",
  "08-analytical-columns": "hplc-columns",
  "01-gc-capillary": "gc-inlet",
  "02-gc-inlet-gas-path": "gc-inlet",
  "03-gc-sample-introduction": "gc-inlet",
  "04-filtration": "sample-prep",
  "05-vials-caps-septa": "sample-prep",
  "07-96well-sample-prep": "sample-prep",
  "09-syringes-needles": "sample-prep",
  "10-flow-path": "sample-prep",
  "11-pump-components": "sample-prep",
  "12-sample-filtration": "sample-prep",
  "13-solvent-management": "sample-prep",
  "14-spe": "sample-prep",
  "15-company-profile": "company",
  "16-leave-behind": "company",
};

export const CATALOGUE_GROUP_ORDER: CatalogueGroupKey[] = [
  "master",
  "hplc-columns",
  "gc-inlet",
  "sample-prep",
  "company",
];

export function catalogueGroupOf(id: string): CatalogueGroupKey {
  return CATALOGUE_GROUP_MAP[id] ?? "sample-prep";
}

export function catalogueById(id: string): CatalogueDownload | null {
  return CATALOGUE_DOWNLOADS.find((catalogue) => catalogue.id === id) ?? null;
}

/**
 * Resolve a product-line PDF from recorded product facts only.
 * This deliberately returns null when the record is ambiguous rather than
 * guessing a catalogue from a brand or part number.
 */
export function getCatalogueForProduct(product: {
  productType?: string | null;
  category?: string | null;
  name?: string | null;
  phaseType?: string | null;
}) {
  const context = [product.productType, product.category, product.name, product.phaseType]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  const match = (id: string) => CATALOGUE_DOWNLOADS.find((catalogue) => catalogue.id === id) ?? null;
  if (/autosampler|syringe|needle/.test(context)) return match("09-syringes-needles");
  if (/pump component|pump seal|check valve/.test(context)) return match("11-pump-components");
  if (/solvent management|solvent reservoir|degasser/.test(context)) return match("13-solvent-management");
  if (/sample filtration|syringe filter|membrane filter/.test(context)) return match("12-sample-filtration");
  if (/filtration|filter product/.test(context)) return match("04-filtration");
  if (/vial|cap|septa|septum/.test(context)) return match("05-vials-caps-septa");
  if (/flow[- ]path|fitting|ferrule|tubing/.test(context)) return match("10-flow-path");
  if (/96[- ]well|sample preparation/.test(context)) return match("07-96well-sample-prep");
  if (/spe|solid phase extraction/.test(context)) return match("14-spe");
  if (/guard column|guard cartridge/.test(context)) return match("06-guard-columns");
  if (/gc inlet|gas path|liner/.test(context)) return match("02-gc-inlet-gas-path");
  if (/thermal desorption|sample introduction/.test(context)) return match("03-gc-sample-introduction");
  if (/gc capillary|capillary column/.test(context)) return match("01-gc-capillary");
  if (/hplc|uhplc|analytical column|chromatography column/.test(context)) return match("08-analytical-columns");
  return null;
}
