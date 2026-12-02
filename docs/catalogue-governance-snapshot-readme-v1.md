# ROWELL Catalogue Governance Snapshot v1

## Purpose

This is a **read-only** administrator aid for catalogue retention, legacy URL review, category evidence review, and future migration planning. It does not change product records, URLs, SEO metadata, status, redirects, or sitemap membership.

The public website and the `standards_products` model are not changed by this tool. It reads only the `products` model through the protected `adminProductLookup.governanceSnapshot` tRPC procedure.

## How to read the snapshot

1. Sign in with a valid administrator session.
2. Open `/admin/product-lookup`.
3. In **Catalogue Governance Snapshot**, choose one status filter: `All records`, `Active`, `Inactive`, or `New`.
4. Click **Read governance snapshot**.
5. Use **Previous** and **Next** to review pages. The page size is currently 100 records; the server caps the procedure at 200 records per page.

If the browser does not have an administrator session, the expected result is HTTP 403. This is an access-control result, not a product-data result. Do not attempt to bypass it or infer inactive/history data from the public website.

The status filter matches the stored `products.status` value exactly. `New` means the literal database status `new`; it does not automatically mean recently created. `Inactive` returns only records explicitly stored with status `inactive`; records with any other non-active value are not silently reclassified.

## Fields shown for review

The table intentionally shows only the minimum fields needed for catalogue governance:

- `id`
- `status`
- `brand`
- `partNumber`
- `slug`
- `category`
- `manufacturerPartNumber`
- `catalogUrl`

The server response also contains bounded review metadata for authenticated internal use, including `productId`, `name`, `categoryId`, `description`, `specifications`, `imageUrl`, `technicalDocsUrl`, `metaTitle`, `metaDescription`, and timestamps. It is not a public endpoint and must not be copied into public pages without evidence review.

## Local evidence-audit utility

After an administrator has obtained an approved JSON snapshot export, the local analyzer can produce a review queue without connecting to production:

```bash
pnpm audit:governance ./snapshot.json ./governance-audit.json
```

The analyzer flags missing product identity, category, specifications, description, catalogue URL, technical-document URL, explicit inactive records with a slug, normalized duplicate part numbers, and commercial text embedded in specifications such as prices, currency, cart actions, stock, shipping, or delivery claims. It reports evidence-needed rows but never makes a redirect, 404, deletion, category, or product-data decision.

## Export boundary

The current milestone provides authenticated paginated reading; it does **not** add a public export endpoint and does **not** write an export file to production storage. For an audit export, an administrator should capture the reviewed pages through an approved internal workflow, preserving the selected filter, page number, retrieval date, and source commit. Any export must remain access-controlled and must not be published as a public sitemap, feed, or download.

Before any future CSV/JSON export is implemented, it must preserve the same rules:

- administrator authentication is mandatory;
- export is read-only and paginated;
- `products` and `standards_products` remain separate;
- no prices, inventory, lead times, MOQ, compatibility, or replacement claims are inferred;
- no record is deleted, migrated, redirected, or reclassified by the export operation.

## Proposed inactive/history URL preview shape

This is a planning shape only. It is not a write instruction and is not currently persisted:

```json
{
  "recordId": 123,
  "source": "products",
  "status": "inactive",
  "brand": "Example",
  "partNumber": "EXAMPLE-123",
  "manufacturerPartNumber": null,
  "currentSlug": "example-123",
  "historicalPaths": [
    "/products/EXAMPLE-123",
    "/product/example-123"
  ],
  "canonicalPath": "/products/example-123",
  "urlDecision": "REVIEW",
  "httpExpectation": "404_OR_EVIDENCE_BASED_REDIRECT",
  "evidence": {
    "catalogUrl": null,
    "technicalDocsUrl": null,
    "verifiedAt": null,
    "sourceNotes": []
  },
  "redirectTarget": null,
  "redirectReason": null,
  "reviewState": "PENDING_MANUAL_EVIDENCE"
}
```

### Allowed planning decisions

- `KEEP_ACTIVE`: evidence supports retaining the current active page.
- `KEEP_INACTIVE_REVIEW`: record is retained internally while evidence is reviewed.
- `REDIRECT_REVIEW`: a redirect may be considered only when a documented, exact destination exists.
- `404_REVIEW`: a real 404 may be considered when no valid product or resource destination exists.
- `DUPLICATE_REVIEW`: possible normalized part-number duplicate; no automatic merge.

No planning decision in this document authorizes a database update, redirect, deletion, or public claim. Those require a separate reviewed change set and explicit release step.
