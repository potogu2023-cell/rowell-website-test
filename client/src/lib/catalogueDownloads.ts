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
 * Customer-facing ROWELL Catalogue Master v2.0 files.
 * PDF bytes are kept on CDN storage rather than in the application repository.
 */
export const CATALOGUE_RELEASE = {
  name: "ROWELL Catalogue Master v2.0",
  published: "November 2026",
  description: "Customer-facing technical references for professional chromatography consumables.",
  note: "These catalogues are selection references, not quotations, inventory, lead-time, MOQ, or universal-compatibility commitments.",
};

export const CATALOGUE_DOWNLOADS: CatalogueDownload[] = [
  {
    id: "00-master",
    title: "ROWELL Master Product Catalogue",
    shortDescription: "Portfolio overview across HPLC/UHPLC, GC, and SPE consumables.",
    fileName: "ROWELL_00_Master_Product_Catalogue_v2.0.pdf",
    pages: 6,
    sizeLabel: "108 KB",
    featured: true,
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/IggjJslTinthCVJI.pdf",
  },
  {
    id: "01-gc-capillary",
    title: "GC Capillary Columns & Retention Gaps",
    shortDescription: "Technical guide for GC capillary columns, retention gaps, and interface selection.",
    fileName: "ROWELL_01_GC_Capillary_Columns_Retention_Gap_v2.0.pdf",
    pages: 13,
    sizeLabel: "11.0 MB",
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/XElYKZPpmBptlURs.pdf",
  },
  {
    id: "02-gc-inlet-gas-path",
    title: "GC Inlet & Gas-Path Consumables",
    shortDescription: "Inlet, gas-path, and manufacturer-specific consumable references for GC workflows.",
    fileName: "ROWELL_02_GC_Inlet_Gas_Path_v2.0.pdf",
    pages: 15,
    sizeLabel: "368 KB",
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/cotYGrBVdSAXmemo.pdf",
  },
  {
    id: "03-gc-sample-introduction",
    title: "GC Sample Introduction & Thermal Desorption",
    shortDescription: "Sample introduction and thermal-desorption consumables for analytical GC systems.",
    fileName: "ROWELL_03_GC_Sample_Introduction_Thermal_Desorption_v2.0.pdf",
    pages: 14,
    sizeLabel: "1.5 MB",
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/FGBPGGiXrrydLdHF.pdf",
  },
  {
    id: "04-filtration",
    title: "Chromatography Filtration Products",
    shortDescription: "Selected filtration products and controlled manufacturer references.",
    fileName: "ROWELL_04_Chromatography_Filtration_Products_v2.0.pdf",
    pages: 24,
    sizeLabel: "627 KB",
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/EXibLYrxoDxPdbSW.pdf",
  },
  {
    id: "05-vials-caps-septa",
    title: "Chromatography Vials, Caps & Septa",
    shortDescription: "Vial, cap, and septum references for chromatography sample handling.",
    fileName: "ROWELL_05_Chromatography_Vials_Caps_Septa_v2.0.pdf",
    pages: 30,
    sizeLabel: "1.5 MB",
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/xHXyzvXoeWllBety.pdf",
  },
  {
    id: "06-guard-columns",
    title: "HPLC / UHPLC Guard Columns",
    shortDescription: "Guard cartridges, holders, and connection-boundary selection references.",
    fileName: "ROWELL_06_HPLC_Guard_Columns_v2.0.pdf",
    pages: 11,
    sizeLabel: "19.1 MB",
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/mVAcdInvbCIxdESF.pdf",
  },
  {
    id: "07-96well-sample-prep",
    title: "HPLC / UHPLC 96-well Sample Preparation",
    shortDescription: "96-well sample-preparation formats and workflow selection references.",
    fileName: "ROWELL_07_HPLC_UHPLC_96well_Sample_Preparation_v2.0.pdf",
    pages: 14,
    sizeLabel: "760 KB",
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/BgZRswldMFdZhZrv.pdf",
  },
  {
    id: "08-analytical-columns",
    title: "HPLC / UHPLC Analytical Columns",
    shortDescription: "Analytical column selection references for HPLC and UHPLC workflows.",
    fileName: "ROWELL_08_HPLC_UHPLC_Analytical_Columns_v2.0.pdf",
    pages: 12,
    sizeLabel: "502 KB",
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/mLKUYJzFKXeDqITa.pdf",
  },
  {
    id: "09-syringes-needles",
    title: "Autosampler Syringes & Needles",
    shortDescription: "Syringes, needles, seats, guides, and needle-path accessories.",
    fileName: "ROWELL_09_HPLC_UHPLC_Autosampler_Syringes_Needles_v2.0.pdf",
    pages: 13,
    sizeLabel: "13.1 MB",
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/IzIITSNNMUSHgygX.pdf",
  },
  {
    id: "10-flow-path",
    title: "Flow-Path Accessories",
    shortDescription: "Tubing, fittings, ferrules, and column-connection references.",
    fileName: "ROWELL_10_HPLC_UHPLC_Flow_Path_Accessories_v2.0.pdf",
    pages: 16,
    sizeLabel: "11.9 MB",
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/ODUAhHCpiildlFpo.pdf",
  },
  {
    id: "11-pump-components",
    title: "HPLC / UHPLC Pump Components",
    shortDescription: "Pump seals, check valves, inlet filters, and service-level components.",
    fileName: "ROWELL_11_HPLC_UHPLC_Pump_Components_v2.0.pdf",
    pages: 15,
    sizeLabel: "14.0 MB",
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/PfhiRvlFLTBTmTkh.pdf",
  },
  {
    id: "12-sample-filtration",
    title: "HPLC / UHPLC Sample Filtration",
    shortDescription: "Sample-side clarification, membrane selection, and exact-reference guidance.",
    fileName: "ROWELL_12_HPLC_UHPLC_Sample_Filtration_v2.0.pdf",
    pages: 12,
    sizeLabel: "11.5 MB",
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/qRbUZECxlCVbsAPe.pdf",
  },
  {
    id: "13-solvent-management",
    title: "Solvent Management",
    shortDescription: "Reservoir-side filtration, degassing, and LC solvent-management references.",
    fileName: "ROWELL_13_HPLC_UHPLC_Solvent_Management_v2.0.pdf",
    pages: 16,
    sizeLabel: "1.0 MB",
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/esEvoqjEFoCxTyKm.pdf",
  },
  {
    id: "14-spe",
    title: "SPE Consumables",
    shortDescription: "Cartridges, tubes, 96-well plates, and sorbent-family selection references.",
    fileName: "ROWELL_14_SPE_Consumables_v2.0.pdf",
    pages: 12,
    sizeLabel: "488 KB",
    url: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663031980410/UsyXtHfnUmqttkFy.pdf",
  },
];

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
  if (/gc column/.test(context)) return match("01-gc-capillary");
  if (/hplc|uhplc|analytical column|chromatography column/.test(context)) return match("08-analytical-columns");
  return null;
}
