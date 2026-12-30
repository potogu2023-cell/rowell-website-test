/**
 * Retired reference-standard URLs (old SKU namespace, pre-2026-12-13) that
 * carry measurable search equity, mapped to their surviving new-namespace
 * records.
 *
 * Source: GSC Performance export 2026-12-28 (3-month window), top pages by
 * clicks/impressions among /standards/product/* URLs; old->new pairing
 * verified against live standards_products by numeric-core match
 * (deploy_b1/_b_match_20261228.py, job-dcp5cdl6e07s73crfq6g).
 *
 * Only same-product survivors are listed: every target below is a record
 * that exists in the new namespace.
 *
 * 2026-12-30 revision (owner ruling "甲", replaces the 2026-12-28
 * "no survivor -> /standards/search?q=" rule): the former search-target
 * entries (16) were removed. All 16 returned zero results against the live
 * search index, so the redirect was a soft-404 that kept dead URLs alive
 * without preserving any equity. Retired URLs with no surviving record now
 * fall through to the 410 path in resolveDynamicRouteStatus, letting Google
 * drop them from the index instead of recrawling a tombstone forever.
 *
 * All other retired URLs are intentionally absent: they answer 410 Gone.
 */
export const STANDARDS_LEGACY_REDIRECTS: Readonly<Record<string, string>> = {
  // GSC click leaders -> surviving new-namespace records
  "CDAA-252795-MIX-1ml": "/standards/product/CDAA-M-252795-DZ-1.2ml",
  "s-258064-xl-20ml": "/standards/product/CDAA-S-258064-XL-20ml",
  "CDAA-256304-1g": "/standards/product/CDAA-S-256304-HD-1.2ml",
  "283605-5mg": "/standards/product/CDAA-283605-5mg",
  "3119975-100mg": "/standards/product/CDAA-3119975-100mg",
  "283454-10mg": "/standards/product/CDAA-283454-10mg",
  "290135-1mg": "/standards/product/CDAA-290135-1mg",
  "290129-1mg": "/standards/product/CDAA-290129-1mg",
  "984028-1g": "/standards/product/CDAA-984028-1g",
  "s-770310-aa-1ml": "/standards/product/CDAA-S-770310-AA-1ml",
  "289310-20mg": "/standards/product/CDAA-289310-20mg",
  "650341-100mg": "/standards/product/CDAA-650341-100mg",
  "740538-100mg": "/standards/product/CDAA-740538-100mg",
  "760269-1mg": "/standards/product/CDAA-760269-1mg",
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
