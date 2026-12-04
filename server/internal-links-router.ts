/**
 * Internal link lookups for the React client.
 *
 * The server renderer already writes these links into the HTML so crawlers see
 * them without executing JavaScript. The client fetches the same data so the
 * interactive page shows the identical set instead of dropping the links during
 * hydration.
 */

import { z } from "zod";
import { publicProcedure, router } from "./_core/trpc";
import {
  getArticleInternalLinks,
  getCategoryInternalLinks,
} from "./internal-links";
import { CATEGORY_LANDING_PROFILES } from "../shared/categoryLandingContent";

const slugInput = z.object({ slug: z.string().trim().min(1).max(200) });

export const internalLinksRouter = router({
  article: publicProcedure.input(slugInput).query(async ({ input }) => {
    const { getDb } = await import("./db");
    const { articles } = await import("../drizzle/schema");
    const { eq } = await import("drizzle-orm");

    const db = await getDb();
    if (!db) return { categories: [], products: [] };

    const rows = await db
      .select({
        slug: articles.slug,
        title: articles.title,
        keywords: articles.keywords,
        content: articles.content,
        applicationArea: articles.applicationArea,
      })
      .from(articles)
      .where(eq(articles.slug, input.slug))
      .limit(1);

    if (rows.length === 0) return { categories: [], products: [] };
    return getArticleInternalLinks(rows[0] as any);
  }),

  category: publicProcedure.input(slugInput).query(async ({ input }) => {
    if (!CATEGORY_LANDING_PROFILES[input.slug]) {
      return { landingSlug: input.slug, catalogHref: null, products: [], articles: [], articlesAreTopical: false };
    }
    return getCategoryInternalLinks(input.slug);
  }),
});
