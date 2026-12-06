import { Link, useParams, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Download, ExternalLink, FileText } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import CustomerMessageForm from "@/components/CustomerMessageForm";
import RelatedProducts from "@/components/RelatedProducts";
import ProductInquiryButton from "@/components/ProductInquiryButton";
import ProductMessageButton from "@/components/ProductMessageButton";
import { MarkdownContent } from "@/components/MarkdownContent";
import { SEOHead } from "@/components/SEOHead";
import { USP_LANDING_PROFILES } from "@shared/uspLandingContent";
import { getMatrixSeriesForProduct, slugifyMatrixSeries } from "@shared/speMatrixData";
import { getCatalogueForProduct } from "@/lib/catalogueDownloads";
import { localiseProductName } from "@shared/productTypeNames";
import { phaseTypeName } from "@shared/phaseTypeNames";
import { isEnglishLanguage } from "@shared/productDescription";

function withParticleUnit(value: string) {
  const normalized = value.trim();
  return /(?:µm|um)$/i.test(normalized)
    ? normalized.replace(/um$/i, "µm")
    : `${normalized} µm`;
}

function withPoreUnit(value: string) {
  const normalized = value.trim();
  // Some verified source records express pore size as a compound value such as
  // "13nm (130Å)". Keep an existing angstrom unit intact rather than appending
  // a duplicate unit after the closing parenthesis.
  if (normalized.includes('Å')) return normalized;
  return /\d\s*A$/i.test(normalized)
    ? normalized.replace(/\s*A$/i, ' Å')
    : `${normalized} Å`;
}

function hasCatalogValue(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const normalized = value.trim();
  return normalized.length > 0 && !/^(?:n\/?a|n\/|not available|none|null|-)$/i.test(normalized);
}

