---
title: "Syringe Filter Membrane Selection for HPLC: PTFE, Nylon, RC, and Glass Fiber"
slug: "syringe-filter-membrane-selection-hplc-ptfe-nylon-rc"
excerpt: "A practical guide to choosing HPLC syringe filter membranes, including PTFE, nylon, RC, PVDF, PES, and glass fiber, by solvent, analyte, and sample volume."
category: "Technical Guides"
author: "ROWELL Technical Editorial Team"
published_date: "2026-12-07"
tags: ["Syringe Filters", "Sample Preparation", "HPLC", "Filtration", "Technical Guides"]
---

# Syringe Filter Membrane Selection for HPLC: PTFE, Nylon, RC, and Glass Fiber

A syringe filter looks like a simple accessory: attach it to a syringe, push the sample through, and inject the filtrate. The membrane is also a sample-preparation step with its own chemistry. The wrong choice can remove analyte, add background, swell in the sample solvent, or clog before the required volume has passed. The right one protects the column while preserving the original sample.

This guide covers membrane selection for HPLC: PTFE, nylon, regenerated cellulose (RC), PVDF, PES, and glass fiber prefilters. It is an educational resource, not a substitute for current manufacturer documentation, a validated method, or an in-house recovery study.

## Why membrane material changes the result

### The membrane is part of the sample path

Filtration removes particles that can block a frit or column inlet, but the membrane also contacts the entire sample volume. Analytes can adsorb to it, especially at low concentration; solvents can extract material from the membrane or housing. If a result changes after filtration, compare filtered and unfiltered aliquots before troubleshooting the instrument, as described in [troubleshooting HPLC peak issues](/resources/troubleshooting-hplc-peak-issues).

### "Compatible" has two meanings

A membrane can be stable in a solvent yet unsuitable for an analyte. Check two things:

- **Solvent compatibility:** the membrane and housing must not dissolve, swell, soften, or leach material under the sample and rinse conditions.
- **Analyte compatibility:** the analyte must pass with acceptable recovery and no selective adsorption.

A nylon filter may tolerate a mobile phase but still bind a basic drug at low concentration. Hydrophobic PTFE may be chemically resistant yet difficult to wet with an aqueous sample. Manufacturer charts describe the membrane, not the complete analytical system.

## Comparing common membrane materials

Use the table as a starting point, not a final specification. Always confirm the exact part number and lot documentation.

| Membrane | Typical strengths | Points to check |
| --- | --- | --- |
| **PTFE** | Broad solvent resistance; useful with many organic solvents, acids, and aggressive samples; hydrophobic grades suit gas and headspace work | Hydrophobic PTFE needs pre-wetting for aqueous samples; check extractables for trace work |
| **Nylon** | Hydrophilic, general-purpose filtration of aqueous samples and many alcohol-containing solutions | Can bind some analytes; verify limits with strong acids, bases, and chlorinated solvents |
| **Regenerated cellulose (RC)** | Hydrophilic with low non-specific binding; often chosen for aqueous biological and environmental samples | Confirm solvent limits for the specific grade and avoid assuming universal organic compatibility |
| **PVDF** | Low protein binding and good flow for many aqueous samples | Compatibility varies with solvent class; check ketones, strong bases, and polar aprotic solvents |
| **PES** | Hydrophilic, high-flow option for biological matrices and particulate aqueous samples | Organic solvent tolerance is more limited than PTFE; check before use with high-organic samples |
| **Glass fiber with membrane** | Depth prefiltration for turbid or particle-heavy samples; often paired with nylon | Glass fiber alone is not a fine membrane barrier; confirm the stated pore size and retention claim |

### For aqueous reversed-phase samples

Nylon, RC, PVDF, and PES are common starting points because they wet readily. For aqueous tablet extracts or formulations, a hydrophilic membrane usually gives more predictable flow than hydrophobic PTFE. If the sample also needs cleanup, see the [SPE sorbent selection guide](/resources/spe-sorbent-selection-guide-reversed-phase-ion-exchange-mixed-mode); filter after extraction unless the protocol says otherwise.

