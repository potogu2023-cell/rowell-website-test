import { Link } from "wouter";
import { ArrowRight, BookOpen, Package } from "lucide-react";
import { useTranslation } from "react-i18next";
import { trpc } from "@/lib/trpc";
import { useArticleCopyMap } from "@/hooks/useArticleCopy";
import { resolveArticleCopy } from "@shared/articleI18n";

function productPath(slug: string): string {
  return `/products/${encodeURIComponent(slug)}`;
}

/**
 * Catalogue links under an article.
 *
 * The server writes the same block into the HTML so crawlers reach the category
 * and product pages without executing JavaScript; this component keeps the
 * interactive page from dropping those links after hydration.
 */
export function ArticleCatalogLinks({ slug }: { slug: string }) {
  const { t } = useTranslation();
  const { data } = trpc.internalLinks.article.useQuery({ slug }, { enabled: Boolean(slug) });

  if (!data || (data.categories.length === 0 && data.products.length === 0)) return null;

  return (
    <section aria-labelledby="related-catalog" className="mt-12 rounded-lg border border-slate-200 bg-slate-50 p-6">
      <div className="flex items-center gap-2">
        <Package className="h-5 w-5 text-primary" aria-hidden="true" />
        <h2 id="related-catalog" className="text-xl font-semibold text-slate-900">
          {t("internal_links.related_catalog", { defaultValue: "Related catalog" })}
        </h2>
      </div>

      {data.categories.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {data.categories.map((category) => (
            <li key={category.slug}>
              <Link href={category.href} className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
                {category.anchor}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      )}

      {data.products.length > 0 && (
        <>
          <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-500">
            {t("internal_links.representative_products", { defaultValue: "Representative products" })}
          </h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {data.products.map((product) => (
              <li key={product.slug} className="rounded-md border border-slate-200 bg-white p-3">
                <Link href={productPath(product.slug)} className="text-sm font-medium text-slate-900 hover:text-primary hover:underline">
                  {product.label}
                </Link>
                <p className="mt-1 text-xs text-slate-500">
                  {product.meta ? `${product.meta} · ` : ""}
                  {t("internal_links.part_number", { defaultValue: "Part" })} {product.partNumber}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}

      <p className="mt-5 text-xs leading-5 text-slate-500">
        {t("internal_links.disclaimer", {
          defaultValue:
            "Stationary-phase names describe a chemistry family, not a guarantee of interchangeability. Confirm the exact part number, dimensions and documented operating limits before substituting a column in a validated method.",
        })}
      </p>
    </section>
  );
}

/**
 * Product and reading lists under a category landing page.
 */
export function CategoryCatalogLinks({ slug, profileName }: { slug: string; profileName: string }) {
  const { t, i18n } = useTranslation();
  const copyMap = useArticleCopyMap(i18n.language);
  const { data } = trpc.internalLinks.category.useQuery({ slug }, { enabled: Boolean(slug) });

  if (!data || (data.products.length === 0 && data.articles.length === 0)) return null;

  return (
    <div className="space-y-12">
      {data.products.length > 0 && (
        <section aria-labelledby="category-products">
          <h2 id="category-products" className="text-2xl font-semibold text-slate-950">
            {t("internal_links.category_products", { defaultValue: "Products in this category" })}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {t("internal_links.category_products_note", {
              defaultValue: "Representative listings across brands. Confirm specifications against the exact part number before ordering or transferring a method.",
            })}
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.products.map((product) => (
              <li key={product.slug} className="rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-primary/40">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{product.brand}</p>
                <Link href={productPath(product.slug)} className="mt-1 block text-sm font-medium leading-6 text-slate-900 hover:text-primary hover:underline">
                  {product.label}
                </Link>
                <p className="mt-2 text-xs text-slate-500">
                  {product.meta ? `${product.meta} · ` : ""}
                  {t("internal_links.part_number", { defaultValue: "Part" })} {product.partNumber}
                </p>
              </li>
            ))}
          </ul>
          {data.catalogHref && (
            <Link href={data.catalogHref} className="mt-6 inline-flex items-center gap-2 font-medium text-primary hover:underline">
              {t("internal_links.browse_all", { name: profileName, defaultValue: "Browse all {{name}}" })}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </section>
      )}

      {data.articles.length > 0 && (
        <section aria-labelledby="category-reading">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 id="category-reading" className="text-2xl font-semibold text-slate-950">
              {data.articlesAreTopical
                ? t("internal_links.related_reading", { defaultValue: "Related reading" })
                : t("internal_links.latest_reading", { defaultValue: "Latest from the Learning Center" })}
            </h2>
          </div>
          <ul className="mt-5 space-y-3">
            {data.articles.map((article) => {
              const localised = resolveArticleCopy(copyMap, article.slug, i18n.language)?.title;
              return (
                <li key={article.slug}>
                  <Link href={article.href} className="text-base font-medium text-slate-900 hover:text-primary hover:underline">
                    {localised || article.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
