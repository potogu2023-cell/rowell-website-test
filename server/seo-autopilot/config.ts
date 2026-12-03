/**
 * Runtime configuration for the SEO autopilot.
 *
 * The audit stage is read-only and runs by default so the site always has a
 * current picture of its indexable surface. The fix stage only performs two
 * deterministic, reversible catalogue repairs, and it can be switched off
 * without disabling measurement.
 */

function boundedInteger(rawValue: string | undefined, fallback: number, min: number, max: number): number {
  const parsed = Number.parseInt(rawValue || "", 10);
  return Number.isFinite(parsed) && parsed >= min && parsed <= max ? parsed : fallback;
}

export const SEO_AUTOPILOT_CONFIG = {
  enabled: process.env.SEO_AUTOPILOT_ENABLED !== "false",
  applyFixes: process.env.SEO_AUTOPILOT_APPLY_FIXES !== "false",
  intervalHours: boundedInteger(process.env.SEO_AUTOPILOT_INTERVAL_HOURS, 24, 6, 168),
  digestEveryDays: boundedInteger(process.env.SEO_AUTOPILOT_DIGEST_DAYS, 7, 1, 30),
  // Persist only the findings an editor can act on. Aggregate counts of routine
  // observations stay in the run summary instead of filling the review queue.
  maxStoredFindings: boundedInteger(process.env.SEO_AUTOPILOT_MAX_FINDINGS, 300, 20, 2000),
  // A single run must never mass-rewrite the catalogue. The cap keeps every
  // change reviewable and lets the next run continue from where this one stopped.
  maxFixesPerRun: boundedInteger(process.env.SEO_AUTOPILOT_MAX_FIXES, 200, 1, 1000),
  canonicalOrigin: "https://www.rowellhplc.com",
} as const;

export type SeoAutopilotConfig = typeof SEO_AUTOPILOT_CONFIG;
