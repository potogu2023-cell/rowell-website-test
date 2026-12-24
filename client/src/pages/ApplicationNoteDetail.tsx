import { Link, useParams } from "wouter";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight, Download, FileText, MessageSquare, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SEOHead } from "@/components/SEOHead";
import {
  applicationNoteBodyHtml,
  applicationNotesChrome,
  getPublishedApplicationNote,
} from "@shared/applicationNotes";
import {
  noteSummaryFor,
  NOTE_SUMMARY_LANGUAGES,
} from "@shared/applicationNoteSummaries";

export default function ApplicationNoteDetail() {
  const params = useParams<{ id: string }>();
  const { i18n } = useTranslation();
  const chrome = applicationNotesChrome(i18n.language);
  const note = getPublishedApplicationNote(params.id);

  if (!note) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container max-w-3xl px-4 py-24 text-center">
          <h1 className="text-3xl font-bold mb-4">{chrome.notFoundTitle}</h1>
          <p className="text-muted-foreground mb-8">{chrome.notFoundBody}</p>
          <Link href="/applications#application-notes">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {chrome.backToApplications}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const path = `/applications/notes/${encodeURIComponent(note.id)}`;

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={`${note.title} | ROWELL`}
        description={note.hook}
        url={path}
        canonicalPath={path}
        contentLanguage="en"
        type="article"
      />

      <div className="border-b bg-gradient-to-b from-slate-50 to-white py-10">
        <div className="container max-w-4xl px-4">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">ROWELL</Link>
            <span aria-hidden="true">/</span>
            <Link href="/applications" className="hover:text-foreground">{chrome.backToApplications}</Link>
            <span aria-hidden="true">/</span>
            <Link href="/applications#application-notes" className="hover:text-foreground">{chrome.backToNotes}</Link>
          </nav>

          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            {chrome.hubTitle}
          </p>
          <h1 className="text-3xl font-bold leading-tight md:text-4xl">{note.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{note.hook}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {note.standards.map((standard) => (
              <Badge key={standard} variant="outline">{standard}</Badge>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="/contact">
              <Button>
                <MessageSquare className="mr-2 h-4 w-4" />
                {chrome.detailInquiryCta}
              </Button>
            </Link>
            <a href={note.url} target="_blank" rel="noopener">
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                {chrome.downloadPdf} · {note.sizeLabel}
              </Button>
            </a>
            <Link href="/applications#application-notes">
              <Button variant="ghost">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {chrome.backToNotes}
              </Button>
            </Link>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{chrome.detailInquiryHint}</p>
        </div>
      </div>

      <div className="container max-w-4xl px-4 py-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          <article className="min-w-0">
            <h2 className="mb-4 text-2xl font-bold">{chrome.detailSummaryTitle}</h2>
            {/* Audited English summary; same markup the SSR shell injects. */}
            <div
              className="application-note-summary space-y-4 text-[15px] leading-relaxed [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_h1]:text-xl [&_h1]:font-bold [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-semibold [&_li]:mb-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:text-muted-foreground [&_ul]:list-disc [&_ul]:pl-5"
              dangerouslySetInnerHTML={{ __html: applicationNoteBodyHtml(note) }}
            />
            <p className="mt-6 text-sm text-muted-foreground">{chrome.detailEnglishNote}</p>
          </article>

          <aside className="space-y-6">
            {(() => {
              const summary = noteSummaryFor(note.id);
              if (!summary) return null;
              return (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">{chrome.summaryLanguagesTitle}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {NOTE_SUMMARY_LANGUAGES.map((lang) => (
                        <a
                          key={lang}
                          href={summary.byLanguage[lang]}
                          className="inline-flex items-center gap-1 rounded border px-2 py-1 text-xs font-medium text-primary underline"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          {lang.toUpperCase()}
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })()}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{chrome.detailDownloadTitle}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p className="text-muted-foreground">{chrome.detailDownloadNote}</p>
                <a
                  href={note.url}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 font-medium text-primary underline"
                >
                  <FileText className="h-4 w-4" />
                  {note.fileName}
                </a>
                <p className="text-xs text-muted-foreground">{note.sizeLabel}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">{chrome.detailInquiryCta}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p className="text-muted-foreground">{chrome.detailInquiryHint}</p>
                <Link href="/contact">
                  <Button size="sm" className="w-full">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    {chrome.detailInquiryCta}
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">{chrome.detailStandardsTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {note.standards.map((standard) => (
                    <li key={standard}>{standard}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">{chrome.linesLabel}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {note.lines.map((line) => (
                    <Badge key={line} variant="secondary">LINE {line}</Badge>
                  ))}
                </div>
                <Link
                  href="/catalogues"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary underline"
                >
                  {chrome.backToApplications}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>

            <p className="flex gap-2 text-xs leading-relaxed text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {chrome.detailBoundary}
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
