import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import {
  CATALOGUE_DOWNLOADS,
  CATALOGUE_GROUP_MAP,
  CATALOGUE_GROUP_ORDER,
  CATALOGUE_RELEASE,
  catalogueGroupOf,
} from "../client/src/lib/catalogueDownloads";
import { CATALOGUES_PAGE_COPY, localizedCatalogueTitle } from "./cataloguesPageCopy";
import {
  APPLICATION_NOTES,
  applicationNoteBodyHtml,
  applicationNotesChrome,
  getPublishedApplicationNote,
  publishedApplicationNotes,
} from "./applicationNotes";
import { APPLICATION_NOTE_BODIES } from "./applicationNoteBodies";
import {
  FAMILY_LABELS,
  productFamilyLabel,
  productFamilySlug,
  resolveProductFamily,
} from "./productFamilyMapping";
import { categoryMountsChrome, resolveCategoryMounts, resolveUspMounts } from "./categoryMounts";
import { APPLICATION_INDUSTRY_SLUGS, isApplicationIndustrySlug } from "./applicationIndustries";
import { APPLICATION_INDUSTRY_SEO } from "./applicationIndustrySeo";
import { STANDARDS_PAGE_SEO, standardsPageSeo } from "./standardsPageSeo";
import { SEO_LANGUAGES, STATIC_PAGE_SEO } from "./static-seo";

const LOCALE_DIR = path.resolve(process.cwd(), "client/src/i18n/locales");
const PUBLIC_DIR = path.resolve(process.cwd(), "client/public");

