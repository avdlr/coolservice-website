# Story 1.1: Bilingual Website Foundation

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Senior Developer Review (AI)

**Review Date:** 2026-01-29  
**Outcome:** Approve (after fixes applied)  
**Issues Found:** 2 High, 4 Medium, 3 Low → All HIGH and MEDIUM fixed automatically.

### Action Items (all resolved)

- [x] **HIGH:** html lang attribute hardcoded to "es" — Fixed: HtmlLangSync component syncs document.documentElement.lang with current locale
- [x] **HIGH:** Page body content not bilingual — Fixed: All 6 pages now use translations (home.*, services.*, etc.) for title/intro
- [x] **MEDIUM:** DEFAULT_LOCALE from .env not used — Fixed: translations.ts reads NEXT_PUBLIC_DEFAULT_LOCALE
- [x] **MEDIUM:** Test coverage gap — Fixed: Added Header.test.tsx and LanguageToggle.test.tsx
- [x] **MEDIUM:** Unused mounted state — Fixed: Removed from locale-context.tsx
- [x] **LOW:** PostCSS missing autoprefixer — Fixed: Added autoprefixer to postcss.config.js
- [x] **LOW:** No skip-to-content link — Fixed: Added skip link in app/layout.tsx

## Story

As a **visitor** (potential customer),
I want **a professional, bilingual (ES/EN) website with core marketing pages and language toggle**,
so that **I can explore Cool Service offerings and understand the brand in my preferred language**.

## Acceptance Criteria

1. **Next.js app** — Project uses Next.js (App Router) + Tailwind CSS. [Source: docs/architecture/03-3-core-components.md]
2. **Bilingual baseline** — ES default, EN toggle. All UI labels and copy support both locales. [Source: docs/prd/01-core-platform.md, docs/architecture/07-7-environment-config-recommended.md]
3. **Header with language toggle** — Visible on every page; switching updates locale and persists (e.g. cookie or localStorage) for session. [Source: docs/prd/10-system-architecture-v1-v2.md]
4. **Responsive layout** — Desktop + mobile; professional branding and layout. [Source: docs/prd/01-core-platform.md]
5. **Placeholder marketing pages** — Home, Services, Commercial Services, Maintenance Plans, About Us, Contact. Each has a route, basic layout, and stub content (title + short paragraph). No booking form, order status, or chat widget yet. [Source: docs/prd/02-pages-content.md, docs/architecture/03-3-core-components.md]
6. **SEO basics** — Meta title/description and semantic headings (h1/h2) on each page. [Source: docs/prd/01-core-platform.md]
7. **Navigation** — Shared header/nav linking to all above pages; footer optional but allowed.

## Tasks / Subtasks

- [x] **Task 1: Project bootstrap** (AC: 1)
  - [x] Create Next.js app (App Router) with TypeScript
  - [x] Add Tailwind CSS and base global styles
  - [x] Set `DEFAULT_LOCALE=es` in env example; add i18n/locale handling (e.g. next-intl or simple context + JSON/dicts)
- [x] **Task 2: Layout and language toggle** (AC: 2, 3, 4)
  - [x] Implement root layout with header (logo, nav, language toggle)
  - [x] Implement language toggle (ES ⇄ EN); persist choice (cookie or localStorage)
  - [x] Ensure responsive layout (mobile-first)
- [x] **Task 3: Marketing pages and routing** (AC: 5, 6, 7)
  - [x] Add routes: `/`, `/services`, `/commercial`, `/maintenance`, `/about`, `/contact`
  - [x] Per-page meta (title, description) and semantic headings
  - [x] Stub content for each page; nav links to all pages
- [x] **Task 4: Polish** (AC: 4, 6)
  - [x] Basic professional styling (typography, spacing, CTAs placeholders)
  - [x] Quick pass: accessibility (focus, headings order), mobile layout

## Dev Notes

- **Stack:** Next.js (App Router) + Tailwind. No backend API, MySQL, or chat widget in this story. [Source: docs/architecture/03-3-core-components.md, docs/prd/10-system-architecture-v1-v2.md]
- **Locale:** ES default (`DEFAULT_LOCALE=es`). Support EN; structure so we can add more locales later. [Source: docs/architecture/07-7-environment-config-recommended.md]
- **Future-proofing:** Same app will later host booking form, order status page, and chat widget. Keep layout/nav structure and i18n approach compatible with those additions. [Source: docs/prd/08-release-strategy.md, docs/architecture/03-3-core-components.md]
- **No copy finalization:** Placeholder copy is fine; focus on structure, routing, i18n, and layout.

### Project Structure Notes

- Use App Router (`app/`). Suggested: `app/[locale]/...` for localized routes, or a single app with locale in context/cookie.
- Components: e.g. `components/layout/Header.tsx`, `components/LanguageToggle.tsx`, `components/layout/Footer.tsx` (if used).
- Pages: co-locate with routes under `app/`; shared layout via `layout.tsx`.
- i18n: simple JSON/dicts per locale or `next-intl` (or similar); avoid heavy CMS for this story.

### References

- [Source: docs/prd/01-core-platform.md] — Core platform (responsive, bilingual, SEO basics)
- [Source: docs/prd/02-pages-content.md] — Pages: Home, Services, Commercial, Maintenance, About, Contact
- [Source: docs/prd/08-release-strategy.md] — V1 scope (bilingual site, then booking, order status, chatbot)
- [Source: docs/prd/10-system-architecture-v1-v2.md] — Frontend responsibilities, UI modules, tech
- [Source: docs/architecture/01-1-architecture-goals.md] — Bilingual, professional site
- [Source: docs/architecture/03-3-core-components.md] — Next.js + Tailwind, key pages, header + language toggle
- [Source: docs/architecture/07-7-environment-config-recommended.md] — `DEFAULT_LOCALE=es`

## Dev Agent Record

### Agent Model Used

Cursor / dev-story

### Debug Log References

—

### Completion Notes List

- Next.js 14 (App Router) + TypeScript + Tailwind scaffold created at project root.
- i18n: `lib/i18n/translations.ts` (es/en dicts), `lib/i18n/locale-context.tsx` (React context + localStorage persistence).
- Header with nav links and LanguageToggle (ES/EN) in `components/layout/Header.tsx` and `components/LanguageToggle.tsx`.
- Six marketing pages with metadata and stub content: `/`, `/services`, `/commercial`, `/maintenance`, `/about`, `/contact`.
- **Code review fixes (2026-01-29):** HtmlLangSync for dynamic html lang; bilingual page content; NEXT_PUBLIC_DEFAULT_LOCALE wired; Header + LanguageToggle tests; autoprefixer; skip-to-content link; removed unused state.

### File List

- package.json
- tsconfig.json
- next.config.js
- next-env.d.ts
- tailwind.config.ts
- postcss.config.js
- jest.config.js
- jest.setup.js
- .env.example
- .gitignore
- app/globals.css
- app/layout.tsx
- app/page.tsx
- app/HomeContent.tsx
- app/services/page.tsx
- app/services/layout.tsx
- app/commercial/page.tsx
- app/commercial/layout.tsx
- app/maintenance/page.tsx
- app/maintenance/layout.tsx
- app/about/page.tsx
- app/about/layout.tsx
- app/contact/page.tsx
- app/contact/layout.tsx
- lib/i18n/translations.ts
- lib/i18n/locale-context.tsx
- components/layout/Header.tsx
- components/LanguageToggle.tsx
- components/HtmlLangSync.tsx
- __tests__/app.test.ts
- __tests__/Header.test.tsx
- __tests__/LanguageToggle.test.tsx
