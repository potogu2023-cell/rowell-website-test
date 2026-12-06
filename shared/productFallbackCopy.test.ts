import { describe, expect, it } from "vitest";
import { fallbackDropsEnglishProse, productFallbackCopy } from "./productFallbackCopy";

const LANGUAGES = ["zh", "en", "ja", "ko", "ru", "es", "pt", "ar"] as const;
const FIELDS = [
  "home", "products", "brand", "partNumber", "productName", "summary",
  "productDetails", "specs", "cta", "mfrPartNumber", "particleSize", "poreSize",
  "carbonLoad", "cartridgeVolume", "gcCapillaryLength", "linerLength",
  "columnLength", "innerDiameter", "phRange", "uspDesignation", "phaseType",
] as const;

describe("server-rendered product fallback copy", () => {
  it("fills every label in every language", () => {
    const empty: string[] = [];
    for (const language of LANGUAGES) {
      const copy = productFallbackCopy(language) as Record<string, string>;
      for (const field of FIELDS) {
        if (!copy[field] || !copy[field].trim()) empty.push(`${language}/${field}`);
      }
    }
    expect(empty).toEqual([]);
  });

  it("resolves a region tag and unknown codes", () => {
    expect(productFallbackCopy("zh-CN").products).toBe("产品");
    expect(productFallbackCopy("fr").products).toBe("Products");
    expect(productFallbackCopy(undefined).home).toBe("Home");
  });

  it("drops the English prose everywhere but English", () => {
    expect(fallbackDropsEnglishProse("en")).toBe(false);
    expect(fallbackDropsEnglishProse("en-GB")).toBe(false);
    expect(fallbackDropsEnglishProse("ru")).toBe(true);
    expect(fallbackDropsEnglishProse(null)).toBe(false);
  });
});
