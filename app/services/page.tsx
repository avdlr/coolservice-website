"use client";

import { useLocale } from "@/lib/i18n/locale-context";

export default function ServicesPage() {
  const { t } = useLocale();

  return (
    <>
      <h1 className="text-3xl font-bold mb-4">{t("services.title")}</h1>
      <p className="text-lg text-gray-600 dark:text-gray-400">{t("services.intro")}</p>
    </>
  );
}
