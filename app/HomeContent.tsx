"use client";

import { useLocale } from "@/lib/i18n/locale-context";

export function HomeContent() {
  const { t } = useLocale();

  return (
    <>
      <h1 className="text-3xl font-bold mb-4">{t("home.title")}</h1>
      <h2 className="text-xl font-semibold mb-2 text-gray-700 dark:text-gray-300">
        {t("home.subtitle")}
      </h2>
      <p className="text-lg text-gray-600 dark:text-gray-400">{t("home.intro")}</p>
    </>
  );
}
