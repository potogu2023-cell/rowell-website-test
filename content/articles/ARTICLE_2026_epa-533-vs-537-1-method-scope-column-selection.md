---
title: "EPA 533 vs 537.1: draw the method boundary before choosing a PFAS LC-MS/MS column"
author_slug: rowell-team
category: technical-guides
application_area: environmental
slug: epa-533-vs-537-1-method-scope-column-selection
published_date: 2026-12-31
meta_description: "How EPA Methods 533 and 537.1 differ in analyte registers and extraction chemistry for drinking-water PFAS, and what that means for LC column, SPE and delay-column selection."
keywords: "EPA 533, EPA 537.1, PFAS drinking water, PFAS LC-MS/MS column, anion-exchange SPE, PFAS delay column, UCMR 5, PFAS NPDWR"
---

![ROWELL](https://www.rowellhplc.com/images/rowell-logo-gold-640.png)

**ROWELL** — independent technical distributor of chromatography consumables · [www.rowellhplc.com](https://www.rowellhplc.com)

*From method and description to the exact part number.*

# EPA 533 vs 537.1: draw the method boundary before choosing a PFAS LC-MS/MS column

**Abstract**

EPA Methods 533 and 537.1 are the approved drinking-water PFAS routes behind UCMR 5 and the PFAS National Primary Drinking Water Regulation, and together they cover 29 PFAS [S02][S03][S04]. They share LC-MS/MS detection but not analyte registers or extraction chemistry. This note compares the two method scopes, walks the sampling-to-detection chain, and shows where column and consumable choice is genuinely open — and where it is not. Every part number here is a selection reference, not a requirement in the cited methods.

## Two methods, two analyte registers

Method 533 determines PFAS in drinking water by isotope-dilution anion-exchange solid phase extraction and LC-MS/MS [S01]. Method 537.1 determines selected PFAS by solid phase extraction and LC-MS/MS [S05]. The EPA comparison page lists the two registers side by side; read together they account for 29 PFAS [S02]. Do not assume either method covers the union: an added analyte needs its own extraction-recovery and confirmation evidence.

Both methods are named for UCMR 5 monitoring and for compliance monitoring under the PFAS NPDWR [S03][S04]. When a programme names the method, the programme's analyte register wins. A detector that responds to a compound does not put that compound inside a method's reporting scope.

## Method chain: sample, enrich, separate, detect

- **Sampling.** Keep the container and pathway materials out of the blank. Method 537.1 identifies PTFE components, solvent lines, reagents and laboratory supplies as potential background sources [S05]. Use matched blanks that follow the same pathway as the sample.
- **Enrichment.** Method 533 uses an anion-exchange SPE sorbent — a polystyrene-divinylbenzene base with a positively charged diamino ligand — and states that the sorbent-mass-to-sample-volume ratio may not be decreased [S01]. An uncharacterised "similar" sorbent is a method variable, not a swap.
- **Separation.** C18-type reversed-phase at 2.1 mm internal diameter is the usual starting geometry. The Method 533 text states that the laboratory may select LC columns, LC conditions and MS conditions different from those used to develop the method, provided the specified isotope-dilution standards are used and performance criteria are met [S01].
- **Detection.** Isotope-dilution LC-MS/MS with the method's transitions and internal standards [S01][S05]. Short-chain and replacement PFAS behave differently from long-chain compounds at both ends of the gradient; test the full register.

## Column and pathway choice inside the documented space

Column flexibility does not extend the analyte register. Two columns called C18 can differ in endcapping, bonded-phase coverage, residual silanols and pore geometry, and those differences move short-chain retention or coelution with a background peak. Evaluate candidates with the actual register plus a representative blank, not with a convenient subset.

Example catalogue rows recorded for comparison (selection reference; confirm against the order page):

| Role | Example rows | Recorded specification |
| --- | --- | --- |
| LC column | 186002350 / 186002353 (BEH C18, 2.1 × 50 mm / 2.1 × 150 mm) | 130 Å, 1.7 µm |
| LC column | 186003021 (XBridge BEH C18, 2.1 × 50 mm) | 130 Å, 3.5 µm |
| Anion-exchange SPE (533-type) | 186009345 / 186009346 (WAX, 6 cc) | 150 mg / 500 mg bed |
| SPE with cleanup option | 186011110 (WAX/GCB, 6 cc) | 200 mg bed |
| LC background delay | 27854 (PFAS delay column) | 5 µm, 50 × 2.1 mm |

These are example specifications and catalogue items, not requirements in the cited methods [S01][S05]. Check the instrument's pressure limit before moving to 1.7 µm particles. A delay column is a background-control measure rather than a named method requirement: it places retention volume between the pump gradient and the analytical column so system-background peaks separate from early targets.

## Verify on your system before you report

Compare reagent blanks, low-level standards, fortified drinking water and a matrix sample through the complete preparation sequence. Evaluate carryover after a high-concentration preparation. If a target appears in a blank, quarantine the batch and investigate the exposure point; do not subtract a fixed blank signal without an approved correction procedure. Record column specification, mobile phases, gradient, dwell volume and injection delay with the decision record. Reproducibility is a documented fit to the method, not a column-name match.

## Scope boundaries — when this note does not apply

| Not covered | Why | What to do instead |
| --- | --- | --- |
| PFAS Total / extractable organically bound fluorine | A named-target C18 method does not quantify total fluorine | Adopt a complementary total-PFAS approach and its own reporting units |
| Extended or modified analyte lists | Outside the EPA-evaluated registers | Validate the extension as its own method before reporting |
| Legal or compliance opinions | This is a method-level selection note | Follow the programme text and the current method revision |
| Stock, lead time or suitability guarantees | Part numbers are selection references | Confirm availability and fit in the inquiry |

## FAQ

### Can one column run both EPA 533 and 537.1?

Often yes — both are reversed-phase LC-MS/MS methods — but confirm retention, response and confirmation for every target in both registers on the actual system [S01][S05]. Method scope and reporting categories stay separate even when hardware is shared.

### Does Method 533's column flexibility mean any C18 will do?

No. It means the laboratory may select a column different from the one used in method development and must then demonstrate performance [S01]. Candidates with different particle format, pore size or geometry are evaluated against the method's criteria, not assumed equivalent.

### Is a PFAS delay column required by the methods?

It is a background-control measure, not a named requirement. For trace work it protects reporting limits by holding up system-background peaks. Pair it with low-binding pathway materials and matched blanks.

### Can a lower reporting limit replace blank control?

No. Sensitivity does not demonstrate blank control, identification or matrix recovery. Assess the full method performance.

## How to ask us for a match

1. Send the method number and revision, or a clear photograph of the column label and relevant specifications.
2. We map the target list, instrument requirements and column steps to candidate part numbers — for example 186002352 for the LC column or 186009568 / WAT200610 for SPE formats. Every part number is a selection reference; confirm the final item against the order page.
3. Confirm the final part number, specification and instrument fit in your inquiry before ordering.

ROWELL supplies HPLC and GC columns, standards and consumables internationally.

## References and source notes

Public, citable origins for the claims marked [Sxx] in the text. Use the current method text and the applicable programme instructions as the controlling documents.

[S01] US EPA, *Method 533: Determination of Per- and Polyfluoroalkyl Substances in Drinking Water by Isotope Dilution Anion Exchange Solid Phase Extraction and Liquid Chromatography/Tandem Mass Spectrometry*, EPA Document No. 815-B-19-020, November 2019. Source: https://www.epa.gov/sites/default/files/2019-12/documents/method-533-815b19020.pdf

[S02] US EPA, *EPA PFAS Drinking Water Laboratory Methods* (Methods 533, 537.1 and 537; 29-PFAS comparison). Source: https://www.epa.gov/pfas/epa-pfas-drinking-water-laboratory-methods

[S03] US EPA, *Per- and Polyfluoroalkyl Substances (PFAS)* — SDWA page for the PFAS National Primary Drinking Water Regulation. Source: https://www.epa.gov/sdwa/and-polyfluoroalkyl-substances-pfas

[S04] US EPA, *Unregulated Contaminant Monitoring Rule (UCMR)* — programme page for UCMR 5. Source: https://www.epa.gov/dwucmr

[S05] US EPA, *Method 537.1: Determination of Selected Per- and Polyfluoroalkyl Substances in Drinking Water by Solid Phase Extraction and Liquid Chromatography/Tandem Mass Spectrometry*, Revision 2.0, 2020. Source: https://cfpub.epa.gov/si/si_public_file_download.cfm?p_download_id=539984&Lab=CESER

---

### Scope

This note is a method-level selection guide compiled from publicly available regulatory and method sources and published specifications. The cited EPA method texts are authoritative; the official published text prevails, and nothing here is a legal or compliance opinion. Part numbers are catalogue selection references, not statements of stock, price, lead time or method suitability. Confirm the final part number, specification and instrument fit before ordering.

## About ROWELL — put this method to work

ROWELL is an independent technical distributor of chromatography consumables based in China,
supplying laboratories worldwide. Our specialty is method-aware selection: send a method number,
an analyte list, or the description of the part you now use — we return the matched part numbers.

**Request part numbers for this method**
- Inquiry: [www.rowellhplc.com/contact](https://www.rowellhplc.com/contact)
- WhatsApp: +86 180 1705 0064
- Method selector & catalog: [www.rowellhplc.com](https://www.rowellhplc.com)

*Technical content is the means; the orderable part number is the point.*

All product names and trademarks belong to their respective owners. ROWELL is an independent
supplier and does not claim authorization by the manufacturers referenced. No prices are quoted
on this page; availability is confirmed on inquiry.
