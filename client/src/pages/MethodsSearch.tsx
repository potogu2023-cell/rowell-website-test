import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SEOHead } from "@/components/SEOHead";
import { trpc } from "@/lib/trpc";
import {
  METHOD_ORDER,
  STEP_LABELS,
  methodCopy,
  methodIntro,
} from "@shared/methodCopy";
import { normalizeSeoLanguage } from "@shared/static-seo";

type ChainPart = {
  step_id: string;
  step_name: string | null;
  step_requirement: string | null;
  part_number: string;
  status: string | null;
  selection_dimension: string | null;
  note: string | null;
  product_name: string | null;
  product_slug: string | null;
  product_type: string | null;
  product_usp: string | null;
  particle_size: string | null;
  pore_size: string | null;
  column_length: string | null;
  inner_diameter: string | null;
};

function specLine(p: ChainPart): string {
  return [p.particle_size, p.pore_size, p.column_length, p.inner_diameter]
    .filter((v): v is string => Boolean(v && v.trim()))
    .join(" / ");
}

/**
 * The legacy method_steps.requirement column holds stripped-CJK leftovers for
 * a couple of steps (long runs of spaces / punctuation-only fragments). Only
 * surface a requirement string when it is intact readable text.
 */
function requirementText(raw: string | null | undefined): string {
  if (!raw) return "";
  if (/ {2,}|\t/.test(raw)) return "";
  const text = raw.replace(/\s+/g, " ").trim();
  if (!text || /^[\/,.;:\-\s]+$/.test(text)) return "";
  return text;
}

export default function MethodsSearch() {
  const { i18n } = useTranslation();
  const language = normalizeSeoLanguage(i18n.language);
  const intro = methodIntro(language);
  const [activeId, setActiveId] = useState<string>("EPA-533");
  const { data: chain, isLoading } = trpc.methods.getChain.useQuery({ methodId: activeId });
  const summary = methodCopy(activeId, language);
  const steps = (chain?.steps ?? []) as ChainPart[];

  const grouped = steps.reduce<Record<string, ChainPart[]>>((acc, row) => {
    (acc[row.step_id] = acc[row.step_id] || []).push(row);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        path="/methods"
        title="Select Chromatography Consumables by Method | ROWELL"
        description="Map an EPA, EN or ANVISA method to recorded chromatography consumables: sample prep, SPE, columns and detection. Then confirm every part in an inquiry."
        url="/methods"
        canonicalPath="/methods"
        contentLanguage="en"
      />

      <div className="border-b bg-slate-50 py-12">
        <div className="container max-w-5xl px-4">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Technical selection
          </p>
          <h1 className="text-3xl font-bold leading-tight md:text-4xl">{intro.title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{intro.lead}</p>
          <div className="mt-6 flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{intro.boundary}</p>
          </div>
        </div>
      </div>

      <div className="container max-w-5xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-[260px_1fr]">
          <aside>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Published methods
            </p>
            <div className="flex flex-col gap-2">
              {METHOD_ORDER.map((id) => {
                const m = methodCopy(id, language);
                const active = id === activeId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveId(id)}
                    className={`rounded-md border p-3 text-left transition-colors ${
                      active
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50 hover:bg-muted/40"
                    }`}
                  >
                    <span className="block text-sm font-semibold">{m.name}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{m.scope}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <section>
            {summary && (
              <Card className="mb-6">
                <CardHeader>
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="text-xl">{summary.name}</CardTitle>
                    <Badge variant="outline">{summary.status}</Badge>
                    <Badge variant="outline">{summary.evidence}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{summary.note}</p>
                  <p className="mt-3 text-xs text-muted-foreground">{intro.notCertified}</p>
                </CardContent>
              </Card>
            )}

            {isLoading && (
              <p className="py-10 text-center text-sm text-muted-foreground">Loading selection links...</p>
            )}

            {!isLoading && steps.length === 0 && (
              <Card>
                <CardContent className="py-10 text-center text-sm text-muted-foreground">
                  No per-part selection links are published for this method yet. Use the inquiry form to request a documented cross-reference.
                </CardContent>
              </Card>
            )}

            <div className="flex flex-col gap-6">
              {Object.entries(grouped).map(([stepId, rows]) => (
                <Card key={stepId}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">{STEP_LABELS[stepId] ?? stepId}</CardTitle>
                    {requirementText(rows[0]?.step_requirement) && (
                      <p className="text-xs text-muted-foreground">
                        {requirementText(rows[0].step_requirement)}
                      </p>
                    )}
                  </CardHeader>
                  <CardContent className="flex flex-col gap-3">
                    {rows.map((p) => {
                      const spec = specLine(p);
                      return (
                        <div key={`${p.step_id}-${p.part_number}`} className="rounded-md border p-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <p className="font-semibold">{p.part_number}</p>
                              <p className="text-sm text-muted-foreground">
                                {p.product_name || p.product_type || "Catalog item"}
                              </p>
                              {spec && <p className="mt-1 text-xs text-muted-foreground">{spec}</p>}
                              {p.product_usp && (
                                <p className="mt-1 text-xs text-muted-foreground">USP {p.product_usp}</p>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              {p.status === "catalog_candidate" && (
                                <Badge variant="outline">candidate</Badge>
                              )}
                              {p.product_slug && (
                                <Link href={`/products/${p.product_slug}`}>
                                  <Button size="sm" variant="outline">
                                    {intro.viewPart} <ExternalLink className="ml-1 h-3 w-3" />
                                  </Button>
                                </Link>
                              )}
                              <Link href={`/contact?part=${encodeURIComponent(p.part_number)}`}>
                                <Button size="sm">
                                  {intro.enquire} <ArrowRight className="ml-1 h-3 w-3" />
                                </Button>
                              </Link>
                            </div>
                          </div>
                          {p.note && requirementText(p.note) && p.status !== "catalog_candidate" && (
                            <p className="mt-2 text-xs text-muted-foreground">{requirementText(p.note)}</p>
                          )}
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
