/**
 * Method-based selection tRPC router (read-only).
 *
 * Exposes the published method -> step -> consumable selection chains that live in
 * the methods / method_steps / method_products tables. These three tables are not
 * declared in drizzle/schema.ts, so all reads use raw SQL templates via getDb().
 *
 * Design boundaries (ROWELL house rules):
 *  - Read-only. No mutation, no admin surface, no external calls.
 *  - Product identity comes from the products table (joined by partNumber), never
 *    from the free-text columns in method_products, which were loaded via an
 *    ASCII-only import and contain stripped/garbled CJK in a few legacy rows.
 *  - No price / stock / lead time / authorization / warranty claims.
 *  - Rows with unresolved template placeholders (a prior data-import artifact)
 *    are excluded so a broken row never reaches the public page.
 *  - `catalog_candidate` status is surfaced verbatim as a selection direction,
 *    never presented as a method-certified or pharmacopoeia-specified part.
 */

import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { sql } from "drizzle-orm";

type MethodRow = {
  method_id: string;
  name: string;
  scope: string | null;
  source: string | null;
  status: string | null;
  evidence_level: string | null;
  coverage_note: string | null;
};

type ChainRow = {
  method_id: string;
  step_id: string;
  step_name: string | null;
  step_requirement: string | null;
  line_name: string | null;
  part_number: string;
  status: string | null;
  selection_dimension: string | null;
  note: string | null;
  product_name: string | null;
  product_slug: string | null;
  product_type: string | null;
  product_usp: string | null;
  particle_size: string | null;
  pore_size: string | null;
  column_length: string | null;
  inner_diameter: string | null;
};

function normalizeRows<T>(result: unknown): T[] {
  const first = (result as unknown[])?.[0];
  return Array.isArray(first) ? (first as T[]) : [];
}

export const methodsRouter = router({
  /** All published methods with a count of catalog-linked consumables. */
  list: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) return [];
    const result = await db.execute(sql`
      SELECT m.method_id, m.name, m.scope, m.source, m.status, m.evidence_level, m.coverage_note,
        (SELECT COUNT(*) FROM method_products mp
          WHERE mp.method_id = m.method_id
            AND mp.part_number NOT LIKE '%+pn+%'
            AND mp.step_id NOT LIKE '%+step+%') AS link_count
      FROM methods m
      WHERE m.status IS NOT NULL
      ORDER BY m.method_id
    `);
    return normalizeRows<MethodRow & { link_count: number }>(result);
  }),

  /** The full method -> step -> part chain for one method, joined to live product identity. */
  getChain: publicProcedure
    .input((raw: unknown) =>
      z.object({ methodId: z.string().min(1).max(64) }).parse(raw)
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return { method: null, steps: [] };

      const methodResult = await db.execute(sql`
        SELECT method_id, name, scope, source, status, evidence_level, coverage_note
        FROM methods WHERE method_id = ${input.methodId} LIMIT 1
      `);
      const methods = normalizeRows<MethodRow>(methodResult);
      const method = methods[0] ?? null;

      const chainResult = await db.execute(sql`
        SELECT mp.method_id, mp.step_id,
          ms.name AS step_name, ms.requirement AS step_requirement,
          mp.line_name, mp.part_number, mp.status,
          mp.selection_dimension, mp.note,
          p.name AS product_name, p.slug AS product_slug,
          p.productType AS product_type, p.usp_code AS product_usp,
          p.particleSize AS particle_size, p.poreSize AS pore_size,
          p.columnLength AS column_length, p.innerDiameter AS inner_diameter
        FROM method_products mp
        LEFT JOIN method_steps ms ON ms.step_id = mp.step_id
        -- products holds a few duplicate partNumber rows (variant records); pick one
        -- deterministic row per part number so each selection link stays a single row.
        -- Only an active product row may be shown on the method page; fall back to
        -- any row only if no active row exists for that part number.
        LEFT JOIN products p ON p.id = COALESCE(
          (SELECT MIN(p2.id) FROM products p2 WHERE p2.partNumber = mp.part_number AND p2.status = 'active'),
          (SELECT MIN(p2.id) FROM products p2 WHERE p2.partNumber = mp.part_number)
        )
        WHERE mp.method_id = ${input.methodId}
          AND mp.part_number NOT LIKE '%+pn+%'
          AND mp.step_id NOT LIKE '%+step+%'
        ORDER BY mp.step_id, mp.part_number
      `);
      return { method, steps: normalizeRows<ChainRow>(chainResult) };
    }),
});
