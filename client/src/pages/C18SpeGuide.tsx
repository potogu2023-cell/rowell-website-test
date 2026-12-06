import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { SEOHead } from "@/components/SEOHead";
import { c18GuideCopy } from "@shared/c18GuideContent";

// The guide body is published in every language listed in the copy table, so the
// head comes from shared/static-seo.ts (one wording for SSR and client) while the
// body comes from shared/c18GuideContent.ts. A language with no body never gets a
// translated heading: c18GuideCopy() falls back to English as a whole document.
export default function C18SpeGuide() {
  const { i18n } = useTranslation();
  const copy = c18GuideCopy(i18n.language);
  const lastSectionIndex = copy.sections.length - 1;

  return (
    <div className="min-h-screen bg-slate-50">
      <SEOHead
        path="/guides/c18-spe-cartridge-selection"
        url="/guides/c18-spe-cartridge-selection"
        type="article"
      />
      <article className="container max-w-4xl py-10 text-slate-800">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <Link href="/">{copy.breadcrumb.home}</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/resources">{copy.breadcrumb.resources}</Link> <span aria-hidden="true">/</span>{" "}
          <span>{copy.breadcrumb.current}</span>
        </nav>
        <header className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-emerald-700">{copy.eyebrow}</p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{copy.h1}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">{copy.lede}</p>
          <p className="mt-3 text-sm text-slate-500">{copy.byline}</p>
        </header>

        <div className="space-y-10 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          {copy.sections.map((section, index) => (
            <section
              key={section.heading}
              className={index === lastSectionIndex ? "border-t border-slate-200 pt-8" : undefined}
            >
              <h2 className="text-2xl font-semibold text-slate-950">{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-7">
                  {paragraph}
                </p>
              ))}
              {section.links && (
                <ul className="mt-4 list-disc space-y-3 pl-6">
                  {section.links.map((item) => (
                    <li key={item.href}>
                      <Link className="font-medium text-emerald-700 hover:underline" href={item.href}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {section.steps && (
                <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7">
                  {section.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              )}
              {section.cta && (
                <Link
                  href={section.cta.href}
                  className="mt-5 inline-flex rounded-md bg-emerald-700 px-4 py-2 font-medium text-white hover:bg-emerald-800"
                >
                  {section.cta.label}
                </Link>
              )}
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
