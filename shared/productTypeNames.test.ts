import { describe, expect, it } from "vitest";
import {
  PRODUCT_TYPE_NAMES,
  productTypeLanguages,
  productTypeList,
  productTypeName,
} from "./productTypeNames";

const LANGUAGES = ["zh", "en", "ja", "ko", "ru", "es", "pt", "ar"] as const;

describe("catalogue product type names", () => {
  it("translates every listed value into all eight languages", () => {
    const missing: string[] = [];
    for (const [key, entry] of Object.entries(PRODUCT_TYPE_NAMES)) {
      for (const language of LANGUAGES) {
        if (!entry[language]) missing.push(`${key}/${language}`);
      }
    }
    expect(missing).toEqual([]);
    expect(productTypeLanguages().sort()).toEqual([...LANGUAGES].sort());
  });

  it("reads the language tag with a region suffix", () => {
    expect(productTypeName("HPLC Column", "zh-CN")).toBe("HPLC色谱柱");
    expect(productTypeName("Guard Cartridge", "pt-BR")).toBe("Cartuchos de guarda");
  });

  it("folds plural and case variants onto one entry", () => {
    expect(productTypeName("HPLC Columns", "zh")).toBe("HPLC色谱柱");
    expect(productTypeName("Analytical column", "ru")).toBe("Аналитические колонки");
    expect(productTypeName("Guard Columns", "ja")).toBe("ガードカートリッジ");
    expect(productTypeName("SPE Cartridges", "ar")).toBe("خراطيش SPE");
  });

  it("keeps a recorded value nobody has translated yet", () => {
    expect(productTypeName("Bespoke Manifold", "zh")).toBe("Bespoke Manifold");
  });

  it("renders an empty string for a missing value", () => {
    expect(productTypeName(null, "zh")).toBe("");
    expect(productTypeName("   ", "ru")).toBe("");
  });

  it("joins a filter summary with the locale's comma", () => {
    expect(productTypeList(["HPLC Column", "Syringe Filter"], "zh")).toBe("HPLC色谱柱, 针式过滤器");
    expect(productTypeList(["HPLC Column", "Syringe Filter"], "ar")).toBe("أعمدة HPLC، مرشحات المحاقن");
  });
});
