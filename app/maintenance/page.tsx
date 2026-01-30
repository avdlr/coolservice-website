"use client";

import { useLocale } from "@/lib/i18n/locale-context";

export default function MaintenancePage() {
  const { t } = useLocale();

  return (
    <>
      <h1 className="text-3xl font-bold mb-4">{t("maintenance.title")}</h1>
      <p className="text-lg text-gray-600 dark:text-gray-400">{t("maintenance.intro")}</p>
    </>
  );
}
