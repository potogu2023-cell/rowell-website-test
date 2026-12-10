import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useTranslation } from 'react-i18next';

type NavItem = {
  href: string;
  labelKey: string | null;
  fallback: string;
};

const navItems: NavItem[] = [
  { href: "/", labelKey: "nav.home", fallback: "Home" },
  { href: "/about", labelKey: "nav.about", fallback: "About Us" },
  { href: "/products", labelKey: "nav.products", fallback: "Products" },
  { href: "/standards", labelKey: "standards.nav_label", fallback: "Reference Standards" },
  { href: "/usp-standards", labelKey: "nav.usp_standards", fallback: "USP Standards" },
  { href: "/learning", labelKey: "nav.learning", fallback: "Learning Center" },
  { href: "/catalogues", labelKey: "nav.catalogues", fallback: "Catalogues" },
  { href: "/original-packaging", labelKey: "nav.packing", fallback: "Packing" },
  { href: "/contact", labelKey: "nav.contact", fallback: "Contact" },
];

export default function Navbar() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const label = (item: NavItem) =>
    item.labelKey ? t(item.labelKey, { defaultValue: item.fallback }) : item.fallback;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container flex h-16 items-center justify-between gap-3">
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

        {/* Desktop navigation: only expands where every item fits on one line. */}
        <div className="hidden items-center gap-1 lg:flex">
          <div className="flex items-center gap-2 xl:gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[12px] font-medium text-muted-foreground transition-colors hover:text-primary xl:text-[13px]"
              >
                {label(item)}
              </Link>
            ))}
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
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-md px-2 py-3 text-base font-medium text-foreground hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                {label(item)}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
