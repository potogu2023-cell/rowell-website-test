# ROWELL Legacy Path Sample — Read-only Preview v1

- **Mode:** read-only; no route changes or database writes

| Path | Status | Final URL | Interpretation |
|---|---:|---|---|
| `/products/76088` | 200 | `https://www.rowellhplc.com/products/restek-76088` | canonical legacy-key redirect; SSR title and canonical target verified |
| `/products/5190-5265` | 200 | `https://www.rowellhplc.com/products/agilent-51905265` | canonical legacy-key redirect; SSR title and canonical target verified |
| `/products/shimadzu-3800085205` | 200 | `https://www.rowellhplc.com/products/shimadzu-3800085205?audit=20261202` | active product; API record, SSR title and canonical verified |
| `/products/00d-4723-e0` | 200 | `https://www.rowellhplc.com/products/00d-4723-e0?audit=20261202` | active product; API record, SSR title and canonical verified |
| `/products/186003117` | 200 | `https://www.rowellhplc.com/products/186003117?audit=20261202` | active product; API record, SSR title and canonical verified |
| `/resources/nonexistent-legacy-audit-20261202` | 404 | `https://www.rowellhplc.com/resources/nonexistent-legacy-audit-20261202?audit=20261202` | real not-found response |
| `/resources/hplc-column-selection-guide` | 200 | `https://www.rowellhplc.com/resources/hplc-column-selection-guide?audit=20261202` | live response; requires content verification |
| `/learning/nonexistent-legacy-audit-20261202` | 404 | `https://www.rowellhplc.com/learning/nonexistent-legacy-audit-20261202?audit=20261202` | real not-found response |
| `/products/matrix/not-a-real-series` | 404 | `https://www.rowellhplc.com/products/matrix/not-a-real-series?audit=20261202` | real not-found response |

## Caution

A 200 status alone is not proof that a historical URL is a valid product page. Each 200 sample must be checked against SSR title, product identifier, canonical and visible technical content before retention. A 404 sample is a 404 candidate only after checking whether an authoritative replacement exists.

The two legacy-key samples were resolved to canonical product slugs by the current server logic. The three active product samples returned matching API records and SSR titles. This is evidence that these samples should not be retired, but it is not a complete historical URL audit.

## Next gate

- Expand this sample from GSC/exported historical URLs or a protected inactive-row route inventory.
- Do not create redirects or 404 rules from this sample alone.
