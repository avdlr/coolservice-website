"use client";

import { useEffect } from "react";
import { useLocale } from "@/lib/i18n/locale-context";

/** Syncs document lang attribute with current locale for a11y and SEO. */
export function HtmlLangSync() {
  const { locale } = useLocale();

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  return null;
}
