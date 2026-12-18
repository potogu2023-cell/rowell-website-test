import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ChevronDown, Menu, X } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useTranslation } from 'react-i18next';

type NavChild = {
  href: string;
  labelKey: string;
  fallback: string;
};

type NavItem = {
  href: string;
  labelKey: string;
  fallback: string;
  /** Path prefixes that keep this entry active (for nested routes). */
  matchPrefixes: string[];
  children?: NavChild[];
};

// Five primary entries (Batch A1). Every existing URL is still reachable; the
// merged pages live in the dropdown of their parent entry and in the mobile menu.
const navItems: NavItem[] = [
  {
    href: "/products",
    labelKey: "nav.products_selection",
    fallback: "Products & Selection",
    matchPrefixes: ["/products", "/categories"],
  },
  {
    href: "/methods",
    labelKey: "nav.methods_selection",
    fallback: "Select by Method",
    matchPrefixes: ["/methods"],
  },
  {
    href: "/applications",
    labelKey: "nav.applications_notes",
    fallback: "Applications & Notes",
    matchPrefixes: ["/applications"],
  },
  {
    href: "/usp-standards",
    labelKey: "nav.standards_learning",
    fallback: "Standards & Learning",
    matchPrefixes: ["/usp-standards", "/usp/", "/standards", "/learning", "/resources", "/guides"],
    children: [
      { href: "/usp-standards", labelKey: "nav.usp_standards", fallback: "USP Standards" },
      { href: "/standards", labelKey: "nav.standards_catalog", fallback: "Standards Catalog" },
      { href: "/learning", labelKey: "nav.learning", fallback: "Learning Center" },
      { href: "/resources", labelKey: "nav.resources", fallback: "Resources" },
      { href: "/guides/c18-spe-cartridge-selection", labelKey: "nav.c18_guide", fallback: "C18 SPE selection guide" },
    ],
  },
  {
    href: "/catalogues",
    labelKey: "nav.catalogues_downloads",
    fallback: "Catalogues & Downloads",
    matchPrefixes: ["/catalogues"],
  },
  {
    href: "/about",
    labelKey: "nav.about_cooperation",
    fallback: "About & Cooperation",
    matchPrefixes: ["/about", "/contact", "/original-packaging", "/singapore", "/inquiry"],
    children: [
      { href: "/about", labelKey: "nav.about", fallback: "About Us" },
      { href: "/contact", labelKey: "nav.contact", fallback: "Contact" },
      { href: "/original-packaging", labelKey: "nav.manufacturer_packaging", fallback: "Manufacturer-Sealed Packaging" },
      { href: "/singapore", labelKey: "nav.singapore", fallback: "Singapore" },
    ],
  },
];

function isActive(path: string, item: NavItem): boolean {
  const current = (path || "/").split("?")[0];
  return item.matchPrefixes.some((prefix) =>
    prefix.endsWith("/") ? current.startsWith(prefix) : current === prefix || current.startsWith(`${prefix}/`),
  );
}

export default function Navbar() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  // Close the mobile panel on navigation and on Escape.
  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const label = (item: { labelKey: string; fallback: string }) =>
    t(item.labelKey, { defaultValue: item.fallback });

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container flex h-16 items-center justify-between gap-3" aria-label={t('nav.primary_navigation', { defaultValue: 'Primary navigation' })}>
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          onClick={() => setOpen(false)}
          aria-label={t('nav.home_link', { defaultValue: 'ROWELL home' })}
        >
          <img
            src="/images/rowell-logo-160.webp"
            alt="ROWELL"
            width={160}
            height={160}
            className="h-10 w-10"
            fetchPriority="high"
          />
          <span className="hidden text-sm text-muted-foreground sm:inline">
            {t('nav.tagline', { defaultValue: 'HPLC Solutions' })}
          </span>
        </Link>

        {/* Desktop navigation: five primary entries, with secondary links in a
            hover/focus-within dropdown so keyboard users can reach every page. */}
        <div className="hidden items-center gap-1 lg:flex">
          <div className="flex items-center gap-1 xl:gap-3">
            {navItems.map((item) => {
              const active = isActive(location, item);
              return (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-2 text-[12px] font-medium transition-colors xl:text-[13px] ${
                      active ? "text-primary underline decoration-2 underline-offset-4" : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {label(item)}
                    {item.children && <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />}
                  </Link>
                  {item.children && (
                    <div className="absolute left-0 top-full z-50 hidden min-w-56 rounded-md border bg-background p-2 shadow-lg group-hover:block group-focus-within:block">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          {label(child)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="ml-2 shrink-0">
            <LanguageSwitcher />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border text-foreground"
            aria-label={open ? t('nav.close_menu', { defaultValue: 'Close menu' }) : t('nav.open_menu', { defaultValue: 'Open menu' })}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-navigation" className="border-t bg-background lg:hidden">
          <div className="container flex flex-col py-2">
            {navItems.map((item) => {
              const active = isActive(location, item);
              return (
                <div key={item.href} className="border-b border-border/50 py-1 last:border-b-0">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-md px-2 py-3 text-base font-medium hover:bg-muted ${
                      active ? "text-primary" : "text-foreground"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {label(item)}
                  </Link>
                  {item.children && (
                    <div className="mb-2 ml-4 flex flex-col border-l pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-md px-2 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                          onClick={() => setOpen(false)}
                        >
                          {label(child)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
