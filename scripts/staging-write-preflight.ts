import { URL } from "node:url";

export type StagingEnvironment = {
  stagingDatabaseUrl?: string;
  stagingDatabaseTarget?: string;
  productionDatabaseUrl?: string;
};

export type StagingPreflightResult = {
  ok: boolean;
  reason:
    | "STAGING_DATABASE_URL_MISSING"
    | "STAGING_TARGET_NOT_EXPLICIT"
    | "STAGING_URL_INVALID"
    | "STAGING_URL_EQUALS_PRODUCTION"
    | "STAGING_TARGET_ACCEPTED";
};

/**
 * Fail-closed guard for future staging transaction tooling.
 * It deliberately ignores DATABASE_URL and never attempts a connection.
 */
export function validateStagingEnvironment(
  env: StagingEnvironment
): StagingPreflightResult {
  const stagingUrl = env.stagingDatabaseUrl?.trim();
  if (!stagingUrl) {
    return { ok: false, reason: "STAGING_DATABASE_URL_MISSING" };
  }

  if (env.stagingDatabaseTarget !== "staging") {
    return { ok: false, reason: "STAGING_TARGET_NOT_EXPLICIT" };
  }

  let parsed: URL;
  try {
    parsed = new URL(stagingUrl);
  } catch {
    return { ok: false, reason: "STAGING_URL_INVALID" };
  }

  if (parsed.protocol !== "mysql:" && parsed.protocol !== "mysqls:") {
    return { ok: false, reason: "STAGING_URL_INVALID" };
  }

  if (
    env.productionDatabaseUrl?.trim() &&
    stagingUrl === env.productionDatabaseUrl.trim()
  ) {
    return { ok: false, reason: "STAGING_URL_EQUALS_PRODUCTION" };
  }

  return { ok: true, reason: "STAGING_TARGET_ACCEPTED" };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const result = validateStagingEnvironment({
    stagingDatabaseUrl: process.env.STAGING_DATABASE_URL,
    stagingDatabaseTarget: process.env.STAGING_DATABASE_TARGET,
    productionDatabaseUrl: process.env.DATABASE_URL,
  });

  if (!result.ok) {
    console.error(`STAGING_PREFLIGHT_BLOCKED:${result.reason}`);
    process.exitCode = 2;
  } else {
    console.log("STAGING_PREFLIGHT_TARGET_ACCEPTED");
    console.log("No database connection was attempted.");
  }
}
