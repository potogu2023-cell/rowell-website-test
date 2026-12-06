import { describe, expect, it } from "vitest";
import { hasSpecSummary, isEnglishLanguage, specSummaryLine } from "./productDescription";

const hplc = {
  category: "HPLC Column",
  productType: "HPLC Column",
  phaseType: "C18",
  particleSize: "2.7um",
  poreSize: "120A",
  columnLength: "100mm",
  innerDiameter: "2.1mm",
};

const spe = {
  category: "Other",
  productType: "SPE Cartridge",
  phaseType: "C18\nReversed Phase",
  particleSize: "40 µm",
};

describe("catalogue specification summary", () => {
  it("builds a compact line from the stored fields", () => {
    expect(specSummaryLine(hplc, "zh")).toBe("HPLC色谱柱 · C18 · 2.7um · 120A · 100mm × 2.1mm");
    expect(specSummaryLine(hplc, "en")).toBe("HPLC Column · C18 · 2.7um · 120A · 100mm × 2.1mm");
  });

  it("takes the first line of a multi-line phase type", () => {
    expect(specSummaryLine(spe, "zh")).toBe("固相萃取柱 · C18 · 40 µm");
  });

  it("drops a phase that is a sentence rather than a name", () => {
    expect(specSummaryLine(
      { category: "HPLC Column", phaseType: "C18 organic/inorganic hybrid silica, reversed phase", particleSize: "2.7 µm" },
      "zh",
    )).toBe("HPLC色谱柱 · 2.7 µm");
  });

  it("omits parts the row does not record", () => {
    expect(specSummaryLine({ category: "GC Column", columnLength: "30 m" }, "zh")).toBe("气相色谱柱 · 30 m");
    expect(specSummaryLine({ phaseType: "C18" }, "ja")).toBe("C18");
  });

  it("reports whether the row carries anything worth showing", () => {
    expect(hasSpecSummary(hplc)).toBe(true);
    expect(hasSpecSummary({ category: "HPLC Column" })).toBe(false);
  });

  it("recognises the English locale only", () => {
    expect(isEnglishLanguage("en")).toBe(true);
    expect(isEnglishLanguage("en-US")).toBe(true);
    expect(isEnglishLanguage("zh")).toBe(false);
    expect(isEnglishLanguage(undefined)).toBe(true);
  });
});