export default function ProductDetail() {
  const { t, i18n } = useTranslation();
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const slug = params.id || "";

  const { data: product, isLoading } = trpc.products.getBySlug.useQuery(slug, {
    enabled: slug.length > 0,
  });
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);

  useEffect(() => {
    setFailedImageUrl(null);
  }, [product?.imageUrl]);

  // The server emits a factual, visible summary before JavaScript loads so
  // crawlers and no-JS clients do not receive an empty product shell. Remove
  // that sibling fallback only after the active React detail page has data.
  useEffect(() => {
    if (product?.status === "active") {
      document.getElementById("seo-product-fallback")?.remove();
    }
  }, [product?.id, product?.status]);

  // NOTE: Product Schema (JSON-LD) is injected server-side via seo-meta-injection.ts
  // and vite.ts for SSR/pre-rendering. Client-side injection was removed to prevent
  // duplicate structured data (which caused 3x Product schemas on the same page).

  const handleAddToInquiry = () => {
    // Scroll to the message form at the bottom of the page
    const messageForm = document.getElementById('product-message-form');
    if (messageForm) {
      messageForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
      toast.success(t('productDetail.scroll_to_inquiry'));
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">{t('productDetail.loading')}</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">{t('productDetail.not_found')}</h2>
          <p className="text-muted-foreground mb-6">{t('productDetail.not_found_message')}</p>
          <Button onClick={() => setLocation("/products")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('productDetail.back_to_products')}
          </Button>
        </div>
      </div>
    );
  }

  if (product.status !== 'active') {
    return (
      <main id="main-content" className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-xl text-center">
          <h1 className="text-2xl font-bold mb-4 text-slate-950">{t('productDetail.gone_title')}</h1>
          <p className="text-muted-foreground mb-6">
            {t('productDetail.gone_body')}
          </p>
          <Button onClick={() => setLocation('/products')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('productDetail.back_to_products')}
          </Button>
        </div>
      </main>
    );
  }

  const isCartridgeVolume = hasCatalogValue(product.columnLength)
    && /\b(?:spe|cartridge)\b/i.test(`${product.productType || ""} ${product.category || ""} ${product.name || ""}`)
    && /^\d+(?:\.\d+)?\s*mL$/i.test(product.columnLength.trim());
  const isGcCapillary = hasCatalogValue(product.columnLength)
    && /^G\d+$/i.test(String(product.usp || '').trim())
    && /^\d+(?:\.\d+)?\s*m$/i.test(product.columnLength.trim());
  const isGcLiner = hasCatalogValue(product.columnLength)
    && /\b(?:gc\s*)?liner\b/i.test(`${product.productType || ''} ${product.category || ''} ${product.name || ''}`)
    && /^\d+(?:\.\d+)?\s*mm$/i.test(product.columnLength.trim());
  const publishedUspCodes = hasCatalogValue(product.usp)
    ? product.usp.split(',').map((code) => code.trim().toLowerCase()).filter((code) => Boolean(USP_LANDING_PROFILES[code]))
    : [];
  const displayPoreSize = product.poreSize;
  const displayPhRange = product.phRange;
  const displayUspCode = hasCatalogValue(product.uspCode) ? product.uspCode : product.usp;
  const productContext = `${product.name || ''} ${product.phaseType || ''} ${product.productType || ''}`;
  const catalogContextLinks: Array<{ href: string; label: string; description: string }> = [];
  if (product.productType === 'HPLC Column' && /\bc18\b/i.test(productContext)) {
    catalogContextLinks.push({
      href: '/categories/c18-columns',
      label: t('productDetail.c18_label'),
      description: t('productDetail.c18_body'),
    });
  }
  if (product.productType === 'GC Column') {
    catalogContextLinks.push({
      href: '/categories/gc-columns',
      label: t('productDetail.gc_label'),
      description: t('productDetail.gc_body'),
    });
  }
  const matrixSeries = getMatrixSeriesForProduct({
    slug: product.slug,
    brand: product.brand,
    partNumber: product.partNumber,
  });
  const relatedCatalogue = getCatalogueForProduct(product);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dynamic SEO Meta Tags */}
      <SEOHead
        title={product.metaTitle || `${product.brand} ${product.name} ${product.partNumber}`}
        description={product.metaDescription || `${product.brand} ${product.name} (${product.partNumber}). Review catalog specifications and submit an inquiry to confirm product details for your application.`}
        url={`/products/${product.slug || product.productId}`}
      />
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb — mirrors the BreadcrumbList the server emits for this URL */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-primary hover:underline">{t('nav.home', 'Home')}</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/products" className="hover:text-primary hover:underline">{t('nav.products', 'Products')}</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="max-w-[22rem] truncate text-foreground">
              {localiseProductName(product.name, i18n.language) || product.partNumber}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Product Info */}
          <div className="lg:col-span-2">
            <Card>
              {/* Product Image */}
              <div className="flex min-h-[320px] w-full items-center justify-center overflow-hidden bg-gray-50 sm:min-h-[400px]">
                {product.imageUrl && product.imageUrl !== failedImageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={`${product.brand} ${product.name} (${product.partNumber}) product image`}
                    className="block object-contain p-8"
                    style={{ height: 'auto', maxHeight: '400px', maxWidth: '100%', width: 'auto' }}
                    decoding="async"
                    loading="eager"
                    fetchPriority="high"
                    onError={() => setFailedImageUrl(product.imageUrl)}
                  />
                ) : (
                  <p className="max-w-md px-6 text-center text-sm text-muted-foreground" role="status">
                    {t('productDetail.image_pending')}
                  </p>
                )}
              </div>
              <CardHeader>
                <div className="flex justify-between items-start gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-muted-foreground">{t('productDetail.part_number_line')}: {product.partNumber}</p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">{localiseProductName(product.name, i18n.language) || product.productId}</h1>
                    <p className="mt-2 text-sm text-muted-foreground">{t('productDetail.catalog_id_line')}: {product.productId}</p>
                  </div>
                  <Badge className="shrink-0 text-base px-3 py-1.5">{product.brand}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                  {t('productDetail.review_notice')}
                </div>
                {relatedCatalogue && (
                  <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex min-w-0 gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                          <FileText className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">{t('productDetail.catalogue_label')}</p>
                          <h2 className="mt-1 font-semibold leading-6 text-emerald-950">{relatedCatalogue.title}</h2>
                          <p className="mt-1 text-sm text-emerald-900">{t('productDetail.catalogue_meta', { pages: relatedCatalogue.pages, size: relatedCatalogue.sizeLabel })}</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-xs font-medium text-emerald-800">ROWELL v2.0</span>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-emerald-900">{t('productDetail.catalogue_body')}</p>
                    <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                      <a href={relatedCatalogue.url} target="_blank" rel="noopener noreferrer" download className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2">
                        <Download className="h-4 w-4" aria-hidden="true" />
                        {t('productDetail.catalogue_download')}
                      </a>
                      <Link href={`/catalogues#catalogue-${relatedCatalogue.id}`} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-emerald-300 bg-white px-4 py-2 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2">
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        {t('productDetail.catalogue_details')}
                      </Link>
                    </div>
                  </div>
                )}

                {/* Product Description - recorded as an English sentence, so it
                    is shown as recorded only on the English page. Elsewhere the
                    specification table below carries the same information in
                    the reader's language. */}
                {isEnglishLanguage(i18n.language) && (
                  <div className="mb-6">
                    <h2 className="text-lg font-semibold mb-2">{t('productDetail.product_description')}</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {product.description || t('productDetail.no_description')}
                    </p>
                  </div>
                )}

                {/* Detailed Description - English manufacturer prose on every
                    row. On a translated page it is kept verbatim but folded
                    behind an explicit disclosure, so the page reads in its own
                    language by default without hiding the source copy. */}
                {product.detailedDescription && (
                  <div className="mb-6">
                    <h2 className="text-lg font-semibold mb-2">{t('productDetail.detailed_overview')}</h2>
                    {isEnglishLanguage(i18n.language) ? (
                      <MarkdownContent value={product.detailedDescription} />
                    ) : (
                      <details className="group rounded-md border border-slate-200 bg-slate-50">
                        <summary className="cursor-pointer px-4 py-3 text-sm font-medium text-slate-700 group-open:rounded-b-none">
                          {t('productDetail.manufacturer_description')}
                        </summary>
                        <div className="border-t border-slate-200 bg-white px-4 py-3">
                          <MarkdownContent value={product.detailedDescription} />
                        </div>
                      </details>
                    )}
                  </div>
                )}

                {/* Technical Specifications */}
                <div>
                  <h2 className="text-lg font-semibold mb-4">{t('productDetail.technical_specs')}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {hasCatalogValue(product.manufacturerPartNumber) && (
                      <div className="flex justify-between gap-4 p-3 bg-gray-50 rounded">
                        <span className="text-muted-foreground">{t('productDetail.manufacturer_part_number')}:</span>
                        <span className="text-right font-medium">{product.manufacturerPartNumber}</span>
                      </div>
                    )}
                    {hasCatalogValue(product.particleSize) && (
                      <div className="flex justify-between p-3 bg-gray-50 rounded">
                        <span className="text-muted-foreground">{t('productDetail.particle_size')}:</span>
                        <span className="font-medium">{withParticleUnit(product.particleSize)}</span>
                      </div>
                    )}
                    {hasCatalogValue(displayPoreSize) && (
                      <div className="flex justify-between p-3 bg-gray-50 rounded">
                        <span className="text-muted-foreground">{t('productDetail.pore_size')}:</span>
                        <span className="font-medium">{withPoreUnit(displayPoreSize)}</span>
                      </div>
                    )}
                    {hasCatalogValue(product.carbonLoad) && (
                      <div className="flex justify-between p-3 bg-gray-50 rounded">
                        <span className="text-muted-foreground">{t('productDetail.carbon_load')}:</span>
                        <span className="font-medium">{product.carbonLoad}</span>
                      </div>
                    )}
                    {hasCatalogValue(product.columnLength) && (
                      <div className="flex justify-between p-3 bg-gray-50 rounded">
                        <span className="text-muted-foreground">{isCartridgeVolume ? t('productDetail.cartridge_volume') : isGcCapillary ? t('productDetail.gc_capillary_length') : isGcLiner ? t('productDetail.liner_length') : t('productDetail.column_length')}:</span>
                        <span className="font-medium">{product.columnLength}</span>
                      </div>
                    )}
                    {hasCatalogValue(product.innerDiameter) && (
                      <div className="flex justify-between p-3 bg-gray-50 rounded">
                        <span className="text-muted-foreground">{t('productDetail.inner_diameter')}:</span>
                        <span className="font-medium">{product.innerDiameter}</span>
                      </div>
                    )}
                    {hasCatalogValue(product.phaseType) && (
                      <div className="flex justify-between p-3 bg-gray-50 rounded">
                        <span className="text-muted-foreground">{t('productDetail.phase_type')}:</span>
                        <span className="font-medium">{phaseTypeName(product.phaseType, i18n.language)}</span>
                      </div>
                    )}
                    {((product.phMin !== null && product.phMin !== undefined && product.phMax !== null && product.phMax !== undefined) || hasCatalogValue(displayPhRange)) ? (
                      <div className="flex justify-between p-3 bg-gray-50 rounded">
                        <span className="text-muted-foreground">{t('productDetail.ph_range')}:</span>
                        <span className="font-medium">
                          {product.phMin !== null && product.phMin !== undefined && product.phMax !== null && product.phMax !== undefined ? `${product.phMin} - ${product.phMax}` : displayPhRange}
                        </span>
                      </div>
                    ) : null}
                    {hasCatalogValue(product.maxPressure) && (
                      <div className="flex justify-between p-3 bg-gray-50 rounded">
                        <span className="text-muted-foreground">{t('productDetail.max_pressure')}:</span>
                        <span className="font-medium">{product.maxPressure}</span>
                      </div>
                    )}
                    {hasCatalogValue(product.maxTemperature) && (
                      <div className="flex justify-between p-3 bg-gray-50 rounded">
                        <span className="text-muted-foreground">{t('productDetail.max_temperature')}:</span>
                        <span className="font-medium">{product.maxTemperature}</span>
                      </div>
                    )}
                    {hasCatalogValue(displayUspCode) && (
                      <div className="flex justify-between gap-4 p-3 bg-gray-50 rounded">
                        <span className="text-muted-foreground">{t('productDetail.usp_classification')}:</span>
                        <span className="text-right font-medium">
                          {publishedUspCodes.length > 0 ? publishedUspCodes.map((code, index) => (
                            <span key={code}>
                              {index > 0 && ', '}
                              <Link href={`/usp/${code}`} className="text-primary hover:underline">{USP_LANDING_PROFILES[code].code}</Link>
                            </span>
                          )) : displayUspCode}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Action Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>{t('productDetail.product_actions')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* 询价按钮 */}
                <ProductInquiryButton 
                  productId={product.productId}
                  productName={localiseProductName(product.name, i18n.language) || product.productId}
                  productPartNumber={product.partNumber}
                  specification={[phaseTypeName(product.phaseType, i18n.language), product.particleSize, product.poreSize, product.columnLength, product.innerDiameter].filter(Boolean).join("; ") || undefined}
                />
                
                {/* 留言按钮 */}
                <ProductMessageButton 
                  productId={product.productId}
                  productName={localiseProductName(product.name, i18n.language) || product.productId}
                  productPartNumber={product.partNumber}
                  specification={[phaseTypeName(product.phaseType, i18n.language), product.particleSize, product.poreSize, product.columnLength, product.innerDiameter].filter(Boolean).join("; ") || undefined}
                />

                <div className="pt-4 border-t">
                  <h4 className="font-semibold mb-2">{t('productDetail.product_information')}</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('productDetail.product_id')}:</span>
                      <span className="font-medium">{product.productId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('productDetail.part_number')}:</span>
                      <span className="font-medium">{product.partNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('productDetail.brand')}:</span>
                      <span className="font-medium">{product.brand}</span>
                    </div>
                  </div>
                </div>

                {publishedUspCodes.length > 0 && (
                  <div className="rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm text-slate-700">
                    <h4 className="font-semibold text-slate-900">{t('productDetail.usp_guide_title')}</h4>
                    <p className="mt-2 leading-6">{t('productDetail.usp_guide_body')}</p>
                    <div className="mt-3 flex flex-wrap gap-x-3 gap-y-2">
                      {publishedUspCodes.map((code) => (
                        <Link key={code} href={`/usp/${code}`} className="font-medium text-primary hover:underline">{t('productDetail.usp_guide_link', { code: USP_LANDING_PROFILES[code].code })}</Link>
                      ))}
                    </div>
                  </div>
                )}

                {catalogContextLinks.length > 0 && (
                  <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-4 text-sm text-slate-700">
                    <h4 className="font-semibold text-slate-900">{t('productDetail.explore_title')}</h4>
                    {catalogContextLinks.map((link) => (
                      <div key={link.href} className="mt-2">
                        <Link href={link.href} className="font-medium text-primary hover:underline">{link.label}</Link>
                        <p className="mt-1 leading-6">{link.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {matrixSeries && (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-slate-700" data-testid="matrix-context-link">
                    <h4 className="font-semibold text-slate-900">{t('productDetail.series_title')}</h4>
                    <p className="mt-2 leading-6">
                      <Link
                        href={`/products/matrix/${slugifyMatrixSeries(matrixSeries.seriesName)}`}
                        className="font-medium text-emerald-800 hover:underline"
                      >
                        {t('productDetail.series_link', { name: matrixSeries.seriesName })}
                      </Link>
                    </p>
                  </div>
                )}

                <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-4 text-sm text-slate-700">
                  <h4 className="font-semibold text-slate-900">{t('productDetail.standards_title')}</h4>
                  <p className="mt-2 leading-6">
                    {t('productDetail.standards_body')}
                  </p>
                  <a
                    href="/standards"
                    className="mt-3 inline-flex items-center font-medium text-emerald-700 hover:underline"
                  >
                    {t('productDetail.standards_cta')}
                  </a>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-semibold mb-2">{t('productDetail.need_help')}</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    {t('productDetail.need_help_message')}
                  </p>
                  <Button variant="outline" className="w-full" onClick={() => setLocation("/contact")}>
                    {t('productDetail.contact_us')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Products */}
        <RelatedProducts productId={product.productId} limit={6} />

        {/* Customer Message Form */}
        <div id="product-message-form" className="mt-12 max-w-4xl mx-auto">
          <CustomerMessageForm 
            productId={product.productId}
            productName={product.name || undefined}
            productPartNumber={product.partNumber || undefined}
            title={t('productDetail.form_title')}
            description={t('productDetail.form_body')}
          />
        </div>
      </div>
    </div>
  );
}
