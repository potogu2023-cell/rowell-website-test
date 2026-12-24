import { describe, expect, it } from "vitest";
import { generateApplicationsSitemap, generateMatrixSitemap } from "./sitemap";

describe("Matrix sitemap", () => {
  it("emits one URL for every approved Matrix series", () => {
    let body = "";
    let contentType = "";
    const response = {
      setHeader(name: string, value: string) {
        if (name.toLowerCase() === "content-type") contentType = value;
      },
      send(value: string) {
        body = value;
      },
    };

    generateMatrixSitemap({} as never, response as never);

    expect(contentType).toContain("application/xml");
    expect(body).toContain("<urlset");
    expect((body.match(/<loc>/g) ?? []).length).toBe(15);
    expect(body).toContain("/products/matrix/hypersep-c18");
  });
});

describe("Applications sitemap", () => {
  it("lists the hub, four industries and published notes without retired or noindex URLs", () => {
    let body = "";
    let contentType = "";
    const response = {
      setHeader(name: string, value: string) {
        if (name.toLowerCase() === "content-type") contentType = value;
      },
      send(value: string) {
        body = value;
      },
    };

    generateApplicationsSitemap({} as never, response as never);

    expect(contentType).toContain("application/xml");
    // 1 hub + 4 industries + 10 English note detail routes + 4 notes x 8 summary languages = 47
    expect((body.match(/<loc>/g) ?? []).length).toBe(47);
    expect(body).toContain("https://www.rowellhplc.com/applications</loc>");
    expect(body).toContain("/applications/pharmaceutical</loc>");
    expect(body).toContain("/applications/food-safety</loc>");
    expect(body).toContain("/applications/environmental</loc>");
    expect(body).toContain("/applications/biopharmaceutical</loc>");
    expect(body).toContain("/applications/notes/pfas-drinking-water</loc>");
    expect(body).toContain("/applications/notes/brazil-herbal-pesticides</loc>");
    expect(body).toContain("/applications/notes/pharmacopoeia-update-column-transfer</loc>");
    expect(body).toContain("/applications/notes/biopharma-sec-mab-2027</loc>");
    expect(body).not.toContain("/inquiry");
    expect(body).not.toContain("/learning-center");
    // Notes are English-only: their entries must not advertise ?lng= variants.
    const noteEntry = body.split("<url>").find((entry) => entry.includes("/applications/notes/")) ?? "";
    expect(noteEntry).not.toContain("hreflang=");
    // 8-language summary HTML pages are discoverable, each with a full 9-link cluster.
    expect(body).toContain("https://www.rowellhplc.com/application-notes/rowell-application-pfas-drinking-water.zh.html</loc>");
    expect(body).toContain("https://www.rowellhplc.com/application-notes/brazil-herbal-pesticides.html</loc>");
    const zhSummary = body.split("<url>").find((entry) => entry.includes("rowell-application-pfas-drinking-water.zh.html")) ?? "";
    for (const lang of ["en", "zh", "ja", "ko", "ru", "es", "pt", "ar", "x-default"]) {
      expect(zhSummary).toContain(`hreflang="${lang}"`);
    }
    expect((zhSummary.match(/hreflang=/g) ?? []).length).toBe(9);
  });
});
