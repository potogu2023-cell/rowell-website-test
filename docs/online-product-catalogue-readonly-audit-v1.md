# Online Product Catalogue Read-only Audit v1

**Scope:** Existing `products` catalogue before any migration or retirement.
**Mode:** Read-only review of repository logic and previously captured database query snapshots.
**Production database writes:** None.

## Findings

1. The online catalogue has real customer value. The application already supports server-side search, brand/category filters, recorded specification filters, product detail pages, inquiry actions, active-status filtering, canonical metadata, and related product logic.
2. The database model can represent the new catalogue, including internal `productId`, `partNumber`, `brand`, product-line fields, recorded specifications, catalogue URLs, technical document URLs, image URLs, manufacturer part numbers, SEO fields, and active status.
3. Previously captured query snapshots show that the dataset has changed over time. Examples include totals of 2,689, 2,863, and 2,907 records in different snapshots, and different counts for Shimadzu. These are not treated as a live source of truth.
4. Older snapshots also show quality risks that justify staged migration rather than immediate deletion: missing descriptions/specifications in some cohorts, uncategorized records in intermediate snapshots, duplicate part-number cases, and placeholder or shared image paths in historical records.
5. The current public detail query intentionally returns active records only. This is compatible with the planned retirement policy, but each legacy URL still needs a live existence/status audit before redirect, retention, or 404 treatment.

## Decisions from the audit

- Do not delete the old product catalogue based on historical snapshots.
- Do not promote every existing record into the new catalogue.
- Do not infer PDF coverage, specifications, compatibility, stock, price, lead time, or MOQ from a title or shared image.
- Treat the new PDF catalogue set as a product-line reference layer and evidence source, not as an automatic product-row import.
- Preserve the existing 14 protected SEO experiment pages and keep `products` physically separate from `standards_products`.

## Required live read-only input for the next migration batch

A current, read-only export or query result is required with at least:

- `id`, `productId`, `partNumber`, `brand`, `name`, `status`, `slug`;
- `productType`, `category`, `categoryId`;
- `description`, `detailedDescription`, `specifications`;
- `manufacturerPartNumber`, `particleSize`, `poreSize`, `carbonLoad`, `phRange`, `uspCode`;
- `catalogUrl`, `technicalDocsUrl`, `imageUrl`;
- `metaTitle`, `metaDescription`, `createdAt`, `updatedAt`.

The export must be timestamped and marked as read-only. The first migration batch should be limited to a small, representative set mapped to the v2.0 catalogue product lines. It must produce a preview and a URL decision list before any production write or retirement action.

## Stage gate

The online catalogue prototype and the structural PDF mapping are complete. The old-catalogue retirement/migration stage is **not yet authorized for data action** because the available snapshots are historical and inconsistent. The next safe action is to obtain a current read-only dataset, validate a small sample against the PDFs and authoritative product evidence, then generate a reviewable migration preview.