### For organic and aggressive solvents

PTFE is often selected for high-organic samples containing acetonitrile or methanol. Hydrophobic PTFE prefers organic wetting: flush with a compatible solvent, then equilibrate with the sample solvent. Skipping this often appears as "the filter will not flow" rather than a material failure. For strong acids, bases, or unusual solvents, use the manufacturer chart for the exact filter; a polymer-family table is not a guarantee for the finished device.

### For proteins, peptides, and biomolecules

RC, PVDF, and PES are common low-binding choices for proteins and peptides, but recovery must be shown at the actual concentration: adsorption is most visible at low levels, where a small absolute loss becomes a large percentage error. Condition the membrane with a first aliquot, then collect the portion to inject. For MS methods, see [LC-MS ion suppression and matrix effect troubleshooting](/resources/lc-ms-ion-suppression-matrix-effect-troubleshooting), since filter extracts can contribute to matrix effects.

### For trace analysis and PFAS workflows

At trace levels, the filter can be a contamination source. PTFE and some housings draw scrutiny in fluorinated-compound work, so follow any method-mandated material rather than a general rule; the [PFAS sample preparation and calibration guide](/resources/pfas-testing-water-food-sample-preparation-calibration-standards) discusses these constraints. For any trace assay, run a filter blank by passing rinse solvent through the same lot and analyzing it with the samples.

## Pore size, diameter, and format

### Choose pore size for the particles, not the analyte

- **0.45 µm** is the general-purpose choice for removing most particulates from routine HPLC samples.
- **0.2 or 0.22 µm** is chosen for finer particle removal or when a procedure specifies it. Do not describe a non-sterile filter as sterile; a microbial retention claim requires a validated, certified sterile grade.
- **Glass fiber prelayers** handle high particle loads ahead of a finer membrane and are useful for turbid extracts.

A smaller pore size does not automatically produce a better chromatogram. It increases resistance and can accelerate clogging. If the sample is visibly dirty, a prefilter or a cleanup step is usually more effective than forcing a large volume through a 0.2 µm membrane. The [sample preparation SOP for filtration](/resources/hplc-sample-preparation-sop-filtration) covers the practical sequence.

### Match diameter to sample volume

| Filter diameter | Practical sample volume | Comment |
| --- | --- | --- |
| 4 mm | Very small volumes, typically under 1 mL | Low dead volume, limited capacity |
| 13 to 15 mm | Roughly 1 to 5 mL | Common for autosampler vial workflows |
| 25 mm | Roughly 5 to 10 mL or more | More capacity, higher hold-up volume |

These ranges are planning guidelines. Viscosity, particle load, and membrane chemistry can shift them substantially. A larger filter tolerates more particles but retains more liquid; for expensive or low-volume samples, that hold-up matters. Consider the vial and insert format at the same time, as described in the [vial inserts and septa selection guide](/resources/hplc-autosampler-vial-inserts-septa-selection-guide).

### Housing and connection details

Polypropylene housings suit many aqueous and organic applications, but verify compatibility for solvent blends and temperature. Luer-slip and Luer-lock formats differ in security: choose the connection that matches the syringe and avoids leakage under pressure. Non-sterile filters are sufficient for most HPLC sample cleanup; sterile grades are a separate specification with different documentation.

ROWELL lists [25 mm PTFE syringe filters](/products/phenomenex-af0110212), [25 mm nylon syringe filters](/products/phenomenex-af0110712), [0.2 µm nylon filters](/products/phenomenex-af0120712), [15 mm RC filters](/products/phenomenex-af0210312), [15 mm PTFE filters](/products/phenomenex-af0210212), and [glass fiber/nylon filters](/products/phenomenex-af01a4712) in the [filtration category](/categories/filters). Specifications, pack sizes, and availability must be confirmed on the individual product page before ordering.

## Prove recovery before locking the method

A short recovery check takes less time than a failed batch investigation:

