import { z } from "zod";
import { adminProcedure, router } from "../_core/trpc";
import { readAutopilotFindings, readAutopilotStatus, runSeoAutopilot } from "./audit";

/**
 * Administrator-only surface for the SEO autopilot.
 *
 * The audit reads catalogue metadata only: no customer records, no inquiries and
 * no search-console credentials. A manual run is bounded by the same fix cap as
 * the scheduled run, so pressing the button cannot mass-rewrite the catalogue.
 */
export const seoAutopilotRouter = router({
  status: adminProcedure.query(async () => readAutopilotStatus()),

  findings: adminProcedure
    .input(z.object({ code: z.string().max(64).optional(), limit: z.number().int().min(1).max(500).default(100) }))
    .query(async ({ input }) => readAutopilotFindings(input)),

  runNow: adminProcedure.mutation(async () => runSeoAutopilot()),
});
