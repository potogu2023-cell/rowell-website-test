import { describe, expect, it } from "vitest";
import { getCatalogueForProduct } from "./catalogueDownloads";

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
