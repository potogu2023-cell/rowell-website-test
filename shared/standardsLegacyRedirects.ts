/**
 * Retired reference-standard URLs (old SKU namespace, pre-2026-12-13) that
 * carry measurable search equity, with their permanent redirect targets.
 *
 * Source: GSC Performance export 2026-12-28 (3-month window), top pages by
 * clicks/impressions among /standards/product/* URLs; old->new pairing
 * verified against live standards_products by numeric-core match
 * (deploy_b1/_b_match_20261228.py, job-dcp5cdl6e07s73crfq6g).
 *
 * A target under /standards/product/ is a surviving record in the new
 * namespace. A target under /standards/search?q= means no same-product
 * survivor exists; the search page keeps the visitor (and the link equity)
 * inside the catalogue instead of a dead end.
 *
 * All other retired URLs are intentionally absent: they answer 410 Gone so
 * Google drops them from the 404 report instead of keeping them alive.
 */
export const STANDARDS_LEGACY_REDIRECTS: Readonly<Record<string, string>> = {
  // GSC click leaders -> surviving new-namespace records
  "CDAA-252795-MIX-1ml": "/standards/product/CDAA-M-252795-DZ-1.2ml",
  "CDAA-252893-100mg": "/standards/search?q=CDAA-252893-100mg",
  "CDAA-252811-100mg": "/standards/search?q=CDAA-252811-100mg",
  "CDAA-252769-100mg": "/standards/search?q=CDAA-252769-100mg",
  "CDAA-252815-100mg": "/standards/search?q=CDAA-252815-100mg",
  "2810472-5mg": "/standards/search?q=2810472-5mg",
  "281216-20mg": "/standards/search?q=281216-20mg",
  "s-258064-xl-20ml": "/standards/product/CDAA-S-258064-XL-20ml",
  "CDAA-252795-25mg": "/standards/search?q=CDAA-252795-25mg",
  "CDAA-252843-100mg": "/standards/search?q=CDAA-252843-100mg",
  "CDAA-252833-100mg": "/standards/search?q=CDAA-252833-100mg",
  "261513-1mg": "/standards/search?q=261513-1mg",
  "CDAA-256304-1g": "/standards/product/CDAA-S-256304-HD-1.2ml",
  "283605-5mg": "/standards/product/CDAA-283605-5mg",
  "CDAA-240111-25mg": "/standards/search?q=CDAA-240111-25mg",
  "CDAA-252891-100mg": "/standards/search?q=CDAA-252891-100mg",
  "3119975-100mg": "/standards/product/CDAA-3119975-100mg",
  "283454-10mg": "/standards/product/CDAA-283454-10mg",
  "280689-20mg": "/standards/search?q=280689-20mg",
  "290135-1mg": "/standards/product/CDAA-290135-1mg",
  "CDAA-261350-1g": "/standards/search?q=CDAA-261350-1g",
  "290129-1mg": "/standards/product/CDAA-290129-1mg",
  "984028-1g": "/standards/product/CDAA-984028-1g",
  "s-770310-aa-1ml": "/standards/product/CDAA-S-770310-AA-1ml",
  "261323-1g": "/standards/search?q=261323-1g",
  "289310-20mg": "/standards/product/CDAA-289310-20mg",
  "650341-100mg": "/standards/product/CDAA-650341-100mg",
  "740538-100mg": "/standards/product/CDAA-740538-100mg",
  "760269-1mg": "/standards/product/CDAA-760269-1mg",
  "CDAA-252113-100mg": "/standards/search?q=CDAA-252113-100mg",
  "s-923002-aa-1-2ml": "/standards/product/CDAA-S-923002-AA-1.2ml",
  "rm-d0003560": "/standards/product/CDAA-RM-D0003560",
  "282809-5mg": "/standards/product/CDAA-282809-5mg",
  "540020c6-10mg": "/standards/product/CDAA-540020C6-10mg",
  "283823-1mg": "/standards/product/CDAA-283823-1mg",
  "281736-10mg": "/standards/product/CDAA-281736-10mg",
  "650462-500mg": "/standards/product/CDAA-650462-500mg",
  "s-770693-aa-1-2ml": "/standards/product/CDAA-S-770693-AA-1.2ml",
  "s-770268-aa-1-2ml": "/standards/product/CDAA-S-770268-AA-1.2ml",
  "s-540042-ja-1ml": "/standards/product/CDAA-S-540042-JA-1ml",
};
