import { useState, useEffect, useMemo } from "react";
import { Link, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import EnhancedSearch from "@/components/EnhancedSearch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CategoryNav from "@/components/CategoryNav";
import { BrandNav } from "@/components/BrandNav";

import { ShoppingCart, ChevronLeft, ChevronRight, Filter, Bot, MessageCircle, Lightbulb, Download } from "lucide-react";
import { AdvancedFilters, AdvancedFiltersState } from "@/components/AdvancedFilters";
import { toast } from "sonner";
import { useTranslation } from 'react-i18next';
import { categoryName } from '@shared/categoryNames';
import { localiseProductName, productTypeList } from '@shared/productTypeNames';
import { phaseTypeList, phaseTypeName } from '@shared/phaseTypeNames';
import { productFamilyLabel, resolveProductFamily } from '@shared/productFamilyMapping';
import { USP_LANDING_CODES } from '@shared/uspLandingContent';
import { uspStandardName } from '@shared/uspStandardNames';
import { markdownPreview } from '@/lib/markdownText';
import { hasSpecSummary, isEnglishLanguage, specSummaryLine } from '@shared/productDescription';
import { CATEGORY_LANDING_PROFILES } from '@shared/categoryLandingContent';
import { SEOHead } from "@/components/SEOHead";

// The catalogue records "Other" for most rows in `category`, while `productType`
// still carries the real family. The display family and the matching category
// landing slug come from shared/productFamilyMapping.ts (display-only: filters
// keep submitting the recorded productType, unknown values fall back to it).

// Keep client navigation synchronized with the server-rendered SEO collection pages.
// Families flagged `promoted: false` have no active catalogue records; their pages
// still exist, but they are not advertised as shopping entry points here.
const CATEGORY_HUBS = Object.entries(CATEGORY_LANDING_PROFILES)
  .filter(([, profile]) => profile.promoted !== false)
  .map(([slug, profile]) => ({
    slug,
    label: profile.name,
    description: profile.eyebrow,
  }));

const ADVANCED_FILTER_URL_PARAMS: Record<keyof AdvancedFiltersState, string> = {
  particleSizeMin: 'particleSizeMin',
  particleSizeMax: 'particleSizeMax',
  poreSizeMin: 'poreSizeMin',
  poreSizeMax: 'poreSizeMax',
  columnLengthMin: 'columnLengthMin',
  columnLengthMax: 'columnLengthMax',
  innerDiameterMin: 'innerDiameterMin',
  innerDiameterMax: 'innerDiameterMax',
  phaseTypes: 'phaseTypes',
  productTypes: 'productTypes',
  phMin: 'phMin',
  phMax: 'phMax',
};

function readAdvancedFiltersFromParams(params: URLSearchParams): AdvancedFiltersState {
  const filters: AdvancedFiltersState = {};
  for (const [key, param] of Object.entries(ADVANCED_FILTER_URL_PARAMS) as Array<[keyof AdvancedFiltersState, string]>) {
    const value = params.get(param);
    if (!value) continue;
    if (key === 'phaseTypes' || key === 'productTypes') {
      const values = value.split(',').map((item) => item.trim()).filter(Boolean);
      if (values.length > 0) filters[key] = values as never;
      continue;
    }
    const numeric = Number(value);
    if (Number.isFinite(numeric) && numeric >= 0) {
      filters[key] = numeric as never;
    }
  }
  return filters;
}

function syncAdvancedFilterParams(params: URLSearchParams, filters: AdvancedFiltersState) {
  for (const [key, param] of Object.entries(ADVANCED_FILTER_URL_PARAMS) as Array<[keyof AdvancedFiltersState, string]>) {
    const value = filters[key];
    if (Array.isArray(value) ? value.length > 0 : value !== undefined) {
      params.set(param, Array.isArray(value) ? value.join(',') : String(value));
    } else {
      params.delete(param);
    }
  }
}

export default function Products() {
  const { t, i18n } = useTranslation();
  const [location, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState<AdvancedFiltersState>({});
  const [selectedUSP, setSelectedUSP] = useState<string | null>(null);
  const [showBrandRow, setShowBrandRow] = useState(false);
  const pageSize = 24;


  // Get all categories
  const { data: categoriesData } = trpc.category.getWithProductCount.useQuery();
  const categories = categoriesData || [];
  // The label follows the row, not a name captured when the filter was clicked:
  // a category renamed in the catalogue should show its new name immediately.
  const selectedCategory = categories.find((category: any) => category.id === selectedCategoryId) || null;

  // Read category, brand, and page from URL parameters on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    
    // Read page parameter
    const pageParam = params.get('page');
    if (pageParam) {
      const pageNum = parseInt(pageParam, 10);
      if (!isNaN(pageNum) && pageNum > 0) {
        setCurrentPage(pageNum);
      }
    }
    
    // Read category parameter
    const categoryParam = params.get('category');
    if (categoryParam && categories.length > 0) {
      // Try to parse as number first (for backward compatibility)
      const categoryId = parseInt(categoryParam, 10);
      if (!isNaN(categoryId)) {
        setSelectedCategoryId(categoryId);
        const category = categories.find((c: any) => c.id === categoryId);
        if (category) {
        }
      } else {
        // Try to find by slug
        const category = categories.find((c: any) => c.slug === categoryParam);
        if (category) {
          setSelectedCategoryId(category.id);
        }
      }
    }
    
    // Read brand parameter
    const brandParam = params.get('brand');
    if (brandParam) {
      setSelectedBrand(brandParam);
    }

    // Read a collection-page search parameter so catalog links such as
    // /products?search=HILIC return the corresponding active products.
    const searchParam = params.get('search');
    if (searchParam) {
      setSearchTerm(searchParam);
      setDebouncedSearchTerm(searchParam);
    }
    
    // Read USP parameter
    const uspParam = params.get('usp');
    if (uspParam) {
      setSelectedUSP(uspParam);
    }
    setAdvancedFilters(readAdvancedFiltersFromParams(params));
  }, [categories]);

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500); // 500ms debounce delay

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Listen to URL changes and update filters
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    
    // Update page from URL
    const pageParam = params.get('page');
    if (pageParam) {
      const pageNum = parseInt(pageParam, 10);
      if (!isNaN(pageNum) && pageNum > 0) {
        setCurrentPage(pageNum);
      }
    }
    
    // Update brand from URL
    const brandParam = params.get('brand');
    setSelectedBrand(brandParam);

    // Keep catalog search state aligned with collection-page links.
    const searchParam = params.get('search') || "";
    setSearchTerm(searchParam);
    setDebouncedSearchTerm(searchParam);
    
    // Update USP and advanced filters from URL
    const uspParam = params.get('usp');
    setSelectedUSP(uspParam);
    setAdvancedFilters(readAdvancedFiltersFromParams(params));
    
    // Update category from URL
    const categoryParam = params.get('category');
    if (categoryParam && categories.length > 0) {
      const categoryId = parseInt(categoryParam, 10);
      if (!isNaN(categoryId)) {
        setSelectedCategoryId(categoryId);
        const category = categories.find((c: any) => c.id === categoryId);
        if (category) {
        }
      } else {
        const category = categories.find((c: any) => c.slug === categoryParam);
        if (category) {
          setSelectedCategoryId(category.id);
        }
      }
    } else if (!categoryParam) {
      // Clear category selection if no category in URL
      setSelectedCategoryId(null);
    }
  }, [location, categories]);

  // Use useMemo to ensure queryParams is recalculated when dependencies change
  const queryParams = useMemo(() => ({
    categoryId: selectedCategoryId || undefined,
    brand: selectedBrand || undefined,
    search: debouncedSearchTerm || undefined,
    usp: selectedUSP || undefined,
    ...advancedFilters,
    page: currentPage,
    pageSize,
  }), [selectedCategoryId, selectedBrand, debouncedSearchTerm, selectedUSP, advancedFilters, currentPage, pageSize]);
  
  console.log('[Products] Query params:', queryParams);
  
  const { data, isLoading, isFetching } = trpc.products.list.useQuery(queryParams);
  
  // Get all brands for the current category (or all brands if no category selected)
  const { data: brandStats } = trpc.products.getBrandStats.useQuery({
    categoryId: selectedCategoryId || undefined,
  }) as { data: Record<string, number> | undefined };
  const { data: filterOptions } = trpc.products.getFilterOptions.useQuery({
    categoryId: selectedCategoryId || undefined,
  });

  const handleContactWhatsApp = (productId: string) => {
    const message = encodeURIComponent(`Hi, I'm interested in product: ${productId}`);
    window.open(`https://wa.me/8613816548816?text=${message}`, '_blank');
  };

  // Reset to page 1 when category changes
  const handleCategorySelect = (categoryId: number | null) => {
    setSelectedCategoryId(categoryId);
    setCurrentPage(1);
    
    // Update URL parameter
    const params = new URLSearchParams(window.location.search);
    params.set('page', '1');
    // Write the slug when the row is known: it is the readable form that the
    // category pages and shared links already use. The numeric id stays
    // supported on read for older links.
    if (categoryId) {
      const slug = categories.find((category: any) => category.id === categoryId)?.slug;
      params.set('category', slug || categoryId.toString());
    } else {
      params.delete('category');
    }
    window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
  };

  const handleAdvancedFiltersChange = (filters: AdvancedFiltersState) => {
    setAdvancedFilters(filters);
    setCurrentPage(1);
    const params = new URLSearchParams(window.location.search);
    syncAdvancedFilterParams(params, filters);
    params.set('page', '1');
    window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
  };

  const handleSearchCommit = (term: string) => {
    const normalized = term.trim();
    setSearchTerm(normalized);
    setDebouncedSearchTerm(normalized);
    setCurrentPage(1);
    const params = new URLSearchParams(window.location.search);
    if (normalized) {
      params.set('search', normalized);
    } else {
      params.delete('search');
    }
    params.set('page', '1');
    window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
  };

  // USP filter reuses the existing `usp` query parameter and products.list
  // input; only the URL and the selected state change, never the API.
  const handleUspSelect = (code: string | null) => {
    const next = code ? code.trim().toUpperCase() : null;
    setSelectedUSP(next);
    setCurrentPage(1);
    const params = new URLSearchParams(window.location.search);
    if (next) {
      params.set('usp', next);
    } else {
      params.delete('usp');
    }
    params.set('page', '1');
    window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
  };

  const handleClearFilters = () => {
    setAdvancedFilters({});
    setSelectedBrand(null);
    setSelectedUSP(null);
    setSelectedCategoryId(null);
    setSearchTerm("");
    setDebouncedSearchTerm("");
    setCurrentPage(1);
    const params = new URLSearchParams(window.location.search);
    syncAdvancedFilterParams(params, {});
    params.delete('brand');
    params.delete('search');
    params.delete('usp');
    params.delete('category');
    params.set('page', '1');
    window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
  };

  const hasActiveFilters = Object.keys(advancedFilters).length > 0 || selectedBrand || selectedUSP || selectedCategoryId !== null || searchTerm;

  // Only show full-page loading on initial load
  if (isLoading && !data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">{t('products.loading')}</p>
        </div>
      </div>
    );
  }

  const products = data?.products || [];
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 0;

  // Use products from backend API directly (filtering is done on server-side)
  const filteredProducts = products;

  // Get unique brands from brand stats API (all brands, not just current page)
  const brands = brandStats ? Object.keys(brandStats).sort() : [];

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    
    // Update URL parameter
    const params = new URLSearchParams(window.location.search);
    params.set('page', newPage.toString());
    window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        path="/products"
        keywords="online chromatography product catalogue, HPLC consumables, GC consumables, SPE consumables, product part number search"
        url="/products"
      />
      {/* Header */}
      <div className="bg-gradient-to-b from-blue-50 to-white py-12">
        <div className="container">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{t('products.selection_eyebrow')}</p>
              <h1 className="text-4xl font-bold mb-4">{t('products.selection_title')}</h1>
              <p className="text-lg text-muted-foreground">
                {t('products.selection_subtitle')}
              </p>
            </div>
            <Link href="/catalogues" className="inline-flex shrink-0 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition-colors hover:border-primary hover:text-primary">
              <Download className="h-4 w-4" />
              {t('products.download_catalogues')}
            </Link>
          </div>
        </div>
      </div>

      <section className="container mx-auto px-4 pt-8" aria-label={t('products.hub_aria')}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_HUBS.map((hub) => {
            // The landing pages behind these cards are still English-only, and the
            // profile copy is the English source. Falling back to it keeps a missing
            // translation on English prose instead of rendering a raw i18n key.
            const hubName = t(`categoryHubs.${hub.slug}.name`, { defaultValue: hub.label });
            const hubEyebrow = t(`categoryHubs.${hub.slug}.eyebrow`, { defaultValue: hub.description });
            return (
              <Link key={hub.slug} href={`/categories/${hub.slug}`} className="rounded-lg border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md">
                <span className="block font-semibold text-slate-900">{hubName}</span>
                <span className="mt-1 block text-sm text-slate-600">{hubEyebrow}</span>
                <span className="mt-3 block text-sm font-medium text-primary">
                  {t('products.hub_cta')}{' '}
                  {/* The arrow points into the text in Arabic unless it is flipped. */}
                  <span aria-hidden="true" className="inline-block rtl:rotate-180">
                    →
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <CategoryNav 
              onCategorySelect={handleCategorySelect}
              selectedCategoryId={selectedCategoryId}
            />
            
            <div className="border-t pt-6">
              <BrandNav />
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search and Filters */}
            <div className="mb-6">
              <div className="flex gap-2 mb-4">
                <EnhancedSearch
                  value={searchTerm}
                  onChange={setSearchTerm}
                  onSearchCommit={handleSearchCommit}
                  placeholder={t('products.search_placeholder_v2')}
                />
                <Button
                  onClick={() => setShowAdvancedFilters(true)}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <Filter className="w-4 h-4" />
                  {t('products.advanced_filters')}
                </Button>
                {hasActiveFilters && (
                  <Button
                    onClick={handleClearFilters}
                    variant="ghost"
                  >
                    {t('products.clear_filters')}
                  </Button>
                )}
              </div>


              {/* USP classification filter: writes the existing ?usp= parameter */}
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <label htmlFor="usp-filter" className="text-sm font-medium text-slate-800">
                  {t('products.usp_filter_label')}
                </label>
                <select
                  id="usp-filter"
                  value={(selectedUSP || "").toUpperCase()}
                  onChange={(e) => handleUspSelect(e.target.value || null)}
                  className="h-9 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-800 shadow-sm focus:border-primary focus:outline-none"
                >
                  <option value="">{t('products.usp_all')}</option>
                  {USP_LANDING_CODES.map((code) => (
                    <option key={code} value={code.toUpperCase()}>
                      {`${code.toUpperCase()} — ${uspStandardName(code, i18n.language, code.toUpperCase())}`}
                    </option>
                  ))}
                </select>
                {selectedUSP && (
                  <Link href="/usp-standards" className="text-sm font-medium text-primary underline">
                    {selectedUSP.toUpperCase()}
                  </Link>
                )}
              </div>

              {/* Active Filters Display */}
              {hasActiveFilters && (
                <div className="mb-4 p-3 bg-blue-50 rounded-md">
                  <p className="text-sm font-medium text-blue-900 mb-2">{t('products.current_filters')}</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedBrand && (
                      <Badge variant="secondary">{t('products.brand')}: {selectedBrand}</Badge>
                    )}
                    {selectedUSP && (
                      <Badge 
                        variant="secondary" 
                        className="cursor-pointer hover:bg-secondary/80"
                        onClick={() => {
                          setSelectedUSP(null);
                          setCurrentPage(1);
                          const params = new URLSearchParams(window.location.search);
                          params.delete('usp');
                          window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
                        }}
                      >
                        USP: {selectedUSP}
                        <span className="ml-1">×</span>
                      </Badge>
                    )}
                    {advancedFilters.particleSizeMin && (
                      <Badge variant="secondary">{t('products.particle_size_min')} {advancedFilters.particleSizeMin} µm</Badge>
                    )}
                    {advancedFilters.particleSizeMax && (
                      <Badge variant="secondary">{t('products.particle_size_max')} {advancedFilters.particleSizeMax} µm</Badge>
                    )}
                    {advancedFilters.poreSizeMin && (
                      <Badge variant="secondary">{t('products.pore_size_min')} {advancedFilters.poreSizeMin} Å</Badge>
                    )}
                    {advancedFilters.poreSizeMax && (
                      <Badge variant="secondary">{t('products.pore_size_max')} {advancedFilters.poreSizeMax} Å</Badge>
                    )}
                    {advancedFilters.columnLengthMin && (
                      <Badge variant="secondary">{t('products.column_length_min')} {advancedFilters.columnLengthMin} mm</Badge>
                    )}
                    {advancedFilters.columnLengthMax && (
                      <Badge variant="secondary">{t('products.column_length_max')} {advancedFilters.columnLengthMax} mm</Badge>
                    )}
                    {advancedFilters.innerDiameterMin && (
                      <Badge variant="secondary">{t('products.inner_diameter_min')} {advancedFilters.innerDiameterMin} mm</Badge>
                    )}
                    {advancedFilters.innerDiameterMax && (
                      <Badge variant="secondary">{t('products.inner_diameter_max')} {advancedFilters.innerDiameterMax} mm</Badge>
                    )}
                    {advancedFilters.productTypes && advancedFilters.productTypes.length > 0 && (
                      <Badge variant="secondary">{t('products.product_type_label')}: {productTypeList(advancedFilters.productTypes, i18n.language)}</Badge>
                    )}
                    {advancedFilters.phaseTypes && advancedFilters.phaseTypes.length > 0 && (
                      <Badge variant="secondary">{t('products.phase_types')}: {phaseTypeList(advancedFilters.phaseTypes, i18n.language)}</Badge>
                    )}
                    {advancedFilters.phMin && (
                      <Badge variant="secondary">pH ≥ {advancedFilters.phMin}</Badge>
                    )}
                    {advancedFilters.phMax && (
                      <Badge variant="secondary">pH ≤ {advancedFilters.phMax}</Badge>
                    )}
                  </div>
                </div>
              )}

              {/* Brand filter is optional and collapsed by default; an active
                  ?brand= keeps the row visible so the selection can be cleared. */}
              {brands.length > 0 && (
                <div className="mb-2">
                  <button
                    type="button"
                    onClick={() => setShowBrandRow((value) => !value)}
                    aria-expanded={showBrandRow || Boolean(selectedBrand)}
                    className="text-sm font-medium text-slate-700 underline decoration-dotted underline-offset-4 hover:text-primary"
                  >
                    {t('products.brand_filter_optional')}
                    {selectedBrand ? ` · ${selectedBrand}` : ""}
                  </button>
                  {(showBrandRow || Boolean(selectedBrand)) && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {brands.map((brand) => (
                        <Button
                          key={brand}
                          variant={selectedBrand === brand ? "default" : "outline"}
                          size="sm"
                          onClick={() => {
                            const nextBrand = selectedBrand === brand ? null : brand;
                            setSelectedBrand(nextBrand);
                            setSearchTerm("");
                            setDebouncedSearchTerm("");
                            setCurrentPage(1);
                            const params = new URLSearchParams(window.location.search);
                            if (nextBrand) {
                              params.set('brand', nextBrand);
                            } else {
                              params.delete('brand');
                            }
                            params.delete('search');
                            params.set('page', '1');
                            window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
                          }}
                        >
                          {brand} ({brandStats?.[brand] || 0})
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Results Count */}
            <div className="mb-4 text-sm text-muted-foreground">
              {t('products.results_line', { shown: filteredProducts.length, total })}
              {selectedCategory &&
                ` ${t('products.in_category', { category: categoryName(selectedCategory.slug, i18n.language, selectedCategory) })}`}
            </div>

            {/* Product Grid / No-results recovery */}
            {!isFetching && total === 0 ? (
              <Card className="mb-8 border-dashed bg-slate-50">
                <CardContent className="py-12 text-center">
                  <h2 className="text-xl font-semibold text-slate-900">{t('products.no_results_title')}</h2>
                  <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
                    {t('products.no_results_body')}
                  </p>
                  <Button className="mt-5" variant="outline" onClick={handleClearFilters}>
                    {t('products.clear_all_filters')}
                  </Button>
                </CardContent>
              </Card>
            ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
              {filteredProducts.map((product) => {
                const family = resolveProductFamily({
                  productType: product.productType,
                  phaseType: product.phaseType,
                });
                const familyLabel = productFamilyLabel(
                  { productType: product.productType, phaseType: product.phaseType },
                  i18n.language,
                );
                const phaseLabel = product.phaseType
                  ? (phaseTypeName(product.phaseType, i18n.language) || product.phaseType)
                  : "";
                const dimensions = [product.columnLength, product.innerDiameter].filter(Boolean).join(" × ");
                const phRange =
                  product.phMin != null && product.phMax != null
                    ? `${product.phMin}–${product.phMax}`
                    : product.phMin != null
                      ? `≥ ${product.phMin}`
                      : product.phMax != null
                        ? `≤ ${product.phMax}`
                        : "";
                return (
                <Card 
                  key={product.id} 
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setLocation(`/products/${product.slug}`)}
                >
                  {/* Product Image */}
                  <div className="aspect-square w-full overflow-hidden bg-gray-50">
                    <img 
                      src={product.imageUrl || "/images/hplc-column-placeholder.png"}
                      alt={`${product.name} ${product.partNumber} | ROWELL`}
                      className="w-full h-full object-contain p-4"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = "/images/hplc-column-placeholder.png";
                      }}
                    />
                  </div>
                  <CardHeader className="pb-3">
                    {/* Decision order: part number / model first, then the name. */}
                    <div className="flex justify-between items-start gap-3 mb-1">
                      <div className="min-w-0">
                        <CardTitle className="text-lg font-mono break-words">{product.productId}</CardTitle>
                        <p className="text-sm text-muted-foreground break-all">{product.partNumber}</p>
                      </div>
                      {/* The catalogue stores a status flag, not a label, so it is
                          translated here and falls back to the raw value for any
                          status this build does not know yet. */}
                      <Badge variant="outline" className="shrink-0">
                        {t(`productStatus.${product.status}`, { defaultValue: product.status })}
                      </Badge>
                    </div>
                    <h3 className="font-semibold mt-2 line-clamp-2">{localiseProductName(product.name, i18n.language)}</h3>
                  </CardHeader>
                  <CardContent>
                    {/* Display family (Other rows are mapped by productType/phaseType
                        in shared/productFamilyMapping.ts); unknown types stay raw. */}
                    <div className="mb-3 text-sm">
                      <span className="text-muted-foreground">{t('products.family_label')}: </span>
                      <span className="font-medium">{familyLabel || t('products.card_category_fallback')}</span>
                      {family.matched && family.rawType && (
                        <details
                          className="mt-1 text-xs text-muted-foreground"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <summary className="cursor-pointer">{t('products.type_label')}</summary>
                          <span>{family.rawType}</span>
                        </details>
                      )}
                    </div>

                    {/* Key selection parameters recorded for the SKU. */}
                    <div className="space-y-1.5 mb-4 text-sm">
                      {phaseLabel && (
                        <div className="flex justify-between gap-4">
                          <span className="text-muted-foreground">{t('products.phase_type')}:</span>
                          <span className="font-medium text-right">{phaseLabel}</span>
                        </div>
                      )}
                      {product.particleSize && (
                        <div className="flex justify-between gap-4">
                          <span className="text-muted-foreground">{t('products.particle_size')}:</span>
                          <span className="font-medium text-right">{product.particleSize}</span>
                        </div>
                      )}
                      {product.poreSize && (
                        <div className="flex justify-between gap-4">
                          <span className="text-muted-foreground">{t('products.pore_size')}:</span>
                          <span className="font-medium text-right">{product.poreSize}</span>
                        </div>
                      )}
                      {dimensions && (
                        <div className="flex justify-between gap-4">
                          <span className="text-muted-foreground">{t('products.dimensions')}:</span>
                          <span className="font-medium text-right">{dimensions}</span>
                        </div>
                      )}
                      {phRange && (
                        <div className="flex justify-between gap-4">
                          <span className="text-muted-foreground">{t('products.ph_range')}:</span>
                          <span className="font-medium text-right">{phRange}</span>
                        </div>
                      )}
                    </div>

                    {/* The catalogue copy is English-only prose. A non-English
                        card shows the structured specification instead, so the
                        list never mixes an English paragraph into a translated
                        page; the English page keeps its original preview. */}
                    {isEnglishLanguage(i18n.language)
                      ? product.detailedDescription && (
                          <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                            {markdownPreview(product.detailedDescription)}
                          </p>
                        )
                      : hasSpecSummary(product) && (
                          <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                            {specSummaryLine(product, i18n.language)}
                          </p>
                        )}

                    {/* Brand is a plain-text reference, not a visual badge. */}
                    <p className="mb-4 text-xs text-muted-foreground">
                      {t('products.brand_reference')}: {product.brand}
                    </p>

                    <Button 
                      className="w-full bg-green-600 hover:bg-green-700"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent card click
                        handleContactWhatsApp(product.productId);
                      }}
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      {t('products.contact_whatsapp')}
                    </Button>
                  </CardContent>
                </Card>
                );
              })}
            </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                  {t('products.previous')}
                </Button>
                
                <div className="flex gap-1">
                  {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 7) {
                      pageNum = i + 1;
                    } else if (currentPage <= 4) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 3) {
                      pageNum = totalPages - 6 + i;
                    } else {
                      pageNum = currentPage - 3 + i;
                    }
                    
                    return (
                      <Button
                        key={pageNum}
                        variant={currentPage === pageNum ? "default" : "outline"}
                        size="sm"
                        onClick={() => handlePageChange(pageNum)}
                      >
                        {pageNum}
                      </Button>
                    );
                  })}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  {t('products.next')}
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Advanced Filters Modal */}
      {showAdvancedFilters && (
        <AdvancedFilters
          initialFilters={advancedFilters}
          productTypeOptions={filterOptions?.productTypes}
          phaseTypeOptions={filterOptions?.phaseTypes}
          onFiltersChange={handleAdvancedFiltersChange}
          onClose={() => setShowAdvancedFilters(false)}
        />
      )}
    </div>
  );
}