function flattenKeys(value: unknown, prefix = ""): string[] {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
      flattenKeys(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [prefix];
}

describe("locale files stay complete", () => {
  const en = JSON.parse(fs.readFileSync(path.join(LOCALE_DIR, "en.json"), "utf-8"));
  const enKeys = new Set(flattenKeys(en));

  it("every published language defines every English key", () => {
    for (const lang of SEO_LANGUAGES) {
      const data = JSON.parse(fs.readFileSync(path.join(LOCALE_DIR, `${lang}.json`), "utf-8"));
      const keys = new Set(flattenKeys(data));
      const missing = [...enKeys].filter((key) => !keys.has(key));
      expect(missing, `${lang} missing keys`).toEqual([]);
    }
  });

  it("new navigation, footer and product keys exist in all eight languages", () => {
    const required = [
      "nav.products_selection",
      "nav.applications_notes",
      "nav.standards_learning",
      "nav.catalogues_downloads",
      "nav.about_cooperation",
      "footer.col_selection",
      "footer.col_company",
      "products.selection_title",
      "products.search_placeholder_v2",
      "products.usp_filter_label",
      "products.brand_filter_optional",
      "productDetail.boundary_notice",
      "productDetail.spec_group_chemistry",
      "productDetail.related_notes_title",
    ];
    for (const lang of SEO_LANGUAGES) {
      const data = JSON.parse(fs.readFileSync(path.join(LOCALE_DIR, `${lang}.json`), "utf-8"));
      const keys = new Set(flattenKeys(data));
      for (const key of required) {
        expect(keys.has(key), `${lang} missing ${key}`).toBe(true);
      }
    }
  });
});

describe("catalogue downloads release v3.11", () => {
  it("keeps 17 catalogues with unique ids and the v3.11 master", () => {
    expect(CATALOGUE_DOWNLOADS).toHaveLength(17);
    expect(new Set(CATALOGUE_DOWNLOADS.map((item) => item.id)).size).toBe(17);
    const master = CATALOGUE_DOWNLOADS.find((item) => item.id === "00-master");
    expect(master?.fileName).toBe("ROWELL_Master_Catalogue_EN_v3.11.pdf");
    expect(master?.url).toBe("/downloads/ROWELL_Master_Catalogue_EN_v3.11.pdf");
    expect(CATALOGUE_RELEASE.name).toContain("v3.11");
    expect(fs.existsSync(path.join(PUBLIC_DIR, "downloads", "ROWELL_Master_Catalogue_EN_v3.11.pdf"))).toBe(true);
    expect(fs.existsSync(path.join(PUBLIC_DIR, "downloads", "ROWELL_Master_Catalogue_EN_v3.10.pdf"))).toBe(false);
  });

  it("assigns every catalogue to a purpose group", () => {
    for (const item of CATALOGUE_DOWNLOADS) {
      expect(CATALOGUE_GROUP_MAP[item.id], item.id).toBeDefined();
      expect(CATALOGUE_GROUP_ORDER).toContain(catalogueGroupOf(item.id));
    }
    expect(CATALOGUE_GROUP_ORDER).toEqual(["master", "hplc-columns", "gc-inlet", "sample-prep", "company"]);
  });

  it("updates the eight-language catalogue page copy to v3.11", () => {
    for (const lang of SEO_LANGUAGES) {
      const copy = CATALOGUES_PAGE_COPY[lang];
      expect(copy, lang).toBeDefined();
      const serialized = JSON.stringify(copy);
      expect(serialized, `${lang} still mentions v3.10`).not.toContain("v3.10");
      expect(serialized, `${lang} mentions v3.11`).toContain("v3.11");
      for (const group of CATALOGUE_GROUP_ORDER) {
        expect(copy.groups?.[group]?.title, `${lang}.${group}.title`).toBeTruthy();
        expect(copy.groups?.[group]?.note, `${lang}.${group}.note`).toBeTruthy();
      }
    }
  });

  it("localises category-mount catalogue titles with audited copy, never inventing", () => {
    // A translated id uses the audited dictionary title, not the English record.
    expect(localizedCatalogueTitle("08-analytical-columns", "HPLC / UHPLC Analytical Columns", "zh"))
      .toBe(CATALOGUES_PAGE_COPY.zh!.items["08-analytical-columns"].title);
    expect(localizedCatalogueTitle("01-gc-capillary", "GC Capillary Columns & Retention Gaps", "ja"))
      .toBe(CATALOGUES_PAGE_COPY.ja!.items["01-gc-capillary"].title);
    // English and unknown languages keep the recorded title verbatim.
    expect(localizedCatalogueTitle("08-analytical-columns", "HPLC / UHPLC Analytical Columns", "en"))
      .toBe("HPLC / UHPLC Analytical Columns");
    expect(localizedCatalogueTitle("08-analytical-columns", "HPLC / UHPLC Analytical Columns", "xx"))
      .toBe("HPLC / UHPLC Analytical Columns");
    // An id with no audited translation falls back instead of inventing one.
    expect(localizedCatalogueTitle("not-a-real-id", "Fallback Title", "zh")).toBe("Fallback Title");
  });
});

describe("application notes", () => {
  it("publishes the two approved notes", () => {
    expect(APPLICATION_NOTES.map((note) => note.id)).toEqual(["pfas-drinking-water", "brazil-herbal-pesticides", "pharmacopoeia-update-column-transfer", "biopharma-sec-mab-2027", "pfas-us-epa-533-5371-selection-map", "quechers-pesticide-multiresidue-food", "usp-ep-impurity-profiling-column-transfer", "mab-aggregation-sec-method-setup-usp-129", "water-pah-phthalates-nitrosamines-gc-lc-ms", "cannabis-botanical-potency-terpenes"]);
    expect(publishedApplicationNotes()).toHaveLength(10);
    for (const note of APPLICATION_NOTES) {
      expect(note.published).toBe(true);
      expect(note.url).toBe(`/downloads/${note.fileName}`);
      expect(fs.existsSync(path.join(PUBLIC_DIR, "downloads", note.fileName)), note.fileName).toBe(true);
      expect(fs.existsSync(path.join(PUBLIC_DIR, "application-notes", `${note.id}.html`)), note.id).toBe(true);
      expect(note.standards.length).toBeGreaterThan(0);
    }
    expect(getPublishedApplicationNote("pfas-drinking-water")?.id).toBe("pfas-drinking-water");
    expect(getPublishedApplicationNote("missing-note")).toBeNull();
  });

  it("keeps the shared body identical to the audited public HTML", () => {
    for (const note of APPLICATION_NOTES) {
      const html = fs.readFileSync(path.join(PUBLIC_DIR, "application-notes", `${note.id}.html`), "utf-8");
      const match = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
      expect(match, note.id).not.toBeNull();
      const expected = match![1].replace(/\r\n/g, "\n").trim();
      expect(APPLICATION_NOTE_BODIES[note.id].replace(/\r\n/g, "\n")).toBe(expected);
    }
  });

  it("rewrites the PDF link to /downloads and drops the audited footer", () => {
    for (const note of APPLICATION_NOTES) {
      const body = applicationNoteBodyHtml(note);
      expect(body).toContain(`href="${note.url}"`);
      expect(body).not.toContain(`href="${note.fileName}"`);
      expect(body).not.toContain("<footer>");
    }
  });

  it("provides page furniture in all eight languages", () => {
    for (const lang of SEO_LANGUAGES) {
      const chrome = applicationNotesChrome(lang);
      expect(chrome.hubTitle, lang).toBeTruthy();
      expect(chrome.downloadPdf, lang).toBeTruthy();
      expect(chrome.detailBoundary, lang).toBeTruthy();
    }
  });
});

describe("product family mapping", () => {
  it("maps recorded product types to display families and category slugs", () => {
    expect(resolveProductFamily({ productType: "HPLC Column", phaseType: "C18" })).toMatchObject({
      key: "hplc-columns",
      matched: true,
      slug: "c18-columns",
    });
    expect(resolveProductFamily({ productType: "UPLC/UHPLC Column", phaseType: "Phenyl" }).slug).toBe("phenyl-hplc-columns");
    expect(resolveProductFamily({ productType: "SPE Cartridge" })).toMatchObject({ key: "spe-cartridges", slug: "spe-cartridges" });
    expect(resolveProductFamily({ productType: "Syringe Filter" }).key).toBe("filters");
    expect(resolveProductFamily({ productType: "Vial Cap and Septum" }).key).toBe("caps-septa");
    expect(resolveProductFamily({ productType: "Chromatography Fitting and Tubing" }).key).toBe("hplc-fittings-tubing");
    expect(resolveProductFamily({ productType: "GC Inlet Liner" })).toMatchObject({ key: "gc-inlet", slug: "gc-columns" });
    expect(productFamilySlug({ productType: "GC Capillary Column" })).toBe("capillary-gc-columns");
  });

  it("falls back to the recorded text for unknown types", () => {
    const unknown = resolveProductFamily({ productType: "Something New" });
    expect(unknown).toEqual({ key: "other", matched: false, slug: "", rawType: "Something New" });
    expect(productFamilyLabel({ productType: "Something New" }, "zh")).toBe("Something New");
    expect(productFamilyLabel({ productType: "" }, "en")).toBe("");
  });

  it("localises family labels in all eight languages", () => {
    for (const lang of SEO_LANGUAGES) {
      for (const key of Object.keys(FAMILY_LABELS) as Array<keyof typeof FAMILY_LABELS>) {
        expect(FAMILY_LABELS[key][lang], `${key}.${lang}`).toBeTruthy();
      }
      expect(productFamilyLabel({ productType: "SPE Cartridge" }, lang)).toBe(FAMILY_LABELS["spe-cartridges"][lang]);
    }
  });
});

describe("category and USP mounts", () => {
  it("mounts catalogues, notes, USP pages and guides on category landings", () => {
    const spe = resolveCategoryMounts("spe-cartridges");
    expect(spe.catalogues.map((item) => item.id)).toContain("14-spe");
    expect(spe.notes.map((note) => note.id)).toContain("pfas-drinking-water");
    expect(spe.guides.map((guide) => guide.id)).toContain("c18-spe-cartridge-selection");

    const c18 = resolveCategoryMounts("c18-columns");
    expect(c18.catalogues.map((item) => item.id)).toContain("08-analytical-columns");
    expect(c18.uspCodes).toContain("L1");
    expect(c18.notes.map((note) => note.id)).toContain("pfas-drinking-water");

    const filters = resolveCategoryMounts("filters");
    expect(filters.catalogues.map((item) => item.id)).toEqual(expect.arrayContaining(["04-filtration", "12-sample-filtration"]));

    expect(resolveCategoryMounts("unknown-slug")).toEqual({ catalogues: [], notes: [], uspCodes: [], guides: [] });
  });

  it("backlinks USP pages to categories, catalogues and guides", () => {
    const l1 = resolveUspMounts("L1");
    expect(l1.categories).toContain("c18-columns");
    expect(l1.catalogues.map((item) => item.id)).toContain("08-analytical-columns");
    expect(l1.guides.map((guide) => guide.id)).toContain("c18-spe-cartridge-selection");

    const l60 = resolveUspMounts("L60");
    expect(l60.categories).toContain("hilic-hplc-columns");
    expect(l60.catalogues.map((item) => item.id)).toContain("08-analytical-columns");
  });

  it("provides localized mount chrome in all eight languages", () => {
    for (const lang of SEO_LANGUAGES) {
      const chrome = categoryMountsChrome(lang);
      expect(chrome.sectionTitle, lang).toBeTruthy();
      expect(chrome.cataloguesTitle, lang).toBeTruthy();
      expect(chrome.notesTitle, lang).toBeTruthy();
      expect(chrome.categoriesTitle, lang).toBeTruthy();
    }
  });
});

describe("application industry metadata", () => {
  it("covers the four slugs in all eight languages", () => {
    expect(APPLICATION_INDUSTRY_SLUGS).toEqual(["pharmaceutical", "food-safety", "environmental", "biopharmaceutical"]);
    expect(isApplicationIndustrySlug("pharmaceutical")).toBe(true);
    expect(isApplicationIndustrySlug("unknown")).toBe(false);
    for (const lang of SEO_LANGUAGES) {
      for (const slug of APPLICATION_INDUSTRY_SLUGS) {
        const entry = APPLICATION_INDUSTRY_SEO[lang]?.[slug];
        expect(entry?.title, `${lang}.${slug}.title`).toBeTruthy();
        expect(entry?.description, `${lang}.${slug}.description`).toBeTruthy();
      }
    }
  });
});

describe("standards and author SEO templates", () => {
  it("provides templates in all eight languages", () => {
    for (const lang of SEO_LANGUAGES) {
      const seo = standardsPageSeo(lang);
      expect(seo.searchTitle, lang).toBeTruthy();
      expect(seo.searchDescription, lang).toBeTruthy();
      expect(seo.categoryTitle, lang).toContain("{name}");
      expect(seo.authorTitle, lang).toContain("{name}");
      expect(STANDARDS_PAGE_SEO[lang]).toBe(seo);
    }
  });
});

describe("neutral packaging copy and selection-oriented product SEO", () => {
  it("removes original-packaging stock and factory wording in every language", () => {
    const copy = STATIC_PAGE_SEO["/original-packaging"].copy;
    for (const lang of SEO_LANGUAGES) {
      const serialized = JSON.stringify(copy[lang]);
      expect(serialized, lang).not.toMatch(/Original Packaging|Photographed Stock|原厂|现货|純正|在庫|정품|재고|Заводская|existencias|estoque|المخزون/i);
    }
  });

  it("describes /products as a description/specification/USP selection entry", () => {
    const copy = STATIC_PAGE_SEO["/products"].copy;
    expect(copy.en?.description).toContain("description");
    expect(copy.en?.description).toContain("USP L-class");
    for (const lang of SEO_LANGUAGES) {
      expect(JSON.stringify(copy[lang]), lang).not.toMatch(/leading laboratory brands|主要ラボブランド|marcas líderes|principais marcas|علامات تجارية رائدة|주요 실험실 브랜드/i);
    }
  });
});
