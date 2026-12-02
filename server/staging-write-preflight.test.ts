import { describe, expect, it } from "vitest";
import { validateStagingEnvironment } from "../scripts/staging-write-preflight";

describe("staging write preflight", () => {
  it("rejects an environment without an explicit staging URL", () => {
    expect(
      validateStagingEnvironment({
        productionDatabaseUrl: "mysql://prod.example/main",
      })
    ).toEqual({ ok: false, reason: "STAGING_DATABASE_URL_MISSING" });
  });

  it("rejects a URL unless the staging target is explicitly labelled", () => {
    expect(
      validateStagingEnvironment({
        stagingDatabaseUrl: "mysql://stage.example/staging",
      })
    ).toEqual({ ok: false, reason: "STAGING_TARGET_NOT_EXPLICIT" });
  });

  it("rejects a staging URL that is exactly the production URL", () => {
    const url = "mysql://same.example/database";
    expect(
      validateStagingEnvironment({
        stagingDatabaseUrl: url,
        stagingDatabaseTarget: "staging",
        productionDatabaseUrl: url,
      })
    ).toEqual({ ok: false, reason: "STAGING_URL_EQUALS_PRODUCTION" });
  });

  it("accepts only an explicitly labelled mysql staging target", () => {
    expect(
      validateStagingEnvironment({
        stagingDatabaseUrl: "mysql://stage.example/staging",
        stagingDatabaseTarget: "staging",
      })
    ).toEqual({ ok: true, reason: "STAGING_TARGET_ACCEPTED" });
  });
});
