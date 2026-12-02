# ROWELL URL & Sitemap Consistency — Read-only Preview v1

- **Captured:** 2026-12-02T01:30Z
- **Mode:** read-only; no redirects, deletions, database writes, or sitemap edits

## Counts

| Source | URLs / records |
|---|---:|
| Active product API rows with slug | 2644 |
| Product URLs in `/sitemaps/columns.xml` | 2644 |
| Matrix URLs in `/sitemaps/matrix.xml` | 15 |
| Resource URLs in `/sitemaps/resources.xml` | 125 |
| Active API products absent from product sitemap | 0 |
| Product sitemap URLs absent from active API | 0 |

## Interpretation

The product sitemap is generated from active database rows, so a zero mismatch is the expected healthy state. Any historical URL not present in the active API cannot be classified from this comparison alone; it requires an inactive-row export or server/access-log inventory.

## Sample endpoint checks

| URL | Status | Final URL | Type |
|---|---:|---|---|
| https://www.rowellhplc.com/products/waters-186010014 | 200 | https://www.rowellhplc.com/products/waters-186010014 | text/html  |
| https://www.rowellhplc.com/products/waters-186010014?legacy-check=1 | 200 | https://www.rowellhplc.com/products/waters-186010014?legacy-check=1 | text/html  |
| https://www.rowellhplc.com/products/matrix/supelcleantm-florisil-na2so4 | 200 | https://www.rowellhplc.com/products/matrix/supelcleantm-florisil-na2so4 | text/html  |
| https://www.rowellhplc.com/products/matrix/hypersep-retain-pep | 200 | https://www.rowellhplc.com/products/matrix/hypersep-retain-pep | text/html  |
| https://www.rowellhplc.com/products/matrix/hypersep-c18 | 200 | https://www.rowellhplc.com/products/matrix/hypersep-c18 | text/html  |
| https://www.rowellhplc.com/resources/hplc-method-development-guide | 200 | https://www.rowellhplc.com/resources/hplc-method-development-guide | text/html  |
| https://www.rowellhplc.com/resources/troubleshooting-hplc-peak-issues | 200 | https://www.rowellhplc.com/resources/troubleshooting-hplc-peak-issues | text/html  |
| https://www.rowellhplc.com/resources/hplc-column-selection-guide | 200 | https://www.rowellhplc.com/resources/hplc-column-selection-guide | text/html  |

## Next gate

- Obtain inactive product rows and a historical path inventory before any 301 or 404 decision.
- Preserve the current sitemap generation behavior unless a concrete mismatch is approved for correction.
