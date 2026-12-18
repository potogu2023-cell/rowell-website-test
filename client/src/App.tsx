import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useTranslation } from 'react-i18next';
import { lazy, Suspense, useEffect, useReducer } from 'react';
import i18n, { getLanguageDir } from './i18n/config';
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

// Route-level code splitting keeps the initial application payload focused on the current page.
const NotFound = lazy(() => import("@/pages/NotFound"));
const Home = lazy(() => import("./pages/Home"));
const Products = lazy(() => import("./pages/Products"));
const SpeMatrixSeries = lazy(() => import("./pages/SpeMatrixSeries"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const CategoryLanding = lazy(() => import("./pages/CategoryLanding"));
const Resources = lazy(() => import("./pages/Resources"));
const ResourceDetail = lazy(() => import("./pages/ResourceDetail"));
const Catalogues = lazy(() => import("./pages/Catalogues"));
const C18SpeGuide = lazy(() => import("./pages/C18SpeGuide"));
const About = lazy(() => import("./pages/About"));
const USPStandards = lazy(() => import("./pages/USPStandards"));
const USPClassificationDetail = lazy(() => import("./pages/USPClassificationDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const InquiryList = lazy(() => import("./pages/InquiryList"));
const LearningCenter = lazy(() => import("./pages/LearningCenter"));
const ArticleDetail = lazy(() => import("./pages/ArticleDetail"));
const AuthorDetail = lazy(() => import("./pages/AuthorDetail"));
const LiteratureDetail = lazy(() => import("./pages/LiteratureDetail"));
const AdminSeed = lazy(() => import("./pages/AdminSeed"));
const AdminMessages = lazy(() => import("./pages/AdminMessages"));
const AdminBlogPublish = lazy(() => import("./pages/AdminBlogPublish"));
const AdminSeoDrafts = lazy(() => import("./pages/AdminSeoDrafts"));
const AdminProductLookup = lazy(() => import("./pages/AdminProductLookup"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const TestFilters = lazy(() => import("./pages/TestFilters"));
const Standards = lazy(() => import("./pages/Standards"));
const StandardsCategory = lazy(() => import("./pages/StandardsCategory"));
const StandardsProductDetail = lazy(() => import("./pages/StandardsProductDetail"));
const StandardsSearch = lazy(() => import("./pages/StandardsSearch"));
const ApplicationsHub = lazy(() => import("./pages/ApplicationsHub"));
const ApplicationNoteDetail = lazy(() => import("./pages/ApplicationNoteDetail"));
const IndustryApplication = lazy(() => import("./pages/IndustryApplication"));
const OriginalPackaging = lazy(() => import("./pages/OriginalPackaging"));
const SingaporeSupplier = lazy(() => import("./pages/SingaporeSupplier"));
const MethodsSearch = lazy(() => import("./pages/MethodsSearch"));


function Router() {
  const { t, i18n } = useTranslation();

  // Update document direction when language changes
  useEffect(() => {
    const dir = getLanguageDir(i18n.language);
    document.documentElement.dir = dir;
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  // First-party conversion tracking (best effort, never blocks the UI).
  useEffect(() => {
    let stop: (() => void) | undefined;
    import("./lib/web-analytics").then((m) => { stop = m.initWebAnalytics(); }).catch(() => undefined);
    return () => { try { stop?.(); } catch { /* noop */ } };
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <a
        href="#main-content"
        className="skip-link"
      >
        {t('common.skip_to_content')}
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {/* The fallback must hold a full viewport. At 40vh the footer sat inside
            the first screen while the lazy route chunk loaded, then was pushed
            far below it once the page rendered, which is what produced the
            large layout shift measured on every route. */}
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
        <Switch>
          <Route path={"/"} component={Home} />
          <Route path={"/methods"} component={MethodsSearch} />
          <Route path={"/products"} component={Products} />
          <Route path={"/products/matrix/:seriesSlug"} component={SpeMatrixSeries} />
          <Route path={"/products/:id"} component={ProductDetail} />
          <Route path={"/categories/:slug"} component={CategoryLanding} />
          
          {/* Learning Center routes. /learning-center is a 301 alias handled on the server. */}
          <Route path={"/learning"} component={LearningCenter} />
          <Route path={"/learning/authors/:slug"} component={AuthorDetail} />
          <Route path={"/learning/literature/:slug"} component={LiteratureDetail} />
          <Route path={"/learning/:slug"} component={ArticleDetail} />
          <Route path={"/applications"} component={ApplicationsHub} />
          <Route path={"/applications/notes/:id"} component={ApplicationNoteDetail} />
          <Route path={"/applications/:industry"} component={IndustryApplication} />
          <Route path={"/resources/:slug"} component={ResourceDetail} />
          <Route path={"/resources"} component={Resources} />
          <Route path={"/catalogues"} component={Catalogues} />
          <Route path={"/original-packaging"} component={OriginalPackaging} />
          <Route path={"/singapore"} component={SingaporeSupplier} />
          <Route path={"/guides/c18-spe-cartridge-selection"} component={C18SpeGuide} />
          
          <Route path={"/about"} component={About} />
          <Route path={"/usp-standards"} component={USPStandards} />
          <Route path={"/usp/:code"} component={USPClassificationDetail} />
          <Route path={"/contact"} component={Contact} />
          <Route path={"/inquiry"} component={InquiryList} />
          <Route path={"/admin/login"} component={AdminLogin} />
          <Route path={"/admin/messages"} component={AdminMessages} />
          <Route path={"/admin/blog-publish"} component={AdminBlogPublish} />
          <Route path={"/admin/seo-drafts"} component={AdminSeoDrafts} />
          <Route path={"/admin/product-lookup"} component={AdminProductLookup} />
          <Route path={"/admin/seed"} component={AdminSeed} />

          {/* ANPEL Reference Standards routes */}
          <Route path={"/standards"} component={Standards} />
          <Route path={"/standards/search"} component={StandardsSearch} />
          <Route path={"/standards/category/:slug"} component={StandardsCategory} />
          <Route path={"/standards/product/:slug"} component={StandardsProductDetail} />

          <Route path={"/test-filters"} component={TestFilters} />
          <Route path={"/404"} component={NotFound} />
          <Route component={NotFound} />
        </Switch>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />

    </div>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  // A visitor on ?lng=zh is detected as Chinese before any React code runs, so
  // i18n.language is already "zh" on the first paint while zh.json is still in
  // flight. When it lands, addResourceBundle adds the strings but the language
  // value never changes, and react-i18next compares snapshots by that value: it
  // concludes nothing happened and keeps the tree - navbar included - on the
  // English fallback. Re-setting the same language is a no-op too, i18next
  // short-circuits it.
  //
  // So the app holds its own counter and bumps it whenever config.ts reports a
  // locale arriving. That forces a render, and since t() reads the store at call
  // time the new strings show up. Costs one extra pass per locale load.
  const [, onLocaleBundleLoaded] = useReducer((n: number) => n + 1, 0);

  useEffect(() => {
    const bump = () => onLocaleBundleLoaded();
    i18n.on('languageChanged', bump);
    // A cached locale chunk can land before this effect is registered, in which
    // case the notification above is already gone. Reconcile once on mount: if
    // the bundle for the active language is present, one render is enough to
    // pick it up.
    const code = (i18n.language || 'en').split('-')[0].toLowerCase();
    if (code !== 'en' && i18n.hasResourceBundle(code, 'translation')) bump();
    return () => {
      i18n.off('languageChanged', bump);
    };
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
