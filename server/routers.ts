
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import { getProductsByIds } from './db';
import { z } from 'zod';
import { TRPCError } from '@trpc/server';
import { adminRouter } from './admin-api';
import { listCategoriesRouter } from './list-categories-api';
import { updateProductCategoryRouter } from './update-product-category';
import { updateGlycoWorksMysql2Router } from './update-glycoworks-mysql2';
import { cleanupProductCategoriesRouter } from './cleanup-product-categories';
import { checkDataConsistencyRouter } from './check-data-consistency';
import { describeProductsTableRouter } from './describe-products-table';
import { queryCategoriesRouter } from './query-categories';
import { fullConsistencyCheckRouter } from "./full-consistency-check";
import { getOrphanProductsRouter } from "./get-orphan-products";
import { batchFixOrphanProductsRouter } from "./batch-fix-orphan-products";
import { batchFixOrphanPaginatedRouter } from "./batch-fix-orphan-paginated";
import { exportAllProductsRouter } from "./export-all-products";
import { fixKnownMisclassificationsRouter } from "./fix-known-misclassifications";
import { diagnoseDatabaseRouter } from "./diagnose-database";
import { findPlateCategoriesRouter } from "./find-plate-categories";
import { getAllCategoriesRouter } from "./get-all-categories";
import { fixProductCategoriesFinalRouter } from "./fix-product-categories-final";
import { fixNullCategoriesRouter } from "./fix-null-categories";
import { checkSyringeFiltersRouter } from "./check-syringe-filters";
import { findGcColumnsRouter } from "./find-gc-columns";
import { createGcCategoriesRouter } from "./create-gc-categories";
import { reclassifyGcProductsRouter } from "./reclassify-gc-products";
import { fixRemainingGcRouter } from "./fix-remaining-gc";
import { checkGcSlugRouter } from "./check-gc-slug";
import { updateYmcTosohRouter } from "./update-ymc-tosoh-router";
import { updateDimensionsRouter } from "./update-dimensions-router";
import { learningCenterRouter } from "./learning-center-api";
import { blogPublishRouter } from "./blog-publish-router";
import { seedArticlesRouter } from "./seed-articles-router";
import { manualImportRouter } from "./manual-import-api";
import { standardsRouter } from "./standards-api";
import { seoDraftPublishRouter } from "./seo-draft-publish-router";
import { seoAutopilotRouter } from "./seo-autopilot/router";
import { internalLinksRouter } from "./internal-links-router";
import { adminProductLookupRouter } from "./admin-product-lookup-router";
import { webAnalyticsRouter } from "./web-analytics-api";
import { methodsRouter } from "./methods-api";
// Removed unused imports: uploadProductImagesBatchRouter, fixCapsSeptaRouter

const PUBLIC_INQUIRY_WINDOW_MS = 10 * 60 * 1000;
const PUBLIC_INQUIRY_MAX_SUBMISSIONS = 5;
const publicInquirySubmissions = new Map<string, { startedAt: number; count: number }>();

function clientAddress(req: { headers: Record<string, string | string[] | undefined> }): string {
  const forwarded = req.headers['x-forwarded-for'];
  const forwardedValue = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return (
    req.headers['cf-connecting-ip']?.toString().trim() ||
    forwardedValue?.split(',')[0]?.trim() ||
    req.headers['x-real-ip']?.toString().trim() ||
    'anonymous'
  );
}

function enforcePublicInquiryRateLimit(req: { headers: Record<string, string | string[] | undefined> }): void {
  const now = Date.now();
  const key = clientAddress(req);
  const current = publicInquirySubmissions.get(key);
  if (!current || now - current.startedAt >= PUBLIC_INQUIRY_WINDOW_MS) {
    publicInquirySubmissions.set(key, { startedAt: now, count: 1 });
    return;
  }

  if (current.count >= PUBLIC_INQUIRY_MAX_SUBMISSIONS) {
    throw new TRPCError({
      code: 'TOO_MANY_REQUESTS',
      message: 'Too many inquiry submissions. Please try again later.',
    });
  }

  current.count += 1;
}


