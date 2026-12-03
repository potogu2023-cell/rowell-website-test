import { useTranslation } from 'react-i18next';
import type { MouseEvent } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

import { languages } from '@/i18n/config';

const DEFAULT_LANGUAGE = 'en';

/**
 * Builds the crawlable address of the current page in another language.
 * English keeps the clean path; every other language is addressed with ?lng=
 * so each translation has one stable URL that can be indexed on its own.
 */
export function languageHref(code: string, currentHref: string): string {
  const url = new URL(currentHref, 'https://www.rowellhplc.com');
  if (code === DEFAULT_LANGUAGE) {
    url.searchParams.delete('lng');
  } else {
    url.searchParams.set('lng', code);
  }
  return `${url.pathname}${url.search}${url.hash}`;
}

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const activeCode = (i18n.language || DEFAULT_LANGUAGE).split('-')[0].toLowerCase();
  const currentLanguage =
    languages.find(lang => lang.code === activeCode) ||
    languages.find(lang => lang.code === DEFAULT_LANGUAGE) ||
    languages[0];

  const hrefFor = (code: string) => {
    if (typeof window === 'undefined') {
      return code === DEFAULT_LANGUAGE ? '/' : `/?lng=${code}`;
    }
    return languageHref(code, window.location.href);
  };

  const selectLanguage = (code: string, event: MouseEvent<HTMLAnchorElement>) => {
    // Keep the anchor crawlable: search engines follow href, while visitors get
    // a full navigation so the server can serve the matching document language.
    event.preventDefault();
    if (code === activeCode) return;
    void i18n.changeLanguage(code);
    window.location.assign(hrefFor(code));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2" aria-label="Change language">
          <Globe className="h-4 w-4" />
          <span className="hidden sm:inline">{currentLanguage.flag} {currentLanguage.name}</span>
          <span className="sm:hidden">{currentLanguage.flag}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {languages.map((lang) => (
          <DropdownMenuItem key={lang.code} asChild>
            <a
              href={hrefFor(lang.code)}
              hrefLang={lang.code}
              lang={lang.code}
              onClick={(event) => selectLanguage(lang.code, event)}
              className={activeCode === lang.code ? 'bg-accent' : ''}
            >
              <span className="mr-2">{lang.flag}</span>
              {lang.name}
            </a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
