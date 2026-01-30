import type { Metadata } from "next";
import "./globals.css";
import { LocaleProvider } from "@/lib/i18n/locale-context";
import { Header } from "@/components/layout/Header";
import { HtmlLangSync } from "@/components/HtmlLangSync";

export const metadata: Metadata = {
  title: "Cool Service",
  description: "Professional bilingual service platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <LocaleProvider>
          <HtmlLangSync />
          <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded">
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="container mx-auto px-4 py-8" tabIndex={-1}>
            {children}
          </main>
        </LocaleProvider>
      </body>
    </html>
  );
}
