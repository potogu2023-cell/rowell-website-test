---
title: "SPE Sorbent Selection Guide: Reversed-Phase, Normal-Phase, Ion Exchange, and Mixed-Mode"
slug: "spe-sorbent-selection-guide-reversed-phase-ion-exchange-mixed-mode"
excerpt: "Choose the right SPE sorbent: reversed-phase, normal-phase, ion exchange, or mixed-mode. Compare retention mechanisms, cartridge formats, and cleanup workflows."
category: "Technical Guides"
author: "ROWELL Technical Editorial Team"
published_date: "2026-12-06"
tags: ["solid phase extraction", "SPE sorbents", "sample preparation", "method development"]
---

# SPE Sorbent Selection Guide: Reversed-Phase, Normal-Phase, Ion Exchange, and Mixed-Mode

Solid-phase extraction (SPE) is one of the most widely used sample-cleanup techniques in analytical laboratories, yet method failures are often traced back to a single early decision: the sorbent. A cartridge packed with the wrong chemistry can lose the analyte during loading, co-extract the matrix you were trying to remove, or produce an eluate that is incompatible with the downstream HPLC or GC method.

This guide is a practical framework for choosing among the four main SPE retention mechanisms — reversed-phase, normal-phase, ion exchange, and mixed-mode — and for turning that choice into a workable cartridge format and protocol. It is an educational resource for method planning; it does not replace manufacturer documentation, an approved laboratory procedure, or local validation. Browse the [SPE cartridge category](/categories/spe-cartridges) to see common formats, and use the [SPE versus LLE comparison](/resources/spe-vs-lle-sample-extraction-efficiency) when deciding whether extraction itself is the right step.

## Start with the analyte and the matrix, not the cartridge

Before comparing sorbents, write down four facts. They narrow the choice far more effectively than brand or part number.

1. **Analyte character.** Is the compound neutral, acidic, basic, or permanently charged? Is it polar, non-polar, or somewhere in between? What is its pKa, and at what pH will it be present in the sample?
2. **Matrix composition.** Is the sample aqueous, organic, fatty, protein-rich, or particulate? What interferents must be removed — salts, lipids, pigments, phospholipids, surfactants?
3. **Sample volume and analyte level.** Large volumes with trace analytes demand higher sorbent mass and careful breakthrough testing; small volumes with concentrated analytes may need only a short cartridge.
4. **Downstream compatibility.** The final eluate must be injectable. Solvent strength, pH, salt content, and volume all matter to the chromatographic method described in the [HPLC method development guide](/resources/hplc-method-development-guide).

A common mistake is to select a sorbent because it worked for a similar compound in another laboratory. Matrix effects are highly sample-specific; a protocol that performs well in reagent water can fail completely in plasma, soil extract, or wastewater.

## Understand the four retention mechanisms

### Reversed-phase SPE

Reversed-phase sorbents use a non-polar bonded phase, most often C18 or C8, on a silica support. The sample is loaded in an aqueous or polar solvent so that hydrophobic analytes retain, interfering salts and polar matrix components pass through, and the analyte is recovered with a stronger organic solvent such as methanol or acetonitrile.

Reversed-phase is the default choice when the sample is aqueous and the analytes are neutral or moderately non-polar: pharmaceuticals in water, pesticides in drinking water, and many compounds in food extracts. It is also the mechanism used in the [HyperSep C18 Cartridge, 500 mg / 3 mL](/products/60108-304) and smaller formats such as the [HyperSep C18 Cartridge, 100 mg / 1 mL](/products/60108-302).

Selection points:

- **C18** offers the strongest hydrophobic retention and is suitable for non-polar analytes in highly aqueous samples.
- **C8** has a shorter chain, reducing retention of very hydrophobic compounds and making elution easier.
- **Phenyl or similar phases** add pi-pi interactions that can change selectivity for aromatic analytes.

If you have already settled on C18, the [C18 SPE cartridge selection guide](/resources/c18-spe-cartridge-selection-bed-mass-reservoir-volume-method-development) covers bed mass, reservoir volume, and method-development detail in depth.

