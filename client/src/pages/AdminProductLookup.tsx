import { useMemo, useState } from "react";
import { trpc } from "@/lib/trpc";

function parsePartNumbers(value: string): string[] {
  return Array.from(new Set(value.split(/[\n,;]+/).map((item) => item.trim()).filter(Boolean)));
}

export default function AdminProductLookup() {
  const [rawInput, setRawInput] = useState("00F-4495-E0\n91324\n186005407\n81524\n00F-4622-E0\n00F-4601-E0");
  const [submitted, setSubmitted] = useState<string[]>([]);
  const [snapshotStatus, setSnapshotStatus] = useState<"all" | "active" | "inactive" | "new">("all");
  const [snapshotPage, setSnapshotPage] = useState(1);
  const [snapshotRequested, setSnapshotRequested] = useState(false);
  const partNumbers = useMemo(() => parsePartNumbers(rawInput), [rawInput]);
  const lookup = trpc.adminProductLookup.byPartNumbers.useQuery(
    { partNumbers: submitted },
    { enabled: submitted.length > 0, retry: false },
  );
  const snapshot = trpc.adminProductLookup.governanceSnapshot.useQuery(
    { status: snapshotStatus, page: snapshotPage, pageSize: 100 },
    { enabled: snapshotRequested, retry: false, refetchOnWindowFocus: false },
  );

  const runLookup = () => {
    if (partNumbers.length === 0 || partNumbers.length > 20) return;
    setSubmitted(partNumbers);
  };

  return (
    <main className="container mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">Admin: Read-only Product Lookup</h1>
      <p className="mt-3 text-slate-600">
        This protected tool reads only exact product identity fields needed for reviewed SEO drafts.
        It never writes products, metadata, customer data, or product facts.
      </p>
      <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-950">
        <strong>Read-only boundary:</strong> exact manufacturer part numbers only; maximum 20 per query;
        returned fields are <code>id</code>, <code>partNumber</code>, <code>brand</code>, and <code>status</code>.
      </div>
      <label className="mt-6 block text-sm font-semibold" htmlFor="part-numbers">
        Manufacturer part numbers
      </label>
      <textarea
        id="part-numbers"
        value={rawInput}
        onChange={(event) => setRawInput(event.target.value)}
        rows={8}
        className="mt-2 w-full rounded-md border border-slate-300 p-3 font-mono text-sm"
        placeholder="One part number per line"
      />
      <div className="mt-2 flex items-center gap-4 text-sm text-slate-600">
        <span>{partNumbers.length}/20 requested</span>
        <button
          type="button"
          onClick={runLookup}
          disabled={partNumbers.length === 0 || partNumbers.length > 20 || lookup.isFetching}
          className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {lookup.isFetching ? "Reading…" : "Read exact identities"}
        </button>
      </div>
      {lookup.error && (
        <pre className="mt-6 whitespace-pre-wrap rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
          {lookup.error.message}
        </pre>
      )}
      {lookup.data && (
        <div className="mt-8 space-y-6">
          <section>
            <h2 className="text-xl font-semibold">Found ({lookup.data.found.length})</h2>
            <div className="mt-3 overflow-x-auto rounded-lg border bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-slate-50">
                  <tr><th className="p-3">id</th><th className="p-3">partNumber</th><th className="p-3">brand</th><th className="p-3">status</th></tr>
                </thead>
                <tbody>
                  {lookup.data.found.map((row) => (
                    <tr key={row.id} className="border-b last:border-0">
                      <td className="p-3 font-mono">{row.id}</td>
                      <td className="p-3 font-mono">{row.partNumber}</td>
                      <td className="p-3">{row.brand}</td>
                      <td className="p-3">{row.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section>
            <h2 className="text-xl font-semibold">Missing ({lookup.data.missing.length})</h2>
            {lookup.data.missing.length > 0 ? (
              <p className="mt-2 rounded-md border border-slate-200 bg-slate-50 p-3 font-mono text-sm">
                {lookup.data.missing.join(", ")}
              </p>
            ) : <p className="mt-2 text-slate-600">None</p>}
          </section>
        </div>
      )}
      <section className="mt-12 border-t pt-10">
        <h2 className="text-2xl font-bold">Catalogue Governance Snapshot</h2>
        <p className="mt-3 text-slate-600">
          Read-only review of product status, slug, category, evidence links, and metadata. This is for retention,
          redirect, 404, and evidence-review planning only; it never changes a product or URL.
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Status filters match the stored value exactly. “New” means status <code>new</code>, not automatically a recent-creation date;
          “Inactive” includes only records explicitly marked <code>inactive</code>.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <label className="text-sm font-semibold" htmlFor="snapshot-status">Status</label>
          <select
            id="snapshot-status"
            value={snapshotStatus}
            onChange={(event) => {
              setSnapshotStatus(event.target.value as typeof snapshotStatus);
              setSnapshotPage(1);
            }}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="all">All records</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="new">New</option>
          </select>
          <button
            type="button"
            onClick={() => setSnapshotRequested(true)}
            disabled={snapshot.isFetching}
            className="rounded-lg bg-slate-800 px-5 py-2 font-semibold text-white hover:bg-slate-900 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {snapshot.isFetching ? "Reading snapshot…" : snapshotRequested ? "Refresh snapshot" : "Read governance snapshot"}
          </button>
        </div>
        {snapshot.error && (
          <pre className="mt-6 whitespace-pre-wrap rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
            {snapshot.error.message}
          </pre>
        )}
        {snapshot.data && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
              <span>{snapshot.data.total} records · page {snapshot.data.page} / {snapshot.data.totalPages || 1}</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSnapshotPage((page) => Math.max(1, page - 1))}
                  disabled={snapshotPage <= 1 || snapshot.isFetching}
                  className="rounded border px-3 py-1 disabled:opacity-40"
                >Previous</button>
                <button
                  type="button"
                  onClick={() => setSnapshotPage((page) => Math.min(snapshot.data!.totalPages, page + 1))}
                  disabled={snapshotPage >= snapshot.data.totalPages || snapshot.isFetching}
                  className="rounded border px-3 py-1 disabled:opacity-40"
                >Next</button>
              </div>
            </div>
            <div className="overflow-x-auto rounded-lg border bg-white">
              <table className="w-full min-w-[1100px] text-left text-sm">
                <thead className="border-b bg-slate-50">
                  <tr>
                    <th className="p-3">id</th><th className="p-3">status</th><th className="p-3">brand</th>
                    <th className="p-3">partNumber</th><th className="p-3">slug</th><th className="p-3">category</th>
                    <th className="p-3">manufacturerPartNumber</th><th className="p-3">catalogUrl</th>
                  </tr>
                </thead>
                <tbody>
                  {snapshot.data.rows.map((row) => (
                    <tr key={row.id} className="border-b align-top last:border-0">
                      <td className="p-3 font-mono">{row.id}</td><td className="p-3">{row.status}</td>
                      <td className="p-3">{row.brand}</td><td className="p-3 font-mono">{row.partNumber}</td>
                      <td className="p-3 font-mono">{row.slug || "—"}</td><td className="p-3">{row.category || "—"}</td>
                      <td className="p-3 font-mono">{row.manufacturerPartNumber || "—"}</td>
                      <td className="max-w-xs break-all p-3">{row.catalogUrl || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
