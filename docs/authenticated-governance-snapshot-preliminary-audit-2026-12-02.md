# ROWELL Authenticated Governance Snapshot — Preliminary Audit

**Capture date:** 2026-12-02

**Access method:** authenticated My Browser session, protected administrator tRPC query

**Source route:**

```text
https://www.rowellhplc.com/api/trpc/adminProductLookup.governanceSnapshot?input={"json":{"status":"all","page":N,"pageSize":200}}
```

This is an internal, read-only audit record. It authorizes no database update, deletion, migration, redirect, 404 decision, or public publication.

## Confirmed production response

The authenticated endpoint returned HTTP 200 for `status=all`, `pageSize=200`.

- Total records reported: **2,751**
- Total pages at page size 200: **14**
- The earlier public active-only audit reported 2,644 active records. These figures must not be combined: the new snapshot is a broader status-inclusive dataset.
- The deployed public page was still based on production commit `c9e0f69`, so the locally developed governance panel was not yet visible in production. The protected endpoint itself was available.

## Page-level preliminary findings

The following findings are based only on pages that were actually retrieved and parsed. They are not full-dataset estimates.

### Page 1, page size 200

- Rows audited: 200
- Rows requiring evidence review: 200
- Missing `specifications`: 200
- Missing `manufacturerPartNumber`: 164
- Missing `catalogUrl`: 69
- Missing `technicalDocsUrl`: 200

### Page 1, page size 100 cross-check

An earlier page-size-100 request returned the same total of 2,751 and 28 pages. In those 100 rows:

- Missing `specifications`: 100
- Missing `manufacturerPartNumber`: 99
- Missing `catalogUrl`: 53
- Missing `technicalDocsUrl`: 100

This was used only as a consistency check; it must not be added to the page-size-200 counts.

### Pages 2–4

Pages 2, 3, and 4 were opened and saved for continued parsing. They show, among other records, SPE cartridges, Shimadzu GC columns, Merck columns, and Waters columns. No write operation was performed.

### Page 5, page size 200

- Rows audited: 200
- Rows requiring evidence review: 200
- **136 rows flagged for commercial text embedded in `specifications`**.

Observed contamination in the retrieved Thermo Fisher records included fields or values resembling:

- `Precio (EUR)` and explicit EUR amounts;
- `Price` / currency-like values;
- `Añadir al carro de la compra` / add-to-cart text;
- account, order, procurement, and site-navigation labels;
- `Unit Size` and other retail-page navigation content mixed into the specification JSON.

These values are not approved technical evidence. They must not be copied into public specifications, Product JSON-LD, metadata, articles, or customer-facing commercial claims. They require field-level cleanup or quarantine before any publication decision.

## Safety decision

The audit utility now flags `commercial_claim_in_specifications` in addition to missing evidence. A row with that flag remains `EVIDENCE_NEEDED`, even if the specifications field is non-empty.

The utility continues to guarantee:

- no database writes;
- no route or sitemap changes;
- no automatic redirect or 404 decision;
- no automatic category reassignment;
- no automatic price, availability, delivery, MOQ, compatibility, or replacement claim.

## Next audit step

Retrieve and parse the remaining pages 6–14, then produce a full status-inclusive evidence report. Only after the complete report is reviewed should any separate, evidence-based cleanup batch be designed. No production write is authorized by this preliminary audit.