export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,

  // Product routes
  products: router({
    list: publicProcedure
      .input((raw: unknown) => {
        const { productsListInput } = require('./products_list_new');
        return productsListInput.parse(raw);
      })
      .query(async ({ input }) => {
        const { getDb } = await import('./db');
        const { productsListQuery } = await import('./products_list_new');
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        return await productsListQuery(input, db);
      }),

    getBrandStats: publicProcedure
      .input((raw: unknown) => z.object({ categoryId: z.number().optional() }).parse(raw))
      .query(async ({ input }) => {
        const { getDb } = await import('./db');
        const { products } = await import('../drizzle/schema');
        const { and, eq, sql } = await import('drizzle-orm');
        const db = await getDb();
        if (!db) return {} as Record<string, number>;

        const conditions = [eq(products.status, 'active')];
        if (input.categoryId) {
          conditions.push(sql`${products.id} IN (SELECT product_id FROM product_categories WHERE category_id = ${input.categoryId})`);
        }
        const rows = await db
          .select({ brand: products.brand, count: sql<number>`COUNT(*)` })
          .from(products)
          .where(and(...conditions))
          .groupBy(products.brand);
        return Object.fromEntries(
          rows
            .filter((row) => Boolean(row.brand))
            .map((row) => [row.brand, Number(row.count)])
        ) as Record<string, number>;
      }),

    getFilterOptions: publicProcedure
      .input((raw: unknown) => z.object({ categoryId: z.number().optional() }).parse(raw))
      .query(async ({ input }) => {
        const { getDb } = await import('./db');
        const { products } = await import('../drizzle/schema');
        const { and, eq, sql } = await import('drizzle-orm');
        const db = await getDb();
        if (!db) return { productTypes: [], phaseTypes: [] };

        const conditions: any[] = [eq(products.status, 'active')];
        if (input.categoryId) {
          conditions.push(sql`${products.id} IN (SELECT product_id FROM product_categories WHERE category_id = ${input.categoryId})`);
        }
        const whereClause = and(...conditions);
        const [productTypeRows, phaseTypeRows] = await Promise.all([
          db.select({ value: products.productType, count: sql<number>`COUNT(*)` })
            .from(products)
            .where(whereClause)
            .groupBy(products.productType),
          db.select({ value: products.phaseType, count: sql<number>`COUNT(*)` })
            .from(products)
            .where(whereClause)
            .groupBy(products.phaseType),
        ]);
        const normalize = (rows: Array<{ value: string | null; count: number }>) => rows
          .filter((row) => Boolean(row.value?.trim()))
          .map((row) => ({ value: row.value!.trim(), count: Number(row.count || 0) }))
          .sort((left, right) => left.value.localeCompare(right.value));
        return { productTypes: normalize(productTypeRows), phaseTypes: normalize(phaseTypeRows) };
      }),
    
    getByIds: publicProcedure
      .input((raw: unknown) => {
        return z.object({
          productIds: z.array(z.number()),
        }).parse(raw);
      })
      .query(async ({ input }) => {
        return await getProductsByIds(input.productIds);
      }),
    
    getBySlug: publicProcedure
      .input((raw: unknown) => {
        return z.string().parse(raw);
      })
      .query(async ({ input }) => {
        const { getDb } = await import('./db');
        const { products } = await import('../drizzle/schema');
        const { and, eq } = await import('drizzle-orm');
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // Public detail lookups must mirror the active-only catalog policy.
        const result = await db
          .select()
          .from(products)
          .where(and(eq(products.slug, input), eq(products.status, 'active')))
          .limit(1);
        
        return result[0] || null;
      }),
    
    getRelated: publicProcedure
      .input((raw: unknown) => {
        return z.object({
          productId: z.string(),
          limit: z.number().optional().default(6),
        }).parse(raw);
      })
      .query(async ({ input }) => {
        const { getDb } = await import('./db');
        const { products } = await import('../drizzle/schema');
        const { eq, and, or, ne, sql } = await import('drizzle-orm');
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // First, get the current product
        const currentProduct = await db
          .select()
          .from(products)
          .where(eq(products.productId, input.productId))
          .limit(1);
        
        if (!currentProduct || currentProduct.length === 0) {
          return [];
        }
        
        const product = currentProduct[0];
        
        // When a product type is recorded, preserve it as a hard compatibility
        // boundary. This prevents a GC column from being recommended alongside
        // unrelated HPLC columns or SPE cartridges merely because the brand matches.
        const normalizedProductType = product.productType?.trim();
        // Within that boundary, prioritize same brand, listed phase, USP, and dimensions.
        const relatedProducts = await db
          .select()
          .from(products)
          .where(
            and(
              ne(products.id, product.id), // Exclude current product
              eq(products.status, 'active'), // Only active products
              normalizedProductType ? eq(products.productType, normalizedProductType) : undefined,
              or(
                eq(products.brand, product.brand), // Same brand
                product.phaseType ? eq(products.phaseType, product.phaseType) : undefined, // Same phase type
                product.usp ? eq(products.usp, product.usp) : undefined, // Same USP
                // Similar particle size (within 1 µm)
                product.particleSize ? sql`ABS(${products.particleSize} - ${product.particleSize}) <= 1` : undefined,
              )
            )
          )
          .limit(input.limit);
        
        return relatedProducts;
      }),

    getRecommendedForStandard: publicProcedure
      .input((raw: unknown) => z.object({
        standardCategorySlug: z.string().optional(),
        limit: z.number().int().min(3).max(4).optional().default(4),
      }).parse(raw))
      .query(async ({ input }) => {
        const { getDb } = await import('./db');
        const { products } = await import('../drizzle/schema');
        const { and, eq, isNotNull, like, notInArray, or, sql } = await import('drizzle-orm');
        const db = await getDb();
        if (!db) return [];

        const productType = input.standardCategorySlug?.toLowerCase().includes('gc')
          ? 'GC Column'
          : 'HPLC Column';
        const semanticText = or(
          like(products.name, '%C18%'),
          like(products.name, '%c18%'),
          like(products.name, '%Reverse Phase%'),
          like(products.name, '%reverse phase%'),
          like(products.name, '%Reverse-Phase%'),
          like(products.name, '%reverse-phase%'),
          like(products.phaseType, '%C18%'),
          like(products.phaseType, '%c18%'),
          like(products.phaseType, '%Reverse-Phase%'),
          like(products.phaseType, '%reverse-phase%'),
          like(products.phaseType, '%Octadecyl%'),
          like(products.phaseType, '%octadecyl%'),
        );
        const baseConditions = and(
          eq(products.status, 'active'),
          eq(products.productType, productType),
          isNotNull(products.slug),
        );
        const preferred = await db
          .select({
            id: products.id,
            slug: products.slug,
            productId: products.productId,
            name: products.name,
            brand: products.brand,
            imageUrl: products.imageUrl,
            productType: products.productType,
            phaseType: products.phaseType,
            particleSize: products.particleSize,
            poreSize: products.poreSize,
            columnLength: products.columnLength,
            innerDiameter: products.innerDiameter,
          })
          .from(products)
          .where(and(baseConditions, semanticText))
          .orderBy(sql`CASE WHEN ${products.phaseType} LIKE '%C18%' OR ${products.phaseType} LIKE '%c18%' THEN 0 ELSE 1 END`, products.id)
          .limit(input.limit);

        if (preferred.length >= input.limit) return preferred;

        const existingIds = preferred.map((product) => product.id);
        const fallback = await db
          .select({
            id: products.id,
            slug: products.slug,
            productId: products.productId,
            name: products.name,
            brand: products.brand,
            imageUrl: products.imageUrl,
            productType: products.productType,
            phaseType: products.phaseType,
            particleSize: products.particleSize,
            poreSize: products.poreSize,
            columnLength: products.columnLength,
            innerDiameter: products.innerDiameter,
          })
          .from(products)
          .where(and(
            baseConditions,
            existingIds.length > 0 ? notInArray(products.id, existingIds) : undefined,
          ))
          .orderBy(products.id)
          .limit(input.limit - preferred.length);

        return [...preferred, ...fallback];
      }),
  }),

  // Customer messages contain personal contact details and are restricted to authenticated administrators.
  messages: router({
    list: adminProcedure
      .input((raw: unknown) => {
        return z.object({
          status: z.enum(['new', 'read', 'replied', 'closed', 'all']).optional().default('all'),
          page: z.number().optional().default(1),
          pageSize: z.number().optional().default(20),
          search: z.string().optional(),
        }).parse(raw);
      })
      .query(async ({ input }) => {
        const { getDb } = await import('./db');
        const { customerMessages, inquiryNotificationEvents } = await import('../drizzle/schema');
        const { eq, desc, or, sql, and, inArray } = await import('drizzle-orm');
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const conditions = [];
        
        // Status filter
        if (input.status !== 'all') {
          conditions.push(eq(customerMessages.status, input.status));
        }
        
        // Search filter
        if (input.search) {
          const searchTerm = `%${input.search}%`;
          conditions.push(
            or(
              sql`LOWER(${customerMessages.name}) LIKE ${searchTerm.toLowerCase()}`,
              sql`LOWER(${customerMessages.email}) LIKE ${searchTerm.toLowerCase()}`,
              sql`LOWER(${customerMessages.productId}) LIKE ${searchTerm.toLowerCase()}`,
              sql`LOWER(${customerMessages.message}) LIKE ${searchTerm.toLowerCase()}`
            )!
          );
        }
        
        // Build where clause
        const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
        
        // Get total count
        const countResult = await db
          .select({ count: sql<number>`count(*)` })
          .from(customerMessages)
          .where(whereClause);
        const total = countResult[0]?.count || 0;
        
        // Get messages with pagination
        const messages = await db
          .select()
          .from(customerMessages)
          .where(whereClause)
          .orderBy(desc(customerMessages.createdAt))
          .limit(input.pageSize)
          .offset((input.page - 1) * input.pageSize);

        const messageIds = messages.map((message) => message.id);
        const notificationRows = messageIds.length > 0
          ? await db
              .select({
                messageId: inquiryNotificationEvents.messageId,
                status: inquiryNotificationEvents.status,
                attemptCount: inquiryNotificationEvents.attemptCount,
              })
              .from(inquiryNotificationEvents)
              .where(and(
                eq(inquiryNotificationEvents.eventType, "new_message"),
                inArray(inquiryNotificationEvents.messageId, messageIds),
              ))
          : [];
        const notificationByMessageId = new Map(
          notificationRows
            .filter((row) => row.messageId !== null)
            .map((row) => [row.messageId as number, {
              status: row.status,
              attemptCount: row.attemptCount,
            }]),
        );
        
        return {
          messages: messages.map((message) => ({
            ...message,
            notification: notificationByMessageId.get(message.id) || null,
          })),
          total,
          totalPages: Math.ceil(total / input.pageSize),
        };
      }),
    
    updateStatus: adminProcedure
      .input((raw: unknown) => {
        return z.object({
          id: z.number(),
          status: z.enum(['new', 'read', 'replied', 'closed']),
        }).parse(raw);
      })
      .mutation(async ({ input }) => {
        const { getDb } = await import('./db');
        const { customerMessages } = await import('../drizzle/schema');
        const { eq } = await import('drizzle-orm');
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        await db
          .update(customerMessages)
          .set({ status: input.status })
          .where(eq(customerMessages.id, input.id));
        
        return { success: true };
      }),
    
    getStats: adminProcedure
      .query(async () => {
        const { getDb } = await import('./db');
        const { customerMessages, inquiryNotificationEvents } = await import('../drizzle/schema');
        const { eq, sql } = await import('drizzle-orm');
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const stats = await db
          .select({
            status: customerMessages.status,
            count: sql<number>`count(*)`
          })
          .from(customerMessages)
          .groupBy(customerMessages.status);
        
        const statsMap = {
          new: 0,
          read: 0,
          replied: 0,
          closed: 0,
          total: 0,
        };
        
        stats.forEach(stat => {
          statsMap[stat.status as keyof typeof statsMap] = stat.count;
          statsMap.total += stat.count;
        });

        const notificationRows = await db
          .select({
            status: inquiryNotificationEvents.status,
            count: sql<number>`count(*)`,
          })
          .from(inquiryNotificationEvents)
          .groupBy(inquiryNotificationEvents.status);
        const notification = { pending: 0, retry: 0, failed: 0 };
        notificationRows.forEach((row) => {
          if (row.status in notification) {
            notification[row.status as keyof typeof notification] = Number(row.count || 0);
          }
        });
        
        return { ...statsMap, notification };
      }),
    
    create: publicProcedure
      .input((raw: unknown) => {
        return z.object({
          type: z.enum(['inquiry', 'message', 'quote_request']).default('message'),
          name: z.string().min(2, '姓名至少 2 个字符').max(100, '姓名最多 100 个字符'),
          email: z.string().email('请输入有效的邮箱地址'),
          company: z.string().optional(),
          phone: z.string().optional(),
          productId: z.string().optional(),
          productName: z.string().optional(),
          productPartNumber: z.string().max(100, '货号最多 100 个字符').optional(),
          message: z.string().min(10, '留言至少 10 个字符').max(1000, '留言最多 1000 个字符'),
        }).parse(raw);
      })
      .mutation(async ({ input, ctx }) => {
        enforcePublicInquiryRateLimit(ctx.req);
        const { getDb } = await import('./db');
        const { customerMessages } = await import('../drizzle/schema');
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // Insert message into database
        const result = await db.insert(customerMessages).values({
          type: input.type || 'message',
          name: input.name,
          email: input.email,
          company: input.company,
          phone: input.phone,
          productId: input.productId,
          productName: input.productName,
          productPartNumber: input.productPartNumber,
          message: input.message,
          status: 'new',
        });
        
        // Persist a delivery event after the customer record exists. The event worker
        // applies bounded retries, so SMTP errors never roll back a valid submission.
        const messageId = result[0].insertId;
        let notificationQueued = false;
        try {
          const { enqueueInquiryNotification } = await import('./inquiry-notification-worker');
          notificationQueued = await enqueueInquiryNotification(messageId);
        } catch {
          // The submission is intentionally successful even if queueing is temporarily unavailable.
          console.error('[InquiryNotifications] Could not enqueue delivery event');
        }
        
        return {
          success: true,
          messageId,
          notificationQueued,
        };
      }),
  }),

  // Inquiry routes
  inquiries: router({
    create: publicProcedure
      .input((raw: unknown) => {
        return z.object({
          productIds: z.array(z.number()).min(1, '请选择至少一个产品'),
          userInfo: z.object({
            name: z.string().min(2, '姓名至少 2 个字符').max(50, '姓名最多 50 个字符'),
            email: z.string().email('请输入有效的邮箱地址'),
            company: z.string().optional(),
            phone: z.string().optional(),
            message: z.string().max(500, '留言最多 500 个字符').optional(),
          }),
        }).parse(raw);
      })
      .mutation(async () => {
        // The legacy inquiry table requires an authenticated owner (userId).
        // Public product messages are handled by customerMessages.create, which
        // stores the minimum necessary contact data without inventing a userId.
        throw new Error('Direct inquiry creation requires an authenticated account. Use the product inquiry form instead.');
      }),
  }),

  // USP Standards routes
  usp: router({
    listWithProductCount: publicProcedure
      .query(async () => {
        const { getAllUSPStandardsWithProductCount } = await import('./db-usp');
        return await getAllUSPStandardsWithProductCount();
      }),
    
    getByCode: publicProcedure
      .input((raw: unknown) => {
        return z.object({
          code: z.string(),
          productLimit: z.number().optional().default(50),
        }).parse(raw);
      })
      .query(async ({ input }) => {
        const { getUSPStandardWithProducts } = await import('./db-usp');
        return await getUSPStandardWithProducts(input.code, input.productLimit);
      }),
    
    fillProductData: publicProcedure
      .mutation(async () => {
        const { fillProductUSPData } = await import('./db-usp');
        return await fillProductUSPData();
      }),
  }),

  // Resources routes
  resources: router({
    list: publicProcedure
      .input((raw: unknown) => {
        return z.object({
          page: z.number().min(1).optional(),
          pageSize: z.number().min(1).max(100).optional(),
          search: z.string().optional(),
          category: z.string().optional(),
        }).optional().parse(raw);
      })
      .query(async ({ input }) => {
        const page = input?.page || 1;
        const pageSize = input?.pageSize || 12;
        const { getDb } = await import('./db');
        const db = await getDb();
        if (!db) {
          return { items: [], total: 0, page, pageSize };
        }

        const { resources } = await import('../drizzle/schema');
        const { eq, like, and, desc, inArray } = await import('drizzle-orm');
        const { articleCategoryVariants } = await import('../shared/articleCategoryNames');

        // The public Resource Center must expose only pages that the SSR layer
        // is willing to serve as indexable content. This prevents clients from
        // linking to inactive records that correctly return an HTTP 404.
        const conditions: any[] = [eq(resources.status, "published")];
        if (input?.search) {
          conditions.push(
            like(resources.title, `%${input.search}%`)
          );
        }
        if (input?.category) {
          // The column holds eleven spellings of five families, so a filter on
          // the group has to match every spelling it was recorded under.
          const variants = articleCategoryVariants(input.category);
          conditions.push(variants.length > 0
            ? inArray(resources.category, variants)
            : eq(resources.category, input.category));
        }

        // Get total count
        const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
        const allResources = await db.select().from(resources).where(whereClause);
        const total = allResources.length;

        // Get paginated results
        const offset = (page - 1) * pageSize;
        const results = await db
          .select()
          .from(resources)
          .where(whereClause)
          .orderBy(desc(resources.publishedAt))
          .limit(pageSize)
          .offset(offset);

        return {
          items: results,
          total,
          page,
          pageSize,
        };
      }),

    getBySlug: publicProcedure
      .input((raw: unknown) => {
        return z.object({
          slug: z.string(),
        }).parse(raw);
      })
      .query(async ({ input }) => {
        const { getDb } = await import('./db');
        const db = await getDb();
        if (!db) {
          return null;
        }

        const { resources } = await import('../drizzle/schema');
        const { and, eq } = await import('drizzle-orm');

        const results = await db
          .select()
          .from(resources)
          .where(and(eq(resources.slug, input.slug), eq(resources.status, "published")))
          .limit(1);

        return results.length > 0 ? results[0] : null;
      }),

    listCategories: publicProcedure.query(async () => {
      const { getDb } = await import('./db');
      const db = await getDb();
      if (!db) {
        return [];
      }

      const { resources } = await import('../drizzle/schema');
      const { articleCategoryGroup } = await import('../shared/articleCategoryNames');

      const results = await db
        .select({ category: resources.category })
        .from(resources)
        .groupBy(resources.category);

      // Eleven recorded spellings collapse into the seven families the filter
      // shows, so the badge row does not list "Technical Guides",
      // "technical-guides" and "guide" as three separate choices.
      const groups = new Set<string>();
      for (const row of results) {
        const group = articleCategoryGroup(row.category);
        if (group) groups.add(group);
      }
      return Array.from(groups).sort();
    }),
  }),

  // Category routes
  category: router({
    getAll: publicProcedure
      .query(async () => {
        const { getDb } = await import('./db');
        const { categories } = await import('../drizzle/schema');
        const { asc } = await import('drizzle-orm');
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const result = await db
          .select()
          .from(categories)
          .orderBy(asc(categories.parentId), asc(categories.displayOrder));
        
        return result;
      }),
    
    getWithProductCount: publicProcedure
      .query(async () => {
        const { getDb } = await import('./db');
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // Count only active public products and roll each child count into its
        // ancestors. The catalog navigation shows parent nodes such as Sample
        // Preparation, so a direct-only join incorrectly rendered those nodes as 0.
        const result = await db.execute(`
          WITH RECURSIVE category_tree AS (
            SELECT id AS ancestor_id, id AS descendant_id
            FROM categories
            UNION ALL
            SELECT tree.ancestor_id, child.id AS descendant_id
            FROM category_tree tree
            INNER JOIN categories child ON child.parent_id = tree.descendant_id
          ), category_counts AS (
            SELECT tree.ancestor_id AS category_id,
                   COUNT(DISTINCT pc.product_id) AS productCount
            FROM category_tree tree
            INNER JOIN product_categories pc ON pc.category_id = tree.descendant_id
            INNER JOIN products p ON p.id = pc.product_id AND p.status = 'active'
            GROUP BY tree.ancestor_id
          )
          SELECT
            c.id,
            c.name,
            c.name_en as nameEn,
            c.slug,
            c.parent_id as parentId,
            c.level,
            c.display_order as displayOrder,
            c.is_visible as isVisible,
            c.description,
            c.icon,
            c.created_at as createdAt,
            c.updated_at as updatedAt,
            COALESCE(counts.productCount, 0) as productCount
          FROM categories c
          LEFT JOIN category_counts counts ON counts.category_id = c.id
          ORDER BY c.parent_id, c.display_order
        `);
        
        return Array.isArray(result[0]) ? result[0] : [];
      }),
  }),
  
  // Brand routes
  brand: router({
    getWithProductCount: publicProcedure
      .query(async () => {
        const { getDb } = await import('./db');
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // Use raw SQL query to get brands with product counts
        const result = await db.execute(`
          SELECT 
            brand,
            COUNT(*) as productCount
          FROM products
          WHERE brand IS NOT NULL AND brand != '' AND status = 'active'
          GROUP BY brand
          ORDER BY productCount DESC, brand ASC        `);
        
        return Array.isArray(result[0]) ? result[0] : [];
      }),
  }),
  
  // Seed APII for importing resources

  // Admin API for data management
  admin: adminRouter,

  // List categories API
  listCategories: listCategoriesRouter,


  // Update product category
  updateProductCategory: updateProductCategoryRouter,

  // Update GlycoWorks using mysql2
  updateGlycoWorksMysql2: updateGlycoWorksMysql2Router,
  cleanupProductCategories: cleanupProductCategoriesRouter,
  checkDataConsistency: checkDataConsistencyRouter,
  describeProductsTable: describeProductsTableRouter,

  // Query categories
  queryCategories: queryCategoriesRouter,

  // Full consistency check
  fullConsistencyCheck: fullConsistencyCheckRouter,

  // Get orphan products
  getOrphanProducts: getOrphanProductsRouter,

  // Batch fix orphan products
  batchFixOrphanProducts: batchFixOrphanProductsRouter,

  // Batch fix orphan products (paginated)
  batchFixOrphanPaginated: batchFixOrphanPaginatedRouter,

  // Export all products
  exportAllProducts: exportAllProductsRouter,

  // Fix known misclassifications
  fixKnownMisclassifications: fixKnownMisclassificationsRouter,

  // Diagnose database structure and categories
  diagnoseDatabase: diagnoseDatabaseRouter,

  // Find plate-related categories
  findPlateCategories: findPlateCategoriesRouter,

  // Get all categories
  getAllCategories: getAllCategoriesRouter,

  // Fix product categories (final version)
  fixProductCategoriesFinal: fixProductCategoriesFinalRouter,

  // Fix products with NULL category_id
  fixNullCategories: fixNullCategoriesRouter,

  // Check syringe filter products
  checkSyringeFilters: checkSyringeFiltersRouter,

  // Find GC column products
  findGcColumns: findGcColumnsRouter,

  // Create GC Column categories
  createGcCategories: createGcCategoriesRouter,

  // Reclassify GC column products
  reclassifyGcProducts: reclassifyGcProductsRouter,

  // Fix remaining GC products
  fixRemainingGc: fixRemainingGcRouter,

  // Check GC categories slug
  checkGcSlug: checkGcSlugRouter,

  // One-time update for YMC and Tosoh product data
  updateYmcTosoh: updateYmcTosohRouter,
  updateDimensions: updateDimensionsRouter,
  
  // Learning Center routes
  learningCenter: learningCenterRouter,

  // Reviewed editorial batch; requires the existing administrator session
  blogPublish: blogPublishRouter,
  
  // Seed articles (one-time operation)
  seedArticles: seedArticlesRouter,
  
  // Manual import articles for testing
  manualImport: manualImportRouter,

  // ANPEL Reference Standards
  standards: standardsRouter,
  // Guarded SEO metadata draft registration and publication
  seoDrafts: seoDraftPublishRouter,
  // Scheduled catalogue-health audit and deterministic SEO repairs
  seoAutopilot: seoAutopilotRouter,
  // Article <-> category <-> product link graph used by server-rendered pages
  internalLinks: internalLinksRouter,
  // Read-only exact product identity lookup for the authenticated administrator
  adminProductLookup: adminProductLookupRouter,
  // First-party conversion analytics (events + form-source snapshots)
  webAnalytics: webAnalyticsRouter,
  // Published method -> step -> consumable selection chains (read-only)
  methods: methodsRouter,
  // Removed unused routers: uploadProductImagesBatch, fixCapsSepta
});

export type AppRouter = typeof appRouter;
