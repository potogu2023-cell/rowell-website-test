import { FormEvent, useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BookOpen, Download, FileText, FlaskConical, Layers, Scale, Search, ShieldCheck } from "lucide-react";
import { useTranslation } from 'react-i18next';
import { SEOHead } from "@/components/SEOHead";
import { WHATSAPP_CHAT_URL, WHATSAPP_QR_CODE_SRC } from "@/lib/whatsapp";
import { uspStandardName } from "@shared/uspStandardNames";
import { homeCopy } from "@shared/homeCopy";
import { applicationNotesChrome, publishedApplicationNotes } from "@shared/applicationNotes";
import { cataloguesPageCopy } from "@shared/cataloguesPageCopy";
import { CATALOGUE_DOWNLOADS, CATALOGUE_GROUP_ORDER, CATALOGUE_RELEASE, catalogueGroupOf } from "@/lib/catalogueDownloads";
import { GUIDE_CATALOGUE } from "@shared/categoryMounts";
import { resolveUSPLanding } from "@shared/uspLandingContent";
import { trpc } from "@/lib/trpc";

const HOME_USP_CODES = ["L1", "L7", "L11", "L43", "L60"];

export default function Home() {
  const { i18n } = useTranslation();
  const [, setLocation] = useLocation();
  const [query, setQuery] = useState("");
  const language = i18n.language;
  const copy = homeCopy(language);
  const notesChrome = applicationNotesChrome(language);
  const catalogueCopy = cataloguesPageCopy(language);
  const publishedNotes = publishedApplicationNotes();

  const { data: latestResources } = trpc.resources.list.useQuery({ page: 1, pageSize: 3 });
  const latestItems = latestResources?.items?.slice(0, 3) ?? [];

  // Organization Schema for SEO
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "ROWELL",
      "alternateName": "LWMHPLC",
      "url": "https://www.rowellhplc.com",
      "logo": "https://www.rowellhplc.com/logo.png",
      "description": "Multi-brand chromatography consumables catalog and inquiry service for HPLC, GC, and SPE applications.",
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "sales",
        "availableLanguage": ["en", "zh", "ja", "ko", "ru", "es", "pt", "ar"]
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    script.id = 'organization-schema';
    document.head.appendChild(script);

    return () => {
      const existingScript = document.getElementById('organization-schema');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    setLocation(term ? `/products?search=${encodeURIComponent(term)}` : "/products");
  };

  const masterCatalogue = CATALOGUE_DOWNLOADS.find((item) => item.id === "00-master") ?? CATALOGUE_DOWNLOADS[0];
  const downloadGroups = CATALOGUE_GROUP_ORDER.filter((group) => group !== "master" && group !== "company");

  return (
    <div className="flex flex-col">
      <SEOHead
        path="/"
        keywords="chromatography consumables, HPLC columns, GC columns, USP L classification, SPE cartridges, part number search"
        url="/"
        type="website"
      />

      {/* 1. Hero: who we are / what we are not */}
      <section className="bg-gradient-to-b from-blue-50 via-purple-50 to-white py-16 md:py-20">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-5 text-4xl font-bold leading-tight md:text-5xl">{copy.heroTitle}</h1>
            <p className="mx-auto mb-4 max-w-3xl text-lg text-muted-foreground">{copy.heroWho}</p>
            <p className="mx-auto mb-8 max-w-3xl rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-base font-medium text-amber-950">
              {copy.heroNot}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/products">{copy.heroCtaPrimary}</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/catalogues">{copy.heroCtaSecondary}</Link>
              </Button>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">{copy.heroNote}</p>
          </div>
        </div>
      </section>

      {/* 2. Selection entry: description / parameter / standard → part number */}
      <section className="border-y bg-white py-14">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center text-3xl font-bold">{copy.selectTitle}</h2>
            <p className="mx-auto mt-4 max-w-3xl text-center text-muted-foreground">{copy.selectIntro}</p>
            <form onSubmit={handleSearch} className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 sm:flex-row" role="search">
              <label htmlFor="home-selection-search" className="sr-only">{copy.searchButton}</label>
              <input
                id="home-selection-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.searchPlaceholder}
                className="flex h-12 w-full rounded-md border border-input bg-background px-4 text-base shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
              <Button type="submit" size="lg" className="h-12 shrink-0">
                <Search className="mr-2 h-4 w-4" aria-hidden="true" />
                {copy.searchButton}
              </Button>
            </form>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Layers className="h-5 w-5 text-primary" aria-hidden="true" />
                    {copy.paramTitle}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{copy.paramBody}</p>
                  <Link href="/products" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                    {copy.paramLink} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Scale className="h-5 w-5 text-primary" aria-hidden="true" />
                    {copy.uspTitle}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{copy.uspBody}</p>
                  <Link href="/usp-standards" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                    {copy.uspLink} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardContent>
              </Card>
            </div>
            <p className="mt-6 text-center text-xs text-muted-foreground">{copy.scaleNote}</p>
          </div>
        </div>
      </section>

      {/* 3. Evidence: three fact cards */}
      <section className="py-14">
        <div className="container">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold">{copy.evidenceTitle}</h2>
            <p className="mt-3 text-muted-foreground">{copy.evidenceIntro}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <ShieldCheck className="mb-2 h-7 w-7 text-primary" aria-hidden="true" />
                <CardTitle className="text-lg">{copy.evidence1Title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{copy.evidence1Body}</p>
                <Link href="/usp-standards" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                  {copy.uspLink} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <BookOpen className="mb-2 h-7 w-7 text-primary" aria-hidden="true" />
                <CardTitle className="text-lg">{copy.evidence2Title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{copy.evidence2Body}</p>
                <Link href="/catalogues" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                  {copy.catalogueAllLink} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <FlaskConical className="mb-2 h-7 w-7 text-primary" aria-hidden="true" />
                <CardTitle className="text-lg">{copy.evidence3Title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{copy.evidence3Body}</p>
                <Link href="/applications#application-notes" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                  {notesChrome.homeViewAll} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Application notes */}
      {publishedNotes.length > 0 && (
        <section className="bg-muted/50 py-14" aria-labelledby="home-application-notes">
          <div className="container">
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 id="home-application-notes" className="text-3xl font-bold">{notesChrome.homeTitle}</h2>
                <p className="mt-2 max-w-2xl text-muted-foreground">{notesChrome.homeIntro}</p>
              </div>
              <Link href="/applications#application-notes" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                {notesChrome.homeViewAll} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {publishedNotes.map((note) => (
                <Card key={note.id} className="flex flex-col">
                  <CardHeader>
                    <CardTitle className="text-xl leading-7">
                      <Link href={`/applications/notes/${note.id}`} className="hover:text-primary hover:underline">
                        {note.title}
                      </Link>
                    </CardTitle>
                    <CardDescription className="leading-6">{note.hook}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <div className="mb-4 flex flex-wrap gap-2">
                      {note.standards.slice(0, 3).map((standard) => (
                        <Badge key={standard} variant="outline" className="text-xs font-normal">{standard}</Badge>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <Link href={`/applications/notes/${note.id}`} className="font-medium text-primary hover:underline">
                        {notesChrome.viewSummary}
                      </Link>
                      <a href={note.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary hover:underline">
                        <Download className="h-4 w-4" aria-hidden="true" /> {notesChrome.downloadPdf} · {note.sizeLabel}
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Catalogue downloads */}
      <section className="py-14">
        <div className="container">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-bold">{copy.catalogueTitle}</h2>
              <p className="mt-2 max-w-2xl text-muted-foreground">{copy.catalogueIntro}</p>
            </div>
            <Link href="/catalogues" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              {copy.catalogueAllLink} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          {masterCatalogue && (
            <Card className="mb-6 border-emerald-300 bg-emerald-50/50">
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-emerald-600 text-white">{CATALOGUE_RELEASE.name}</Badge>
                  <span className="text-xs text-muted-foreground">{catalogueCopy.releasePublished} · {catalogueCopy.pagesCount.replace("{{count}}", String(masterCatalogue.pages))}</span>
                </div>
                <CardTitle className="text-xl">{catalogueCopy.items[masterCatalogue.id]?.title ?? masterCatalogue.title}</CardTitle>
                <CardDescription>{catalogueCopy.items[masterCatalogue.id]?.description ?? masterCatalogue.shortDescription}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <a href={masterCatalogue.url} target="_blank" rel="noopener noreferrer" download className="inline-flex items-center gap-1 font-medium text-emerald-800 hover:underline">
                    <Download className="h-4 w-4" aria-hidden="true" /> {catalogueCopy.downloadPdf} · {masterCatalogue.sizeLabel}
                  </a>
                  <Link href={`/catalogues#catalogue-${masterCatalogue.id}`} className="text-muted-foreground hover:text-primary hover:underline">
                    {catalogueCopy.selectCatalogue}
                  </Link>
                  <span className="text-xs text-muted-foreground">{copy.catalogueNote}</span>
                </div>
              </CardContent>
            </Card>
          )}
          <div className="grid gap-4 md:grid-cols-3">
            {downloadGroups.map((groupKey) => {
              const items = CATALOGUE_DOWNLOADS.filter((item) => catalogueGroupOf(item.id) === groupKey);
              const groupCopy = catalogueCopy.groups?.[groupKey];
              return (
                <Card key={groupKey}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                      {groupCopy?.title ?? groupKey}
                    </CardTitle>
                    {groupCopy?.note && <CardDescription className="text-xs leading-5">{groupCopy.note}</CardDescription>}
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      {items.map((item) => (
                        <li key={item.id}>
                          <Link href={`/catalogues#catalogue-${item.id}`} className="text-primary hover:underline">
                            {catalogueCopy.items[item.id]?.title ?? item.title}
                          </Link>
                          <span className="ml-1 text-xs text-muted-foreground">· {item.sizeLabel}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Standards and learning */}
      <section className="bg-muted/50 py-14">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold">{copy.standardsTitle}</h2>
              <p className="mt-3 text-muted-foreground">{copy.standardsIntro}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {HOME_USP_CODES.map((code) => {
                  const profile = resolveUSPLanding(code, language);
                  return (
                    <Link
                      key={code}
                      href={`/usp/${code.toLowerCase()}`}
                      className="rounded-lg border bg-white p-4 transition-shadow hover:shadow-md"
                    >
                      <span className="text-sm font-bold text-primary">{code}</span>
                      <span className="mt-1 block text-sm font-medium text-slate-900">
                        {uspStandardName(code, language, profile?.heading ?? code.toUpperCase())}
                      </span>
                    </Link>
                  );
                })}
              </div>
              <Link href="/usp-standards" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                {copy.standardsAllLink} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div>
              <h2 className="text-3xl font-bold">{copy.learningTitle}</h2>
              <p className="mt-3 text-muted-foreground">{copy.learningIntro}</p>
              <div className="mt-6 space-y-3">
                {latestItems.length > 0 ? (
                  latestItems.map((item) => (
                    <Link key={item.id} href={`/resources/${item.slug}`} className="block rounded-lg border bg-white p-4 transition-shadow hover:shadow-md">
                      <span className="block text-sm font-medium text-slate-900">{item.title}</span>
                    </Link>
                  ))
                ) : (
                  <p className="rounded-lg border bg-white p-4 text-sm text-muted-foreground">{copy.learningEmpty}</p>
                )}
              </div>
              <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
                <Link href="/learning" className="text-primary hover:underline">{copy.learningCenterLink}</Link>
                <Link href="/resources" className="text-primary hover:underline">{copy.resourcesLink}</Link>
                <Link href={GUIDE_CATALOGUE["c18-spe-cartridge-selection"].href} className="text-primary hover:underline">
                  {GUIDE_CATALOGUE["c18-spe-cartridge-selection"].label[(language.split("-")[0] as keyof typeof GUIDE_CATALOGUE["c18-spe-cartridge-selection"]["label"])] ?? GUIDE_CATALOGUE["c18-spe-cartridge-selection"].label.en}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Company / contact */}
      <section className="py-14">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center text-3xl font-bold">{copy.companyTitle}</h2>
            <p className="mx-auto mt-4 max-w-3xl text-center text-muted-foreground">{copy.companyIntro}</p>
            <dl className="mt-8 grid gap-4 rounded-xl border bg-white p-6 md:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{copy.factLegalLabel}</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">{copy.factLegalValue}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{copy.factFoundedLabel}</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">{copy.factFoundedValue}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{copy.factModelLabel}</dt>
                <dd className="mt-1 text-sm text-slate-700">{copy.factModelValue}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{copy.factContactLabel}</dt>
                <dd className="mt-1 text-sm text-slate-700">{copy.factContactValue}</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button asChild>
                <Link href="/about">{copy.aboutLink}</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/contact">{copy.contactLink}</Link>
              </Button>
              <Button variant="outline" asChild>
                <a href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </Button>
            </div>
            <div className="mt-6 flex flex-col items-center gap-2 text-center">
              <img
                src={WHATSAPP_QR_CODE_SRC}
                alt="WhatsApp contact QR code"
                width={96}
                height={96}
                loading="lazy"
                className="h-24 w-24 rounded-md border border-slate-200 bg-white p-1"
              />
              <p className="text-xs text-muted-foreground">sofia@rowellhplc.com · +86 021 57852663 · Shanghai, China</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
