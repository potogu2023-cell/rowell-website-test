# ROWELL Product Catalogue & Legacy URL Governance — Read-only Preview v1

- **Captured at (UTC):** 2026-12-01T14:42:17.723559+00:00
- **Source:** public `products.list` API, active catalogue only
- **Records returned:** 2644 / API total 2644
- **Write mode:** no database or URL changes performed

## Executive result

This is a current public read-only baseline for the next governance stage. It is not a deletion, migration, redirect, or publication list. Records not exposed by the active public API (including inactive records and historical URLs) require a separate protected read-only export before any legacy URL decision.

## Dataset quality signals

| Signal | Count | Interpretation |
|---|---:|---|
| Duplicate normalized part numbers | 2 groups / 4 records | Review for duplicate listings; no automatic merge or deletion |
| Missing image URL | 0 | Image evidence/generation queue candidate |
| Placeholder/default image URL | 0 | Requires visual asset review |
| Image URL present and non-placeholder by string check | 2644 | URL presence is not proof of product accuracy |
| Missing part number | 0 | Candidate for evidence review; do not infer values |
| Missing brand | 0 | Candidate for evidence review; do not infer values |
| Missing name | 0 | Candidate for evidence review; do not infer values |
| Missing category | 0 | Candidate for evidence review; do not infer values |
| Missing description | 39 | Candidate for evidence review; do not infer values |
| Missing specifications | 783 | Candidate for evidence review; do not infer values |
| Missing manufacturer part number | 2487 | Candidate for evidence review; do not infer values |
| Missing catalog URL | 2026 | Candidate for evidence review; do not infer values |
| Missing technical document URL | 2644 | Candidate for evidence review; do not infer values |

## Top brands (public active records)

| Brand | Records |
|---|---:|
| Agilent | 354 |
| Thermo Fisher | 314 |
| Daicel | 299 |
| Phenomenex | 289 |
| Waters | 267 |
| Restek | 197 |
| Shimadzu | 196 |
| Merck | 156 |
| ACE | 141 |
| Avantor | 132 |
| Develosil | 118 |
| Tosoh | 95 |
| YMC | 86 |

## Category labels (public active records)

| Recorded category | Records |
|---|---:|
| Other | 2353 |
| HPLC Column | 185 |
| Fittings & Tubing | 27 |
| Vials | 23 |
| SPE Cartridge | 19 |
| Syringes | 18 |
| Caps & Septa | 16 |
| Guard Columns | 1 |
| HPLC Columns | 1 |
| SPE Cartridges | 1 |

## Duplicate part-number groups (review sample)

| Normalized part number | Records | Brand / original values |
|---|---:|---|
| `420546010w` | 2 | Phenomenex: 420-546010W (id 150769)<br>Develosil: 420-546010W (id 151229) |
| `ace1220103gd` | 2 | ACE: ACE-122-0103GD (id 151017)<br>Avantor: ACE-122-0103GD (id 151143) |

## URL governance limitations

1. The public product API exposes active product rows, but it does not provide a complete historical URL inventory. A true keep/redirect/404 decision therefore cannot yet be made for every legacy path.
2. The current route convention is `/products/{slug-or-productId}` for chromatography products and `/standards/product/{slug-or-part-number}` for standards. These models remain physically separate.
3. A product should be retained only when its exact part number, brand, recorded facts, category mapping, image status, and canonical URL can be reviewed together.
4. No price, inventory, lead time, MOQ, compatibility, equivalence, or replacement claim is inferred by this report.

## Next read-only gate

- Obtain a protected read-only export of all product rows, including inactive rows and current slugs, plus a route/access-log or sitemap inventory of historical `/products/*` and `/resources/*` paths.
- Join the export to the 15 PDF catalogue mapping and produce a small review queue: `retain`, `evidence-needed`, `URL-review`, `redirect-candidate`, or `404-candidate`.
- Keep all actions preview-only until the review queue is approved and each candidate has evidence.
