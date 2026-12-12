import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { ArrowRight, BadgeCheck, Boxes, ClipboardList, Mail, MapPin, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/SEOHead";
import { singaporePageCopy } from "@shared/singaporePageCopy";
import { normalizeSeoLanguage } from "@shared/static-seo";

/**
 * Singapore sourcing page.
 *
 * Built because Search Console showed 671 impressions from Singapore against a
 * single click at average position 56.6, and because
 * "which suppliers provide gc guard columns in singapore?" already ranked 9.0 —
 * demand existed and we ranked for it, but nothing on the site addressed the
 * region, so the page never got the visit.
 *
 * The page is deliberately candid that ROWELL is a Shanghai-based distributor
 * shipping into Singapore, not a local company. Claiming a local presence we do
 * not have would be a false statement to buyers and to search engines; the copy
 * turns that honesty into the page's argument instead.
 */
export default function SingaporeSupplier() {
  const { i18n } = useTranslation();
  const language = normalizeSeoLanguage(i18n.language);
  const copy = singaporePageCopy(language);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead path="/singapore" url="/singapore" type="website" />

      <section className="border-b bg-slate-950 text-white">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-slate-200">
              <MapPin className="h-4 w-4" />
              {copy.eyebrow}
            </div>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{copy.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{copy.hero}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact">
                <Button size="lg" className="bg-emerald-400 text-slate-950 hover:bg-emerald-300">
                  <Mail className="mr-2 h-5 w-5" /> {copy.ctaButton}
                </Button>
              </Link>
              <Link href="/products">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                >
                  {copy.ctaSecondary}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Positioning statement, stated plainly and early: buyers plan around it. */}
      <section className="border-b bg-amber-50">
        <div className="container mx-auto flex items-start gap-3 px-4 py-5">
          <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <p className="text-sm leading-7 text-amber-900">{copy.positioning}</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{copy.whyTitle}</h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">{copy.whyBody}</p>
        </div>
      </section>

      <section className="border-t bg-slate-50">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{copy.productTitle}</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">{copy.productIntro}</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {copy.products.map((item) => (
              <div key={item.heading} className="rounded-xl border bg-card p-6">
                <Boxes className="h-6 w-6 text-emerald-600" />
                <h3 className="mt-3 text-lg font-semibold">{item.heading}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.body}</p>
                <p className="mt-4 border-t pt-3 text-xs leading-6 text-muted-foreground">
                  <span className="font-semibold text-foreground">{copy.labels.brands}: </span>
                  {item.brands}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:py-16">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{copy.processTitle}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {copy.processSteps.map((step, index) => (
            <li key={step.heading} className="rounded-xl border bg-card p-6">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
                  {index + 1}
                </span>
                {index === 0 && <ClipboardList className="h-5 w-5 text-emerald-600" />}
                {index === 3 && <Truck className="h-5 w-5 text-emerald-600" />}
              </div>
              <h3 className="mt-3 font-semibold leading-6">{step.heading}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t bg-slate-50">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{copy.faqTitle}</h2>
          <div className="mt-8 mx-auto max-w-4xl space-y-4">
            {copy.faq.map((item) => (
              <details key={item.question} className="group rounded-xl border bg-card p-5">
                <summary className="cursor-pointer list-none font-semibold leading-6 marker:hidden">
                  <span className="flex items-start justify-between gap-4">
                    {item.question}
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90" />
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{copy.ctaTitle}</h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">{copy.ctaBody}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/contact">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                <Mail className="mr-2 h-5 w-5" /> {copy.ctaButton}
              </Button>
            </Link>
            <Link href="/catalogues">
              <Button size="lg" variant="outline">
                {copy.labels.catalogue}
              </Button>
            </Link>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-xs leading-6 text-muted-foreground">{copy.disclaimer}</p>
      </section>
    </div>
  );
}
