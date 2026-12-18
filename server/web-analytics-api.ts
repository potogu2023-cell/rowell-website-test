/**
 * First-party, privacy-conscious website conversion analytics.
 *
 * Design rules (see ROWELL-官网增长底座方案 v0.1):
 * - No third-party cookies / no GA4. Only first-party events we control.
 * - No price / stock / personal inference. Events record action + coarse source only.
 * - Public `track` accepts a bounded event set and never trusts client-supplied identity.
 * - `stats` is admin-only and returns aggregates for the weekly report.
 */
import { publicProcedure, adminProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { getDb } from "./db";
import { sql } from "drizzle-orm";

const EVENT_NAMES = [
  "product_quote_open",
  "inquiry_list_add",
  "product_quote_submit",
  "inquiry_list_submit",
  "general_inquiry_submit",
  "catalogue_download",
  "whatsapp_click",
  "email_click",
  "product_search",
] as const;

function safeString(v: unknown, max: number): string | undefined {
  if (typeof v !== "string") return undefined;
  const s = v.trim();
  if (!s) return undefined;
  return s.slice(0, max);
}

export const webAnalyticsRouter = router({
  /** Public, best-effort event ingestion. Never blocks or fails the user's action. */
  track: publicProcedure
    .input((raw: unknown) => {
      return z.object({
        event: z.enum(EVENT_NAMES),
        landingPage: z.string().max(500).optional(),
        utmSource: z.string().max(120).optional(),
        utmMedium: z.string().max(120).optional(),
        utmCampaign: z.string().max(200).optional(),
        utmContent: z.string().max(200).optional(),
        utmTerm: z.string().max(200).optional(),
        locale: z.string().max(20).optional(),
        referrer: z.string().max(500).optional(),
        path: z.string().max(500).optional(),
        partNumber: z.string().max(100).optional(),
      }).parse(raw);
    })
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) return { ok: false };
      await db.execute(sql`INSERT INTO web_events
        (event, landing_page, utm_source, utm_medium, utm_campaign, utm_content, utm_term,
         locale, referrer, path, part_number, occurred_at)
        VALUES (
          ${input.event},
          ${safeString(input.landingPage, 500) ?? null},
          ${safeString(input.utmSource, 120) ?? null},
          ${safeString(input.utmMedium, 120) ?? null},
          ${safeString(input.utmCampaign, 200) ?? null},
          ${safeString(input.utmContent, 200) ?? null},
          ${safeString(input.utmTerm, 200) ?? null},
          ${safeString(input.locale, 20) ?? null},
          ${safeString(input.referrer, 500) ?? null},
          ${safeString(input.path, 500) ?? null},
          ${safeString(input.partNumber, 100) ?? null},
          NOW()
        )`);
      return { ok: true };
    }),

  /** Record the source snapshot attached to a submitted inquiry. */
  recordFormSource: publicProcedure
    .input((raw: unknown) => {
      return z.object({
        messageId: z.number().int().positive(),
        landingPage: z.string().max(500).optional(),
        firstUtmSource: z.string().max(120).optional(),
        firstUtmMedium: z.string().max(120).optional(),
        firstUtmCampaign: z.string().max(200).optional(),
        firstUtmContent: z.string().max(200).optional(),
        firstUtmTerm: z.string().max(200).optional(),
        lastCta: z.string().max(120).optional(),
        locale: z.string().max(20).optional(),
        referrer: z.string().max(500).optional(),
      }).parse(raw);
    })
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) return { ok: false };
      await db.execute(sql`INSERT INTO web_form_sources
        (message_id, landing_page, first_utm_source, first_utm_medium, first_utm_campaign,
         first_utm_content, first_utm_term, last_cta, locale, referrer, created_at)
        VALUES (
          ${input.messageId},
          ${safeString(input.landingPage, 500) ?? null},
          ${safeString(input.firstUtmSource, 120) ?? null},
          ${safeString(input.firstUtmMedium, 120) ?? null},
          ${safeString(input.firstUtmCampaign, 200) ?? null},
          ${safeString(input.firstUtmContent, 200) ?? null},
          ${safeString(input.firstUtmTerm, 200) ?? null},
          ${safeString(input.lastCta, 120) ?? null},
          ${safeString(input.locale, 20) ?? null},
          ${safeString(input.referrer, 500) ?? null},
          NOW()
        )
        ON DUPLICATE KEY UPDATE
          landing_page = VALUES(landing_page), last_cta = VALUES(last_cta), locale = VALUES(locale)`);
      return { ok: true };
    }),

  /** Admin-only weekly aggregates. */
  stats: adminProcedure
    .input((raw: unknown) => {
      return z.object({ days: z.number().int().min(1).max(90).default(30) }).parse(raw ?? {});
    })
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database not available" });
      const rows = await db.execute(sql`SELECT event, COUNT(*) AS total, COUNT(DISTINCT DATE(occurred_at)) AS active_days
        FROM web_events
        WHERE occurred_at >= DATE_SUB(NOW(), INTERVAL ${input.days} DAY)
        GROUP BY event ORDER BY total DESC`);
      const bySource = await db.execute(sql`SELECT COALESCE(utm_source,'(direct)') AS source, COUNT(*) AS total
        FROM web_events
        WHERE occurred_at >= DATE_SUB(NOW(), INTERVAL ${input.days} DAY)
        GROUP BY source ORDER BY total DESC LIMIT 20`);
      return {
        events: Array.isArray(rows) ? rows : [],
        sources: Array.isArray(bySource) ? bySource : [],
      };
    }),
});
