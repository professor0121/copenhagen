# Project Context & Master Reference (`copenhagen`)

> **Purpose:** Consolidated single-source-of-truth reference synthesized from all `.agent/*` specification files for cross-conversation continuity, architectural consistency, and implementation guidance.

---

## 1. Current Project State

- **Stage:** Core foundation scaffolded and verified (`npm` in workspace root `copenhagen/`).
- **Progress Tracking Statuses (per `project_manegment.md`):** `Completed` | `In Progress` | `Pending` | `Blocked` | `Needs Review`
  - **Completed:**
    - Governance, architecture, tech stack, color tokens, and SEO standards defined in `.agent/*`.
    - Next.js App Router + strict TypeScript + Tailwind CSS v4 + shadcn/ui foundation (`Button`, `Card`).
    - Centralized CSS variable palette (`--brand-forest`, `--brand-sage`, `--brand-sand`, `--brand-cream`) + Light/Dark/System `ThemeSwitcher` with zero-flash init script and Zustand store.
    - GSAP + ScrollTrigger + Lenis `SmoothScrollProvider` (with `prefers-reduced-motion` support).
    - Centralized Zod-validated JSON content (`src/content/*` loaded via `src/lib/content.ts`).
    - Technical SEO & Schema.org JSON-LD (`metadata.ts`, `canonical.ts`, `structured-data.ts`, `robots.ts`, `sitemap.ts`, `manifest.ts`, `opengraph-image.tsx`, `icon.tsx`).
    - Analytics helpers & loader (`GA4`, `GTM`, `Meta Pixel`) + Axios `apiClient` + TanStack Query `QueryProvider`.
    - Core layout (`Header` with active link indicator, `Navigation`, `Footer`, `Breadcrumbs`, `PageHeader` Common Hero, `CtaBanner` Common CTA, `HeroSlider`, `HorizontalCarousel`, `RevealGroup`, `IconBadge`, and shared 8-section blocks under `src/components/sections/`).
    - Cohesive Nordic editorial imagery stored locally under `public/images/` (`hero-studio.jpg`, `service-architecture.jpg`, `service-design.jpg`, `service-performance.jpg`, `markets-finance.jpg`, `global-news.jpg`, `lifestyle-focus.jpg`).
    - All `arch.md` & legal routes with consistent 8-section structure on all main pages (`/`, `/about`, `/services`, `/services/[slug]`, `/pricing`, `/contact` with Zod + Axios + TanStack Query `/api/contact`, `/blog`, `/blog/[slug]`, `/blog/category/[slug]`), plus `/privacy`, `/terms`, `/feed.xml` RSS, `/api/newsletter`, `ServiceSchema` & `ArticleSchema` JSON-LD, and dynamic `sitemap.ts`.
    - Multi-category editorial publication covering 6 verticals (`share-market`, `technology-ai`, `global-news`, `personal-finance`, `business`, `lifestyle`) with interactive search/filter (`BlogBrowser`), `NewsletterCard`, YMYL `EditorialDisclaimer`, and CLS-safe `AdSlot`.
  - **Pending:** Business discovery (replacing placeholder company/brand info, domain URL, copy, and tracking IDs in `.env.local` & `src/content/*`).

---

## 2. Governance, Priority & Continuity Rules

Derived from `.agent/project_manegment.md`:

### Decision Priority Order
1. Explicit project-specific Master Prompt (`.agent/agent.md`, `.agent/project_manegment.md`, `.agent/seo.md`).
2. Previously approved project architecture and technical decisions.
3. Requirements explicitly provided by the user.
4. Established project conventions and coding standards.
5. Industry best practices and professional recommendations.

### Core Operating Principles
- **Never silently override** an existing decision. If a new requirement conflicts, identify the conflict, explain consequences, recommend an approach, and ask approval before major changes.
- **Cross-conversation continuity:** Always inspect existing files before changing code, preserve working functionality, and continue from the last verified state.
- **No fabrication:** Never claim code was tested, executed, verified in Search Console, or indexed without direct evidence.
- **Missing Context Protocol:** Never invent business details, metrics, URLs, or credentials; clearly identify missing information and ask only essential questions.