### Normal-phase SPE

Normal-phase sorbents are polar — unbonded silica, alumina, or Florisil — and retain polar analytes from non-polar solvents. The sample is typically loaded in hexane or a similar solvent, non-polar matrix such as fats passes through, and polar compounds are eluted with a more polar solvent.

This mechanism is valuable for lipid-rich samples, petroleum products, and analytes that are too polar to retain reliably on reversed-phase media. The [Bond Elut Alumina A SPE Cartridge, 500 mg / 3 mL](/products/12102047) is an example of an alumina-based normal-phase format.

Selection points:

- **Silica** is strongly polar and acidic; it can retain basic compounds too strongly and cause tailing or irreversible adsorption.
- **Alumina** is available in acidic, basic, and neutral forms, allowing pH-dependent selectivity.
- **Florisil** is often used for pesticide cleanup in fatty matrices.

Water is the enemy of normal-phase retention. Even small amounts of water in the sample or solvents can deactivate the surface and destroy reproducibility, so dryness and solvent quality must be controlled.

### Ion-exchange SPE

Ion-exchange sorbents carry charged functional groups and retain analytes of opposite charge through electrostatic attraction. Strong cation exchangers (SCX) and strong anion exchangers (SAX) remain charged across a wide pH range; weak exchangers (WCX, WAX) change charge state with pH and can offer useful selectivity differences.

Ion exchange is the right choice for ionic analytes that are poorly retained on reversed-phase media — organic acids, amines, amino acids, quaternary ammonium compounds, and inorganic ions. Retention is controlled mainly by sample pH, ionic strength, and the counter-ion in the elution solvent.

Selection points:

- Set the loading pH so that the analyte is charged and the sorbent is oppositely charged. The buffer discussion in [HPLC buffer preparation and mobile-phase pH](/resources/hplc-buffer-preparation-mobile-phase-ph-salt-precipitation) applies here as well: check buffer capacity and solubility before combining solvents.
- High salt in the sample suppresses ion-exchange retention; desalting or dilution may be necessary.
- Elution usually requires changing pH, increasing ionic strength, or both.

Watch for the risk of precipitating buffer salts when the eluate meets a high-organic mobile phase. This is a frequent cause of blocked fittings and unstable pressure in HPLC systems.

### Mixed-mode SPE

Mixed-mode sorbents combine reversed-phase and ion-exchange functionality in a single particle. They are designed for complex samples where a single mechanism cannot provide enough cleanup — for example, basic drugs in biological matrix, where hydrophobic retention captures the analyte and ion exchange provides an additional selectivity handle.

The practical advantage is control. A wash at one pH and ionic strength can remove neutral interferences through the reversed-phase interaction, while a second wash can remove competing ions. The analyte is then eluted by a solvent that disrupts both interactions.

Mixed-mode media cost more and require more method-development effort, but they often reduce matrix effects that would otherwise compromise sensitivity or cause ion suppression in LC-MS workflows.

## Match the cartridge format to the sample

Once the chemistry is fixed, size the hardware.

**Sorbent mass.** A common starting point is roughly 50 to 100 mg of sorbent per mL of sample for aqueous reversed-phase work, but the real limit is capacity: the amount of analyte plus co-retained matrix the bed can hold before breakthrough. If recovery drops as sample volume increases, the bed is overloaded. Increase mass or dilute the sample.

**Reservoir volume.** Choose a reservoir that comfortably holds the sample plus conditioning and wash solvents. A reservoir that is too small forces repeated loading and introduces variability; one that is too large increases dead volume and solvent use.

**Particle size and flow.** Fine particles give better mass transfer but higher resistance. If a cartridge flows too slowly, check whether the sample is viscous or particulate, and consider filtering it first as described in the [syringe filter guide](/resources/using-syringe-filters-correctly-in-hplc-sample-preparation). Never allow a cartridge to dry out between conditioning and loading unless the protocol specifically permits it.

