import { mysqlTable, mysqlSchema, AnyMySqlColumn, index, int, varchar, text, decimal, timestamp, foreignKey, mysqlEnum, json } from "drizzle-orm/mysql-core"
import { sql } from "drizzle-orm"

export const aiCache = mysqlTable("ai_cache", {
	id: int().autoincrement().notNull(),
	questionHash: varchar({ length: 64 }).notNull(),
	questionKeywords: text(),
	questionSample: text(),
	answer: text().notNull(),
	hitCount: int().default(0).notNull(),
	likeCount: int().default(0).notNull(),
	dislikeCount: int().default(0).notNull(),
	satisfactionRate: decimal({ precision: 5, scale: 2 }),
	createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
	expiresAt: timestamp({ mode: 'string' }).notNull(),
},
(table) => [
	index("ai_cache_questionHash_unique").on(table.questionHash),
	index("idx_ai_cache_questionHash").on(table.questionHash),
]);

export const aiConversationStats = mysqlTable("ai_conversation_stats", {
	id: int().autoincrement().notNull(),
	statDate: timestamp({ mode: 'string' }).notNull(),
	totalConversations: int().default(0).notNull(),
	totalMessages: int().default(0).notNull(),
	avgMessagesPerConversation: decimal({ precision: 5, scale: 2 }),
	likes: int().default(0).notNull(),
	dislikes: int().default(0).notNull(),
	satisfactionRate: decimal({ precision: 5, scale: 2 }),
	transferToHuman: int().default(0).notNull(),
	cacheHits: int().default(0).notNull(),
	cacheHitRate: decimal({ precision: 5, scale: 2 }),
	llmCost: decimal({ precision: 10, scale: 2 }),
},
(table) => [
	index("ai_conversation_stats_statDate_unique").on(table.statDate),
	index("idx_ai_conversation_stats_statDate").on(table.statDate),
]);

export const aiConversations = mysqlTable("ai_conversations", {
	id: int().autoincrement().notNull(),
	userId: int().references(() => users.id, { onDelete: "cascade" } ),
	sessionId: varchar({ length: 64 }).notNull(),
	consentMode: mysqlEnum(['standard','privacy','anonymous']).notNull(),
	createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
	expiresAt: timestamp({ mode: 'string' }),
	isDeleted: int().default(0).notNull(),
},
(table) => [
	index("ai_conversations_sessionId_unique").on(table.sessionId),
	index("idx_ai_conversations_userId").on(table.userId),
	index("idx_ai_conversations_sessionId").on(table.sessionId),
	index("idx_ai_conversations_expiresAt").on(table.expiresAt),
]);

export const aiMessages = mysqlTable("ai_messages", {
	id: int().autoincrement().notNull(),
	conversationId: int().notNull().references(() => aiConversations.id, { onDelete: "cascade" } ),
	role: mysqlEnum(['user','assistant','system']).notNull(),
	content: text(),
	contentEncrypted: text(),
	feedback: mysqlEnum(['like','dislike','none']).default('none'),
	createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
},
(table) => [
	index("idx_ai_messages_conversationId").on(table.conversationId),
	index("idx_ai_messages_feedback_new").on(table.feedback),
	index("idx_ai_messages_createdAt_new").on(table.createdAt),
]);

export const aiQuestionAnalysis = mysqlTable("ai_question_analysis", {
	id: int().autoincrement().notNull(),
	questionHash: varchar({ length: 64 }).notNull(),
	questionSample: text(),
	askCount: int().default(0).notNull(),
	likeCount: int().default(0).notNull(),
	dislikeCount: int().default(0).notNull(),
	satisfactionRate: decimal({ precision: 5, scale: 2 }),
	lastAskedAt: timestamp({ mode: 'string' }),
},
(table) => [
	index("ai_question_analysis_questionHash_unique").on(table.questionHash),
	index("idx_ai_question_analysis_questionHash").on(table.questionHash),
	index("idx_ai_question_analysis_askCount").on(table.askCount),
	index("idx_ai_question_analysis_satisfactionRate").on(table.satisfactionRate),
]);