---

## 3. Approved Technology Stack

Derived from `.agent/agent.md` (*Final Stack Rule*):

| Layer | Approved Technology | Notes |
|---|---|---|
| Framework | **Next.js (App Router)** | Server Components by default; Client Components only when interactive |
| Language | **TypeScript (Strict)** | Zero `any`; centralized interfaces/types; type guards where needed |
| Styling | **Tailwind CSS + Global CSS** | CSS custom properties in global CSS as single source of truth; avoid duplicated CSS/inline styles |
| UI Components | **shadcn/ui (Radix UI primitives)** | Primary reusable component system; customize via design tokens; avoid duplicate UI libraries |
| Animation | **GSAP + ScrollTrigger** | Use GSAP context + proper cleanup; respect `prefers-reduced-motion` |
| Smooth Scroll | **Lenis** | Single centralized instance synced with GSAP ScrollTrigger; proper cleanup |
| Client State | **Zustand** | Lightweight global UI state (theme preference, nav/UI state) only |
| Server/Async State | **TanStack Query** | Only for external APIs / asynchronous server data; do not duplicate in Zustand |
| HTTP Client | **Axios** | Centralized instance with base URL, timeout, interceptors, and unified error handling |
| Validation | **Zod** | Runtime validation for forms, env/config, and JSON content structures |
| Data / Storage | **Centralized JSON (No Database)** | Static structured JSON files; **no** PostgreSQL, MySQL, MongoDB, Prisma, or Drizzle |

---

## 4. Architecture & Folder Structure

Base blueprint from `.agent/arch.md`, expandable with feature/state directories from `.agent/agent.md` (*"add more as per requirement"*):

```text
my-website/ (workspace root)
├── public/
│   ├── images/
│   ├── icons/
│   ├── fonts/
│   ├── favicon.ico
│   ├── og-image.png
│   └── robots.txt                  # Note: prefer Next.js app/robots.ts unless static fallback needed
│
├── src/
│   ├── app/
│   │   ├── (website)/
│   │   │   ├── page.tsx            # Home
│   │   │   ├── about/page.tsx      # About
│   │   │   ├── services/
│   │   │   │   ├── page.tsx        # Services listing
│   │   │   │   └── [slug]/page.tsx # Service details
│   │   │   ├── pricing/page.tsx    # Pricing
│   │   │   ├── blog/
│   │   │   │   ├── page.tsx        # Blog listing
│   │   │   │   ├── [slug]/page.tsx # Blog details
│   │   │   │   └── category/[slug]/page.tsx
│   │   │   ├── contact/page.tsx    # Contact
│   │   │   └── not-found.tsx       # Custom 404
│   │   ├── layout.tsx
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   ├── manifest.ts
│   │   ├── opengraph-image.tsx
│   │   ├── icon.tsx
│   │   └── globals.css             # Global CSS, Tailwind imports, CSS variables / design tokens
│   │
│   ├── components/
│   │   ├── layout/                 # Header, Footer, Navigation, Breadcrumbs
│   │   ├── seo/                    # JsonLd, OrganizationSchema, ArticleSchema, BreadcrumbSchema
│   │   ├── blog/
│   │   ├── common/
│   │   └── ui/                     # shadcn/ui primitives & components
│   │
│   ├── features/                   # (Add as needed) Feature-specific components & business logic
│   ├── hooks/                      # (Add as needed) useTheme, useAnalytics, useDebounce, useMediaQuery, etc.
│   ├── store/                      # (Add as needed) Zustand stores
│   ├── services/                   # (Add as needed) Axios instance & external API integrations
│   │
│   ├── content/ (or data/)         # Centralized JSON content (site, navigation, services, projects,
│   │   ├── blog/                   # testimonials, team, social-links, seo, pages, faqs)
│   │   ├── pages/
│   │   └── services/
│   │
│   ├── lib/
│   │   ├── seo/                    # metadata.ts, canonical.ts, structured-data.ts
│   │   ├── analytics/              # (Add as needed) GA4, GTM, Meta Pixel, trackEvent helpers
│   │   ├── utils.ts
│   │   └── constants.ts
│   │
│   ├── config/
│   │   ├── site.ts
│   │   └── seo.ts
│   │
│   └── types/
│       ├── blog.ts
│       └── seo.ts
│
├── .env.local                      # Private/local env vars (never commit)
├── .env.example                    # Safe template without real secrets
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

### Architecture Separation Rules
Keep clear separation between:
1. **UI Presentation** (`components/`, `app/`)
2. **Business Logic** (`features/`, `hooks/`)
3. **Data & Content** (`content/` or `data/` JSON + Zod schemas + typed access utilities)
4. **API Communication** (`services/` via centralized Axios)
5. **Configuration** (`config/`)
6. **SEO & Analytics** (`lib/seo/`, `components/seo/`, `lib/analytics/`)

---

## 5. Design System, Brand Colors & Theming

Derived from `.agent/color.md` and `.agent/agent.md`:

### Brand Color Palette (`.agent/color.md`)
All colors **must** be defined as CSS custom properties (`--var`) in global CSS so the palette can be changed from one place in the future:

| Hex | Suggested Semantic Role *(to confirm during UI design)* | Variable Requirement |
|---|---|---|
| `#1E3B2F` | Deep forest green (Primary / Dark surface or brand primary) | Must be CSS var |
| `#7F8C6A` | Muted sage/olive green (Secondary / Muted accent) | Must be CSS var |
| `#C8B48A` | Warm sand/gold (Accent / Highlight) | Must be CSS var |
| `#F5F0E6` | Warm cream/off-white (Light background / Light surface / Text on dark) | Must be CSS var |

