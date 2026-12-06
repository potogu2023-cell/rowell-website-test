import { describe, expect, it } from "vitest";
import {
  PHASE_TYPE_CODES,
  PHASE_TYPE_NAMES,
  phaseTypeLanguages,
  phaseTypeList,
  phaseTypeName,
} from "./phaseTypeNames";

const LANGS = ["zh", "ja", "ko", "ru", "es", "pt", "ar"] as const;

describe("phaseTypeNames", () => {
  it("covers every descriptive value in every language", () => {
    const missing: string[] = [];
    for (const [key, tuple] of Object.entries(PHASE_TYPE_NAMES)) {
      LANGS.forEach((lang, index) => {
        if (!tuple[index]?.trim()) missing.push(`${key}/${lang}`);
      });
    }
    expect(missing).toEqual([]);
    expect(Object.keys(PHASE_TYPE_NAMES).length).toBe(61);
    expect(PHASE_TYPE_CODES.size).toBe(78);
    expect(phaseTypeLanguages()).toEqual([...LANGS]);
  });

  it("translates the descriptive chemistry, not the designation inside it", () => {
    expect(phaseTypeName("C18 organic/inorganic hybrid silica, reversed phase", "zh"))
      .toBe("C18 有机/无机杂化硅胶，反相");
    expect(phaseTypeName("Polystyrene-Divinylbenzene (PS-DVB)", "ja"))
      .toBe("ポリスチレン-ジビニルベンゼン（PS-DVB）");
    expect(phaseTypeName("Rigid polymer multipore SEC phase", "ru"))
      .toBe("Жёсткий полимер, мультипористая фаза SEC");
    expect(phaseTypeName("MCX mixed-mode polymeric SPE sorbent", "ar"))
      .toBe("مادة امتزاز استخلاص صلب بوليمرية متعددة الأطوار MCX");
  });

  it("collapses the embedded newline into a single display label", () => {
    expect(phaseTypeName("Reversed Phase\nEndcapped", "zh")).toBe("反相 / 封端");
    expect(phaseTypeName("Reversed Phase\nEndcapped", "en")).toBe("Reversed Phase\nEndcapped");
  });

  it("keeps trade designations and unknown values exactly as recorded", () => {
    for (const code of ["C18", "EC-C18", "CHIRALPAK IA-3", "DB-5ms", "HILIC", "PFP"]) {
      expect(phaseTypeName(code, "zh")).toBe(code);
    }
    expect(phaseTypeName("Some Future Phase", "ko")).toBe("Some Future Phase");
    expect(phaseTypeName("", "zh")).toBe("");
    expect(phaseTypeName(null, "ar")).toBe("");
    expect(phaseTypeName("Wax", "en")).toBe("Wax");
  });

  it("accepts a regional tag and renders a translated value", () => {
    expect(phaseTypeName("C18 reversed-phase silica", "zh-CN"))
      .toBe("C18 反相硅胶");
  });

  it("joins filter values with the Arabic separator", () => {
    expect(phaseTypeList(["C18", "Biphenyl"], "ar"))
      .toBe("C18، ثنائي فينيل");
    expect(phaseTypeList(["C18", "Biphenyl"], "zh"))
      .toBe("C18, 联苯");
    expect(phaseTypeList(null, "zh")).toBe("");
  });
});
