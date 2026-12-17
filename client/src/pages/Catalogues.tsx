import { BookOpen, Download, FileText, Mail, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { SEOHead } from "@/components/SEOHead";
import { CATALOGUE_DOWNLOADS, CATALOGUE_GROUP_ORDER, CATALOGUE_RELEASE, catalogueGroupOf } from "@/lib/catalogueDownloads";
import { cataloguesPageCopy } from "@shared/cataloguesPageCopy";

export default function Catalogues() {
  // Reading through i18n subscribes the page to languageChanged, so switching
  // language rewrites the body copy, not just the navigation.
  const { i18n } = useTranslation();
  const copy = cataloguesPageCopy(i18n.language);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        path="/catalogues"
        keywords="chromatography catalogue, HPLC catalogue, UHPLC catalogue, GC consumables, SPE consumables, laboratory consumables PDF"
        url="/catalogues"
      />

      <section className="border-b bg-slate-950 text-white">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-slate-200">
              <BookOpen className="h-4 w-4" />
              {CATALOGUE_RELEASE.name} · {copy.releasePublished}
            </div>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">{copy.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{copy.hero}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CATALOGUE_DOWNLOADS[0].url} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-emerald-400 text-slate-950 hover:bg-emerald-300">
                  <Download className="mr-2 h-5 w-5" /> {copy.downloadMaster}
                </Button>
              </a>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
                  <Mail className="mr-2 h-5 w-5" /> {copy.askAboutProduct}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="mb-10 grid gap-4 md:grid-cols-3">
          {copy.stats.map((stat, index) => (
            <div key={stat.title} className="rounded-xl border bg-card p-5">
              {index === 0 && <FileText className="h-6 w-6 text-emerald-600" />}
              {index === 1 && <ShieldCheck className="h-6 w-6 text-emerald-600" />}
              {index === 2 && <BookOpen className="h-6 w-6 text-emerald-600" />}
              <h2 className="mt-3 font-semibold">{stat.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{stat.body}</p>
            </div>
          ))}
        </div>

        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">{copy.library}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">{copy.selectCatalogue}</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">{copy.filesNote}</p>
        </div>

        <div className="space-y-12">
          {CATALOGUE_GROUP_ORDER.map((groupKey) => {
            const groupDownloads = CATALOGUE_DOWNLOADS.filter((catalogue) => catalogueGroupOf(catalogue.id) === groupKey);
            if (groupDownloads.length === 0) return null;
            const groupCopy = copy.groups?.[groupKey];
            return (
              <section key={groupKey} aria-labelledby={`catalogue-group-${groupKey}`}>
                <div className="mb-5">
                  <h3 id={`catalogue-group-${groupKey}`} className="text-xl font-semibold tracking-tight text-slate-900">
                    {groupCopy?.title ?? groupKey}
                  </h3>
                  {groupCopy?.note && <p className="mt-1 text-sm text-muted-foreground">{groupCopy.note}</p>}
                </div>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {groupDownloads.map((catalogue) => {
            // Titles and one-line descriptions are translated per catalogue id;
            // the recorded English string is the fallback for an unlisted id.
            const item = copy.items[catalogue.id] ?? {
              title: catalogue.title,
              description: catalogue.shortDescription,
            };
            return (
              <Card id={`catalogue-${catalogue.id}`} key={catalogue.id} className={catalogue.featured ? "border-emerald-300 bg-emerald-50/50" : ""}>
                <CardHeader>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                      PDF · {copy.pagesCount.replace("{{count}}", String(catalogue.pages))}
                    </span>
                    {catalogue.featured && <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-medium text-white">{copy.startHere}</span>}
                  </div>
                  <CardTitle className="text-xl leading-7">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="min-h-14 text-sm leading-6 text-muted-foreground">{item.description}</p>
                  <p className="mt-4 break-words text-xs text-muted-foreground">{catalogue.fileName} · {catalogue.sizeLabel}</p>
                </CardContent>
                <CardFooter>
                  <a className="w-full" href={catalogue.url} target="_blank" rel="noopener noreferrer" download>
                    <Button className="w-full" variant={catalogue.featured ? "default" : "outline"}>
                      <Download className="mr-2 h-4 w-4" /> {copy.downloadPdf}
                    </Button>
                  </a>
                </CardFooter>
              </Card>
            );
          })}
                </div>
              </section>
            );
          })}
        </div>
      </section>

      <section className="border-t bg-slate-50">
        <div className="container mx-auto px-4 py-10">
          <div className="mx-auto max-w-4xl rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm leading-7 text-amber-950">
            <h2 className="font-semibold">{copy.useNoteTitle}</h2>
            <p className="mt-2">{copy.releaseNote} {copy.useNoteBody}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