> **Note:** Never hardcode hex values, font sizes, spacing, shadows, radii, or z-index values inside components.

### Design Tokens & Theme Switcher Requirements
- Centralize tokens in `globals.css` (and map to Tailwind config/theme):
  - **Colors:** primary, secondary, accent, background, surface, text-primary, text-secondary, border, success, warning, error.
  - **Typography:** font families (`next/font`), sizes, weights, line heights, letter spacing.
  - **Spacing & Layout:** spacing scale, container widths, section spacing, component spacing, breakpoints.
  - **Effects & Layers:** border radius, shadows, z-index layers, transitions.
- **Theme Switcher:**
  - Support **Light**, **Dark**, and **System** modes.
  - Persist user preference, provide smooth transitions, avoid FOUC / theme flashing on initial load, and ensure accessible controls.
  - Use Zustand only where appropriate for shared client theme state.

---

## 6. SEO, Search Console & Analytics Standards

Derived from `.agent/seo.md` and `.agent/agent.md`:

### Next.js Technical SEO
- Use Next.js App Router native APIs: `Metadata` / `generateMetadata()`, `metadataBase`, `sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx`, `generateStaticParams()`.
- Every page requires: unique title, unique meta description, target keyword & search intent alignment, canonical URL, semantic HTML5, proper `H1` -> `H2`–`H6` hierarchy, Breadcrumb navigation, Open Graph & Twitter/X metadata, and `next/image` with descriptive `alt` text.
- Configure redirects, clean URL slugs, pagination metadata (if applicable), and optimized `not-found.tsx` (404).

### Structured Data (JSON-LD)
- Implement valid, page-specific Schema.org JSON-LD (`Organization`, `WebSite`, `WebPage`, `BreadcrumbList`, `Service`, `Article` / `BlogPosting`, `Person`, and `FAQPage` only where eligible under Google guidelines).
- **Strict Rule:** Only include properties backed by visible page content. Never fabricate ratings, reviews, prices, authors, or business info.

