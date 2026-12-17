import { useState } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Calendar, Eye } from "lucide-react";
import { useTranslation } from "react-i18next";
import { resourcesPageCopy } from "@shared/resourcesPageCopy";
import { articleCategoryName } from "@shared/articleCategoryNames";
import { SEOHead } from "@/components/SEOHead";
import { useArticleCopyMap } from "@/hooks/useArticleCopy";
import { articleSummary } from "@shared/articleI18n";

export default function Resources() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  // The page furniture follows the site language even though the article query
  // intentionally returns every recorded language.
  const { t, i18n } = useTranslation();
  const articleMap = useArticleCopyMap(i18n.language);
  const copy = resourcesPageCopy(i18n.language);

  const { data, isLoading } = trpc.resources.list.useQuery({
    page,
    pageSize: 12,
    search: search || undefined,
    category: selectedCategory,
    // Remove language filter to show all languages (en, ru, es, etc.)
    // language: currentLanguage,
  });

  const { data: categories } = trpc.resources.listCategories.useQuery();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead path="/resources" url="/resources" />
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {copy.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              {copy.subtitle}
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex gap-2 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={copy.searchPlaceholder}
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button type="submit">{copy.search}</Button>
            </form>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Role note + cross-link to Learning Center */}
          <div className="mb-6 flex flex-col gap-2 rounded-lg border bg-slate-50 p-4 text-sm text-slate-700 sm:flex-row sm:items-center sm:justify-between">
            <span>{t('resources.crosslink_learning')}</span>
            <Link href="/learning" className="font-medium text-primary underline">
              {t('resources.crosslink_learning_cta')}
            </Link>
          </div>

          {/* Categories Filter */}
          {categories && categories.length > 0 && (
            <div className="mb-8 flex flex-wrap gap-2">
              <span className="text-sm font-medium text-muted-foreground">{copy.categories}</span>
              <Badge
                variant={selectedCategory === undefined ? "secondary" : "outline"}
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => { setSelectedCategory(undefined); setPage(1); }}
              >
                {copy.all}
              </Badge>
              {categories.filter((category): category is string => typeof category === "string" && category.length > 0).map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "secondary" : "outline"}
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                  onClick={() => { setSelectedCategory(category); setPage(1); }}
                >
                  {articleCategoryName(category, i18n.language)}
                </Badge>
              ))}
            </div>
          )}

          {/* Articles Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-48 w-full mb-4" />
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-full" />
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : data && data.items.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.items.map((article) => (
                  <Link key={article.id} href={`/resources/${article.slug}`} className="block h-full">
                    <Card className="h-full transition-shadow hover:shadow-lg">
                      <CardHeader>
                        <CardTitle className="line-clamp-2">{articleMap?.[article.slug]?.title || article.title}</CardTitle>
                        {articleSummary(articleMap?.[article.slug], article.excerpt) && (
                          <CardDescription className="line-clamp-3">
                            {articleSummary(articleMap?.[article.slug], article.excerpt)}
                          </CardDescription>
                        )}
                      </CardHeader>
                      <CardFooter className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-4">
                          {article.publishedAt && (
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            <span>{article.views ?? 0}</span>
                          </div>
                        </div>
                      </CardFooter>
                    </Card>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {Math.ceil(data.total / data.pageSize) > 1 && (
                <div className="mt-12 flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                  >
                    {copy.previous}
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    {copy.pageInfo.replace("{{page}}", String(page)).replace("{{total}}", String(Math.ceil(data.total / data.pageSize)))}
                  </span>
                  <Button
                    variant="outline"
                    onClick={() => setPage(p => Math.min(Math.ceil(data.total / data.pageSize), p + 1))}
                    disabled={page === Math.ceil(data.total / data.pageSize)}
                  >
                    {copy.next}
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                {search ? copy.noResults.replace("{{query}}", search) : copy.empty}
              </p>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
