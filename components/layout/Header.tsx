"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n/locale-context";
import { LanguageToggle } from "@/components/LanguageToggle";

const navLinks = [
  { href: "/", key: "nav.home" },
  { href: "/services", key: "nav.services" },
  { href: "/commercial", key: "nav.commercial" },
  { href: "/maintenance", key: "nav.maintenance" },
  { href: "/about", key: "nav.about" },
  { href: "/contact", key: "nav.contact" },
] as const;

export function Header() {
  const { t } = useLocale();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-gray-900/90 backdrop-blur">
      <div className="container mx-auto px-4 flex flex-wrap items-center justify-between gap-4 py-4">
        <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded">
          {t("site.name")}
        </Link>
        <nav className="flex items-center gap-4" aria-label="Main navigation">
          {navLinks.map(({ href, key }) => (
            <Link
              key={key}
              href={href}
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
            >
              {t(key)}
            </Link>
          ))}
          <LanguageToggle />
        </nav>
      </div>
    </header>
  );
}
