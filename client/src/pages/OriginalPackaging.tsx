import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { Camera, Mail, PackageCheck, ShieldCheck, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/SEOHead";
import { PACKAGING_PAGE_COPY, packagingShots } from "@shared/packagingPageCopy";
import { normalizeSeoLanguage } from "@shared/static-seo";

/**
 * Original Packing page: photographed, manufacturer-sealed cartons.
 *
 * The photos are evidence, the text is the substance. Batch numbers are masked in
 * the images, so brand / catalogue number / specification are always printed as
 * text instead: that is what a buyer searches for and what they quote back to us.
 * Nothing on this page may state price, stock quantity, lead time, certification
 * or authorised-distributor status — see the disclaimer in the copy module.
 */
export default function OriginalPackaging() {
  const { i18n } = useTranslation();
  const language = normalizeSeoLanguage(i18n.language);
  const copy = PACKAGING_PAGE_COPY[language] ?? PACKAGING_PAGE_COPY.en;
  const shots = packagingShots();

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        path="/original-packaging"
        url="/original-packaging"
        type="website"
        image="https://www.rowellhplc.com/images/packaging/waters-xbridge-c18-186003943.webp"
      />

      <section className="border-b bg-slate-950 text-white">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-slate-200">
              <Camera className="h-4 w-4" />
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
                  <Tag className="mr-2 h-5 w-5" /> {copy.partLabel}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border bg-card p-6">
            <PackageCheck className="h-6 w-6 text-emerald-600" />
            <h2 className="mt-3 text-xl font-semibold">{copy.whyTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{copy.whyBody}</p>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <ShieldCheck className="h-6 w-6 text-emerald-600" />
            <h2 className="mt-3 text-xl font-semibold">{copy.whatTitle}</h2>
            <ul className="mt-3 space-y-2 text-sm leading-7 text-muted-foreground">
              {copy.bullets.map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-900">
          {copy.maskingNote}
        </p>
      </section>

      <section className="container mx-auto px-4 pb-12 md:pb-16">
        <h2 className="text-3xl font-bold tracking-tight">{copy.galleryTitle}</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {shots.map((shot) => (
            <figure key={shot.slug} className="overflow-hidden rounded-xl border bg-card">
              <img
                src={`/images/packaging/${shot.slug}.webp`}
                alt={shot.alt[language] ?? shot.alt.en}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full bg-slate-100 object-cover"
              />
              <figcaption className="space-y-3 p-5">
                <p className="text-sm leading-6 text-muted-foreground">{shot.note[language] ?? shot.note.en}</p>
                <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                  <dt className="font-medium text-muted-foreground">{copy.brandLabel}</dt>
                  <dd className="font-semibold">{shot.brand}</dd>
                  <dt className="font-medium text-muted-foreground">{copy.partLabel}</dt>
                  <dd className="font-mono font-semibold">{shot.partNumber}</dd>
                  <dt className="font-medium text-muted-foreground">{copy.specLabel}</dt>
                  <dd>{shot.specification}</dd>
                </dl>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-t bg-slate-50">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{copy.ctaTitle}</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">{copy.ctaBody}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/contact">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                  <Mail className="mr-2 h-5 w-5" /> {copy.ctaButton}
                </Button>
              </Link>
              <Link href="/inquiry">
                <Button size="lg" variant="outline">
                  {copy.ctaSecondary}
                </Button>
              </Link>
            </div>
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-xs leading-6 text-muted-foreground">{copy.disclaimer}</p>
        </div>
      </section>
    </div>
  );
}
