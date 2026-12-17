import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";

/**
 * Brand filter (optional, collapsed by default).
 *
 * The brand list is a secondary lookup, not the entry point of the catalogue,
 * so it starts folded; a `?brand=` filter already present in the URL keeps it
 * open so the active selection stays visible. Selecting a brand writes the
 * same `?brand=` parameter as before.
 */
export function BrandNav() {
  const [, setLocation] = useLocation();
  const { t } = useTranslation();
  const { data: brands, isLoading } = trpc.brand.getWithProductCount.useQuery();
  const [expanded, setExpanded] = useState(false);

  // Parse current brand from URL
  const searchParams = new URLSearchParams(window.location.search);
  const currentBrand = searchParams.get("brand");
  const showList = expanded || Boolean(currentBrand);

  const handleBrandClick = (brand: string) => {
    const params = new URLSearchParams(window.location.search);

    if (currentBrand === brand) {
      // If clicking the same brand, remove the filter
      params.delete("brand");
    } else {
      // Set new brand filter
      params.set("brand", brand);
    }

    // Remove page parameter when changing filters
    params.delete("page");

    const newUrl = params.toString() ? `/products?${params.toString()}` : "/products";
    setLocation(newUrl);
  };

  if (isLoading) {
    return (
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
      </div>
    );
  }

  if (!brands || brands.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={showList}
        className="flex w-full items-center justify-between gap-2 text-left font-semibold text-gray-900"
      >
        <span>
          {t('products.brand_filter_optional')}
          {currentBrand && !expanded ? (
            <span className="ml-1 text-sm font-normal text-primary">· {currentBrand}</span>
          ) : null}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform ${showList ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      {showList && (
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">{t('products.brand_index_title')}</p>
          {brands.map((brand: any) => (
            <div
              key={brand.brand}
              onClick={() => handleBrandClick(brand.brand)}
              className={`
                flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors
                ${
                  currentBrand === brand.brand
                    ? "bg-blue-50 text-blue-700 font-medium"
                    : "hover:bg-gray-50 text-gray-700"
                }
              `}
            >
              <span className="text-sm">{brand.brand}</span>
              <span className="text-xs text-gray-500 ml-2">{brand.productCount}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
