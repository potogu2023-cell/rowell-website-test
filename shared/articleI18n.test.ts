import { describe, expect, it } from "vitest";
import {
  ARTICLE_COPY_LANGUAGES,
  articleCopyLanguage,
  articleCopyUrl,
  articleSummary,
  resolveArticleCopy,
  type ArticleCopyMap,
} from "./articleI18n";

const map: ArticleCopyMap = {
  "guard-column-guide": {
    title: "保护柱选型指南",
    excerpt: "按粒径与固定相选择保护柱。",
    content: "# 保护柱选型指南\n\n按粒径与固定相选择保护柱，可延长分析柱寿命。\n",
  },
  "body-only": {
    title: "方法验证要点",
    excerpt: "",
    content: "# 方法验证要点\n\n<!-- hook -->\n| 参数 | 条件 |\n\n本页说明 ICH Q2 方法验证的准确度与精密度要求。\n",
  },
};

describe("articleI18n", () => {
  it("normalises a regional tag and rejects English or unknown languages", () => {
    expect(articleCopyLanguage("zh-CN")).toBe("zh");
    expect(articleCopyLanguage("pt-BR")).toBe("pt");
    expect(articleCopyLanguage("ar")).toBe("ar");
    expect(articleCopyLanguage("en-US")).toBeNull();
    expect(articleCopyLanguage(null)).toBeNull();
    expect(articleCopyLanguage("de")).toBeNull();
    expect(ARTICLE_COPY_LANGUAGES.length).toBe(7);
    expect(articleCopyUrl("ja")).toBe("/article-i18n/ja.json");
  });

  it("resolves a translated slug and falls back to null", () => {
    expect(resolveArticleCopy(map, "guard-column-guide", "zh-CN")?.title)
      .toBe("保护柱选型指南");
    expect(resolveArticleCopy(map, "missing", "zh")).toBeNull();
    expect(resolveArticleCopy(map, "guard-column-guide", "en")).toBeNull();
    expect(resolveArticleCopy(null, "guard-column-guide", "zh")).toBeNull();
  });

  it("uses the recorded excerpt when present", () => {
    expect(articleSummary(map["guard-column-guide"], "English fallback"))
      .toBe("按粒径与固定相选择保护柱。");
  });

  it("derives a card summary from the first translated prose paragraph", () => {
    expect(articleSummary(map["body-only"], "English fallback"))
      .toBe("本页说明 ICH Q2 方法验证的准确度与精密度要求。");
  });

  it("keeps the recorded English copy when there is no translation", () => {
    expect(articleSummary(null, "A practical checklist.")).toBe("A practical checklist.");
    expect(articleSummary(undefined, null)).toBe("");
  });
});