export const apiKeys = mysqlTable("api_keys", {
	id: int().autoincrement().notNull(),
	keyHash: varchar({ length: 255 }).notNull(),
	keyPrefix: varchar({ length: 20 }).notNull(),
	name: varchar({ length: 100 }).notNull(),
	description: text(),
	createdBy: int().notNull().references(() => users.id, { onDelete: "cascade" } ),
	permissions: varchar({ length: 255 }).default('resources:create').notNull(),
	isActive: int().default(1).notNull(),
	lastUsedAt: timestamp({ mode: 'string' }),
	expiresAt: timestamp({ mode: 'string' }),
	createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
	updatedAt: timestamp({ mode: 'string' }).defaultNow().onUpdateNow().notNull(),
},
(table) => [
	index("api_keys_keyHash_unique").on(table.keyHash),
	index("idx_api_keys_createdBy").on(table.createdBy),
	index("idx_api_keys_isActive").on(table.isActive),
]);

export const cart = mysqlTable("cart", {
	id: int().autoincrement().notNull(),
	userId: int().notNull(),
	productId: int().notNull(),
	quantity: int().default(1).notNull(),
	notes: text(),
	createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
	updatedAt: timestamp({ mode: 'string' }).defaultNow().onUpdateNow().notNull(),
});

// The live table uses snake_case column names. They must be declared
// explicitly: drizzle's implicit naming would emit `parentId`, `isVisible`
// and friends, and every category query would fail with ER_BAD_FIELD_ERROR.
export const categories = mysqlTable("categories", {
	id: int().autoincrement().notNull(),
	name: varchar({ length: 255 }).notNull(),
	nameEn: varchar('name_en', { length: 255 }),
	slug: varchar({ length: 255 }).notNull(),
	parentId: int('parent_id'),
	level: int().default(1).notNull(),
	displayOrder: int('display_order').default(0),
	isVisible: int('is_visible').default(1).notNull(),
	description: text(),
	icon: varchar({ length: 500 }),
	createdAt: timestamp('created_at', { mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
	updatedAt: timestamp('updated_at', { mode: 'string' }).defaultNow().onUpdateNow().notNull(),
},
(table) => [
	index("categories_slug_unique").on(table.slug),
]);

export const conversionFunnel = mysqlTable("conversion_funnel", {
	id: int().autoincrement().notNull(),
	statDate: timestamp({ mode: 'string' }).notNull(),
	websiteVisits: int().default(0).notNull(),
	aiConversations: int().default(0).notNull(),
	productClicks: int().default(0).notNull(),
	cartAdditions: int().default(0).notNull(),
	inquiriesSubmitted: int().default(0).notNull(),
},
(table) => [
	index("conversion_funnel_statDate_unique").on(table.statDate),
	index("idx_conversion_funnel_statDate").on(table.statDate),
]);

export const inquiries = mysqlTable("inquiries", {
	id: int().autoincrement().notNull(),
	inquiryNumber: varchar({ length: 64 }).notNull(),
	userId: int().notNull(),
	status: mysqlEnum(['pending','quoted','completed','cancelled']).default('pending').notNull(),
	urgency: mysqlEnum(['normal','urgent','very_urgent']).default('normal').notNull(),
	budgetRange: varchar({ length: 100 }),
	applicationNotes: text(),
	deliveryAddress: text(),
	totalItems: int().default(0).notNull(),
	customerNotes: text(),
	adminNotes: text(),
	quotedAt: timestamp({ mode: 'string' }),
	completedAt: timestamp({ mode: 'string' }),
	createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
	updatedAt: timestamp({ mode: 'string' }).defaultNow().onUpdateNow().notNull(),
	conversationId: int(),
},
(table) => [
	index("inquiries_inquiryNumber_unique").on(table.inquiryNumber),
]);

export const inquiryItems = mysqlTable("inquiry_items", {
	id: int().autoincrement().notNull(),
	inquiryId: int().notNull(),
	productId: int().notNull(),
	quantity: int().default(1).notNull(),
	notes: text(),
	quotedPrice: varchar({ length: 50 }),
	createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
});

export const llmCostTracking = mysqlTable("llm_cost_tracking", {
	id: int().autoincrement().notNull(),
	conversationId: int().references(() => aiConversations.id, { onDelete: "set null" } ),
	tokenCount: int().notNull(),
	cost: decimal({ precision: 10, scale: 6 }).notNull(),
	model: varchar({ length: 50 }).default('gpt-3.5-turbo').notNull(),
	timestamp: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
},
(table) => [
	index("idx_llm_cost_tracking_conversationId").on(table.conversationId),
	index("idx_llm_cost_tracking_timestamp").on(table.timestamp),
]);

export const productCategories = mysqlTable("product_categories", {
	id: int().autoincrement().notNull(),
	productId: int('product_id').notNull().references(() => products.id, { onDelete: "cascade" } ),
	categoryId: int('category_id').notNull().references(() => categories.id, { onDelete: "cascade" } ),
	isPrimary: int('is_primary').default(0).notNull(),
	createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
},
(table) => [
	index("unique_product_category").on(table.productId, table.categoryId),
]);

export const products = mysqlTable("products", {
	id: int().autoincrement().notNull(),
	productId: varchar({ length: 128 }).notNull(),
	partNumber: varchar({ length: 128 }).notNull(),
	brand: varchar({ length: 64 }).notNull(),
	prefix: varchar({ length: 16 }).notNull(),
	name: text(),
	description: text(),
	status: varchar({ length: 32 }).default('new').notNull(),
	createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
	updatedAt: timestamp({ mode: 'string' }).defaultNow().onUpdateNow().notNull(),
	detailedDescription: text(),
	specifications: json(),
	particleSize: varchar({ length: 50 }),
	poreSize: varchar({ length: 50 }),
	columnLength: varchar({ length: 50 }),
	innerDiameter: varchar({ length: 50 }),
	phRange: varchar({ length: 50 }),
	maxPressure: varchar({ length: 50 }),
	maxTemperature: varchar({ length: 50 }),
	usp: varchar({ length: 50 }),
	applications: text(),
	imageUrl: varchar({ length: 500 }),
	catalogUrl: varchar({ length: 500 }),
	technicalDocsUrl: text(),
	phaseType: varchar({ length: 100 }),
	particleSizeNum: int(),
	poreSizeNum: int(),
	columnLengthNum: int(),
	innerDiameterNum: int(),
	phMin: int(),
	phMax: int(),
	productType: varchar({ length: 100 }),
	descriptionQuality: mysqlEnum(['high','medium','low','extracted','none']).default('none'),
	slug: varchar({ length: 128 }),
	category: varchar({ length: 100 }),
	categoryId: int('category_id').references(() => categories.id, { onDelete: "set null" }),
	metaTitle: varchar({ length: 70 }),
	metaDescription: varchar({ length: 160 }),
	manufacturerPartNumber: varchar('manufacturer_part_number', { length: 255 }),
	carbonLoad: varchar('carbon_load', { length: 64 }),
	uspCode: varchar('usp_code', { length: 64 }),
},
(table) => [
	index("products_productId_unique").on(table.productId),
]);

export const resourceCategories = mysqlTable("resource_categories", {
	id: int().autoincrement().notNull(),
	name: varchar({ length: 100 }).notNull(),
	slug: varchar({ length: 100 }).notNull(),
	description: text(),
	displayOrder: int().default(0).notNull(),
	createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
	updatedAt: timestamp({ mode: 'string' }).defaultNow().onUpdateNow().notNull(),
},
(table) => [
	index("resource_categories_slug_unique").on(table.slug),
]);

export const resourcePostTags = mysqlTable("resource_post_tags", {
	postId: int().notNull().references(() => resources.id, { onDelete: "cascade" } ),
	tagId: int().notNull().references(() => resourceTags.id, { onDelete: "cascade" } ),
	createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
},
(table) => [
	index("pk_resource_post_tags").on(table.postId, table.tagId),
	index("idx_resource_post_tags_postId").on(table.postId),
	index("idx_resource_post_tags_tagId").on(table.tagId),
]);

export const resourceTags = mysqlTable("resource_tags", {
	id: int().autoincrement().notNull(),
	name: varchar({ length: 50 }).notNull(),
	slug: varchar({ length: 50 }).notNull(),
	createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
},
(table) => [
	index("resource_tags_name_unique").on(table.name),
	index("resource_tags_slug_unique").on(table.slug),
]);

export const resources = mysqlTable("resources", {
	id: int().autoincrement().notNull(),
	title: varchar({ length: 255 }).notNull(),
	slug: varchar({ length: 255 }).notNull(),
	content: text().notNull(),
	excerpt: text(),
	category: varchar({ length: 50 }),
	author: varchar({ length: 100 }),
	publishedAt: timestamp({ mode: 'string' }),
	tags: json(),
	status: varchar({ length: 20 }),
	views: int().default(0),
	createdAt: timestamp({ mode: 'string' }),
	updatedAt: timestamp({ mode: 'string' }),
},
(table) => [
	index("resources_slug_unique").on(table.slug),
]);
export type Resource = typeof resources.$inferSelect;
export type InsertResource = typeof resources.$inferInsert;

export const users = mysqlTable("users", {
	id: int().autoincrement().notNull(),
	openId: varchar({ length: 64 }),
	name: text(),
	email: varchar({ length: 320 }).notNull(),
	loginMethod: varchar({ length: 64 }),
	role: mysqlEnum(['user','admin']).default('user').notNull(),
	createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
	updatedAt: timestamp({ mode: 'string' }).defaultNow().onUpdateNow().notNull(),
	lastSignedIn: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
	company: varchar({ length: 255 }),
	phone: varchar({ length: 50 }),
	country: varchar({ length: 100 }),
	industry: varchar({ length: 100 }),
	purchasingRole: varchar({ length: 100 }),
	annualPurchaseVolume: varchar({ length: 100 }),
	emailVerified: int().default(0).notNull(),
	passwordHash: varchar({ length: 255 }),
	customerTier: mysqlEnum(['regular','vip']).default('regular'),
	consentMode: mysqlEnum(['standard','privacy']).default('standard'),
	consentTimestamp: timestamp({ mode: 'string' }),
},
(table) => [
	index("users_openId_unique").on(table.openId),
]);

// Type exports
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// 独立的管理员邮件登录令牌。仅存储不可逆哈希，原始令牌绝不写入数据库。
export const adminAccessLoginTokens = mysqlTable("admin_access_login_tokens", {
	id: int().autoincrement().notNull().primaryKey(),
	tokenHash: varchar("token_hash", { length: 64 }).notNull(),
	email: varchar({ length: 320 }).notNull(),
	expiresAt: timestamp("expires_at", { mode: "string" }).notNull(),
	usedAt: timestamp("used_at", { mode: "string" }),
	createdAt: timestamp("created_at", { mode: "string" }).default("CURRENT_TIMESTAMP").notNull(),
},
(table) => [
	index("admin_access_login_tokens_token_hash_unique").on(table.tokenHash),
	index("idx_admin_access_login_tokens_expires_at").on(table.expiresAt),
]);

// USP Standards table
export const uspStandards = mysqlTable("usp_standards", {
	id: int().autoincrement().notNull(),
	code: varchar({ length: 10 }).notNull(),
	name: varchar({ length: 100 }).notNull(),
	description: text(),
	chemicalName: varchar('chemical_name', { length: 200 }),
	commonApplications: text('common_applications'),
	isPopular: int('is_popular').default(0).notNull(),
	createdAt: timestamp('created_at', { mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
	updatedAt: timestamp('updated_at', { mode: 'string' }).defaultNow().onUpdateNow().notNull(),
},
(table) => [
	index("usp_standards_code_unique").on(table.code),
	index("idx_usp_standards_is_popular").on(table.isPopular),
]);

export type USPStandard = typeof uspStandards.$inferSelect;
export type InsertUSPStandard = typeof uspStandards.$inferInsert;

// 客户留言/询价表
export const customerMessages = mysqlTable("customer_messages", {
  id: int().autoincrement().notNull().primaryKey(),
  
  // 留言类型：inquiry(询价), message(留言), quote_request(报价请求)
  type: mysqlEnum(['inquiry', 'message', 'quote_request']).notNull(),
  
  // 客户信息
  name: varchar({ length: 100 }).notNull(),
  email: varchar({ length: 255 }).notNull(),
  phone: varchar({ length: 50 }),
  company: varchar({ length: 255 }),
  
  // 留言内容
  subject: varchar({ length: 255 }),
  message: text().notNull(),
  
  // 产品信息（如果是产品相关）
  productId: varchar({ length: 50 }),
  productName: varchar({ length: 255 }),
  productPartNumber: varchar({ length: 100 }),
  
  // 状态管理
  status: mysqlEnum(['new', 'read', 'replied', 'closed']).default('new').notNull(),
  
  // IP和用户代理（用于防垃圾）
  ipAddress: varchar({ length: 45 }),
  userAgent: text(),
  
  // 时间戳
  createdAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
  updatedAt: timestamp({ mode: 'string' }).defaultNow().onUpdateNow().notNull(),
  repliedAt: timestamp({ mode: 'string' }),
},
(table) => [
  index("idx_customer_messages_type").on(table.type),
  index("idx_customer_messages_status").on(table.status),
  index("idx_customer_messages_email").on(table.email),
  index("idx_customer_messages_createdAt").on(table.createdAt),
  index("idx_customer_messages_productId").on(table.productId),
]);

export type CustomerMessage = typeof customerMessages.$inferSelect;
export type InsertCustomerMessage = typeof customerMessages.$inferInsert;

// Notification events intentionally store no customer contact details or message body.
// They provide a durable audit trail for delivery, limited retries, and SLA escalation.
export const inquiryNotificationEvents = mysqlTable("inquiry_notification_events", {
  id: int().autoincrement().notNull().primaryKey(),
  messageId: int("message_id"),
  eventType: mysqlEnum("event_type", ["new_message", "daily_summary", "sla24", "sla48"]).notNull(),
  dedupeKey: varchar("dedupe_key", { length: 191 }).notNull(),
  status: mysqlEnum("status", ["pending", "retry", "sent", "failed"]).default("pending").notNull(),
  attemptCount: int("attempt_count").default(0).notNull(),
  nextAttemptAt: timestamp("next_attempt_at", { mode: "string" }).notNull(),
  sentAt: timestamp("sent_at", { mode: "string" }),
  lastErrorCode: varchar("last_error_code", { length: 64 }),
  createdAt: timestamp("created_at", { mode: "string" }).default("CURRENT_TIMESTAMP").notNull(),
  updatedAt: timestamp("updated_at", { mode: "string" }).defaultNow().onUpdateNow().notNull(),
},
(table) => [
  index("idx_inquiry_notification_events_message_id").on(table.messageId),
  index("idx_inquiry_notification_events_status_due").on(table.status, table.nextAttemptAt),
  index("idx_inquiry_notification_events_dedupe_key").on(table.dedupeKey),
]);

export type InquiryNotificationEvent = typeof inquiryNotificationEvents.$inferSelect;

// Public technical SEO monitoring stores only URL-level availability and markup health.
// It intentionally contains no Search Console credentials, visitor data, search metrics, or customer data.
export const seoMonitoringRuns = mysqlTable("seo_monitoring_runs", {
  id: int().autoincrement().notNull().primaryKey(),
  status: mysqlEnum("status", ["running", "completed", "failed"]).default("running").notNull(),
  targetCount: int("target_count").notNull(),
  healthyCount: int("healthy_count").default(0).notNull(),
  unhealthyCount: int("unhealthy_count").default(0).notNull(),
  alertSent: int("alert_sent").default(0).notNull(),
  startedAt: timestamp("started_at", { mode: "string" }).default("CURRENT_TIMESTAMP").notNull(),
  completedAt: timestamp("completed_at", { mode: "string" }),
},
(table) => [
  index("idx_seo_monitoring_runs_started_at").on(table.startedAt),
]);

export const seoMonitoringUrlResults = mysqlTable("seo_monitoring_url_results", {
  id: int().autoincrement().notNull().primaryKey(),
  runId: int("run_id").notNull().references(() => seoMonitoringRuns.id, { onDelete: "cascade" }),
  targetKey: varchar("target_key", { length: 32 }).notNull(),
  url: varchar({ length: 500 }).notNull(),
  httpStatus: int("http_status"),
  canonicalValid: int("canonical_valid").default(0).notNull(),
  robotsIndexable: int("robots_indexable").default(0).notNull(),
  ssrContentPresent: int("ssr_content_present").default(0).notNull(),
  structuredDataValid: int("structured_data_valid").default(0).notNull(),
  imageAccessible: int("image_accessible"),
  failureCode: varchar("failure_code", { length: 64 }),
  createdAt: timestamp("created_at", { mode: "string" }).default("CURRENT_TIMESTAMP").notNull(),
},
(table) => [
  index("idx_seo_monitoring_url_results_run_id").on(table.runId),
  index("idx_seo_monitoring_url_results_target_key").on(table.targetKey, table.createdAt),
]);

export type SeoMonitoringRun = typeof seoMonitoringRuns.$inferSelect;
export type SeoMonitoringUrlResult = typeof seoMonitoringUrlResults.$inferSelect;

// SEO draft automation stores only product metadata drafts and minimal GSC metrics.
// The scheduled worker never updates products; publication occurs only through a guarded admin transaction.
export const seoDraftRuns = mysqlTable("seo_draft_runs", {
  id: int().autoincrement().notNull().primaryKey(),
  status: mysqlEnum("status", ["running", "completed", "failed", "blocked"]).default("running").notNull(),
  windowStart: varchar("window_start", { length: 10 }),
  windowEnd: varchar("window_end", { length: 10 }),
  scannedRowCount: int("scanned_row_count").default(0).notNull(),
  candidateCount: int("candidate_count").default(0).notNull(),
  draftCount: int("draft_count").default(0).notNull(),
  rejectedCount: int("rejected_count").default(0).notNull(),
  blockedReasonCode: varchar("blocked_reason_code", { length: 64 }),
  startedAt: timestamp("started_at", { mode: "string" }).default("CURRENT_TIMESTAMP").notNull(),
  completedAt: timestamp("completed_at", { mode: "string" }),
},
(table) => [
  index("idx_seo_draft_runs_started_at").on(table.startedAt),
]);

export const seoMetadataDrafts = mysqlTable("seo_metadata_drafts", {
  id: int().autoincrement().notNull().primaryKey(),
  runId: int("run_id").notNull().references(() => seoDraftRuns.id, { onDelete: "cascade" }),
  productId: int("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
  status: mysqlEnum("status", ["pending_review", "approved", "rejected", "published", "blocked", "stale"]).default("pending_review").notNull(),
  canonicalUrl: varchar("canonical_url", { length: 500 }).notNull(),
  slug: varchar({ length: 128 }).notNull(),
  brand: varchar({ length: 64 }).notNull(),
  partNumber: varchar("part_number", { length: 128 }).notNull(),
  productType: varchar("product_type", { length: 100 }),
  sourceQuery: varchar("source_query", { length: 512 }).notNull(),
  gscClicks: decimal("gsc_clicks", { precision: 14, scale: 3 }).default("0").notNull(),
  gscImpressions: decimal("gsc_impressions", { precision: 14, scale: 3 }).default("0").notNull(),
  gscCtr: decimal("gsc_ctr", { precision: 12, scale: 8 }).default("0").notNull(),
  gscPosition: decimal("gsc_position", { precision: 12, scale: 4 }).default("0").notNull(),
  currentMetaTitle: varchar("current_meta_title", { length: 70 }),
  currentMetaDescription: varchar("current_meta_description", { length: 160 }),
  draftMetaTitle: varchar("draft_meta_title", { length: 70 }),
  draftMetaDescription: varchar("draft_meta_description", { length: 160 }),
  evidenceJson: json("evidence_json"),
  qaJson: json("qa_json"),
  modelName: varchar("model_name", { length: 100 }),
  rejectionCode: varchar("rejection_code", { length: 64 }),
  reviewedAt: timestamp("reviewed_at", { mode: "string" }),
  publishedAt: timestamp("published_at", { mode: "string" }),
  createdAt: timestamp("created_at", { mode: "string" }).default("CURRENT_TIMESTAMP").notNull(),
  updatedAt: timestamp("updated_at", { mode: "string" }).defaultNow().onUpdateNow().notNull(),
},
(table) => [
  index("idx_seo_metadata_drafts_run_id").on(table.runId),
  index("idx_seo_metadata_drafts_product_id").on(table.productId),
  index("idx_seo_metadata_drafts_status_updated_at").on(table.status, table.updatedAt),
  index("idx_seo_metadata_drafts_slug").on(table.slug),
]);

export type SeoDraftRun = typeof seoDraftRuns.$inferSelect;
export type SeoMetadataDraft = typeof seoMetadataDrafts.$inferSelect;

// ============================================
// Learning Center Tables
// ============================================

// Authors table
export const authors = mysqlTable("authors", {
  id: int("id").autoincrement().notNull(),
  slug: varchar("slug", { length: 100 }).notNull(),
  fullName: varchar("full_name", { length: 100 }).notNull(),
  title: varchar("title", { length: 150 }).notNull(),
  yearsOfExperience: int("years_of_experience").notNull(),
  education: varchar("education", { length: 255 }),
  expertise: text("expertise"),
  biography: text("biography").notNull(),
  photoUrl: varchar("photo_url", { length: 500 }),
  createdAt: timestamp("created_at", { mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
  updatedAt: timestamp("updated_at", { mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
},
(table) => [
  index("authors_slug_unique").on(table.slug),
  index("idx_authors_slug").on(table.slug),
]);

export type Author = typeof authors.$inferSelect;
export type InsertAuthor = typeof authors.$inferInsert;

// Articles table
export const articles = mysqlTable("articles", {
  id: int("id").autoincrement().notNull(),
  slug: varchar("slug", { length: 200 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  authorId: int("author_id").notNull().references(() => authors.id, { onDelete: "restrict" }),
  category: mysqlEnum("category", ['application-notes', 'technical-guides', 'industry-trends', 'literature-reviews']).notNull(),
  applicationArea: mysqlEnum("application_area", ['pharmaceutical', 'environmental', 'food-safety', 'biopharmaceutical', 'clinical', 'chemical']).notNull(),
  content: text("content").notNull(),
  metaDescription: varchar("meta_description", { length: 255 }),
  keywords: text("keywords"),
  publishedDate: timestamp("published_date", { mode: 'string' }).notNull(),
  viewCount: int("view_count").default(0).notNull(),
  createdAt: timestamp("created_at", { mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
  updatedAt: timestamp("updated_at", { mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
},
(table) => [
  index("articles_slug_unique").on(table.slug),
  index("idx_articles_slug").on(table.slug),
  index("idx_articles_authorId").on(table.authorId),
  index("idx_articles_category").on(table.category),
  index("idx_articles_applicationArea").on(table.applicationArea),
  index("idx_articles_publishedDate").on(table.publishedDate),
]);

export type Article = typeof articles.$inferSelect;
export type InsertArticle = typeof articles.$inferInsert;

// Literature table
// Literature table - FIXED VERSION
export const literature = mysqlTable("literature", {
  id: int('id').autoincrement().notNull(),
  slug: varchar('slug', { length: 200 }).notNull(),
  title: varchar('title', { length: 500 }).notNull(),
  authors: varchar('authors', { length: 500 }).notNull(),
  journal: varchar('journal', { length: 255 }).notNull(),
  year: int('year').notNull(),
  doi: varchar('doi', { length: 255 }),
  url: varchar('url', { length: 1000 }).notNull(),
  applicationArea: mysqlEnum("application_area", ['pharmaceutical', 'environmental', 'food-safety', 'biopharmaceutical', 'clinical', 'chemical']).notNull(),
  summary: text('summary').notNull(),
  keyFindings: text('key_findings'),
  relevance: text('relevance'),
  keywords: text('keywords'),
  addedDate: timestamp('added_date', { mode: 'string' }).notNull(),
  viewCount: int('view_count').default(0).notNull(),
  createdAt: timestamp('created_at', { mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
  updatedAt: timestamp('updated_at', { mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
  // Enhanced content fields
  originalPaperUrl: varchar('original_paper_url', { length: 500 }),
  expandedAnalysis: text('expanded_analysis'),
  methodologyDetails: json('methodology_details'),
  practicalGuide: text('practical_guide'),
  contentEnhanced: int('content_enhanced').default(0).notNull(),
  enhancedAt: timestamp('enhanced_at', { mode: 'string' }),
},
(table) => [
  index("literature_slug_unique").on(table.slug),
  index("idx_literature_slug").on(table.slug),
  index("idx_literature_applicationArea").on(table.applicationArea),
  index("idx_literature_year").on(table.year),
  index("idx_literature_addedDate").on(table.addedDate),
]);

export type Literature = typeof literature.$inferSelect;
export type InsertLiterature = typeof literature.$inferInsert;

// Article-Product relationship table
export const articleProducts = mysqlTable("article_products", {
  id: int().autoincrement().notNull(),
  articleId: int().notNull().references(() => articles.id, { onDelete: "cascade" }),
  productId: int().notNull().references(() => products.id, { onDelete: "cascade" }),
  createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
},
(table) => [
  index("idx_article_products_articleId").on(table.articleId),
  index("idx_article_products_productId").on(table.productId),
]);

// Literature-Product relationship table
export const literatureProducts = mysqlTable("literature_products", {
  id: int().autoincrement().notNull(),
  literatureId: int().notNull().references(() => literature.id, { onDelete: "cascade" }),
  productId: int().notNull().references(() => products.id, { onDelete: "cascade" }),
  createdAt: timestamp({ mode: 'string' }).default('CURRENT_TIMESTAMP').notNull(),
},
(table) => [
  index("idx_literature_products_literatureId").on(table.literatureId),
  index("idx_literature_products_productId").on(table.productId),
]);