### Google Search Console & Analytics
- Prepare GSC verification support, sitemap readiness, canonical validation, and Core Web Vitals (LCP, INP, CLS) optimization.
- Centralize analytics (GA4, GTM if needed, Meta Pixel) with reusable helpers:
  - `trackPageView()`, `trackEvent()`, `trackConversion()`, `trackFormSubmission()`, `trackCTAClick()`
- Track SPA route changes without duplicate page-view events, respect user consent/privacy, and keep all tracking IDs in `.env.local` (documented in `.env.example`).

### Strict SEO Prohibitions
- No ranking guarantees, no invented metrics (volume/KD/traffic/CPC), no keyword stuffing, no doorway/thin mass-generated pages, no cloaking, no spam backlinks, and always distinguish verified findings from assumptions/recommendations.

---

## 7. Engineering, Security, Accessibility & Workflow

- **Security (OWASP):** Validate and sanitize all user inputs (Zod), protect API routes, secure env vars, never expose secrets, configure appropriate security headers, prevent XSS.
- **Accessibility (WCAG 2.2 AA):** Semantic HTML, keyboard navigation, accessible forms, ARIA where needed, verified color contrast (especially across `#1E3B2F`, `#7F8C6A`, `#C8B48A`, `#F5F0E6` light/dark pairings), screen-reader support, visible focus indicators, and `prefers-reduced-motion`.
- **Performance:** Server Components by default, dynamic imports where helpful, `next/image` (WebP/AVIF, no lazy-loading above-the-fold LCP images), `next/font`, minimal client JS bundle.
- **5-Phase Development Workflow:**
  1. **Analyze** (requirements, existing code, constraints)
  2. **Architect** (responsibilities, folder structure, TS interfaces, SEO/analytics plan)
  3. **Implement** (reusable components, logic, state, design tokens, SEO/tracking)
  4. **Validate** (TypeScript check, ESLint, functional test, responsiveness, SEO metadata, analytics events, accessibility, performance)
  5. **Deliver** (files changed, architecture summary, env vars, commands, remaining steps)

---

## 8. Specification Notes & Missing Business Context

### Reconciled Notes Across `.agent/*`
1. **Styling (`agent.md`):** Section 2 lists `CSS Modules / Global CSS`, whereas the later *Additional Architecture & Technology Requirements* overrides/refines this to **Tailwind CSS + shadcn/ui + Global CSS** for tokens/resets. Follow the *Final Stack Rule* (Tailwind CSS + shadcn/ui + CSS custom properties in global CSS).
2. **Content Directory (`arch.md` vs `agent.md`):** `arch.md` uses `src/content/` (`blog/`, `pages/`, `services/`), while `agent.md` suggests `data/`. Pick one convention consistently at scaffold time (e.g., `src/content/` for structured JSON/MDX content and/or `src/data/` for global JSON config) and keep typed loaders in `src/lib/`.
3. **Typography & Specific Copy:** No font families or copy/brand assets are defined yet.

### Information Needed Before Page/SEO Implementation
Per `project_manegment.md` and `seo.md`, collect the following before building production pages or finalizing SEO:
- Company/brand name, business purpose, and primary niche/industry
- Production website domain / URL
- Target geographic regions & audience
- Exact services, pricing structure, team, and portfolio/case study content
- Analytics / tracking IDs (GA4, GTM, Meta Pixel, GSC verification token)
- Light/dark mode semantic mapping preferences for `#1E3B2F`, `#7F8C6A`, `#C8B48A`, `#F5F0E6`

---

## 9. Source Files Index

- `.agent/agent.md` — Enterprise Technology Company Website Master Prompt & Final Tech Stack
- `.agent/arch.md` — Starter Next.js `src/` Folder Architecture
- `.agent/color.md` — Brand Color Palette & CSS Variable Rule
- `.agent/project_manegment.md` — Project Context Tracking, Continuity & Change Management Rules
- `.agent/seo.md` — Senior SEO Strategist, Technical Audit, Workflow & Reporting Standards

