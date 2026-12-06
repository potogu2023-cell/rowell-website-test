import type { C18GuideCopy } from "./c18GuideContent";

export const C18_GUIDE_EN: C18GuideCopy = {
  title: "C18 SPE Cartridge Selection: Bed Mass & Volume | ROWELL",
  description:
    "A practical C18 SPE method-development guide covering bed mass, reservoir volume, loading, washing, elution, and verification boundaries.",
  h1: "C18 SPE Cartridge Selection: Bed Mass & Volume",
  eyebrow: "Technical Guide",
  lede: "A practical method-development framework for comparing bed mass, reservoir volume, loading, washing, elution, and verification boundaries.",
  byline:
    "Prepared by ROWELL Technical Editorial. This guide is general selection information and does not replace manufacturer documentation or laboratory validation.",
  breadcrumb: {
    home: "Home",
    resources: "Technical Resources",
    current: "C18 SPE Cartridge Selection",
  },
  sections: [
    {
      heading: "Start with the method question",
      paragraphs: [
        "Define the analyte group, sample matrix, loading objective, and cleanup requirement before selecting a cartridge configuration. A catalog dimension is a starting point for method development, not evidence of a guaranteed result.",
      ],
    },
    {
      heading: "Bed mass and reservoir volume",
      paragraphs: [
        "Bed mass is one of the variables to evaluate when a method may be limited by sorbent capacity or matrix loading. Reservoir volume affects handling and loading workflow. The relationship between dimensions and method performance must be checked with the selected product, representative samples, and the intended solvent system.",
        "A larger format is not automatically a better format. It can change solvent use, evaporation workload, sample handling, and the practical way a laboratory controls loading and elution. Record these trade-offs during screening rather than inferring performance from size alone.",
      ],
    },
    {
      heading: "Recorded series references",
      paragraphs: [
        "The following ROWELL Matrix pages summarize recorded catalog variants. Review the exact part number and the manufacturer documentation before using any record in a method.",
      ],
      links: [
        { href: "/products/matrix/hypersep-c18", label: "HyperSep C18 recorded matrix" },
        { href: "/products/matrix/bond-elut-c18", label: "Bond Elut C18 recorded matrix" },
        { href: "/products/matrix/bakerbond-c18", label: "BAKERBOND C18 recorded matrix" },
      ],
    },
    {
      heading: "A practical verification checklist",
      steps: [
        "Confirm the exact part number, recorded dimensions, sorbent description, and manufacturer instructions.",
        "Define conditioning, loading, washing, and elution steps before comparing configurations.",
        "Check blanks and background signals using the same materials and handling path as the intended method.",
        "Evaluate breakthrough, recovery, repeatability, and matrix effects with representative samples.",
        "Document the selected configuration and the evidence supporting the final method choice.",
      ],
    },
    {
      heading: "Technical inquiry",
      paragraphs: [
        "For a technical product inquiry, provide the exact part number, sample matrix, analyte group, and intended workflow so the catalog record can be reviewed accurately.",
      ],
      cta: { href: "/contact", label: "Contact ROWELL" },
    },
  ],
};
