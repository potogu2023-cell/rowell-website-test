import { Link } from "wouter";
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  const selectionLinks = [
    { href: "/products", key: "nav.products_selection", fallback: "Products & Selection" },
    { href: "/usp-standards", key: "nav.usp_standards", fallback: "USP Standards" },
    { href: "/learning", key: "nav.learning", fallback: "Learning Center" },
    { href: "/applications", key: "nav.applications_notes", fallback: "Applications & Notes" },
    { href: "/resources", key: "nav.resources", fallback: "Resources" },
  ];

  const companyLinks = [
    { href: "/about", key: "nav.about", fallback: "About Us" },
    { href: "/catalogues", key: "nav.catalogues", fallback: "Catalogues" },
    { href: "/original-packaging", key: "footer.original_packaging", fallback: "Manufacturer-Sealed Packaging" },
    { href: "/singapore", key: "footer.singapore_supplier", fallback: "Singapore Supplier" },
    { href: "/contact", key: "nav.contact", fallback: "Contact" },
  ];

  return (
    <footer className="border-t bg-muted/50">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Column 1: selection and content */}
          <div>
            <h4 className="mb-4 text-sm font-semibold">{t('footer.col_selection', { defaultValue: 'Selection & content' })}</h4>
            <ul className="space-y-2">
              {selectionLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                    {t(link.key, { defaultValue: link.fallback })}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: company and cooperation */}
          <div>
            <h4 className="mb-4 text-sm font-semibold">{t('footer.col_company', { defaultValue: 'Company & cooperation' })}</h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                    {t(link.key, { defaultValue: link.fallback })}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://www.facebook.com/profile.php?id=61581316642626"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {t('footer.follow_us_facebook', { defaultValue: 'Follow us on Facebook' })}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold">{t('footer.contact_us')}</h4>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">
                {t('footer.email')}: {" "}
                <a href="mailto:sofia@rowellhplc.com" className="hover:text-primary hover:underline">
                  sofia@rowellhplc.com
                </a>
              </li>
              <li className="text-sm text-muted-foreground">
                {t('footer.phone')}: +86 021 57852663
              </li>
              <li className="text-sm text-muted-foreground">
                {t('footer.location')}: {t('footer.location_value', 'Shanghai, China')}
              </li>
              <li className="pt-2 text-xs text-muted-foreground">
                {t('footer.company_description')}
              </li>
              <li className="text-xs text-muted-foreground">
                © {new Date().getFullYear()} {t('footer.copyright')}
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="mt-8 border-t pt-8">
          <p className="mb-2 text-xs font-semibold text-foreground">⚠️ {t('footer.legal_disclaimer_title')}</p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {t('footer.legal_disclaimer_en')}
          </p>
        </div>
      </div>
    </footer>
  );
}
