import { Link, useLocation } from "wouter";
import { useTranslation } from 'react-i18next';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SEOHead } from "@/components/SEOHead";
import { ChevronRight, Globe, Award, Zap, Download, FileText } from "lucide-react";
import {
  applicationNotesChrome,
  publishedApplicationNotes,
} from "@shared/applicationNotes";

const INDUSTRY_CARDS = [
  {
    slug: "pharmaceutical",
    icon: "💊",
    color: "blue",
    badgeColor: "bg-blue-100 text-blue-800",
    borderColor: "border-blue-200",
    bgLight: "bg-blue-50",
  },
  {
    slug: "food-safety",
    icon: "🍎",
    color: "orange",
    badgeColor: "bg-orange-100 text-orange-800",
    borderColor: "border-orange-200",
    bgLight: "bg-orange-50",
  },
  {
    slug: "environmental",
    icon: "🌿",
    color: "green",
    badgeColor: "bg-green-100 text-green-800",
    borderColor: "border-green-200",
    bgLight: "bg-green-50",
  },
  {
    slug: "biopharmaceutical",
    icon: "🧬",
    color: "purple",
    badgeColor: "bg-purple-100 text-purple-800",
    borderColor: "border-purple-200",
    bgLight: "bg-purple-50",
  },
];

export default function ApplicationsHub() {
  const [, setLocation] = useLocation();
  const { t, i18n } = useTranslation();
  const notesChrome = applicationNotesChrome(i18n.language);
  const notes = publishedApplicationNotes();

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        path="/applications"
        url="/applications"
      />

      {/* Hero */}
      <div className="bg-gradient-to-b from-slate-50 to-white py-16">
        <div className="container text-center">
          <Badge className="bg-slate-100 text-slate-700 mb-4">{t('applications.hub_badge')}</Badge>
          <h1 className="text-4xl font-bold mb-4">
            {t('applications.hub_title')}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('applications.hub_intro')}
          </p>
        </div>
      </div>

      {/* Trust Signals */}
      <div className="border-y border-gray-100 bg-white py-6">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center gap-3">
              <Globe className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium">{t('applications.trust_1')}</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Award className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium">{t('applications.trust_2')}</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Zap className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium">{t('applications.trust_3')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Industry Cards */}
      <div className="container py-16">
        <h2 className="text-2xl font-bold mb-8 text-center">{t('applications.hub_select')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INDUSTRY_CARDS.map((industry) => {
            const translationKey = industry.slug === "food-safety" ? "food_beverage" : industry.slug;
            const industryData = t(`applications.${translationKey}`, { returnObjects: true }) as any;
            const title = typeof industryData === "object" ? industryData.title : industry.slug;
            const description = typeof industryData === "object" ? industryData.description?.slice(0, 180) + "..." : "";
            // The four chips are the first four analysis items of the industry, so
            // they follow whatever language the page is in instead of a hardcoded list.
            const highlights: string[] =
              typeof industryData === "object" && Array.isArray(industryData.analysisItems)
                ? industryData.analysisItems.slice(0, 4).map((item: any) => item.name).filter(Boolean)
                : [];

            return (
              <Card
                key={industry.slug}
                className={`border ${industry.borderColor} hover:shadow-lg transition-all cursor-pointer group`}
                onClick={() => setLocation(`/applications/${industry.slug}`)}
              >
                <CardHeader className={`${industry.bgLight} rounded-t-lg`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{industry.icon}</span>
                      <div>
                        <Badge className={industry.badgeColor}>{t('applications.industry_solution')}</Badge>
                        <CardTitle className="mt-1 text-xl">{title}</CardTitle>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <CardDescription className="text-sm leading-relaxed mb-4">
                    {description}
                  </CardDescription>
                  <div className="flex flex-wrap gap-2">
                    {highlights.map((h) => (
                      <Badge key={h} variant="outline" className="text-xs">
                        {h}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    className="mt-5 w-full"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLocation(`/applications/${industry.slug}`);
                    }}
                  >
                    {t('applications.view_solutions', { industry: title })}
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Application notes (data-driven, published only) */}
      <section id="application-notes" aria-labelledby="application-notes-title" className="border-t border-gray-100 bg-slate-50/70 py-16">
        <div className="container">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 id="application-notes-title" className="text-2xl font-bold mb-3">
              {notesChrome.hubTitle}
            </h2>
            <p className="text-muted-foreground">{notesChrome.hubIntro}</p>
          </div>
          {notes.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground">{notesChrome.emptyNote}</p>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {notes.map((note) => {
                const notePath = `/applications/notes/${note.id}`;
                return (
                  <Card key={note.id} className="flex flex-col border-slate-200 bg-white">
                    <CardHeader>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="secondary">
                          <FileText className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                          {note.sizeLabel}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl leading-snug">
                        <Link href={notePath} className="hover:text-primary">
                          {note.title}
                        </Link>
                      </CardTitle>
                      <CardDescription className="text-sm leading-relaxed">
                        {note.hook}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {notesChrome.standardsLabel}
                      </p>
                      <div className="mb-5 flex flex-wrap gap-2">
                        {note.standards.map((standard) => (
                          <Badge key={standard} variant="outline" className="text-xs">
                            {standard}
                          </Badge>
                        ))}
                      </div>
                      <div className="mt-auto flex flex-wrap gap-3">
                        <Link href={notePath}>
                          <Button variant="outline" size="sm">
                            {notesChrome.viewSummary}
                            <ChevronRight className="ml-1 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                          </Button>
                        </Link>
                        <a href={note.url} target="_blank" rel="noopener">
                          <Button variant="ghost" size="sm">
                            <Download className="mr-1 h-4 w-4" aria-hidden="true" />
                            {notesChrome.downloadPdf}
                          </Button>
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">{t('applications.hub_cta_title')}</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            {t('applications.hub_cta_text')}
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button
              size="lg"
              variant="secondary"
              onClick={() => setLocation("/contact")}
            >
              {t('applications.hub_cta_contact')}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary"
              onClick={() => setLocation("/products")}
            >
              {t('applications.hub_cta_browse')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
