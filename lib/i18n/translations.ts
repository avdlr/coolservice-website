export type Locale = "es" | "en";

const envDefault = typeof process !== "undefined" && process.env?.NEXT_PUBLIC_DEFAULT_LOCALE;
export const defaultLocale: Locale =
  envDefault === "en" || envDefault === "es" ? envDefault : "es";

export const translations: Record<Locale, Record<string, string>> = {
  es: {
    "nav.home": "Inicio",
    "nav.services": "Servicios",
    "nav.commercial": "Servicios Comerciales",
    "nav.maintenance": "Planes de Mantenimiento",
    "nav.about": "Nosotros",
    "nav.contact": "Contacto",
    "lang.es": "Español",
    "lang.en": "English",
    "site.name": "Cool Service",
    "home.title": "Cool Service",
    "home.subtitle": "Servicio profesional bilingüe",
    "home.intro": "Texto temporal: Página de inicio. Explora nuestros servicios y contáctanos.",
    "services.title": "Servicios",
    "services.intro": "Texto temporal: Página de servicios. Ofrecemos una variedad de servicios profesionales.",
    "commercial.title": "Servicios Comerciales",
    "commercial.intro": "Texto temporal: Página de servicios comerciales.",
    "maintenance.title": "Planes de Mantenimiento",
    "maintenance.intro": "Texto temporal: Página de planes de mantenimiento.",
    "about.title": "Nosotros",
    "about.intro": "Texto temporal: Página sobre nosotros.",
    "contact.title": "Contacto",
    "contact.intro": "Texto temporal: Página de contacto.",
  },
  en: {
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.commercial": "Commercial Services",
    "nav.maintenance": "Maintenance Plans",
    "nav.about": "About Us",
    "nav.contact": "Contact",
    "lang.es": "Español",
    "lang.en": "English",
    "site.name": "Cool Service",
    "home.title": "Cool Service",
    "home.subtitle": "Professional Bilingual Service",
    "home.intro": "Placeholder: Home page. Explore our services and get in touch.",
    "services.title": "Services",
    "services.intro": "Placeholder: Services page. We offer a range of professional services.",
    "commercial.title": "Commercial Services",
    "commercial.intro": "Placeholder: Commercial services page.",
    "maintenance.title": "Maintenance Plans",
    "maintenance.intro": "Placeholder: Maintenance plans page.",
    "about.title": "About Us",
    "about.intro": "Placeholder: About us page.",
    "contact.title": "Contact",
    "contact.intro": "Placeholder: Contact page.",
  },
};

export function getTranslation(locale: Locale, key: string): string {
  return translations[locale]?.[key] ?? translations[defaultLocale]?.[key] ?? key;
}