1. Prepare a pooled sample at the low end of the working range.
2. Split it into two aliquots. Filter one with the selected membrane; leave the other unfiltered.
3. Analyze both under identical conditions and compare peak areas and peak shape.
4. Repeat with a second membrane type if recovery is below the method's acceptance criterion.
5. Run a blank filter extract to check for interference.
6. Record the membrane material, pore size, diameter, lot, and rinse procedure in the method notebook.

If the filtered aliquot loses analyte, change the membrane or the sample solvent before changing the column. If it gains peaks, investigate extractables and the syringe as well as the filter. Carryover can have several sources, including the vials and septa; see [HPLC carryover troubleshooting](/resources/hplc-carryover-troubleshooting-needle-wash-vials-column-memory).

For a full technique walkthrough, including rinsing and avoiding hold-up errors, read [using syringe filters correctly in HPLC sample preparation](/resources/using-syringe-filters-correctly-in-hplc-sample-preparation).

## Common mistakes

- **Choosing by pore size only.** Membrane chemistry controls adsorption and solvent stability.
- **Skipping the wetting step for hydrophobic PTFE.** Apparent clogging is often incomplete wetting.
- **Filtering to rescue an unstable method.** Filtration removes particles, not wrong mobile phase pH or a failing column.
- **Using the first drops.** The initial filtrate can carry air, loose fines, or residual rinse solvent; discard it according to the method.
- **Assuming one lot behaves like another.** Record lot numbers when methods are sensitive to background.
- **Overfilling a small filter.** Pressure builds, the membrane can rupture, and unfiltered sample may bypass the medium.

## Frequently asked questions

**Is PTFE or nylon better for HPLC samples?** Neither is universally better. PTFE favors solvent resistance and high-organic samples; nylon is convenient for many aqueous samples. The deciding factors are the sample solvent, analyte recovery, and any method-mandated material.

**Can I use a 0.2 µm filter for every sample?** You can, but it is not always necessary. It flows more slowly and clogs sooner than 0.45 µm. Use it when the procedure requires it or when finer particle removal is justified.

**Does a hydrophilic membrane need pre-wetting?** Usually less than hydrophobic PTFE, but rinsing with the sample solvent still improves consistency and reduces first-fraction effects.

**Can a syringe filter replace an SPE cleanup step?** No. Filtration removes particles; SPE changes the sample matrix and can concentrate analytes. They solve different problems.

**Do I need a sterile filter for HPLC?** Most routine HPLC filtration uses non-sterile filters. Sterile grades are specified only when the method or application calls for a documented microbial retention claim.

## Procurement checklist

When requesting a quotation, provide the sample solvent, analyte class and concentration, expected volume, particle load, pore size, preferred membrane material, connection format, sterility requirement, and any method or regulatory constraints. Ask for the current manufacturer specification for the exact part number. If the method names a brand or grade, capture that information in the purchase record rather than substituting by name alone.

For routine supply planning, see [chromatography consumables inventory best practices](/resources/chromatography-consumables-inventory-management-best-practices) and the [HPLC consumables selection checklist](/resources/hplc-consumables-sample-preparation-qc-selection-checklist).

> This article is educational information. It does not claim guaranteed performance, equivalence, regulatory approval, stock status, compatibility, or supply availability for any product.

## Brand disclaimer

References to Phenomenex, Agilent, Waters, Shimadzu, Thermo Fisher, and other manufacturer names are for identification and educational purposes only. ROWELL is not affiliated with, endorsed by, or authorized by these manufacturers. Product names, part numbers, and specifications belong to their respective owners. Always verify current manufacturer documentation and part-number accuracy before ordering or using a product in a regulated method.

## Reference

[1] [Phenomenex syringe filter product information](https://www.phenomenex.com/)
[2] [MilliporeSigma syringe filter selection resources](https://www.merckmillipore.com/)
[3] [FDA guidance and analytical procedure background](https://www.fda.gov/)

## Further reading

For method context, see the [HPLC method development guide](/resources/hplc-method-development-guide) and the [guard column and in-line filter guide](/resources/guard-columns-and-in-line-filters-when-are-they-worth-using).
