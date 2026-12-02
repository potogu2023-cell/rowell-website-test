import { describe, expect, it } from "vitest";
import { buildGovernanceBatch } from "../scripts/build-governance-batch";

describe("catalogue governance review batch", () => {
  it("quarantines commercial claims without copying raw specifications", () => {
    const report = buildGovernanceBatch(
      {
        capturedAt: "2026-12-02T00:00:00Z",
        status: "all",
        total: 1,
        rows: [
          {
            id: 1,
            productId: "ROWELL-1",
            partNumber: "ABC-01",
            brand: "Example",
            name: "Example column",
            status: "active",
            slug: "abc-01",
            category: "Other",
            specifications: { price: "EUR 99", cart: "Add to cart" },
            manufacturerPartNumber: null,
            catalogUrl: "https://example.com/catalog",
            technicalDocsUrl: null,
          },
        ],
      },
      {
        snapshot: { rowsAudited: 1 },
        rows: [
          {
            id: 1,
            partNumber: "ABC-01",
            brand: "Example",
            status: "active",
            slug: "abc-01",
            category: "Other",
            reviewState: "EVIDENCE_NEEDED",
            flags: ["commercial_claim_in_specifications", "category_other"],
          },
        ],
      }
    );

    expect(report.summary).toMatchObject({
      totalItems: 1,
      noAutomaticPublication: true,
      noAutomaticMutation: true,
    });
    expect(report.items[0]).toMatchObject({
      reviewQueue: "COMMERCIAL_CONTENT_QUARANTINE",
      reviewState: "PENDING_MANUAL_EVIDENCE",
      proposedAction: "REVIEW_ONLY",
    });
    expect(report.items[0]).not.toHaveProperty("specifications");
    expect(report.safety).toMatchObject({
      writesDatabase: false,
      changesSeo: false,
      productsAndStandardsRemainSeparate: true,
      includesRawSpecifications: false,
    });
  });

  it("keeps inactive URLs and duplicate identifiers as review queues, not decisions", () => {
    const report = buildGovernanceBatch(
      {
        total: 2,
        rows: [
          {
            id: 2,
            partNumber: "X-2",
            status: "inactive",
            slug: "x-2",
            category: "HPLC Column",
          },
          {
            id: 3,
            partNumber: "X2",
            status: "active",
            slug: "x2",
            category: "HPLC Column",
          },
        ],
      },
      {
        rows: [
          {
            id: 2,
            partNumber: "X-2",
            brand: "A",
            status: "inactive",
            slug: "x-2",
            category: "HPLC Column",
            reviewState: "EVIDENCE_NEEDED",
            flags: ["inactive_with_slug", "duplicate_normalized_part_number"],
          },
          {
            id: 3,
            partNumber: "X2",
            brand: "A",
            status: "active",
            slug: "x2",
            category: "HPLC Column",
            reviewState: "EVIDENCE_NEEDED",
            flags: ["duplicate_normalized_part_number"],
          },
        ],
      }
    );

    expect(report.items[0].reviewQueue).toBe("INACTIVE_URL_REVIEW");
    expect(report.items[1].reviewQueue).toBe("DUPLICATE_PART_NUMBER_REVIEW");
    expect(
      report.items.every(item => item.proposedAction === "REVIEW_ONLY")
    ).toBe(true);
  });
});
