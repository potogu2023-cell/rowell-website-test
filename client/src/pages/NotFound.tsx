import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, Home } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();
  const { t, i18n } = useTranslation();
  // A locale chunk arrives after first paint and re-emits languageChanged without
  // changing i18n.language, so an effect keyed on the language alone would keep
  // the English fallback title for the rest of the visit. Counting the events
  // makes the title effect run again once the real strings are in memory.
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const refresh = () => setRevision((value) => value + 1);
    i18n.on("languageChanged", refresh);
    i18n.on("loaded", refresh);
    return () => {
      i18n.off("languageChanged", refresh);
      i18n.off("loaded", refresh);
    };
  }, [i18n]);

  // The route is rendered inside the SPA shell, so the server has no 404 title of
  // its own: without this the tab (and any history entry) keeps the landing-page
  // title while the body says the page is missing.
  useEffect(() => {
    document.title = `${t("notFound.title")} | ROWELL`;
  }, [t, i18n.language, revision]);

  const handleGoHome = () => {
    setLocation("/");
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
      <Card className="w-full max-w-lg mx-4 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
        <CardContent className="pt-8 pb-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-red-100 rounded-full animate-pulse" />
              <AlertCircle className="relative h-16 w-16 text-red-500" />
            </div>
          </div>

          <h1 className="text-4xl font-bold text-slate-900 mb-2">404</h1>

          <h2 className="text-xl font-semibold text-slate-700 mb-4">
            {t("notFound.title")}
          </h2>

          <p className="text-slate-600 mb-8 leading-relaxed">
            {t("notFound.body_line1")}
            <br />
            {t("notFound.body_line2")}
          </p>

          <div
            id="not-found-button-group"
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Button
              onClick={handleGoHome}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <Home className="w-4 h-4 mr-2" />
              {t("notFound.go_home")}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
