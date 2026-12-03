import { getPool } from "../db";
import { sendSeoAutopilotDigest } from "../email_notification";
import { readAutopilotStatus, runSeoAutopilot } from "./audit";
import { SEO_AUTOPILOT_CONFIG } from "./config";

let workerTimer: NodeJS.Timeout | undefined;
let workerRunning = false;

/**
 * Normalises a persisted timestamp.
 *
 * The driver hands DATETIME columns back as Date objects while raw SQL text
 * arrives as "YYYY-MM-DD HH:MM:SS". Both are UTC here, so a missing zone is
 * appended rather than left to the server's local timezone.
 */
function toDate(value: unknown): Date | null {
  if (!value) return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  const raw = String(value).trim();
  if (!raw) return null;
  const normalized = raw.includes("T") ? raw : raw.replace(" ", "T");
  const zoned = /(?:Z|[+-]\d{2}:?\d{2})$/.test(normalized) ? normalized : `${normalized}Z`;
  const parsed = new Date(zoned);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

async function hasRunningCycle(): Promise<boolean> {
  const pool = await getPool();
  if (!pool) return false;
  const [rows] = await pool.query(
    `SELECT id FROM seo_autopilot_runs
      WHERE status = 'running' AND started_at > (NOW() - INTERVAL 30 MINUTE) LIMIT 1`,
  );
  return (rows as Array<Record<string, any>>).length > 0;
}

async function isRunDue(): Promise<boolean> {
  const pool = await getPool();
  if (!pool) return false;
  const [rows] = await pool.query(
    `SELECT completed_at FROM seo_autopilot_runs
      WHERE status = 'completed' ORDER BY id DESC LIMIT 1`,
  );
  const latest = (rows as Array<Record<string, any>>)[0];
  const completedAt = toDate(latest?.completed_at);
  if (!completedAt) return true;
  return Date.now() >= completedAt.getTime() + SEO_AUTOPILOT_CONFIG.intervalHours * 60 * 60 * 1000;
}

async function isDigestDue(): Promise<boolean> {
  const pool = await getPool();
  if (!pool) return false;
  const [rows] = await pool.query(
    `SELECT completed_at FROM seo_autopilot_runs
      WHERE report_sent = 1 ORDER BY id DESC LIMIT 1`,
  );
  const latest = toDate((rows as Array<Record<string, any>>)[0]?.completed_at);
  if (!latest) return true;
  return Date.now() >= latest.getTime() + SEO_AUTOPILOT_CONFIG.digestEveryDays * 24 * 60 * 60 * 1000;
}

/**
 * One full autopilot cycle: audit, deterministic repairs, then an optional
 * digest. The digest is rate-limited by its own persisted timestamp so a
 * deployment restart cannot spam the operations inbox.
 */
export async function runSeoAutopilotCycle(options?: { force?: boolean }): Promise<void> {
  if (!SEO_AUTOPILOT_CONFIG.enabled || workerRunning) return;
  // Several deployments can share one database. A recent incomplete run means
  // another instance is already working, so this instance stands down.
  if (!options?.force && (await hasRunningCycle())) return;
  if (!options?.force && !(await isRunDue())) return;

  workerRunning = true;
  try {
    const result = await runSeoAutopilot();
    if (result.status !== "completed" || !result.runId) return;

    if (!(await isDigestDue())) return;

    const status = await readAutopilotStatus();
    const delivered = await sendSeoAutopilotDigest({
      runId: result.runId,
      findings: result.findings,
      high: result.high,
      fixed: result.fixed,
      inventory: status.lastRun?.summary as Record<string, any> | undefined,
      topCodes: status.openFindingsByCode.slice(0, 8),
    });
    if (delivered.success) {
      const pool = await getPool();
      await pool?.query("UPDATE seo_autopilot_runs SET report_sent = 1 WHERE id = ?", [result.runId]);
    }
  } catch (error) {
    console.error("[SeoAutopilot] cycle failed", error instanceof Error ? error.message : "unknown");
  } finally {
    workerRunning = false;
  }
}

/** Starts the in-process scheduler. Cadence is persisted, so restarts cannot increase frequency. */
export function startSeoAutopilotWorker(): void {
  if (workerTimer || !SEO_AUTOPILOT_CONFIG.enabled) return;
  void runSeoAutopilotCycle();
  workerTimer = setInterval(() => {
    void runSeoAutopilotCycle();
  }, 60 * 60 * 1000);
  workerTimer.unref?.();
  console.log("[SeoAutopilot] Scheduler started");
}
