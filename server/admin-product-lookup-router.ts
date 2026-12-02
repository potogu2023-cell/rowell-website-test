import { adminProcedure, router } from "./_core/trpc";
import { getDb } from "./db";
import { products } from "../drizzle/schema";
import { eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";

const lookupInput = z.object({
  partNumbers: z.array(z.string().trim().min(1).max(128)).min(1).max(20),
});

const governanceSnapshotInput = z.object({
  status: z.enum(["active", "inactive", "new", "all"]).optional().default("all"),
  page: z.number().int().min(1).default(1),
  pageSize: z.number().int().min(1).max(200).default(100),
});

/**
 * Read-only product identity lookup for the authenticated administrator.
 * Deliberately returns only the minimum fields needed to prepare guarded SEO drafts.
 */
export const adminProductLookupRouter = router({
  byPartNumbers: adminProcedure
    .input((raw: unknown) => lookupInput.parse(raw))
    .query(async ({ input }) => {
      const partNumbers = Array.from(new Set(input.partNumbers.map((value) => value.trim()).filter(Boolean)));
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const rows = await db
        .select({
          id: products.id,
          partNumber: products.partNumber,
          brand: products.brand,
          status: products.status,
        })
        .from(products)
        .where(inArray(products.partNumber, partNumbers));

      const foundByPartNumber = new Map(rows.map((row) => [row.partNumber, row]));
      return {
        requested: partNumbers,
        found: partNumbers.flatMap((partNumber) => {
          const row = foundByPartNumber.get(partNumber);
          return row ? [row] : [];
        }),
        missing: partNumbers.filter((partNumber) => !foundByPartNumber.has(partNumber)),
      };
    }),

  /**
   * Paginated read-only snapshot for catalogue and legacy-URL governance.
   * Admin authentication is mandatory; no mutation or public exposure is
   * introduced. The field set is intentionally limited to review metadata.
   */
  governanceSnapshot: adminProcedure
    .input((raw: unknown) => governanceSnapshotInput.parse(raw))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const conditions = input.status === "all"
        ? undefined
        : eq(products.status, input.status);
      const countRows = await db
        .select({ count: sql<number>`COUNT(*)` })
        .from(products)
        .where(conditions);
      const total = Number(countRows[0]?.count || 0);
      const rows = await db
        .select({
          id: products.id,
          productId: products.productId,
          partNumber: products.partNumber,
          brand: products.brand,
          name: products.name,
          status: products.status,
          slug: products.slug,
          productType: products.productType,
          category: products.category,
          categoryId: products.categoryId,
          description: products.description,
          specifications: products.specifications,
          manufacturerPartNumber: products.manufacturerPartNumber,
          imageUrl: products.imageUrl,
          catalogUrl: products.catalogUrl,
          technicalDocsUrl: products.technicalDocsUrl,
          metaTitle: products.metaTitle,
          metaDescription: products.metaDescription,
          createdAt: products.createdAt,
          updatedAt: products.updatedAt,
        })
        .from(products)
        .where(conditions)
        .orderBy(products.id)
        .limit(input.pageSize)
        .offset((input.page - 1) * input.pageSize);

      return {
        status: input.status,
        page: input.page,
        pageSize: input.pageSize,
        total,
        totalPages: Math.ceil(total / input.pageSize),
        rows,
      };
    }),
});
