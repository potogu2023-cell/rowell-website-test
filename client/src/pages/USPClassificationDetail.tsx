import { Link, useRoute } from "wouter";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import { resolveUSPLanding, uspLandingLanguages } from "@shared/uspLandingContent";
import { uspChromeText, uspPageChrome } from "@shared/uspPageChrome";
import { canonicalUrlForLanguage, canonicalUrlForPath } from "@shared/canonical";
import { resolveUspMounts } from "@shared/categoryMounts";
import { categoryMountsChrome } from "@shared/categoryMounts";
import { resolveCategoryLanding } from "@shared/categoryLandingContent";

export default function USPClassificationDetail() {
  const [, params] = useRoute("/usp/:code");
  const { i18n } = useTranslation();
  const code = params?.code?.toLowerCase();
  // The whole document is translated or the page falls back to English: a
  // heading in one language over prose in another promises content the page
  // does not have. resolveUSPLanding() reports which language was served.
  const profile = resolveUSPLanding(code, i18n.language);
  const chrome = uspPageChrome(i18n.language);

  if (!profile) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h1 className="text-3xl font-semibold text-slate-900">{chrome.notFoundTitle}</h1>
        <p className="mt-4 text-slate-600">{chrome.notFoundBody}</p>
        <Link href="/usp-standards" className="mt-6 inline-flex text-primary underline">
          {chrome.browseClassifications}
        </Link>
      </section>
    );
  }

  const path = `/usp/${profile.code.toLowerCase()}`;
  const canonical = canonicalUrlForLanguage(path, profile.language);
  const catalogHref = `/products?usp=${encodeURIComponent(profile.code)}`;
  const mounts = resolveUspMounts(profile.code);
  const mountsChrome = categoryMountsChrome(i18n.language);
  const hasMounts =
    mounts.categories.length > 0 || mounts.catalogues.length > 0 || mounts.guides.length > 0;

  return (
    <div className="bg-white">
      {/* The head is written here rather than through SEOHead because this route
          is dynamic: the title comes from the copy table, and the canonical has
          to follow the language actually served, not the one requested. The
          hreflang cluster only lists languages whose copy is complete. */}
      <Helmet>
        <title>{`${profile.heading} | ROWELL`}</title>
        <meta name="description" content={profile.summary} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:title" content={`${profile.heading} | ROWELL`} />
        <meta property="og:description" content={profile.summary} />
        <meta property="og:site_name" content="ROWELL" />
        <meta name="language" content={profile.language} />
        <meta httpEquiv="Content-Language" content={profile.language} />
        {uspLandingLanguages().map((language) => (
          <link key={language} rel="alternate" hrefLang={language} href={canonicalUrlForLanguage(path, language)} />
        ))}
        <link rel="alternate" hrefLang="x-default" href={canonicalUrlForPath(path)} />
      </Helmet>

      <section className="border-b bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
            <Link href="/" className="hover:text-primary hover:underline">{chrome.home}</Link>
            <span aria-hidden="true"> / </span>
            <Link href="/usp-standards" className="hover:text-primary hover:underline">{chrome.breadcrumb}</Link>
            <span aria-hidden="true"> / </span>
            <span>{profile.code}</span>
          </nav>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-primary">{chrome.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 lg:text-5xl">{profile.heading}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-700">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={catalogHref} className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground hover:bg-primary/90">
              {uspChromeText(chrome.browseProducts, profile.code)}<ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/usp-standards" className="inline-flex items-center rounded-md border border-slate-300 px-5 py-3 font-medium text-slate-800 hover:bg-slate-50">
              {chrome.viewAll}
            </Link>
          </div>
        </div>
      </section>

      <main className="mx-auto grid max-w-6xl gap-12 px-6 py-14 lg:grid-cols-[1.3fr_0.7fr] lg:py-20">
        <article>
          <h2 className="text-2xl font-semibold text-slate-950">{uspChromeText(chrome.howToUse, profile.code)}</h2>
          <p className="mt-5 leading-8 text-slate-700">{profile.overview}</p>
          <ul className="mt-8 space-y-4">
            {profile.selectionPoints.map((point) => (
              <li key={point} className="flex gap-3 text-slate-700"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />{point}</li>
            ))}
          </ul>
        </article>
        <aside className="space-y-5">
          <section className="rounded-xl border border-amber-200 bg-amber-50 p-6">
            <div className="flex gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
              <div>
                <h2 className="font-semibold text-slate-950">{chrome.noticeTitle}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-700">{chrome.noticeBody}</p>
              </div>
            </div>
          </section>
          <section className="rounded-xl border border-slate-200 bg-slate-50 p-7">
            <h2 className="text-xl font-semibold text-slate-950">{chrome.catalogTitle}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{chrome.catalogBody}</p>
            <Link href={catalogHref} className="mt-6 inline-flex items-center gap-2 font-medium text-primary hover:underline">
              {uspChromeText(chrome.openFilter, profile.code)} <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        </aside>
      </main>

      {hasMounts && (
        <section aria-labelledby="usp-related-title" className="border-t bg-white">
          <div className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
            <h2 id="usp-related-title" className="text-2xl font-semibold text-slate-950">
              {mountsChrome.sectionTitle}
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {mounts.categories.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{mountsChrome.categoriesTitle}</h3>
                  <ul className="mt-4 space-y-2">
                    {mounts.categories.map((slug) => (
                      <li key={slug}>
                        <Link href={`/categories/${slug}`} className="font-medium text-primary hover:underline">
                          {resolveCategoryLanding(slug, i18n.language)?.name ?? slug}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {mounts.catalogues.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{mountsChrome.cataloguesTitle}</h3>
                  <ul className="mt-4 space-y-2">
                    {mounts.catalogues.map((catalogue) => (
                      <li key={catalogue.id}>
                        <Link href={`/catalogues#catalogue-${catalogue.id}`} className="font-medium text-primary hover:underline">
                          {catalogue.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {mounts.guides.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{mountsChrome.guidesTitle}</h3>
                  <ul className="mt-4 space-y-2">
                    {mounts.guides.map((guide) => (
                      <li key={guide.id}>
                        <Link href={guide.href} className="font-medium text-primary hover:underline">
                          {guide.label[profile.language] ?? guide.label.en}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="border-t bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
          <h2 className="text-2xl font-semibold text-slate-950">{chrome.faq}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {profile.faq.map((item) => (
              <article key={item.question} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <h3 className="font-semibold text-slate-900">{item.question}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-700">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