**Collection vessel.** Use clean, low-adsorption vials, and choose inserts correctly when recovery volumes are small; the [vial selection guide](/resources/vial-selection-and-sample-integrity-in-chromatographic-analysis) explains how container choice affects sample integrity.

## A four-step workflow that transfers well

Every SPE method has the same four stages. Most failures can be traced to one of them.

1. **Condition and equilibrate.** Activate the bonded phase with an organic solvent, then equilibrate with a solvent similar to the sample. Skipping equilibration causes breakthrough; using a solvent that is too strong prevents retention.
2. **Load.** Apply the sample at a controlled flow rate. For weakly retained analytes, slower loading improves capture. Collect the flow-through during development so you can measure loss.
3. **Wash.** Use the strongest solvent that removes interferences without eluting the analyte. Build washes incrementally and analyze each fraction rather than guessing.
4. **Elute.** Use the smallest volume that gives quantitative recovery. Concentrating the eluate reduces analysis time and improves sensitivity, but evaporation losses must be checked for volatile compounds.

Document each fraction during development. A mass balance across load, wash, and elute is the fastest way to locate the problem when recovery is poor.

## Troubleshooting common SPE problems

**Low recovery.** Check the loading solvent strength, cartridge dryness, and breakthrough. For ion-exchange methods, verify that pH actually placed the analyte in the correct charge state.

**Dirty eluate.** Strengthen the wash step gradually, or move to a more selective mechanism such as mixed-mode. If the interference is lipid-derived, normal-phase cleanup may be more effective than reversed-phase.

**Irreproducible results.** Standardize flow rates, solvent compositions, and timing. Variable drying time between steps is a frequent hidden source of drift. Carryover from autosampler or labware can mimic SPE failure; the [carryover troubleshooting guide](/resources/hplc-carryover-troubleshooting-needle-wash-vials-column-memory) helps separate the two causes.

**Blocked or slow cartridges.** Filter particulate samples, avoid highly viscous extracts, and verify that solvents are mutually compatible. Manage consumable stock and shelf life using the approach in the [inventory management guide](/resources/chromatography-consumables-inventory-management-best-practices) and the [supplier evaluation guide](/resources/laboratory-chromatography-consumables-procurement-guide).

## Brand names and part numbers: useful, not decisive

Agilent Bond Elut, Thermo Scientific HyperSep, Waters Oasis, and similar families are widely specified in published methods. They are useful starting references because a named phase describes the chemistry, and part numbers describe the exact mass and reservoir format. However, equivalent chemistry from another supplier is not automatically interchangeable: particle characteristics, endcapping, and packing density can shift retention and recovery.

Treat any change of brand or part number as a method change requiring a comparison of recovery, selectivity, and matrix effects. Confirm the current specifications and availability of the exact part number with the manufacturer before placing routine orders.

**Brand disclaimer:** ROWELL is an independent supplier of chromatography consumables. All trademarks mentioned — including Agilent, Thermo Scientific, Waters, Shimadzu, and others — belong to their respective owners. References are for identification and educational purposes only and do not imply affiliation, endorsement, or sponsorship. Always follow the current manufacturer documentation and your laboratory's approved procedures.

## Final selection checklist

- Define analyte charge, polarity, and pKa at the sample pH.
- Identify the matrix and the specific interferences to remove.
- Choose the retention mechanism: reversed-phase for aqueous non-polar analytes, normal-phase for polar analytes in organic extracts, ion exchange for charged species, mixed-mode for complex matrices.
- Size sorbent mass and reservoir volume to the sample, then verify capacity by breakthrough testing.
- Develop condition, load, wash, and elute steps with fraction collection and a mass balance.
- Confirm that the eluate is compatible with the downstream instrument and vials.
- Revalidate whenever the sorbent, part number, or matrix changes.

A disciplined selection process pays off quickly: fewer repeated extractions, cleaner chromatograms, and methods that survive transfer between analysts and instruments.
