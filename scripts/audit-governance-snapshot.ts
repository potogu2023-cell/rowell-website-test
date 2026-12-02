import { readFile, writeFile } from "node:fs/promises";
import { basename } from "node:path";

type SnapshotRow = {
  id: number;
  productId?: string | null;
  partNumber?: string | null;
  brand?: string | null;
  name?: string | null;
  status?: string | null;
  slug?: string | null;
  category?: string | null;
  categoryId?: number | null;
  description?: string | null;
  specifications?: unknown;
  manufacturerPartNumber?: string | null;
  catalogUrl?: string | null;
  technicalDocsUrl?: string | null;
  imageUrl?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
};

type SnapshotInput = {
  capturedAt?: string;
  status?: string;
  page?: number;
  pageSize?: number;
  total?: number;
  rows?: SnapshotRow[];
};

type ReviewFlag =
  | "missing_part_number"
  | "missing_manufacturer_part_number"
  | "missing_slug"
  | "missing_category"
  | "category_other"
  | "missing_specifications"
  | "missing_description"
  | "missing_catalog_url"
  | "missing_technical_docs_url"
  | "inactive_with_slug"
  | "commercial_claim_in_specifications"
  | "duplicate_normalized_part_number";

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function hasSpecifications(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string")
    return value.trim().length > 0 && value.trim() !== "{}";
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value as object).length > 0;
  return Boolean(value);
}

function normalizePartNumber(value: string): string {
  return value.toUpperCase().replace(/[^A-Z0-9]+/g, "");
}

function containsCommercialClaim(value: unknown): boolean {
  const serialized =
    typeof value === "string" ? value : JSON.stringify(value ?? "");
  return /(?:precio|price|eur|usd|gbp|add\s+to\s+(?:the\s+)?cart|añadir\s+al\s+carro|in\s+stock|availability|shipping|delivery|unit\s+size)/i.test(
    serialized
  );
}

function flagsForRow(
  row: SnapshotRow,
  duplicateKeys: Set<string>
): ReviewFlag[] {
  const flags: ReviewFlag[] = [];
  const partNumber = text(row.partNumber);
  const status = text(row.status).toLowerCase();
  const category = text(row.category).toLowerCase();

  if (!partNumber) flags.push("missing_part_number");
  if (!text(row.manufacturerPartNumber))
    flags.push("missing_manufacturer_part_number");
  if (!text(row.slug)) flags.push("missing_slug");
  if (!text(row.category)) flags.push("missing_category");
  if (category === "other") flags.push("category_other");
  if (!hasSpecifications(row.specifications))
    flags.push("missing_specifications");
  if (!text(row.description)) flags.push("missing_description");
  if (!text(row.catalogUrl)) flags.push("missing_catalog_url");
  if (!text(row.technicalDocsUrl)) flags.push("missing_technical_docs_url");
  if (status === "inactive" && text(row.slug)) flags.push("inactive_with_slug");
  if (containsCommercialClaim(row.specifications))
    flags.push("commercial_claim_in_specifications");
  if (partNumber && duplicateKeys.has(normalizePartNumber(partNumber))) {
    flags.push("duplicate_normalized_part_number");
  }
  return flags;
}

function parseInput(raw: unknown): {
  metadata: Omit<SnapshotInput, "rows">;
  rows: SnapshotRow[];
} {
  if (!raw || typeof raw !== "object")
    throw new Error("Input must be a JSON object");
  const input = raw as SnapshotInput;
  if (!Array.isArray(input.rows))
    throw new Error("Input must contain a rows array");
  return {
    metadata: {
      capturedAt: input.capturedAt,
      status: input.status,
      page: input.page,
      pageSize: input.pageSize,
      total: input.total,
    },
    rows: input.rows,
  };
}

export function auditSnapshot(input: SnapshotInput) {
  const rows = input.rows ?? [];
  const normalizedGroups = new Map<string, number[]>();
  for (const row of rows) {
    const key = normalizePartNumber(text(row.partNumber));
    if (!key) continue;
    normalizedGroups.set(key, [...(normalizedGroups.get(key) ?? []), row.id]);
  }
  const duplicateKeys = new Set(
    [...normalizedGroups.entries()]
      .filter(([, ids]) => ids.length > 1)
      .map(([key]) => key)
  );

  const auditedRows = rows.map(row => {
    const flags = flagsForRow(row, duplicateKeys);
    return {
      id: row.id,
      partNumber: row.partNumber ?? null,
      brand: row.brand ?? null,
      status: row.status ?? null,
      slug: row.slug ?? null,
      category: row.category ?? null,
      reviewState:
        flags.length === 0 ? "READY_FOR_EVIDENCE_REVIEW" : "EVIDENCE_NEEDED",
      flags,
    };
  });

  const flagCounts = Object.fromEntries(
    ([...new Set(auditedRows.flatMap(row => row.flags))] as ReviewFlag[]).map(
      flag => [flag, auditedRows.filter(row => row.flags.includes(flag)).length]
    )
  );

  return {
    reportVersion: "catalogue-governance-evidence-audit-v1",
    generatedAt: new Date().toISOString(),
    source: "authenticated governance snapshot export",
    snapshot: {
      capturedAt: input.capturedAt ?? null,
      status: input.status ?? "unknown",
      page: input.page ?? null,
      pageSize: input.pageSize ?? rows.length,
      totalInSnapshot: input.total ?? rows.length,
      rowsAudited: rows.length,
    },
    summary: {
      readyForEvidenceReview: auditedRows.filter(
        row => row.reviewState === "READY_FOR_EVIDENCE_REVIEW"
      ).length,
      evidenceNeeded: auditedRows.filter(
        row => row.reviewState === "EVIDENCE_NEEDED"
      ).length,
      duplicateNormalizedPartNumberGroups: duplicateKeys.size,
      flagCounts,
    },
    duplicateNormalizedPartNumbers: [...duplicateKeys].map(key => ({
      normalizedPartNumber: key,
      recordIds: normalizedGroups.get(key),
    })),
    rows: auditedRows,
    safety: {
      readOnly: true,
      writesDatabase: false,
      changesRoutes: false,
      makesRedirectDecision: false,
      makesProductClaim: false,
    },
  };
}

async function main() {
  const [, , inputPath, outputPath] = process.argv;
  if (!inputPath) {
    throw new Error(
      "Usage: pnpm exec tsx scripts/audit-governance-snapshot.ts <snapshot.json> [report.json]"
    );
  }
  const raw = JSON.parse(await readFile(inputPath, "utf8"));
  const parsed = parseInput(raw);
  const report = auditSnapshot({ ...parsed.metadata, rows: parsed.rows });
  const serialized = `${JSON.stringify(report, null, 2)}\n`;
  if (outputPath) {
    await writeFile(outputPath, serialized, "utf8");
    console.log(`Wrote governance audit report: ${outputPath}`);
  } else {
    process.stdout.write(serialized);
  }
  console.error(
    `Audited ${report.snapshot.rowsAudited} rows from ${basename(inputPath)}; no database or route mutation performed.`
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(error => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
