import { describe, expect, it } from "vitest";
import {
  CATALOGUE_DOWNLOADS,
  CATALOGUE_GROUP_MAP,
  CATALOGUE_GROUP_ORDER,
  CATALOGUE_RELEASE,
  catalogueGroupOf,
  getCatalogueForProduct,
} from "./catalogueDownloads";

describe("catalogue release and purpose groups", () => {
  it("publishes the v3.11 master with 17 catalogues", () => {
    expect(CATALOGUE_RELEASE.name).toContain("v3.11");
    expect(CATALOGUE_DOWNLOADS).toHaveLength(17);
    const master = CATALOGUE_DOWNLOADS.find((item) => item.id === "00-master");
    expect(master?.fileName).toBe("ROWELL_Master_Catalogue_EN_v3.11.pdf");
    expect(master?.url).toBe("/downloads/ROWELL_Master_Catalogue_EN_v3.11.pdf");
  });

  it("maps every catalogue id to a rendered purpose group", () => {
    for (const item of CATALOGUE_DOWNLOADS) {
      expect(CATALOGUE_GROUP_MAP[item.id]).toBeDefined();
      expect(CATALOGUE_GROUP_ORDER).toContain(catalogueGroupOf(item.id));
    }
    expect(catalogueGroupOf("14-spe")).toBe("sample-prep");
    expect(catalogueGroupOf("08-analytical-columns")).toBe("hplc-columns");
  });
});

describe("product to technical catalogue mapping", () => {
  it("maps explicit SPE records to the SPE guide", () => {
    expect(getCatalogueForProduct({ productType: "SPE Cartridge", name: "C18 solid phase extraction cartridge" })?.id).toBe("14-spe");
  });

  it("maps explicit autosampler records to the syringe guide", () => {
    expect(getCatalogueForProduct({ productType: "Autosampler Syringe", name: "10 µL syringe" })?.id).toBe("09-syringes-needles");
  });

  it("does not guess a capillary guide for an ambiguous GC column", () => {
    expect(getCatalogueForProduct({ productType: "GC Column", name: "GC analytical column" })).toBeNull();
  });
});
