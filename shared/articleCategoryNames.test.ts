import { describe, expect, it } from "vitest";
import {
  ARTICLE_CATEGORY_NAMES,
  articleCategoryGroup,
  articleCategoryName,
  articleCategoryVariants,
} from "./articleCategoryNames";

const LANGUAGES = ["zh", "en", "ja", "ko", "ru", "es", "pt", "ar"] as const;

describe("article category names", () => {
  it("translates every group into all eight languages", () => {
    const missing: string[] = [];
    for (const [group, entry] of Object.entries(ARTICLE_CATEGORY_NAMES)) {
      for (const language of LANGUAGES) {
        if (!entry[language]) missing.push(`${group}/${language}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it("folds the eleven recorded spellings onto five families", () => {
    for (const value of ["Technical Guides", "technical-guides", "guide"]) {
      expect(articleCategoryGroup(value)).toBe("technical-guides");
    }
    for (const value of ["Application Notes", "application-notes", "application"]) {
      expect(articleCategoryGroup(value)).toBe("application-notes");
    }
    for (const value of ["Industry Insights", "industry-trends"]) {
      expect(articleCategoryGroup(value)).toBe("industry-trends");
    }
    expect(articleCategoryGroup("Troubleshooting")).toBe("troubleshooting");
    expect(articleCategoryGroup("regulatory")).toBe("regulatory");
    expect(articleCategoryGroup("technology")).toBe("technology");
  });

  it("returns null for a value outside the table", () => {
    expect(articleCategoryGroup("White Papers")).toBeNull();
    expect(articleCategoryGroup("")).toBeNull();
    expect(articleCategoryGroup(null)).toBeNull();
  });

  it("renders the localised label and falls back to the recorded value", () => {
    expect(articleCategoryName("Technical Guides", "zh")).toBe("技术指南");
    expect(articleCategoryName("guide", "ru")).toBe("Технические руководства");
    expect(articleCategoryName("Application Notes", "ar")).toBe("ملاحظات تطبيقية");
    expect(articleCategoryName("White Papers", "zh")).toBe("White Papers");
  });

  it("lists every spelling a SQL IN filter must match", () => {
    const variants = articleCategoryVariants("technical-guides");
    expect(variants).toContain("technical-guides");
    expect(variants).toContain("Technical Guides");
    expect(variants).toContain("guide");
    expect(articleCategoryVariants("unknown-value")).toEqual([]);
  });
});
