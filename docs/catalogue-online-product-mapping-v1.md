# ROWELL Catalogue → Online Product Catalogue Mapping v1

**Status:** Structural mapping baseline; no product database write performed.
**Release:** ROWELL Catalogue Master v2.0
**Scope:** 15 customer-facing PDFs mapped to online catalogue areas and review rules.

## Operating rule

The PDFs are technical selection references. They are not treated as a complete database export. No SKU, specification, price, inventory, lead time, MOQ, or compatibility statement is created from an inferred value. A product may enter the online catalogue only after its exact part number and displayed facts are independently verified.

## Product-line mapping

| PDF ID | Customer-facing catalogue | Proposed online area | Current route / treatment | Data gate |
|---|---|---|---|---|
| 00 | ROWELL Master Product Catalogue | Portfolio entry | `/catalogues` and links to verified product areas | Navigation only; does not create products |
| 01 | GC Capillary Columns & Retention Gaps | GC capillary columns and retention gaps | `/categories/gc-columns` plus verified PDPs | Exact part number, dimensions, phase and source required |
| 02 | GC Inlet & Gas-Path Consumables | GC inlet and gas-path consumables | Product-line landing to be mapped; no new route yet | Exact consumable identity and instrument boundary required |
| 03 | GC Sample Introduction & Thermal Desorption | GC sample introduction | Product-line landing to be mapped; no new route yet | Exact product identity and application scope required |
| 04 | Chromatography Filtration Products | Filtration products | Product-line landing to be mapped; no new route yet | Membrane, format, pore size and part number evidence required |
| 05 | Chromatography Vials, Caps & Septa | Vials, caps and septa | Existing product/category structures reviewed before migration | Container, closure, septum material and pack information required |
| 06 | HPLC / UHPLC Guard Columns | Guard columns | `/categories/guard-columns` | Dimensions, connection/holder boundary and exact part number required |
| 07 | HPLC / UHPLC 96-well Sample Preparation | 96-well sample preparation | Product-line landing to be mapped; no new route yet | Plate/cartridge format, chemistry and part number evidence required |
| 08 | HPLC / UHPLC Analytical Columns | Analytical columns | `/products` plus relevant category hubs | Brand, part number, dimensions, phase and listed specifications required |
| 09 | Autosampler Syringes & Needles | Autosampler syringes and needles | Product-line landing to be mapped; no new route yet | Volume, needle/interface and instrument boundary evidence required |
| 10 | Flow-Path Accessories | Tubing, fittings, ferrules and connection accessories | Existing product/category structures reviewed before migration | Material, dimensions, connection type and part number evidence required |
| 11 | HPLC / UHPLC Pump Components | Pump components | Product-line landing to be mapped; no new route yet | Component identity, dimensions and equipment boundary evidence required |
| 12 | HPLC / UHPLC Sample Filtration | Sample filtration | Product-line landing to be mapped; no new route yet | Membrane/material, pore size, format and part number evidence required |
| 13 | Solvent Management | Solvent reservoirs, filters and degassing-related consumables | Product-line landing to be mapped; no new route yet | Exact component identity and solvent-contact material evidence required |
| 14 | SPE Consumables | SPE cartridges, tubes and plates | `/categories/spe-cartridges` and matrix pages where verified | Sorbent, bed mass, format and exact part number evidence required |

## Existing online product model

The current `products` table already has fields that can support a verified online catalogue, including `partNumber`, `brand`, `name`, `description`, `status`, `specifications`, dimensional fields, `phaseType`, `productType`, `manufacturerPartNumber`, `carbonLoad`, `uspCode`, `catalogUrl`, `technicalDocsUrl`, `imageUrl`, `metaTitle`, and `metaDescription`.

The current model is not yet a clean 1:1 representation of the 15 PDFs. In particular, some product-line records may need evidence review before publication, and some PDF categories do not yet have dedicated category routes. This mapping therefore separates **known route reuse** from **future landing-page work** rather than inventing URLs or database rows.

## Required migration record for each product

Before a record is retained or migrated, the review output must include:

- Current internal product ID and SKU/product ID;
- Exact manufacturer part number, if independently verified;
- Brand and product-line mapping;
- Source PDF ID and page, when the PDF contains the row;
- Independent evidence reference for factual specifications;
- Current status decision: retain, review, migrate, or retire;
- Existing URL and proposed canonical URL;
- Image status: verified, pending AI generation, or unavailable;
- Related catalogue download URL.

## Stage 2 exit criteria

This baseline is complete as a structural map. The next SKU-level phase requires a read-only product export or authorized database query. Until that input is available, no full migration, product deletion, image generation, or production database write is justified.
