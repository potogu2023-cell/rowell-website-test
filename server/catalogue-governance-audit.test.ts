import { describe, expect, it } from "vitest";
import { auditSnapshot } from "../scripts/audit-governance-snapshot";

describe("catalogue governance evidence audit", () => {
  it("flags incomplete evidence and normalized duplicate part numbers", () => {
    const report = auditSnapshot({
      capturedAt: "2026-12-02T00:00:00Z",
      status: "all",
      page: 1,
      pageSize: 2,
      total: 2,
      rows: [
        {
          id: 1,
          partNumber: "ABC-01",
          brand: "Example",
          status: "active",
          slug: "abc-01",
          category: "Other",
          specifications: {},
          description: "",
          manufacturerPartNumber: null,
          catalogUrl: null,
          technicalDocsUrl: null,
        },
        {
          id: 2,
          partNumber: "ABC01",
          brand: "Example",
          status: "inactive",
          slug: "abc01",
          category: "HPLC Column",
          specifications: { particleSize: "5 µm", price: "EUR 816.89", action: "Add to cart" },
          description: "Verified",
          manufacturerPartNumber: "ABC01",
          catalogUrl: "https://example.com/catalog",
          technicalDocsUrl: "https://example.com/tech",
        },
      ],
    });

    expect(report.snapshot.rowsAudited).toBe(2);
    expect(report.summary.evidenceNeeded).toBe(2);
    expect(report.summary.duplicateNormalizedPartNumberGroups).toBe(1);
    expect(report.rows[0].flags).toEqual(expect.arrayContaining([
      "category_other",
      "missing_specifications",
      "missing_description",
      "missing_catalog_url",
      "missing_technical_docs_url",
      "duplicate_normalized_part_number",
    ]));
    expect(report.rows[1].flags).toEqual(expect.arrayContaining([
      "inactive_with_slug",
      "commercial_claim_in_specifications",
      "duplicate_normalized_part_number",
    ]));
  });

  it("does not create decisions or mutation instructions", () => {
    const report = auditSnapshot({
      rows: [{
        id: 10,
        partNumber: "VERIFIED-10",
        brand: "Example",
        status: "active",
        slug: "verified-10",
        category: "HPLC Column",
        specifications: { particleSize: "5 µm" },
        description: "Verified product description",
        manufacturerPartNumber: "VERIFIED-10",
        catalogUrl: "https://example.com/catalog",
        technicalDocsUrl: "https://example.com/tech",
      }],
    });

    expect(report.rows[0].reviewState).toBe("READY_FOR_EVIDENCE_REVIEW");
    expect(report.safety).toEqual({
      readOnly: true,
      writesDatabase: false,
      changesRoutes: false,
      makesRedirectDecision: false,
      makesProductClaim: false,
    });
    expect(report).not.toHaveProperty("redirects");
    expect(report).not.toHaveProperty("databaseUpdates");
  });
});
