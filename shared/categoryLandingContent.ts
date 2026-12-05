export interface CategoryLandingProfile {
  name: string;
  catalogSlug: string;
  catalogHref?: string;
  eyebrow: string;
  heading: string;
  summary: string;
  overview: string;
  selectionPoints: string[];
  selectionFramework?: Array<{ heading: string; body: string }>;
  relatedLinks?: Array<{ href: string; label: string; description: string }>;
  faq: Array<{ question: string; answer: string }>;
}

export const CATEGORY_LANDING_PROFILES: Record<string, CategoryLandingProfile> = {
  "hplc-columns": {
    name: "HPLC Columns",
    catalogSlug: "hplc-columns",
    eyebrow: "HPLC Column Selection Across Separation Modes",
    heading: "HPLC Columns for Reversed-Phase, HILIC and Chiral Separations",
    summary: "Compare ROWELL's HPLC columns by separation mode, then confirm phase chemistry, dimensions, particle size and operating limits for the exact part number.",
    overview: "HPLC columns are easiest to compare when the separation mode is settled first, because the mode determines which retention mechanism the method relies on. Reversed-phase phases such as C18, C8 and phenyl retain hydrophobic analytes; HILIC retains polar analytes that are poorly retained in reversed-phase; chiral phases separate enantiomers; ion-exchange and size-exclusion phases address charge-based and molecular-size separations. Within a single mode, products still differ in bonding, endcapping, particle technology, hardware and documented operating limits. A chemistry name therefore marks a starting point for comparison rather than a statement that two columns are interchangeable. The groups below follow that mode-first structure, and each group page compares the products recorded for that chemistry.",
    selectionPoints: [
      "Settle the separation mode first: reversed-phase, HILIC, chiral, ion-exchange or size-exclusion. The mode, not the brand, decides which chemistry can retain the analyte set.",
      "Within the mode, compare the recorded phase chemistry and bonding, including endcapping and any phenyl or polar-embedded character, against the selectivity the method needs.",
      "Match internal diameter and column length to the workflow: sensitivity, injection volume, run time, solvent consumption and available instrument configuration.",
      "Balance particle size against the system's documented pressure capability, and treat a particle-size change as a change to both efficiency and backpressure.",
      "Confirm pore size, pH range, temperature and pressure limits, and mobile-phase compatibility in the documentation for the exact part number before a method transfer.",
    ],
    selectionFramework: [
      {
        heading: "1. Decide the retention mechanism before the product",
        body: "Write down the analyte set, matrix and mobile-phase conditions, then decide which retention mechanism the method depends on. A reversed-phase column retains hydrophobic compounds, HILIC retains polar compounds, and a chiral column is chosen for enantiomer separation. Comparing products across different modes produces a shortlist that cannot be transferred between methods.",
      },
      {
        heading: "2. Compare chemistry within the chosen mode",
        body: "C18, C8, phenyl, mixed-mode and other phases within reversed-phase differ in hydrophobicity, shape selectivity and interaction with aromatic or polar groups. Use the recorded phase description and any documented selectivity notes to narrow the list, and confirm the exact chemistry rather than relying on a family name alone.",
      },
      {
        heading: "3. Fix the geometry from the workflow",
        body: "Internal diameter drives sensitivity and solvent use; length drives resolving capacity and run time. Compare both against the established method, injection volume and instrument configuration, and treat any geometry change as a method change that needs its own evaluation.",
      },
      {
        heading: "4. Reconcile particle size with system pressure",
        body: "Smaller particles generally raise efficiency and backpressure together. Check the product's listed particle size against the pump and column hardware limits documented for the system, especially when moving an existing method to a different particle size.",
      },
      {
        heading: "5. Verify limits and transfer criteria",
        body: "Before adopting a column for routine or regulated work, compare pH range, temperature, pressure rating, pore size and documented solvent compatibility for the exact part number, then evaluate retention, selectivity, resolution and system-suitability criteria under the intended conditions.",
      },
    ],
    relatedLinks: [
      { href: "/categories/c18-columns", label: "Compare C18 reversed-phase columns", description: "Review the most widely used reversed-phase chemistry and its selection factors." },
      { href: "/categories/c8-hplc-columns", label: "Compare C8 reversed-phase columns", description: "Evaluate a lower-hydrophobicity alkyl phase where C18 retention is stronger than the method needs." },
      { href: "/categories/phenyl-hplc-columns", label: "Compare phenyl phases", description: "Consider aromatic and shape selectivity when a straight-chain alkyl phase does not separate the analyte set." },
      { href: "/categories/hilic-hplc-columns", label: "Compare HILIC columns", description: "Review options for polar analytes that are poorly retained under reversed-phase conditions." },
      { href: "/categories/chiral-hplc-columns", label: "Compare chiral columns", description: "Review enantioselective phases for optical-isomer separation work." },
      { href: "/categories/guard-columns", label: "Review guard columns", description: "Protect the analytical column and confirm the guard format matches the hardware in use." },
    ],
    faq: [
      { question: "How do I choose between reversed-phase, HILIC and chiral HPLC columns?", answer: "Start from the analytes and the retention the method needs. Reversed-phase covers many hydrophobic and moderately polar small molecules, HILIC is used for polar analytes with limited reversed-phase retention, and chiral phases are selected when enantiomers must be separated. Confirm the choice against the actual method rather than a product family name." },
      { question: "Can I substitute one C18 column for another?", answer: "Not on the basis of the C18 label alone. Bonding, endcapping, particle technology, dimensions and documented operating limits can differ between products, so compare the exact part numbers and evaluate system suitability before a substitution." },
      { question: "What column dimensions should I start with?", answer: "Use the established method as the reference. Internal diameter and length affect sensitivity, run time and solvent consumption, and changing either is a method change that should be evaluated with the intended analytes." },
      { question: "Why does particle size affect backpressure?", answer: "Smaller particles pack a denser bed, which generally improves efficiency while raising resistance to flow. Check the listed particle size against the pressure capability documented for the instrument and column hardware." },
      { question: "Where do guard columns fit in this catalogue?", answer: "Guard columns are listed as a separate group. Select the guard format that matches the analytical column hardware and the intended protection strategy, and confirm the exact part number before ordering." },
    ],
  },
  "c18-columns": {
    name: "C18 HPLC Columns",
    catalogSlug: "c18-columns",
    eyebrow: "Reversed-Phase HPLC Column Selection",
    heading: "C18 HPLC Columns for Reliable Reversed-Phase Separations",
    summary: "Browse ROWELL's C18 HPLC column range and use practical selection factors to match stationary phase, dimensions, particle size, and method requirements.",
    overview: "C18 columns are widely used in reversed-phase HPLC because their octadecyl-bonded stationary phase provides hydrophobic retention for many small-molecule and moderately non-polar analytes. A useful selection process starts with the analytical objective and current method, then compares stationary-phase format, dimensions, particle size, pore size and documented operating limits for the exact part number. C18 is a chemistry family rather than a guarantee of interchangeability: bonding, endcapping, particle technology and hardware can differ between products.",
    selectionPoints: [
      "Start with the analytical goal: screening, method development, routine QC, or a validated transfer.",
      "Match internal diameter and column length to sample throughput, sensitivity, injection volume, solvent use, and instrument configuration.",
      "Compare particle size with the method objective and the system's documented pressure capability; a change in particle size can change efficiency and backpressure together.",
      "Confirm pore size, pH operating range, mobile-phase compatibility and temperature guidance against the exact manufacturer documentation before purchase or method transfer.",
      "Use the exact part number when comparing a listed product with a current method, pharmacopeial procedure, or existing column hardware.",
    ],
    selectionFramework: [
      {
        heading: "1. Begin with method intent and retention mechanism",
        body: "Define the analyte set, matrix, separation goal and mobile-phase conditions before choosing a column. A C18 phase is often evaluated for hydrophobic retention in reversed-phase work, but the selected product should be assessed against the actual method rather than treated as an automatic replacement.",
      },
      {
        heading: "2. Set the column geometry from the workflow",
        body: "Compare internal diameter and column length with the established method, detector sensitivity, injection volume, run-time target and available instrument configuration. Geometry changes can affect retention, efficiency, solvent consumption and the conditions required for a comparable transfer.",
      },
      {
        heading: "3. Balance particle size with system capability",
        body: "Particle size is one part of the efficiency and pressure trade-off. Confirm the selected product's listed particle size and the instrument's documented operating range before changing a validated method or setting a new method-development starting point.",
      },
      {
        heading: "4. Check pore size and operating limits",
        body: "Pore size should be compared with analyte size and the method objective. Use the exact product documentation to confirm pH, solvent, temperature and pressure guidance; these limits can differ between C18 families and are not established by the C18 label alone.",
      },
      {
        heading: "5. Verify compatibility before method transfer",
        body: "For routine methods or regulated workflows, compare the exact stationary phase, dimensions, particle size and documented limits with the existing column. Evaluate retention, selectivity, resolution and system-suitability criteria under the intended conditions before adopting a substitute.",
      },
    ],
    relatedLinks: [
      {
        href: "/resources/hplc-c18-column-selection-guide",
        label: "Read the C18 column selection guide",
        description: "Review the existing technical guide before comparing current catalog listings for a method evaluation.",
      },
      {
        href: "/resources/c18-vs-c8-hplc-column-selection-guide",
        label: "Compare C18 and C8 stationary phases",
        description: "Use the existing C18-versus-C8 guide when method development requires a documented selectivity comparison.",
      },
      {
        href: "/categories/guard-columns",
        label: "Review HPLC guard-column considerations",
        description: "Compare compatible guard-column options alongside the analytical-column workflow.",
      },
    ],
    faq: [
      { question: "When is a C18 column a practical starting point?", answer: "A C18 phase is commonly evaluated first for reversed-phase separations where analytes show useful hydrophobic retention. Final selection should be confirmed during method development with the intended mobile phase and sample matrix." },
      { question: "Which C18 dimensions should I compare first?", answer: "Compare column length, internal diameter, particle size and pore size with the existing method, injection volume, instrument configuration and documented operating limits. These parameters can influence retention, efficiency, solvent consumption and backpressure together." },
      { question: "Are all C18 HPLC columns interchangeable?", answer: "No. C18 describes an alkyl stationary-phase family, but bonding, endcapping, particle technology, dimensions, hardware and documented operating limits can differ. Confirm the exact part number and verify method suitability before treating one C18 product as a substitute for another." },
      { question: "How should I protect a C18 analytical column?", answer: "Use appropriate sample preparation and, where compatible with the analytical column, a guard column or guard cartridge. Replace protective components according to method performance rather than a fixed unsupported interval." },
      { question: "What should be checked before transferring a C18 method?", answer: "Compare the exact phase, dimensions, particle size and documented operating limits with the current method, then evaluate retention, selectivity, resolution and system-suitability criteria under the intended conditions." },
    ],
  },
  "guard-columns": {
    name: "HPLC Guard Columns",
    catalogSlug: "guard-columns",
    eyebrow: "Analytical Column Protection",
    heading: "HPLC Guard Columns and Guard Cartridges for Method Protection",
    summary: "Select compatible HPLC guard columns and cartridges to help protect analytical columns from particulates and strongly retained sample components.",
    overview: "A guard column is placed before an analytical HPLC column to provide a replaceable protection stage. It can help reduce the impact of particulates and matrix components that may otherwise accumulate at the analytical-column inlet. Compatibility matters: the guard format, internal diameter, and stationary-phase chemistry should be considered together with the analytical method.",
    selectionPoints: [
      "Use a guard phase that is compatible with the analytical column chemistry and method objective.",
      "Check the hardware format, connection type, internal diameter, and pressure rating before installation.",
      "Combine guard-column use with appropriate sample filtration or cleanup for the matrix being analyzed.",
    ],
    selectionFramework: [
      {
        heading: "1. Define the source of column protection risk",
        body: "Consider the sample matrix, injection history and signs of inlet contamination before selecting a protection strategy. Particulates and strongly retained material can affect an analytical-column inlet, but a guard component should be evaluated as part of the sample-preparation and method workflow rather than as a universal remedy.",
      },
      {
        heading: "2. Match stationary phase compatibility to the analytical method",
        body: "A guard phase should be compatible with the analytical column chemistry and the intended separation. Compare the exact phase and product guidance with the method before installation, because a mismatched protection component can affect retention or selectivity before the analytical column.",
      },
      {
        heading: "3. Confirm cartridge, holder and connection format",
        body: "Guard columns and guard cartridges can differ in hardware geometry, connection style, internal diameter and pressure capability. Check the exact part number, holder requirement and documented compatibility with the analytical column and instrument before ordering or assembling a system.",
      },
      {
        heading: "4. Pair protection with sample preparation",
        body: "A guard component does not replace appropriate filtration, cleanup or other sample-preparation steps. Select the complete workflow around the sample matrix and verify that the chosen preparation and guard configuration preserve the intended analytical method performance.",
      },
      {
        heading: "5. Use observed method indicators to manage replacement",
        body: "Evaluate pressure behavior, retention, peak shape, recovery and system suitability under the actual method. Replace a guard component according to documented method performance indicators rather than a fixed interval that has not been validated for the sample matrix and workflow.",
      },
    ],
    faq: [
      { question: "Does every HPLC method require a guard column?", answer: "Not every method requires one. A guard column is most useful when the sample matrix or injection history creates a credible risk of contamination at the analytical-column inlet." },
      { question: "Should the guard chemistry match the analytical column?", answer: "Matching or method-compatible chemistry is generally the safest starting point because it reduces the chance that the guard changes selectivity before the analytical separation." },
      { question: "When should a guard cartridge be changed?", answer: "Use observed method indicators such as pressure change, peak-shape deterioration, retention shifts, or recovery of performance after replacement. The appropriate interval depends on the sample matrix and workflow." },
      { question: "How is a guard cartridge matched to an analytical column?", answer: "Check the exact phase, holder or hardware format, connection style, internal diameter and documented compatibility with the analytical-column method before installation." },
      { question: "Can a guard column replace sample filtration or cleanup?", answer: "No. A guard component is a protection stage, not a substitute for appropriate sample preparation. Choose filtration or cleanup according to the matrix and verify the complete workflow with the intended method." },
    ],
  },
  "gc-columns": {
    name: "GC Columns",
    catalogSlug: "gc-columns",
    eyebrow: "Capillary GC Column Selection",
    heading: "GC Capillary Columns for Method Development and Routine Analysis",
    summary: "Explore ROWELL's GC column range and compare stationary-phase polarity, column dimensions, film thickness, and temperature requirements for your analytical method.",
    overview: "GC column selection begins with the analyte volatility, polarity, matrix, detector, and separation objective. Stationary-phase polarity influences selectivity, while internal diameter, length, and film thickness influence retention, efficiency, sample capacity, and flow requirements. Selecting a column should therefore be a method-level decision rather than a brand-name substitution alone.",
    selectionPoints: [
      "Compare stationary-phase polarity with the analytes and the selectivity required by the method.",
      "Review column length, internal diameter, and film thickness together rather than in isolation.",
      "Confirm the planned oven program and inlet conditions are compatible with the column temperature limits.",
    ],
    selectionFramework: [
      {
        heading: "1. Start with the separation objective and sample profile",
        body: "Define the analytes, expected concentration range, matrix, detector, injection approach and required separation before selecting a GC column. A column should be treated as one component of the full method; inlet conditions, oven program and detector configuration also influence the observed result.",
      },
      {
        heading: "2. Compare stationary-phase selectivity deliberately",
        body: "Stationary-phase chemistry is a primary selectivity decision in capillary GC. Compare the phase polarity and documented application guidance for the exact part number with the analyte class and separation objective. Do not assume that a familiar phase label establishes equivalence between products or methods.",
      },
      {
        heading: "3. Select length, internal diameter and film thickness together",
        body: "Column length, internal diameter and film thickness work together to influence efficiency, retention, sample capacity, flow requirements and run time. Compare all three dimensions with the established method and the available instrument configuration rather than changing one parameter in isolation.",
      },
      {
        heading: "4. Check operating boundaries before installation",
        body: "Confirm the exact column's documented temperature limits, inlet compatibility, carrier-gas conditions and hardware format before use. The intended oven program, sample introduction conditions and detector setup should remain within the manufacturer guidance for the selected product.",
      },
      {
        heading: "5. Verify method suitability before routine use or transfer",
        body: "For a new method, replacement or transfer, evaluate retention, selectivity, resolution, peak shape and relevant system-suitability criteria using the actual method conditions. A phase or dimension match is a starting point for evaluation, not evidence that two columns will perform identically.",
      },
    ],
    relatedLinks: [
      { href: "/resources/gc-capillary-column-environmental-analysis", label: "Read the GC capillary-column guide", description: "Use the existing guide to frame stationary-phase and dimension comparisons before reviewing listings." },
      { href: "/resources/gc-troubleshooting-guide", label: "Review GC troubleshooting considerations", description: "Use the recorded troubleshooting resource when evaluating method or inlet-related performance questions." },
    ],
    faq: [
      { question: "What drives GC column selectivity?", answer: "Stationary-phase chemistry is a central driver of selectivity. Analyte properties, temperature programming, carrier-gas conditions, and sample introduction also affect the observed separation." },
      { question: "How does film thickness affect a GC method?", answer: "Film thickness can affect retention and sample capacity, especially for volatile analytes. The appropriate choice depends on the method objective and operating conditions." },
      { question: "Can I transfer a GC method to a different column?", answer: "Method transfer should be evaluated experimentally. Match the phase type and dimensions as closely as possible, then verify retention, resolution, and suitability criteria under the intended conditions." },
      { question: "What are the main factors when comparing capillary GC columns?", answer: "Compare the exact stationary phase, length, internal diameter, film thickness, temperature limits and hardware format with the analytes, oven program, inlet configuration and required separation objective." },
      { question: "Does a longer GC column always provide a better method?", answer: "A longer column can change efficiency and run time, but the appropriate choice depends on the phase, dimensions, analytes, instrument conditions and method criteria. Evaluate the complete method rather than selecting by length alone." },
    ],
  },
  "kinetex-pfp-columns": {
    name: "Phenomenex Kinetex F5 / PFP (USP L43) Columns",
    catalogSlug: "kinetex-pfp-columns",
    catalogHref: "/products?search=PFP",
    eyebrow: "Kinetex F5 / PFP (USP L43) Column Selection",
    heading: "Phenomenex Kinetex F5 / PFP USP L43 HPLC Columns",
    summary: "Browse currently listed Phenomenex Kinetex F5 / PFP (USP L43) HPLC columns. Compare listed specifications and request a quote from ROWELL.",
    overview: "Phenomenex identifies Kinetex F5 as a pentafluorophenyl-propyl, USP L43 core-shell HPLC column family. It can be considered when a method team is reviewing stationary-phase selectivity alongside conventional reversed-phase chemistries. Product selection should begin with the analytical objective, sample matrix, and method conditions, then compare the listed particle size, internal diameter, and column length with instrument and method requirements.",
    selectionPoints: [
      "Confirm that a Kinetex F5 / PFP (USP L43) selectivity evaluation is appropriate for the analytes and intended method objective before making a substitution.",
      "Compare particle size, pore size, internal diameter, and column length with the current method and instrument pressure limits.",
      "Use the exact part number when reviewing manufacturer documentation, preparing a method evaluation, or requesting a quote.",
    ],
    faq: [
      { question: "What is a PFP HPLC stationary phase?", answer: "PFP refers to pentafluorophenyl stationary-phase chemistry. It is used in reversed-phase LC and can be evaluated when method development requires a different selectivity option from a conventional alkyl phase." },
      { question: "What should be compared when selecting a Kinetex F5 / PFP column?", answer: "Compare the intended stationary-phase chemistry, particle size, pore size, internal diameter, and column length with the method objective, sample matrix, and instrument operating limits." },
      { question: "Can a PFP column replace a C18 column without method work?", answer: "A change of stationary-phase chemistry can change selectivity. Any replacement should be evaluated using the actual method conditions and the method’s suitability criteria." },
    ],
  },
  "chiral-hplc-columns": {
    name: "Chiral HPLC Columns",
    catalogSlug: "chiral-hplc-columns",
    catalogHref: "/products?search=chiral",
    eyebrow: "Chiral Separation Column Selection",
    heading: "Chiral HPLC Columns for Enantioselective Method Development",
    summary: "Browse ROWELL's current chiral chromatography column listings and compare manufacturer-stated dimensions, particle size, stationary-phase format, and method compatibility.",
    overview: "Chiral column selection should begin with the exact analyte, the intended separation mode, and the manufacturer documentation for the selected part number. The active catalog includes chiral column families from multiple brands; use the catalog to compare current listings before requesting a quote or planning a method evaluation.",
    selectionPoints: [
      "Use the exact product part number and manufacturer documentation when reviewing a chiral stationary phase.",
      "Check whether the intended HPLC, normal-phase, reversed-phase, polar-organic, or SFC conditions are supported for the selected column.",
      "Confirm dimensions, particle size, solvent compatibility, and method suitability with the actual analytical workflow."
    ],
    selectionFramework: [
      {
        heading: "1. Define the enantioselective separation objective",
        body: "Begin with the analyte, matrix, expected enantiomeric relationship, detector and method objective. A chiral column is selected for a method evaluation, not merely by a familiar brand or a nominal column size. State whether the work is exploratory, routine QC, impurity assessment, preparative separation or a validated transfer before narrowing the catalog.",
      },
      {
        heading: "2. Establish the intended separation mode",
        body: "Check the planned solvent system and technique before comparing a chiral stationary phase. Normal-phase, reversed-phase, polar-organic and SFC workflows can place different demands on solvent compatibility and operating conditions. Confirm the exact product documentation rather than inferring compatibility from a family name.",
      },
      {
        heading: "3. Compare stationary-phase options without assuming interchangeability",
        body: "Chiral selectivity depends on the interaction between the analyte, stationary phase and mobile phase. Columns described as chiral can differ in selector chemistry, support format and documented operating guidance. Treat a new part number as a method-development candidate and verify resolution, retention and selectivity under the intended conditions.",
      },
      {
        heading: "4. Match geometry and particle size to the workflow",
        body: "Review length, internal diameter, particle size and hardware format alongside the analytical or preparative workflow. These parameters can affect pressure, loading, sensitivity, solvent use and run time. Compare them with the current method and the instrument's documented operating range before a transfer or scale change.",
      },
      {
        heading: "5. Confirm method suitability before routine use",
        body: "Before adopting a listed product, use the exact manufacturer documentation and evaluate the relevant method criteria under planned conditions. For an enantioselective method, verify the observed separation, repeatability and system-suitability requirements rather than assuming that a category match establishes equivalence.",
      },
    ],
    relatedLinks: [
      {
        href: "/products?search=chiral",
        label: "Browse current chiral column listings",
        description: "Compare active catalog records by exact part number and listed product attributes before requesting a quote.",
      },
      {
        href: "/learning",
        label: "Explore the chromatography learning center",
        description: "Use the learning center to review general method-development resources alongside manufacturer documentation.",
      },
      {
        href: "/contact",
        label: "Request a quote with method context",
        description: "Provide the part number where known, intended technique and key workflow requirements for an accurate inquiry.",
      },
    ],
    faq: [
      { question: "How should I start selecting a chiral HPLC column?", answer: "Start with the analyte, separation objective, intended technique and manufacturer guidance for the exact part number. Chiral selectivity should be verified experimentally under the planned conditions." },
      { question: "Which separation modes should be checked for a chiral column?", answer: "Confirm whether the exact product documentation supports the intended HPLC, normal-phase, reversed-phase, polar-organic or SFC conditions. Do not infer solvent compatibility from a family name alone." },
      { question: "Can a chiral column be substituted without method work?", answer: "A change of chiral stationary phase, dimensions or operating conditions can affect selectivity. Any substitution should be evaluated using the actual method conditions and the method’s suitability criteria." },
      { question: "Which dimensions matter when comparing chiral HPLC columns?", answer: "Compare length, internal diameter, particle size and hardware format with the method objective, available instrument configuration, pressure capability, sample load and run-time requirements." },
      { question: "Which product details should be confirmed before requesting a quote?", answer: "Confirm the exact part number, dimensions, particle size, technique compatibility and manufacturer documentation relevant to the planned method." }
    ],
  },
  "hilic-hplc-columns": {
    name: "HILIC HPLC Columns",
    catalogSlug: "hilic-hplc-columns",
    catalogHref: "/products?search=HILIC",
    eyebrow: "Polar Analyte Retention Selection",
    heading: "HILIC HPLC Columns for Polar Compound Method Evaluation",
    summary: "Browse ROWELL's current HILIC column listings and compare manufacturer-stated stationary phase, dimensions, particle size, and method compatibility for polar-analyte workflows.",
    overview: "HILIC methods are commonly evaluated when a method requires a different retention mechanism for polar analytes. Product selection should be based on the exact stationary phase, sample chemistry, mobile-phase conditions, and manufacturer documentation for the selected part number.",
    selectionPoints: [
      "Review the listed stationary phase and manufacturer method guidance before transferring or developing a HILIC method.",
      "Compare column dimensions and particle size with instrument pressure limits and the intended method scale.",
      "Confirm equilibration, sample-solvent, and mobile-phase requirements using the selected manufacturer’s documentation."
    ],
    selectionFramework: [
      {
        heading: "1. Define the polar-analyte separation objective",
        body: "Start with the analyte properties, sample matrix, detector and analytical objective. HILIC is often evaluated when conventional reversed-phase retention is not the desired starting point for a polar-analyte workflow, but the appropriate choice must be confirmed under the actual method conditions.",
      },
      {
        heading: "2. Compare the exact stationary-phase format",
        body: "HILIC columns can differ in stationary-phase chemistry, support technology and manufacturer guidance. Compare the exact part number and listed phase with the intended method rather than treating every HILIC listing as interchangeable. A category label does not establish selectivity or solvent compatibility for a specific product.",
      },
      {
        heading: "3. Plan mobile phase, sample solvent and equilibration carefully",
        body: "Use the exact product documentation when designing or reviewing mobile-phase composition, additives, sample solvent and equilibration steps. These practical conditions can affect retention, peak shape and repeatability, so they should be set through the intended workflow rather than copied from an unrelated column family.",
      },
      {
        heading: "4. Match column geometry and particle size to the system",
        body: "Review internal diameter, column length, particle size and hardware format alongside the required sensitivity, injection volume, sample load, pressure capability and run-time target. Geometry or particle changes can change operating behavior and should be evaluated before a method transfer.",
      },
      {
        heading: "5. Verify suitability under the intended method",
        body: "Before routine use or substitution, evaluate the selected column with the actual analytes, matrix and system-suitability criteria. Confirm retention, selectivity, resolution, repeatability and documented operating limits under planned conditions rather than assuming that a HILIC category match proves equivalence.",
      },
    ],
    relatedLinks: [
      {
        href: "/products?search=HILIC",
        label: "Browse current HILIC column listings",
        description: "Compare active catalog records by exact part number, listed phase and product attributes before requesting a quote.",
      },
      {
        href: "/learning",
        label: "Explore the chromatography learning center",
        description: "Use the learning center to review general method-development resources alongside manufacturer documentation.",
      },
      {
        href: "/contact",
        label: "Request a quote with method context",
        description: "Provide the part number where known, intended technique and key workflow requirements for an accurate inquiry.",
      },
    ],
    faq: [
      { question: "When can a HILIC column be evaluated?", answer: "HILIC can be evaluated when a method needs a polar-analyte retention mechanism that differs from conventional reversed-phase conditions. Suitability depends on the analyte and method conditions." },
      { question: "What should be checked for polar compounds in a HILIC method?", answer: "Start with the analyte, sample matrix and intended separation objective, then use the exact product documentation to evaluate stationary phase, mobile-phase conditions, sample solvent and equilibration requirements." },
      { question: "Can all HILIC columns use the same method conditions?", answer: "No. Stationary-phase chemistry and manufacturer guidance differ by product. Check the exact part number before selecting solvents, additives or operating conditions." },
      { question: "Which dimensions should be compared for a HILIC column?", answer: "Compare column length, internal diameter, particle size and hardware format with the method objective, injection volume, system pressure capability, sensitivity and run-time requirements." },
      { question: "What should I compare in the active catalog?", answer: "Compare the listed phase, dimensions, particle size, manufacturer documentation and method compatibility for the current product listing." }
    ],
  },
  "c8-hplc-columns": {
    name: "C8 HPLC Columns",
    catalogSlug: "c8-hplc-columns",
    catalogHref: "/products?search=C8",
    eyebrow: "Reversed-Phase Selectivity Selection",
    heading: "C8 HPLC Columns for Reversed-Phase Method Development",
    summary: "Explore ROWELL's current C8 HPLC column listings and compare manufacturer-stated dimensions, particle size, pore size, and method compatibility.",
    overview: "C8 is a reversed-phase stationary-phase family that can be evaluated alongside other alkyl phases during method development. The correct choice depends on the analyte, mobile phase, separation objective, and the documented limits for the exact column part number.",
    selectionPoints: [
      "Compare the selected C8 phase with the actual method objective rather than assuming equivalence with another phase.",
      "Check column length, internal diameter, particle size, and pore size against the current method and instrument limits.",
      "Use manufacturer documentation to confirm applicable solvent, pH, and pressure guidance for the exact part number."
    ],
    selectionFramework: [
      {
        heading: "1. Define the reversed-phase separation objective",
        body: "Start with the analytes, matrix, mobile-phase conditions, detector and required separation objective. A C8 phase can be evaluated as one reversed-phase option, but the appropriate selection depends on the actual method rather than a generic phase label.",
      },
      {
        heading: "2. Compare C8 selectivity with the current method",
        body: "Review the exact C8 product chemistry and the intended retention/selectivity objective before changing a method. A C8 description does not establish equivalence with a different C8 product or with another alkyl phase; observed method behavior should be verified under planned conditions.",
      },
      {
        heading: "3. Set dimensions and particle size for the workflow",
        body: "Compare column length, internal diameter, particle size and pore size with the current method, injection volume, sensitivity requirement, solvent use, run-time target and instrument pressure capability. Evaluate these factors together rather than replacing only one dimension.",
      },
      {
        heading: "4. Confirm documented operating conditions",
        body: "Use the exact manufacturer documentation to confirm applicable mobile-phase, solvent, pH, temperature and pressure guidance. These limits can vary by product design and should be checked before method development, transfer or routine use.",
      },
      {
        heading: "5. Validate a new selection or method transfer",
        body: "Before adopting a C8 column in a routine or validated workflow, evaluate retention, selectivity, resolution, peak shape and system-suitability criteria using the actual analytes and planned operating conditions. Product similarity alone does not prove method equivalence.",
      },
    ],
    faq: [
      { question: "When might a C8 phase be evaluated?", answer: "A C8 phase can be evaluated as a reversed-phase option when method development requires a different retention profile from the current column. The outcome should be confirmed experimentally." },
      { question: "Is every C8 column interchangeable?", answer: "No. Bonding chemistry, hardware, dimensions, particle size, and manufacturer limits can differ. Compare the exact products before making a substitution." },
      { question: "What information is needed for a C8 quote?", answer: "Provide the desired part number where possible, or the required phase, dimensions, particle size, and intended method conditions." },
      { question: "How should C8 dimensions be compared for a method?", answer: "Compare the exact column length, internal diameter, particle size and pore size with the current method, injection volume, instrument pressure capability, sensitivity requirement and run-time objective." },
      { question: "Can C8 and C18 columns be exchanged without method work?", answer: "No. A stationary-phase change can alter retention and selectivity. Any substitution should be evaluated with the actual analytes, operating conditions and method-suitability criteria before routine use." }
    ],
  },
  "phenyl-hplc-columns": {
    name: "Phenyl HPLC Columns",
    catalogSlug: "phenyl-hplc-columns",
    catalogHref: "/products?search=phenyl",
    eyebrow: "Alternative Reversed-Phase Selectivity",
    heading: "Phenyl HPLC Columns for Alternative Selectivity Evaluation",
    summary: "Browse ROWELL's current phenyl and phenyl-hexyl HPLC column listings and compare manufacturer-stated chemistry, dimensions, particle size, and method compatibility.",
    overview: "Phenyl-type stationary phases can be evaluated when a method team is considering an alternative selectivity option. Selection should be based on the exact product chemistry, the analyte and matrix, and manufacturer documentation rather than a general assumption about performance.",
    selectionPoints: [
      "Identify the exact phenyl or phenyl-hexyl chemistry listed for the candidate product.",
      "Compare dimensions and particle size with the method objective and instrument operating limits.",
      "Verify the selected product’s documented operating conditions before changing a validated method."
    ],
    selectionFramework: [
      {
        heading: "1. Define the selectivity question in the method",
        body: "Start with the analytes, matrix, mobile phase, detector and separation objective. A phenyl-type phase can be evaluated when a method requires a particular selectivity comparison, but the selection should be made against the actual method need rather than a general preference for a phase name.",
      },
      {
        heading: "2. Identify the exact phenyl-phase chemistry",
        body: "Phenyl and phenyl-hexyl descriptions can refer to different stationary-phase designs. Compare the precise chemistry stated for the candidate product and its manufacturer documentation before assuming similar retention or selectivity behavior across listings.",
      },
      {
        heading: "3. Set dimensions and particle size for the workflow",
        body: "Review column length, internal diameter, particle size and pore size with the method's pressure capability, injection volume, sensitivity requirement, solvent use and run-time objective. Match these parameters to the complete workflow rather than selecting by phase label alone.",
      },
      {
        heading: "4. Confirm operating conditions from the exact product documentation",
        body: "Check the selected product's documented mobile-phase, solvent, pH, temperature and pressure guidance before a new method or transfer. Operating limits and hardware details can vary among phenyl-type products and should not be inferred from category membership.",
      },
      {
        heading: "5. Verify suitability under planned method conditions",
        body: "Evaluate retention, selectivity, resolution, peak shape and relevant system-suitability criteria using the intended analytes, matrix and operating conditions. A category-level chemistry match is a starting point for method work, not evidence of direct substitution or equivalent performance.",
      },
    ],
    faq: [
      { question: "Why consider a phenyl HPLC column?", answer: "A phenyl-type phase can be evaluated when method development calls for an alternative selectivity option. The appropriate choice depends on the analyte and actual method data." },
      { question: "Are phenyl and phenyl-hexyl phases identical?", answer: "No. Product chemistry and manufacturer specifications can differ. Review the exact product documentation before treating any phases as interchangeable." },
      { question: "How should a phenyl-column change be assessed?", answer: "Evaluate retention, selectivity, resolution, and method suitability using the actual operating conditions and predefined acceptance criteria." },
      { question: "What should be compared for a phenyl-hexyl column?", answer: "Compare the exact stated chemistry, dimensions, particle size, pore size and documented operating conditions with the analytes, matrix and current method before treating it as a candidate." },
      { question: "Can a phenyl-type column replace another phase without method work?", answer: "No. A change in stationary-phase chemistry can alter retention and selectivity. Any replacement should be evaluated under the actual method conditions and predefined suitability criteria." }
    ],
  },
  "kinetex-hplc-columns": {
    name: "Phenomenex Kinetex HPLC Columns",
    catalogSlug: "kinetex-hplc-columns",
    catalogHref: "/products?search=Kinetex",
    eyebrow: "Kinetex Core-Shell LC Column Selection",
    heading: "Phenomenex Kinetex HPLC Columns for Method Evaluation",
    summary: "Browse ROWELL's current Phenomenex Kinetex column listings and compare the listed phase, dimensions, particle size, and manufacturer documentation for your method.",
    overview: "Phenomenex describes the Kinetex family as core-shell LC columns with multiple stationary-phase options. ROWELL's active catalog includes currently listed Kinetex products; review each exact part number and the associated manufacturer documentation before selecting a phase or planning method work.",
    selectionPoints: [
      "Use the active catalog to identify the exact Kinetex product and compare its listed phase, dimensions, and particle size.",
      "Confirm compatibility with the instrument, mobile phase, and validated method before changing columns.",
      "Treat each stationary phase as a distinct method-development option rather than assuming all Kinetex variants are interchangeable."
    ],
    selectionFramework: [
      {
        heading: "1. Define the analytical objective before choosing a series member",
        body: "Start with the analytes, sample matrix, mobile phase, detector and separation objective. A Kinetex listing is a starting point for method evaluation, not evidence that a particular phase will meet a new or transferred method without testing under the intended conditions.",
      },
      {
        heading: "2. Compare stationary-phase chemistry at the exact product level",
        body: "The Kinetex family includes multiple stationary-phase options. Compare the exact stated chemistry, particle size, pore size and product documentation with the selectivity question in the method. A shared family name does not establish equivalent retention or selectivity between phases.",
      },
      {
        heading: "3. Match geometry and particle size to the workflow",
        body: "Review column length, internal diameter and particle size with the current method, injection volume, sensitivity requirement, solvent use, run-time target and instrument pressure capability. Geometry or particle-size changes should be assessed together rather than treated as a simple part-number substitution.",
      },
      {
        heading: "4. Confirm operating boundaries from manufacturer documentation",
        body: "Use the documentation for the exact selected part number to confirm applicable mobile-phase, solvent, pH, temperature and pressure guidance. Do not infer operating limits from a related Kinetex phase or a similarly sized column.",
      },
      {
        heading: "5. Verify method suitability before routine use or transfer",
        body: "For method development, a replacement or a regulated transfer, evaluate retention, selectivity, resolution, peak shape and relevant system-suitability criteria using the actual method conditions. A catalog match is a candidate for evaluation, not proof of method equivalence.",
      },
    ],
    relatedLinks: [
      { href: "/products?search=Kinetex", label: "Browse current Kinetex listings", description: "Compare active catalog records by exact part number, listed phase and dimensions before requesting a quote." },
      { href: "/categories/kinetex-pfp-columns", label: "Review Kinetex F5 / PFP considerations", description: "Compare PFP (USP L43) product listings and method-evaluation boundaries when the selectivity question calls for that chemistry." },
      { href: "/learning", label: "Explore chromatography learning resources", description: "Use the learning center alongside manufacturer documentation when framing a method-development or transfer evaluation." },
    ],
    faq: [
      { question: "What is the Kinetex column family?", answer: "Phenomenex describes Kinetex as a core-shell LC column family with multiple stationary-phase options. Review the exact product documentation for the selected part number." },
      { question: "How should I compare Kinetex phases?", answer: "Start with the method's selectivity objective, then compare the exact stated stationary-phase chemistry, dimensions, particle size, pore size and manufacturer documentation. A common Kinetex family name does not make different phases interchangeable." },
      { question: "Which dimensions should be checked for a Kinetex column?", answer: "Compare column length, internal diameter and particle size with the current method, injection volume, pressure capability, sensitivity requirement, solvent use and run-time objective. Evaluate the complete method before a transfer." },
      { question: "Does this page list every Kinetex phase?", answer: "The catalog link shows ROWELL's current active listings. Availability and documented specifications should be checked for each exact part number." },
      { question: "Can a Kinetex phase be substituted directly for another phase?", answer: "No. A phase, geometry or particle-size change can alter chromatographic behavior. Evaluate substitutions under the actual method conditions and method-suitability requirements." }
    ],
  },
  "agilent-poroshell-columns": {
    name: "Agilent InfinityLab Poroshell HPLC Columns",
    catalogSlug: "agilent-poroshell-columns",
    catalogHref: "/products?search=Poroshell",
    eyebrow: "Poroshell Core-Shell Column Selection",
    heading: "Agilent InfinityLab Poroshell HPLC Columns",
    summary: "Explore ROWELL's current Agilent InfinityLab Poroshell column listings and compare manufacturer-stated chemistry, dimensions, particle size, and method compatibility.",
    overview: "Agilent describes the InfinityLab Poroshell 120 family as superficially porous LC columns with multiple chemistries and particle sizes. Use the active catalog to identify current listings, then confirm the exact product documentation before selecting a column for a method.",
    selectionPoints: [
      "Compare the exact listed Poroshell chemistry and dimensions with the method objective and existing instrument configuration.",
      "Review the manufacturer documentation for the selected part number before choosing operating conditions.",
      "Verify a method transfer or substitution using the method’s own suitability criteria."
    ],
    faq: [
      { question: "What is the InfinityLab Poroshell 120 family?", answer: "Agilent describes Poroshell 120 as a superficially porous LC column family with multiple chemistries and particle sizes. Specifications depend on the exact part number." },
      { question: "Can Poroshell products support different LC methods?", answer: "The family includes multiple chemistries, but suitability depends on the selected product, analyte, mobile phase, and method requirements." },
      { question: "How should I compare current Poroshell listings?", answer: "Compare the exact phase, dimensions, particle size, and manufacturer documentation with the existing method and instrument limits." }
    ],
  },
  "silica-columns": {
    name: "Silica HPLC Columns (USP L3)",
    catalogSlug: "silica-columns",
    eyebrow: "Normal-Phase Silica Selection (USP L3)",
    heading: "Silica HPLC Columns for Normal-Phase and Non-Aqueous Separations",
    summary: "Compare listed bare-silica HPLC columns by pore size, particle size, dimensions and documented operating limits, then confirm the exact part number before transferring a normal-phase method.",
    overview: "Bare silica, classified as USP L3, is the classical normal-phase stationary phase. Retention depends on adsorption of polar functional groups onto silanol sites, so elution strength rises with mobile-phase polarity and the solvent order is roughly the reverse of reversed-phase. Trace water is a strong modifier: it deactivates silanols and shifts retention, which is why normal-phase methods specify solvent quality and equilibration volume rather than only a solvent ratio. Bare silica is used for lipid classes, tocopherols and vitamins, cis/trans and positional isomers, and other separations where reversed-phase selectivity is insufficient; it can also be operated under non-aqueous conditions. Within the catalogue, silica products differ in pore size, particle size, surface area, surface treatment, hardware and documented limits, so a chemistry name is a starting point for comparison rather than a statement that two columns are interchangeable. Compare the listed attributes with the analytes, the detection mode and the solvent delivery system before selecting a part number.",
    selectionPoints: [
      "Confirm that the method depends on normal-phase adsorption rather than reversed-phase or HILIC retention, because solvent order, sample diluent and equilibration all differ between these modes.",
      "Control mobile-phase water content explicitly: small amounts of water change silica activity and can shift retention between runs or between solvent lots.",
      "Compare listed pore size with analyte size, particle size with the system pressure capability, and internal diameter and length with sensitivity, injection volume and run time.",
      "Check documented pH range, solvent compatibility, temperature and pressure limits for the exact part number; bare silica is less tolerant of high pH than a bonded phase.",
      "Treat a change of silica lot, brand or surface treatment as a method variable that needs its own retention and selectivity evaluation.",
    ],
    selectionFramework: [
      {
        heading: "1. State the separation problem in normal-phase terms",
        body: "Describe the analyte polarity classes, matrix, detection mode and the selectivity problem the method needs to solve. A bare-silica method is chosen because adsorption selectivity is required, so write down what reversed-phase or HILIC retention failed to resolve before comparing columns.",
      },
      {
        heading: "2. Fix the solvent system and the water content",
        body: "Choose the non-polar base solvent and the polarity modifier, then define the water content and the equilibration volume the method will use. Premixed isocratic and gradient normal-phase methods place different demands on solvent quality, and trace water uptake from the atmosphere can move retention if the reservoir is not controlled.",
      },
      {
        heading: "3. Compare silica activity and support attributes",
        body: "Surface area, pore size, particle size and any documented surface treatment all influence activity and loading. Silica from different product lines is not automatically interchangeable, so compare the listed attributes and any manufacturer guidance on activity or deactivation rather than the chemistry name alone.",
      },
      {
        heading: "4. Match geometry and particle size to the instrument",
        body: "Internal diameter and length set sensitivity, injection volume, solvent consumption and run time, while smaller particles raise efficiency and backpressure together. Compare the listed geometry with the pump, detector and pressure limits documented for the system before a method transfer.",
      },
      {
        heading: "5. Verify equilibration and transfer criteria",
        body: "Before routine use, confirm that retention time and peak shape are stable over repeated injections, that blanks are clean and that the equilibration volume in the method is sufficient. Evaluate the method's suitability criteria under the intended conditions using the exact part number and its documentation.",
      },
    ],
    relatedLinks: [
      { href: "/categories/c18-columns", label: "Compare a reversed-phase alternative", description: "Review C18 chemistry when the method can tolerate aqueous mobile phases and hydrophobic retention." },
      { href: "/categories/hilic-hplc-columns", label: "Compare HILIC for polar analytes", description: "Consider a bonded polar phase when the analytes need high-organic mobile phases rather than adsorption on bare silica." },
      { href: "/categories/guard-columns", label: "Review guard column options", description: "Protect the analytical silica column and confirm that the guard format matches the hardware in use." },
      { href: "/resources/hplc-sample-preparation-sop-filtration", label: "Review sample preparation and filtration guidance", description: "Use the recorded sample-preparation resource when planning the workflow before a normal-phase injection." },
    ],
    faq: [
      { question: "What is a USP L3 column?", answer: "USP L3 designates porous silica, the unbonded support used for normal-phase adsorption chromatography. Retention depends on the silica surface and the mobile-phase polarity rather than on a bonded alkyl chain." },
      { question: "Can a bare-silica column be used with aqueous mobile phases?", answer: "Bare silica is normally operated with non-polar mobile phases and a limited polar modifier. Where a water-rich mobile phase is required, evaluate a bonded phase or a HILIC option instead, and confirm the manufacturer's documented solvent compatibility for the exact part number." },
      { question: "Why does retention drift on a silica column?", answer: "Silica activity changes as water and polar modifiers are adsorbed or lost, so retention can drift until the column reaches a steady state. Control solvent water content, allow the stated equilibration volume, and confirm retention stability before reporting results." },
      { question: "Do I need to re-evaluate a method when changing silica brands?", answer: "Yes. Surface area, pore structure, particle size and surface treatment can differ between products, and those differences can change retention and selectivity. Treat a change of product as a method variable and verify performance under the intended conditions." },
    ],
  },
  "pfp-columns": {
    name: "PFP HPLC Columns (USP L43)",
    catalogSlug: "pfp-columns",
    eyebrow: "Pentafluorophenyl Phase Selection (USP L43)",
    heading: "PFP HPLC Columns for Alternate Selectivity in Reversed-Phase Methods",
    summary: "Compare listed pentafluorophenyl (PFP, USP L43) columns by particle size, pore size, dimensions and documented limits when a C18 method needs a different selectivity.",
    overview: "Pentafluorophenyl, classified as USP L43, combines a hydrophobic aromatic ring with strongly electron-withdrawing fluorine substitution. The result is a reversed-phase phase that also engages in pi-pi, dipole and shape interactions, so it can separate mixtures that co-elute on C18 or C8: halogenated compounds, positional isomers, aromatic acids and bases, and some polar analytes. Retention of purely hydrophobic compounds is usually lower than on C18, and the phase can be used in high-organic as well as buffered aqueous mobile phases within the documented pH range of the support. PFP is a selectivity tool rather than a drop-in replacement, because switching chemistry changes elution order as well as retention, and a method transfer therefore needs its own evaluation. Current catalogue listings are dominated by the YMC-Triart PFP series in 120 A, 1.9 micrometre narrow-bore formats, with additional PFP records from other brands; confirm the exact part number and dimensions before comparing products.",
    selectionPoints: [
      "Establish what selectivity problem the current C18 or C8 method has, so the alternate phase is chosen for a defined separation gap rather than as a general replacement.",
      "Compare listed particle size, pore size, internal diameter and length with the existing method, instrument pressure limits and available gradient time.",
      "Check whether the documented pH and solvent range covers the buffered or high-organic mobile phase the method needs.",
      "Treat any change of phase chemistry as a method-development step and re-evaluate retention, selectivity, resolution and system suitability under the intended conditions.",
      "Use the exact part number when reviewing manufacturer documentation, because column-to-column and brand-to-brand selectivity differ even within the same USP class.",
    ],
    selectionFramework: [
      {
        heading: "1. Define the selectivity gap in the current method",
        body: "Record the analytes that co-elute or the resolution that fails, together with the mobile phase, detection mode and sample matrix. A PFP evaluation is justified by a specific separation problem, so state the problem before comparing products and keep the current method as the reference.",
      },
      {
        heading: "2. Decide the mobile-phase starting point",
        body: "PFP phases are used in both high-organic and buffered aqueous conditions. Choose a starting composition that reflects the analyte ionization state and detection requirements, then confirm the documented pH and solvent limits for the exact product instead of assuming that a method used on C18 transfers unchanged.",
      },
      {
        heading: "3. Compare phase, particle and pore attributes together",
        body: "Alternate selectivity comes from the bonded chemistry, but particle size and pore size determine efficiency, pressure and access to the surface. Compare the listed attributes as a set, and keep the particle and geometry close to the existing method where pressure or injection volume constrains the transfer.",
      },
      {
        heading: "4. Evaluate the change on the actual method",
        body: "Run the intended analytes and matrix on the candidate column and compare retention, selectivity, resolution and peak shape with the reference method. Do not assume that a documented USP class establishes equivalence, because the selectivity that solves one separation may reverse another.",
      },
      {
        heading: "5. Confirm limits and suitability before routine use",
        body: "Before adopting a PFP column, verify the documented pressure, temperature and pH limits, the equilibration requirement and the method suitability criteria under the planned conditions. Record the comparison so that a later column change can be traced to an evaluated result.",
      },
    ],
    relatedLinks: [
      { href: "/categories/kinetex-pfp-columns", label: "Compare the Phenomenex Kinetex F5 / PFP series", description: "Review the brand-specific PFP listing when a Kinetex F5 evaluation is the intended starting point." },
      { href: "/categories/phenyl-hplc-columns", label: "Compare phenyl phases", description: "Consider a phenyl phase when aromatic shape selectivity is needed with different hydrophobicity." },
      { href: "/categories/c18-columns", label: "Return to the C18 reference method", description: "Use the C18 page to compare the reference selectivity before evaluating an alternate phase." },
      { href: "/categories/guard-columns", label: "Review guard column options", description: "Protect the analytical PFP column and confirm the guard format matches the hardware." },
    ],
    faq: [
      { question: "What is a USP L43 column?", answer: "USP L43 designates a pentafluorophenyl stationary phase. It is used in reversed-phase LC and provides aromatic, dipole and shape interactions in addition to hydrophobic retention." },
      { question: "How is a PFP column different from a phenyl column?", answer: "Both phases contain an aromatic ring, but the fluorine substitution of PFP changes electron density and produces different selectivity. Compare both chemistries on the actual analyte set rather than assuming one substitutes for the other." },
      { question: "Can a PFP column replace a C18 column without method work?", answer: "No. A change of stationary-phase chemistry can change elution order, not only retention. Any replacement should be evaluated with the actual method conditions and the method's suitability criteria." },
      { question: "Which analytes are typically evaluated on PFP phases?", answer: "Halogenated compounds, positional isomers, aromatic acids and bases, and polar analytes are common candidates when a C18 method does not resolve the mixture. Suitability must be confirmed experimentally for the specific sample." },
    ],
  },
  "cyano-columns": {
    name: "Cyano (CN) HPLC Columns (USP L10)",
    catalogSlug: "cyano-columns",
    eyebrow: "Nitrile Phase Selection (USP L10)",
    heading: "Cyano HPLC Columns for Weak Reversed-Phase and Normal-Phase Separations",
    summary: "Compare listed cyano (nitrile, USP L10) columns and CN sorbents by format, dimensions, particle size and documented operating limits before selecting a part number.",
    overview: "Cyanopropyl, classified as USP L10, is a short-chain phase with low hydrophobicity. In reversed-phase it retains analytes weakly, which can be useful when a C18 or C8 over-retains hydrophobic compounds or when a fast, low-organic separation is wanted. In normal-phase it behaves as a moderately polar phase, less adsorptive than bare silica, and it can show different selectivity for polar and basic compounds. Because the phase is bonded rather than bare, its solvent range is broader than that of an unbonded silica support, although the pH limits of the support still apply. Cyano chemistry is also widely used as an SPE sorbent for cleanup of polar and moderately polar extracts, so catalogue records in this family can include analytical columns and CN cartridges. Confirm the product format, dimensions and listed phase before comparing retention, because a column and a cartridge with the same chemistry are not interchangeable units of comparison.",
    selectionPoints: [
      "Decide first whether the method needs a weak reversed-phase separation or a normal-phase separation; the same phase serves both, but the solvent systems and equilibration rules differ.",
      "Compare listed dimensions and particle size with the existing method, since cyano separations are often run as short, fast gradients where dead volume and pressure matter.",
      "Confirm the product format before comparing records: an analytical column, a guard and an SPE cartridge are specified by different attributes.",
      "Check the documented pH, solvent and temperature limits for the exact part number rather than assuming that nitrile phases share a common operating range.",
      "Treat a change from C18 to CN, or between CN products, as a selectivity change that needs method evaluation.",
    ],
    selectionFramework: [
      {
        heading: "1. Choose the separation mode the method actually needs",
        body: "State whether the separation depends on weak hydrophobic retention, on normal-phase adsorption or on a mixed mechanism. The mobile-phase polarity, sample diluent and equilibration requirement follow from that decision, and the same column can behave quite differently between the modes.",
      },
      {
        heading: "2. Compare retention against the existing reference method",
        body: "Nitrile phases generally retain less than a C18 of comparable geometry. Check whether the resulting retention is sufficient for the analyte set and whether the sample diluent still matches the mobile-phase composition, because weak retention makes injection-solvent effects more visible.",
      },
      {
        heading: "3. Separate column records from sorbent records",
        body: "A cyano column is compared by phase, dimensions, particle size and pore size, while a CN SPE cartridge is compared by sorbent mass, reservoir volume and format. Mixing the two kinds of record produces a comparison that cannot be transferred to either workflow.",
      },
      {
        heading: "4. Match geometry and particle size to the workflow",
        body: "Internal diameter, length and particle size set sensitivity, run time and backpressure. Short narrow-bore columns are common for fast cyano methods, but the choice must still respect the instrument's documented pressure capability and the injection volume the method uses.",
      },
      {
        heading: "5. Verify limits and suitability before routine use",
        body: "Confirm the documented pH, temperature and solvent range for the exact product, then evaluate retention, selectivity and system suitability under the planned conditions. A cyano method that is stable on one product line is not evidence that a different nitrile phase will behave the same way.",
      },
    ],
    relatedLinks: [
      { href: "/categories/c18-columns", label: "Compare against a C18 reference", description: "Review C18 retention when a cyano method does not retain the analyte set strongly enough." },
      { href: "/categories/silica-columns", label: "Compare a normal-phase silica option", description: "Consider bare silica when stronger adsorption selectivity is required than a nitrile phase provides." },
      { href: "/categories/spe-cartridges", label: "Review CN sorbent cleanup formats", description: "Compare CN cartridges when the cyano chemistry is intended for sample cleanup rather than separation." },
      { href: "/categories/guard-columns", label: "Review guard column options", description: "Protect the analytical cyano column and confirm the guard format matches the hardware." },
    ],
    faq: [
      { question: "What is a USP L10 column?", answer: "USP L10 designates a nitrile or cyanopropyl stationary phase. It is a low-hydrophobicity bonded phase used in reversed-phase and normal-phase separations." },
      { question: "Is a cyano column reversed-phase or normal-phase?", answer: "Both modes are used. In reversed-phase the phase retains weakly, and in normal-phase it acts as a moderately polar bonded phase. The mode determines the solvent system and should be stated before comparing products." },
      { question: "Why do cyano listings include cartridges?", answer: "Nitrile sorbents are also used in solid-phase extraction for cleanup of polar and moderately polar extracts. A cartridge is specified by sorbent mass and format, so confirm which product type a record refers to before comparing." },
      { question: "Can a cyano column substitute for a C18 column?", answer: "Not without evaluation. Retention and selectivity differ between the two chemistries, so a substitution should be tested with the actual analytes, mobile phase and method suitability criteria." },
    ],
  },
  "amino-columns": {
    name: "Amino (NH2) HPLC Columns (USP L8)",
    catalogSlug: "amino-columns",
    eyebrow: "Aminopropyl Phase Selection (USP L8)",
    heading: "Amino HPLC Columns for Carbohydrate and Weak Anion-Exchange Separations",
    summary: "Compare listed amino (NH2, USP L8) columns and NH2 sorbents by format, dimensions and documented limits, and review the equilibration an amino phase requires.",
    overview: "Aminopropyl silica, classified as USP L8, carries a weak anion-exchange function and a polar normal-phase function in one chemistry. With high-organic, low-water mobile phases it separates carbohydrates, sugar alcohols and other polar analytes in normal-phase or HILIC-like mode; at controlled acidic pH the protonated amine can act as a weak anion exchanger for charged species. The phase is sensitive to equilibration: retention and baseline stability depend on the water content and on the amine surface reaching a steady state, so methods typically specify an equilibration volume and a defined water content. Reducing sugars can react with aminopropyl groups, which is one reason carbohydrate methods are checked for drift and peak shape. Amine phases are also used as NH2 SPE sorbents for cleanup of polar compounds, so catalogue records under this family can include analytical columns and cartridges. Confirm format, dimensions and the exact phase before comparing products.",
    selectionPoints: [
      "Confirm whether the method needs carbohydrate separation in high-organic mode or weak anion exchange at a controlled pH, because the two modes use different mobile phases and equilibration rules.",
      "Allow for the longer equilibration an amino phase usually needs, and define the equilibration volume in the method rather than assuming a fixed number of column volumes.",
      "Compare listed dimensions and particle size with the intended run time and pressure, since carbohydrate methods often run at elevated temperature and low flow.",
      "Check the product format and the sorbent mass or bed dimensions before comparing records, because NH2 cartridges and NH2 columns are specified differently.",
      "Review documented pH, temperature and solvent limits for the exact part number, together with any manufacturer note on reducing sugars or Schiff-base formation.",
    ],
    selectionFramework: [
      {
        heading: "1. Define the analyte class and the retention mechanism",
        body: "Record whether the analytes are mono- or disaccharides, sugar alcohols, amines or other polar compounds, and decide which mechanism the method relies on. Carbohydrate separations in high-organic mobile phases and weak anion-exchange separations at controlled pH are different methods built on the same chemistry.",
      },
      {
        heading: "2. Fix the mobile phase and the water content",
        body: "Set the organic-to-water ratio, any buffer or salt and the column temperature the method will use, then state the equilibration volume explicitly. Amino phases equilibrate slowly, and a method that does not allow for this can show drifting retention and unstable baseline.",
      },
      {
        heading: "3. Compare support attributes and dimensions",
        body: "Pore size, particle size, surface area and bonded-phase loading influence retention and efficiency, while internal diameter and length set sensitivity and run time. Compare the listed attributes as a set and keep the geometry close to the reference method where the instrument constrains pressure or injection volume.",
      },
      {
        heading: "4. Keep column and cartridge comparisons separate",
        body: "An NH2 analytical column is compared by phase, dimensions and particle size, whereas an NH2 SPE cartridge is compared by sorbent mass, reservoir volume and format. A record from one category cannot be used to judge the other, even when the chemistry name is the same.",
      },
      {
        heading: "5. Verify stability and suitability under the method",
        body: "Before routine use, confirm retention-time stability, peak shape, baseline behaviour, blanks and carryover under the planned conditions. For carbohydrate work, check the reducing-sugar behaviour of the sample and the suitability criteria the laboratory has defined.",
      },
    ],
    relatedLinks: [
      { href: "/categories/hilic-hplc-columns", label: "Compare a HILIC alternative for polar analytes", description: "Review bonded HILIC phases when a carbohydrate or polar separation needs a more stable high-organic method." },
      { href: "/categories/silica-columns", label: "Compare bare silica for normal-phase work", description: "Consider unbonded silica when stronger adsorption selectivity is required." },
      { href: "/categories/spe-cartridges", label: "Review NH2 cleanup formats", description: "Compare NH2 cartridges when the amine chemistry is intended for sample cleanup rather than separation." },
      { href: "/resources/hplc-sample-preparation-sop-filtration", label: "Review sample preparation and filtration guidance", description: "Use the recorded resource when planning sample handling before a carbohydrate injection." },
    ],
    faq: [
      { question: "What is a USP L8 column?", answer: "USP L8 designates an aminopropyl stationary phase. It provides weak anion-exchange and polar normal-phase retention depending on the mobile phase and pH." },
      { question: "Why do amino columns need long equilibration?", answer: "Retention depends on the water content and on the amine surface reaching a steady state, so the column can take longer than an alkyl phase to stabilise. Define the equilibration volume and confirm retention stability before reporting results." },
      { question: "Are amino columns used only for carbohydrates?", answer: "No. Carbohydrate separation in high-organic mobile phases is a common use, but the protonated amine can also act as a weak anion exchanger for charged analytes at controlled pH. The intended mechanism should be stated before comparing products." },
      { question: "Why do amino listings include SPE cartridges?", answer: "Aminopropyl sorbents are also used for cleanup of polar compounds. Cartridges are specified by sorbent mass and format, so confirm whether a record describes a column or a cartridge before comparing it." },
    ],
  },
  "c4-columns": {
    name: "C4 (Butyl) HPLC Columns (USP L26)",
    catalogSlug: "c4-columns",
    eyebrow: "Butyl Phase Selection (USP L26)",
    heading: "C4 HPLC Columns for Proteins, Peptides and Hydrophobic Biopolymers",
    summary: "Compare listed C4 (butyl, USP L26) columns by pore size, particle size, dimensions and documented limits for protein and peptide reversed-phase work.",
    overview: "Butyl, classified as USP L26, is the shortest of the common alkyl reversed-phase chains. Its lower hydrophobicity means proteins and peptides generally elute at a lower organic concentration than on C8 or C18, which can improve recovery of strongly hydrophobic proteins and reduce the organic burden on the method. C4 work on biopolymers normally pairs the chemistry with a wide-pore support, because the pore must be large enough for the analyte to reach the bonded surface; particle size, column temperature and the ion-pairing reagent then shape peak shape and recovery. For macromolecules, pore size and lot-to-lot reproducibility matter as much as carbon load, so the comparison is not the same as for a small-molecule reversed-phase method. Only a small number of C4 records are currently listed in the catalogue, which makes confirming the exact part number, pore size and dimensions against the application especially important before planning a transfer.",
    selectionPoints: [
      "Confirm that the analytes are large or hydrophobic enough to justify a shorter alkyl chain; for small molecules a C4 phase usually provides little retention.",
      "Match listed pore size to the analyte size and confirm that the support is intended for macromolecular work rather than small-molecule separations.",
      "Compare particle size, internal diameter and length with the system pressure limit and with the gradient time the method can spend.",
      "Review documented pH, temperature and solvent limits, and the ion-pairing conditions the method uses, for the exact part number.",
      "Treat a C4-to-C18 or C4-to-C8 change as a selectivity and recovery change that needs method evaluation, not a like-for-like substitution.",
    ],
    selectionFramework: [
      {
        heading: "1. Characterise the biopolymer and its hydrophobicity",
        body: "Record the protein or peptide size, aggregation tendency, hydrophobicity and the detection mode the method relies on. A C4 phase is selected because the analyte is strongly retained or poorly recovered on a longer alkyl chain, so state that problem before comparing products.",
      },
      {
        heading: "2. Match pore size to the molecule",
        body: "The pore must allow the analyte to access the bonded surface; a support intended for small molecules can exclude or sterically restrict a protein. Compare the listed pore size with the analyte dimensions and confirm the intended use with the manufacturer documentation for the exact part number.",
      },
      {
        heading: "3. Set the gradient, temperature and ion-pairing conditions",
        body: "Protein and peptide separations are sensitive to gradient slope, column temperature and the ion-pairing reagent. Fix these conditions before comparing columns so that differences in retention and recovery are attributable to the column rather than to the method.",
      },
      {
        heading: "4. Match geometry and particle size to the instrument",
        body: "Internal diameter and length set loading, sensitivity and run time, while particle size drives efficiency and backpressure. Compare the listed geometry with the pump and pressure limits documented for the system, especially when moving between narrow-bore and analytical formats.",
      },
      {
        heading: "5. Verify recovery and suitability before routine use",
        body: "Before adopting a C4 column, evaluate recovery, peak shape, carryover and repeatability with representative samples under the intended conditions. Confirm the limits in the manufacturer documentation and record the comparison so a later column change has a reference point.",
      },
    ],
    relatedLinks: [
      { href: "/categories/c18-columns", label: "Compare the C18 reference method", description: "Review C18 selectivity when the analyte is not strongly hydrophobic or when retention needs to be increased." },
      { href: "/categories/pfp-columns", label: "Consider an alternate-selectivity phase", description: "Review PFP chemistry when the separation problem is selectivity rather than hydrophobic retention." },
      { href: "/categories/guard-columns", label: "Review guard column options", description: "Protect the analytical C4 column and confirm that the guard format matches the hardware in use." },
      { href: "/contact", label: "Request a quote with method context", description: "Provide the analyte, pore size requirement and intended gradient so a listed part number can be reviewed accurately." },
    ],
    faq: [
      { question: "What is a USP L26 column?", answer: "USP L26 designates a butyl stationary phase, the shortest of the common alkyl reversed-phase chains. Its lower hydrophobicity usually gives weaker retention than C8 or C18." },
      { question: "Why use a C4 column instead of a C18 for proteins?", answer: "A shorter alkyl chain is less hydrophobic, so strongly hydrophobic proteins and peptides often elute at a lower organic concentration, which can improve recovery. Suitability must still be confirmed experimentally for the specific analyte and method." },
      { question: "Does pore size matter for a C4 column?", answer: "Yes. The pore must be large enough for the analyte to reach the bonded surface, which is why macromolecular work normally uses a wide-pore support. Confirm the listed pore size and intended use for the exact part number." },
      { question: "Is a C4 column suitable for small molecules?", answer: "Usually it retains small molecules only weakly. For small-molecule methods a C8 or C18 phase is more commonly compared, unless low hydrophobicity is deliberately wanted." },
    ],
  },
  "spe-cartridges": {
    name: "SPE Cartridges",
    catalogSlug: "spe-cartridges",
    eyebrow: "Solid-Phase Extraction Selection",
    heading: "SPE Cartridges for Targeted Sample Cleanup and Concentration",
    summary: "Choose SPE cartridges by considering analyte chemistry, sample matrix, cleanup objective, sorbent selectivity, and elution strategy.",
    overview: "Solid-phase extraction can be used to reduce matrix interference, concentrate analytes, and prepare samples before chromatographic analysis. A reliable selection process starts by defining the analyte properties and sample matrix, then selecting a sorbent mechanism and workflow that supports the intended retention, wash, and elution steps. Method suitability should be demonstrated with representative samples and recovery checks.",
    selectionPoints: [
      "Define the analytes, sample matrix, target concentration range, and required cleanup before choosing sorbent chemistry.",
      "Compare sorbent mass and cartridge format with expected sample load and the planned loading volume.",
      "Validate conditioning, loading, wash, and elution steps using recovery and matrix-effect data for the actual method.",
    ],
    selectionFramework: [
      {
        heading: "1. Define the analyte, matrix and cleanup objective",
        body: "Start with analyte polarity, ionization behavior, concentration range and the constituents of the sample matrix. State whether the workflow needs concentration, removal of a particular interference, fractionation or broad cleanup before selecting a cartridge format or sorbent mechanism.",
      },
      {
        heading: "2. Match the sorbent mechanism to the retention plan",
        body: "Compare reversed-phase, normal-phase, ion-exchange or mixed-mode retention mechanisms with the analyte and matrix under the intended conditions. The appropriate choice depends on the actual sample and method: a sorbent family name is not evidence that retention or selectivity will be adequate.",
      },
      {
        heading: "3. Set cartridge format and sorbent mass from the sample load",
        body: "Evaluate the cartridge bed mass, reservoir format and expected loading volume together with analyte concentration and matrix burden. Confirm the listed product format and part number before specifying a workflow, because capacity and practical handling can vary across products.",
      },
      {
        heading: "4. Build conditioning, loading, wash and elution around the method",
        body: "An SPE workflow should be designed as a sequence of conditioning, sample loading, washing and elution steps. Select solvents and volumes by the analyte, matrix and the exact sorbent documentation, then use representative samples to test recovery and cleanup performance.",
      },
      {
        heading: "5. Verify recovery and matrix effects before routine use",
        body: "Before adopting an SPE cartridge for a routine method, assess recovery, repeatability, blank performance and matrix effects under planned conditions. Method validation or suitability criteria should be defined by the laboratory and workflow rather than inferred from a generic cartridge category.",
      },
    ],
    relatedLinks: [
      { href: "/resources/spe-vs-lle-sample-extraction-efficiency", label: "Compare SPE and liquid-liquid extraction", description: "Use the existing comparison guide to frame sample-preparation options before selecting a listed cartridge." },
      { href: "/resources/hplc-sample-preparation-sop-filtration", label: "Review sample filtration guidance", description: "Use the recorded sample-preparation resource when planning the workflow around an SPE cleanup step." },
    ],
    faq: [
      { question: "How do I choose an SPE sorbent?", answer: "Start with analyte polarity, ionization behavior, and matrix composition. Reversed-phase, normal-phase, ion-exchange, and mixed-mode options should be compared against the intended retention and cleanup mechanism." },
      { question: "Can one SPE cartridge serve every sample type?", answer: "No. Cartridge selection and workflow conditions should be evaluated for the actual matrix and analyte set, because matrix composition can materially affect retention and recovery." },
      { question: "What should be checked after selecting an SPE cartridge?", answer: "Confirm recovery, precision, matrix effects, and blank performance under the planned conditioning, loading, wash, and elution steps before routine use." },
      { question: "How should SPE cartridge bed mass be compared?", answer: "Compare the listed sorbent mass and cartridge format with expected sample load, loading volume, analyte concentration and matrix burden. Capacity and handling should be confirmed for the exact part number." },
      { question: "Can an SPE workflow be selected from sorbent name alone?", answer: "No. The analyte, matrix, intended retention mechanism and the conditioning, loading, wash and elution steps all affect performance. Verify recovery and cleanup using representative samples." },
    ],
  },
  "filters": {
    name: "Syringe Filters & Membrane Filters",
    catalogSlug: "filters",
    eyebrow: "Sample Filtration Selection",
    heading: "Syringe Filters and Membrane Filters for Chromatography Sample Preparation",
    summary: "Compare listed syringe filters by membrane material, pore size, diameter, housing format and sterility, then confirm the exact part number against the sample and mobile phase.",
    overview: "Filtration is the last step before injection in most liquid chromatography workflows, and it protects the column, the frit and the instrument from particulate matter that would otherwise be pushed into the flow path. Selection is driven by three properties that interact: membrane material determines chemical compatibility and how much analyte adsorbs to the filter, pore size determines which particles are retained and how much backpressure the filter adds, and diameter determines hold-up volume and the sample volume the filter can handle. Aqueous samples, organic solvents, strongly adsorbing analytes and small sample volumes each push the choice in a different direction, and a filter that is chemically compatible can still lose a low-concentration analyte to the membrane. The catalogue listings for this family are syringe filters in common membrane types and diameters, so compare the recorded membrane, pore size and format rather than assuming that filters of the same diameter are equivalent.",
    selectionPoints: [
      "Match the membrane material to the sample solvent and to the analytes: chemical compatibility alone does not guarantee that a low-concentration analyte will not adsorb to the membrane.",
      "Choose pore size from the particle burden and the column: 0.45 micrometre is the conventional HPLC starting point, while 0.22 micrometre is used where sub-micron particles or a stricter particle limit must be excluded.",
      "Compare listed diameter and hold-up volume with the sample volume available, since a large filter can retain a significant fraction of a small sample.",
      "Confirm the housing format and connection: luer-slip and luer-lock housings suit different syringes and working pressures, and sterile and non-sterile formats serve different workflows.",
      "Check the manufacturer documentation for the exact part number, including maximum operating pressure and any stated protein-binding or extractables information.",
    ],
    selectionFramework: [
      {
        heading: "1. Define what the filtration step has to remove",
        body: "Record the sample matrix, expected particulate load and the particle size the column and instrument can tolerate. A filtration step is specified by what it must retain, so the membrane and pore size follow from the sample rather than from a habitual choice.",
      },
      {
        heading: "2. Match the membrane to the solvent and the analyte",
        body: "Aqueous, acidic, basic and purely organic samples place different demands on membrane chemistry, and some membranes adsorb certain analytes strongly. Compare the documented compatibility of the exact product with the sample solvent, and check recovery when analyte concentrations are low.",
      },
      {
        heading: "3. Set pore size against the particle limit",
        body: "A smaller pore retains more particles but adds backpressure and can load more quickly. Compare the listed pore size with the particle limit the method or instrument documents, and confirm that the filter can pass the required volume without clogging.",
      },
      {
        heading: "4. Size the filter to the sample volume",
        body: "Diameter and hold-up volume determine how much sample is lost in the filter and how much volume can be processed. Small-volume workflows benefit from a smaller diameter, while larger volumes and particle-laden samples need a format that will not block before the sample has passed.",
      },
      {
        heading: "5. Confirm handling and documentation before routine use",
        body: "Check the housing connection, sterility designation, maximum operating pressure and package format, then confirm recovery and blank performance with representative samples. Filtration is part of the method, so any change of membrane or pore size should be evaluated rather than assumed to be equivalent.",
      },
    ],
    relatedLinks: [
      { href: "/resources/hplc-sample-preparation-sop-filtration", label: "Review the sample preparation and filtration guidance", description: "Use the recorded resource to place the filter choice inside the wider sample-preparation workflow." },
      { href: "/categories/spe-cartridges", label: "Compare SPE cleanup options", description: "Review solid-phase extraction when filtration alone does not remove the matrix interference." },
      { href: "/categories/vials", label: "Review vial and sample handling", description: "Compare the filtrate container and handling consumables with the filtration format in use." },
      { href: "/categories/chromatography-syringes", label: "Compare syringes for filter loading", description: "Confirm that the syringe volume and connection match the filter housing being used." },
    ],
    faq: [
      { question: "Should I use a 0.22 or a 0.45 micrometre syringe filter?", answer: "0.45 micrometre is the conventional starting point for HPLC sample preparation, while 0.22 micrometre is chosen where sub-micron particles must be excluded or a stricter particle limit applies. Confirm the requirement with the column and instrument documentation, and check that the smaller pore still passes the required volume." },
      { question: "Which membrane should be used for aqueous and for organic samples?", answer: "Membrane choice depends on solvent compatibility and on analyte adsorption as well as on the sample type. Compare the documented compatibility of the exact product with the sample solvent, and evaluate recovery for the analytes of interest rather than relying on a general rule." },
      { question: "Can filtration remove analyte from the sample?", answer: "Adsorption to the membrane or housing can reduce analyte concentration, and the effect is most visible at low concentrations or with strongly adsorbing compounds. Check recovery with representative samples before adopting a filter for a quantitative method." },
      { question: "Can syringe filters be used to filter mobile phases?", answer: "Some formats are used for solvent filtration, but the membrane must be compatible with the solvent and the filter must be rated for the volume and pressure involved. Confirm the intended use and operating limits in the manufacturer documentation for the exact part number." },
    ],
  },
  "vials": {
    name: "Chromatography Vials",
    catalogSlug: "vials",
    catalogHref: "/products?category=19",
    eyebrow: "Chromatography Sample Vial Selection",
    heading: "Chromatography Vials for HPLC, UHPLC and GC Sample Handling",
    summary: "Browse chromatography vials for HPLC, UHPLC and GC workflows, and compare listed capacity, glass type, neck finish, dimensions, closure format and package quantity.",
    overview: "A chromatography vial is selected around the sample volume, autosampler format, closure system and chemical compatibility required by the method. Compare the listed vial capacity, glass type, neck finish and dimensions with the autosampler documentation and intended sample workflow. Where a vial, cap and septum are offered separately, confirm compatible dimensions and closure formats.",
    selectionPoints: [
      "Match vial capacity and recovery format to the expected injection volume, remaining sample volume and method workflow.",
      "Compare neck finish, vial dimensions and closure style with the intended autosampler and selected cap or septum.",
      "Review listed clear or amber glass format, package quantity and the exact part number before requesting sourcing support.",
    ],
    relatedLinks: [
      { href: "/categories/caps-septa", label: "Compare compatible vial caps and septa", description: "Review closure formats alongside the vial neck finish and autosampler workflow." },
      { href: "/resources/vial-selection-and-sample-integrity-in-chromatographic-analysis", label: "Read the vial selection guide", description: "Use the existing technical resource to compare sample-handling factors before selecting a part number." },
    ],
    faq: [
      { question: "How should I choose chromatography vial capacity?", answer: "Start with the sample volume, required injection volume and autosampler format. Compare the listed vial capacity and dimensions with the actual workflow and instrument documentation." },
      { question: "Are screw-neck and snap-neck vials interchangeable?", answer: "No. Vial neck finish and closure format must be compatible. Confirm the exact vial, cap and septum specifications before assembling a sample container." },
      { question: "When should amber glass vials be considered?", answer: "Amber glass can be evaluated when the method or sample-handling procedure calls for reduced light exposure. Confirm material suitability using the sample and method requirements." },
    ],
  },
  "caps-septa": {
    name: "Vial Caps & Septa",
    catalogSlug: "caps-septa",
    catalogHref: "/products?category=20",
    eyebrow: "Vial Closure and Septum Selection",
    heading: "Vial Caps and Septa for Chromatography Sample Handling",
    summary: "Compare chromatography vial caps and septa by closure format, dimensions, septum material, slit design, cap color and package quantity for your sample-handling workflow.",
    overview: "Caps and septa complete the vial closure system and should be selected with the exact vial neck finish, autosampler needle configuration and sample-handling requirements in mind. Use the exact part number to confirm that the cap and septum are compatible with the vial and intended method conditions.",
    selectionPoints: [
      "Match cap diameter and closure format to the selected screw-neck, snap-neck or crimp-neck vial.",
      "Compare listed septum material and slit design with the sample, needle type and injection workflow.",
      "Verify package quantity and whether the listing contains a cap, a septum or an assembled cap-and-septum set.",
    ],
    relatedLinks: [
      { href: "/categories/vials", label: "Review compatible chromatography vials", description: "Match caps and septa with the listed vial neck finish and closure format." },
      { href: "/resources/vial-selection-and-sample-integrity-in-chromatographic-analysis", label: "Read the vial and closure guide", description: "Use the existing resource to review sample-container compatibility before requesting a part number." },
    ],
    faq: [
      { question: "How do I match a cap and septum to a vial?", answer: "Match the vial neck finish, closure style and listed dimensions first. Then confirm the cap-and-septum configuration against the autosampler and sample-handling requirements." },
      { question: "What does a preslit septum mean?", answer: "A preslit septum has a manufacturer-provided opening. Whether it is appropriate depends on the needle, sample volatility and method workflow, so check the exact product specifications." },
      { question: "Should cap color be used as the only selection criterion?", answer: "No. Color can identify a product configuration, but closure format, dimensions, septum material and the exact part number are the key compatibility checks." },
    ],
  },
  "chromatography-syringes": {
    name: "Chromatography Syringes",
    catalogSlug: "chromatography-syringes",
    catalogHref: "/products?category=21",
    eyebrow: "GC and Chromatography Syringe Selection",
    heading: "Chromatography Syringes for GC and Laboratory Sample Introduction",
    summary: "Browse chromatography syringes and compare listed volume, needle gauge, needle length, needle configuration, intended use and package format before selecting a part number.",
    overview: "Chromatography syringe selection depends on the injection technique, required volume, needle configuration and relevant instrument or manual workflow. Compare manufacturer-listed capacity, needle gauge, needle length and fixed or removable needle format with the actual method and instrument documentation.",
    selectionPoints: [
      "Match listed syringe volume with the injection volume and precision requirements of the intended workflow.",
      "Compare needle gauge, length and fixed or removable configuration with the injector, inlet or manual procedure.",
      "Review whether the manufacturer lists the product for reusable or single-use handling and confirm the exact package format.",
    ],
    relatedLinks: [
      { href: "/resources/chromatography-syringe-selection-volume-needle-termination", label: "Read the chromatography syringe guide", description: "Use the existing resource to compare volume, needle configuration and intended workflow." },
      { href: "/categories/vials", label: "Review related sample-handling consumables", description: "Compare syringes with the recorded vial and sample-preparation workflow requirements." },
    ],
    faq: [
      { question: "Which syringe volume should I select for a chromatography method?", answer: "Use the method's injection requirement as the starting point, then compare the listed syringe capacity and configuration with the injector or manual procedure." },
      { question: "Why does needle configuration matter?", answer: "Needle gauge, length and fixed or removable construction affect physical compatibility with the intended injection workflow. Verify the exact product requirements before use." },
      { question: "Can a syringe be selected from volume alone?", answer: "No. Volume is only one parameter. Check listed needle details, intended use, product format and method or instrument documentation as well." },
    ],
  },
  "hplc-fittings-tubing": {
    name: "HPLC Fittings & Tubing",
    catalogSlug: "hplc-fittings-tubing",
    catalogHref: "/products?category=22",
    eyebrow: "HPLC Fluidic Connection Selection",
    heading: "HPLC Fittings and Tubing for Chromatography Fluidic Connections",
    summary: "Explore HPLC fittings and tubing, including listed PEEK and stainless-steel components, and compare connection format, tubing dimensions, material, pressure rating and package quantity.",
    overview: "HPLC fittings and tubing connect components in the chromatographic flow path. Selection should start with the existing port and thread format, tubing outer and inner diameter, material compatibility and documented pressure requirements. Review the exact part number and system documentation before changing a fluidic connection.",
    selectionPoints: [
      "Confirm the port or thread format and match it with listed fitting and tubing outer-diameter requirements.",
      "Compare tubing inner diameter, material, length and stated pressure rating with the intended flow path and system conditions.",
      "Use the exact part number to review package quantity and avoid assuming that fittings, ferrules or tubing are included unless listed.",
    ],
    relatedLinks: [
      { href: "/resources/peek-tubing-fittings-hplc-selection-guide", label: "Read the PEEK tubing and fittings guide", description: "Use the existing resource to compare materials, dimensions and connection requirements." },
      { href: "/resources/hplc-system-maintenance-guide", label: "Review HPLC system maintenance guidance", description: "Use the maintenance resource when evaluating a fluidic-connection change in the wider instrument workflow." },
    ],
    faq: [
      { question: "What should be checked before selecting HPLC tubing?", answer: "Check listed tubing outer and inner diameter, material, length, pressure rating and the connection requirements of the existing system." },
      { question: "Are PEEK and stainless-steel fittings interchangeable?", answer: "Material and connection suitability depend on the method, solvent exposure, pressure requirement and hardware configuration. Compare the exact listed component with system documentation before installation." },
      { question: "Why is tubing inner diameter important?", answer: "Inner diameter influences the physical flow path and dead volume. Use the intended method and system configuration to determine the appropriate listed tubing dimensions." },
    ],
  },
};

export const CATEGORY_LANDING_SLUGS = Object.keys(CATEGORY_LANDING_PROFILES);
