import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { ArrowRight, AlertTriangle, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { USP_LANDING_CODES } from "@shared/uspLandingContent";
import { uspPageCopy } from "@shared/uspPageCopy";
import { uspStandardName } from "@shared/uspStandardNames";
import { uspStandardCard } from "@shared/uspStandardCards";
import { SEOHead } from "@/components/SEOHead";

export default function USPStandards() {
  // The catalog only reads existing, audited USP fields; it never infers a classification from a product name.
  const { data: uspStandards, isLoading, error } = trpc.usp.listWithProductCount.useQuery();
  const { i18n } = useTranslation();
  const copy = uspPageCopy(i18n.language);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead path="/usp-standards" url="/usp-standards" />
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-blue-50 to-white py-12">
        <div className="container">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">{copy.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-bold">{copy.title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            {copy.subtitle}
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container py-12">
        <div className="mb-8">
          <p className="max-w-4xl text-muted-foreground">
            {copy.intro}
          </p>
          <div className="mt-5 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-slate-700">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <p>{copy.notice}</p>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-muted-foreground">{copy.loading}</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-12">
            <p className="text-destructive">{copy.error}</p>
          </div>
        )}

        {/* USP Standards Grid */}
        {uspStandards && uspStandards.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {uspStandards.map((usp) => {
              // One lookup per card: name, description and applications all
              // fall back to the catalogue record when this language has none.
              const body = uspStandardCard(usp.code, i18n.language, {
                description: usp.description,
                applications: usp.commonApplications,
              });
              return (
              <Card 
                key={usp.code} 
                className="hover:shadow-lg transition-shadow duration-300 flex flex-col"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-2xl text-primary">{usp.code}</CardTitle>
                      <CardDescription className="font-semibold text-lg mt-1">
                        {/* The catalogue name is the fallback; a code with a
                            localised name is shown in the reader's language. */}
                        {uspStandardName(usp.code, i18n.language, usp.name)}
                      </CardDescription>
                    </div>
                    {usp.isPopular === 1 && (
                      <Badge variant="secondary" className="ml-2">
                        {copy.popular}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                
                <CardContent className="flex-1 flex flex-col">
                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-3">
                    {body.description}
                  </p>
                  
                  {/* Chemical Formula (if available) */}
                  {usp.chemicalName && (
                    <p className="text-xs text-muted-foreground mb-3">
                      <span className="font-semibold">{copy.formula}</span> {usp.chemicalName}
                    </p>
                  )}
                  
                  {/* Applications (if available) */}
                  {body.applications && (
                    <p className="text-xs text-muted-foreground mb-4">
                      <span className="font-semibold">{copy.applications}</span> {body.applications}
                    </p>
                  )}
                  
                  {/* Product Count and CTA */}
                  <div className="mt-auto pt-4 border-t">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        {usp.productCount > 0 ? (
                          <span>{copy.productsAvailable.replace("{{count}}", String(usp.productCount))}</span>
                        ) : (
                          <span className="text-muted-foreground/60">{copy.noProducts}</span>
                        )}
                      </div>
                      
                      {/* A code with a written landing page is linked even when it
                          currently has no catalog products: the page exists, and
                          without this link the only path to it was the sitemap. */}
                      {(USP_LANDING_CODES.includes(usp.code.toLowerCase()) || usp.productCount > 0) && (
                        <Link href={USP_LANDING_CODES.includes(usp.code.toLowerCase()) ? `/usp/${usp.code.toLowerCase()}` : `/products?usp=${usp.code}`}>
                          <Button variant="ghost" size="sm" className="group">
                            {USP_LANDING_CODES.includes(usp.code.toLowerCase()) ? copy.viewGuide : copy.viewProducts}
                            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {uspStandards && uspStandards.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">{copy.empty}</p>
          </div>
        )}
      </div>
    </div>
  );
}
