import { BookOpen, Download, FileText, Mail, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { SEOHead } from "@/components/SEOHead";
import { CATALOGUE_DOWNLOADS, CATALOGUE_RELEASE } from "@/lib/catalogueDownloads";

export default function Catalogues() {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Download Chromatography Catalogues"
        description="Download ROWELL's customer-facing catalogue set for HPLC, UHPLC, GC, SPE, filtration, vials, syringes, flow-path accessories, and other chromatography consumables."
        keywords="chromatography catalogue, HPLC catalogue, UHPLC catalogue, GC consumables, SPE consumables, laboratory consumables PDF"
        url="/catalogues"
      />

      <section className="border-b bg-slate-950 text-white">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-slate-200">
              <BookOpen className="h-4 w-4" />
              {CATALOGUE_RELEASE.name} · {CATALOGUE_RELEASE.published}
            </div>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Download Chromatography Catalogues</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Browse and download ROWELL&apos;s customer-facing technical catalogue set for professional chromatography consumables. Use the master catalogue to navigate the portfolio, then open the product-line guide for more focused selection references.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CATALOGUE_DOWNLOADS[0].url} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-emerald-400 text-slate-950 hover:bg-emerald-300">
                  <Download className="mr-2 h-5 w-5" /> Download master catalogue
                </Button>
              </a>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
                  <Mail className="mr-2 h-5 w-5" /> Ask about a product
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="mb-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border bg-card p-5">
            <FileText className="h-6 w-6 text-emerald-600" />
            <h2 className="mt-3 font-semibold">15 customer-facing PDFs</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">One master portfolio catalogue plus 14 product-line technical guides.</p>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <ShieldCheck className="h-6 w-6 text-emerald-600" />
            <h2 className="mt-3 font-semibold">Controlled reference scope</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Technical selection references with manufacturer-specific boundaries and recorded product rows.</p>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <BookOpen className="h-6 w-6 text-emerald-600" />
            <h2 className="mt-3 font-semibold">Built for technical review</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Review the exact part number, dimensions, materials, and application context before inquiry.</p>
          </div>
        </div>

        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Download library</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">Select a product-line catalogue</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">All files are in English for ROWELL&apos;s international customer and distributor audience. Catalogue version: v2.0.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {CATALOGUE_DOWNLOADS.map((catalogue) => (
            <Card id={`catalogue-${catalogue.id}`} key={catalogue.id} className={catalogue.featured ? "border-emerald-300 bg-emerald-50/50" : ""}>
              <CardHeader>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">PDF · {catalogue.pages} pages</span>
                  {catalogue.featured && <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-medium text-white">Start here</span>}
                </div>
                <CardTitle className="text-xl leading-7">{catalogue.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="min-h-14 text-sm leading-6 text-muted-foreground">{catalogue.shortDescription}</p>
                <p className="mt-4 break-words text-xs text-muted-foreground">{catalogue.fileName} · {catalogue.sizeLabel}</p>
              </CardContent>
              <CardFooter>
                <a className="w-full" href={catalogue.url} target="_blank" rel="noopener noreferrer" download>
                  <Button className="w-full" variant={catalogue.featured ? "default" : "outline"}>
                    <Download className="mr-2 h-4 w-4" /> Download PDF
                  </Button>
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t bg-slate-50">
        <div className="container mx-auto px-4 py-10">
          <div className="mx-auto max-w-4xl rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm leading-7 text-amber-950">
            <h2 className="font-semibold">Catalogue use and inquiry note</h2>
            <p className="mt-2">{CATALOGUE_RELEASE.note} Catalogue rows are intended to support technical review and sourcing discussions. Please provide the exact part number, required dimensions, intended application, and destination market when submitting an inquiry so ROWELL can confirm the current record and supply route.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
