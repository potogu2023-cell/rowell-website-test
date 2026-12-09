import { useParams, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Eye, ArrowLeft, Share2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import { getResourceCatalogLinks } from "@/lib/resourceCatalogLinks";
import { prepareArticleMarkdown } from "@/lib/articleContent";
import { articleCategoryName } from "@shared/articleCategoryNames";
import { useTranslation } from "react-i18next";
import { useArticleCopy } from "@/hooks/useArticleCopy";
import { articleSummary } from "@shared/articleI18n";
// import { Helmet } from "react-helmet-async";

function normalizeTagLabels(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((tag) => {
      if (typeof tag === "string") return tag;
      if (tag && typeof tag === "object" && "name" in tag && typeof tag.name === "string") return tag.name;
      return "";
    }).filter(Boolean);
  }
  if (typeof value !== "string" || !value.trim()) return [];
  try {
    return normalizeTagLabels(JSON.parse(value));
  } catch {
    return value.split(",").map((tag) => tag.trim()).filter(Boolean);
  }
}

export default function ResourceDetail() {
  const { t, i18n } = useTranslation();
  const params = useParams();
  const slug = params.slug as string;
  const copy = useArticleCopy(slug, i18n.language);

  const { data: article, isLoading, error } = trpc.resources.getBySlug.useQuery(
    { slug },
    { enabled: !!slug }
  );

  const tagLabels = normalizeTagLabels(article?.tags);
  const catalogLinks = getResourceCatalogLinks(tagLabels);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: copy?.title || article?.title,
          text: articleSummary(copy, article?.excerpt),
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled or error occurred
        console.log("Share cancelled or failed");
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert(t('learningDetail.linkCopied'));
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">{t('learningDetail.articleNotFoundTitle')}</h1>
          <p className="text-muted-foreground mb-8">
            {t('learningDetail.articleNotFoundBody')}
          </p>
          <Link href="/resources">
            <a>
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t('learningDetail.backToResources')}
              </Button>
            </a>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* SEO meta tags removed - use document.title instead */}
      <div className="min-h-screen bg-background">
      {/* Main Content */}
      <article className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Back Button */}
          <Link href="/resources">
            <a className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('learningDetail.backToResources')}
            </a>
          </Link>

          {isLoading ? (
            <>
              <Skeleton className="h-12 w-3/4 mb-4" />
              <Skeleton className="h-6 w-1/2 mb-8" />
              <Skeleton className="h-96 w-full mb-8" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-3/4" />
            </>
          ) : article ? (
            <>
              {/* Article Header */}
              <header className="mb-8">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  {copy?.title || article.title}
                </h1>

                {/* Meta Information */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {article.publishedAt
                        ? new Date(article.publishedAt).toLocaleDateString(i18n.language || "en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : t('learningDetail.draft')}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{(article.views ?? 0) === 1 ? t('learningDetail.viewsOne') : t('learningDetail.views', { count: article.views ?? 0 })}</span>
                  </div>
                  {article.author && (
                    <div>
                      {t('learningDetail.byAuthor', { name: article.author })}
                    </div>
                  )}
                </div>

                {/* Category and Tags */}
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  {article.category && (
                    <Badge variant="secondary">{articleCategoryName(article.category, i18n.language)}</Badge>
                  )}
                  {tagLabels.map((tag) => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                  ))}
                </div>

                {/* Share Button */}
                <Button variant="outline" size="sm" onClick={handleShare}>
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
              </header>

              {/* Article Content */}
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  rehypePlugins={[rehypeRaw, rehypeSanitize]}
                  components={{
                    // Custom iframe rendering for YouTube videos
                    iframe: ({ node, ...props }) => (
                      <div className="video-container my-8">
                        <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                          <iframe
                            {...props}
                            className="absolute top-0 left-0 w-full h-full rounded-lg"
                            allowFullScreen
                          />
                        </div>
                      </div>
                    ),
                    // Custom code block styling
                    code: ({ className, children, ...props }) => (
                      <code
                        className={`bg-muted px-1.5 py-0.5 rounded text-sm font-mono ${className || ''}`}
                        {...props}
                      >
                        {children}
                      </code>
                    ),
                    // Custom link styling
                    a: ({ node, href, ...props }) => {
                      const isInternalLink = !!href && href.startsWith("/");
                      return (
                        <a
                          {...props}
                          href={href}
                          className="text-primary hover:underline"
                          {...(isInternalLink ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                        />
                      );
                    },
                  }}
                >
                  {prepareArticleMarkdown(copy?.content || article.content, copy?.title || article.title)}
                </ReactMarkdown>
              </div>

              {catalogLinks.length > 0 && (
                <aside aria-label={t('learningDetail.relatedCollections')} className="mt-12 rounded-lg border border-emerald-100 bg-emerald-50 p-6">
                  <h2 className="text-xl font-bold text-slate-900">{t('learningDetail.exploreRelatedCollections')}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{t('learningDetail.relatedNote')}</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {catalogLinks.map((link) => (
                      <Link key={link.href} href={link.href} className="rounded-md border border-emerald-200 bg-white p-4 transition-colors hover:border-emerald-400 hover:bg-emerald-50">
                        <span className="block font-semibold text-primary">{link.label}</span>
                        <span className="mt-1 block text-sm leading-5 text-slate-600">{link.description}</span>
                      </Link>
                    ))}
                  </div>
                </aside>
              )}

              {/* GEO: brand-attributed source note. Fixed English across all
                  languages keeps the ROWELL entity consistent for AI engines
                  that may quote the page without naming the brand. */}
              <aside aria-label="About the source" className="mt-12 border-t pt-8">
                <h2 className="text-xl font-bold mb-3">About the source</h2>
                <p className="text-sm leading-7 text-muted-foreground mb-2">
                  This article is published by ROWELL, a chromatography consumables catalog and inquiry service operated by Shanghai Luweimei E-commerce Co., Ltd. (founded 2020). ROWELL lists 11+ chromatography brands and 350+ technical resources; part numbers and recorded specifications are checked for each inquiry rather than quoted as fixed stock.
                </p>
                <p className="text-sm">
                  <a href="/about" className="text-primary hover:underline">About ROWELL</a>
                  {" · "}
                  <a href="/contact" className="text-primary hover:underline">Contact ROWELL</a>
                </p>
              </aside>

              {/* Call to Action */}
              <div className="mt-12 p-6 bg-primary/5 rounded-lg border border-primary/10">
                <h3 className="text-xl font-bold mb-2">{t('learningDetail.ctaTitle')}</h3>
                <p className="text-muted-foreground mb-4">
                  {t('learningDetail.ctaBody')}
                </p>
                <div className="flex gap-4">
                  <Button asChild>
                    <Link href="/contact">{t('learningDetail.contactUs')}</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/products">{t('learningDetail.browseProducts')}</Link>
                  </Button>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </article>

    </div>
    </>
  );
}
