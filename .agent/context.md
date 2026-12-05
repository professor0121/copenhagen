# Project Context & Master Reference (`copenhagen`)

> **Purpose:** Consolidated single-source-of-truth reference for Copenhagen Media & Advisory—uniting Next.js App Router architecture, Payload CMS 3 + Cloudflare D1 SQLite storage (`blog-cloud-db`), Next.js ISR/tag caching, 100% Technical SEO focus, Axios + TanStack Query + Zustand state management, shadcn/ui design system, Public Works, monetization, and AI blog automation.

---

## 1. Current Project State

- **Stage:** Production-ready multi-vertical editorial publication, Public Works showcase, and advisory platform powered by Payload CMS 3 + Cloudflare D1 (`@opennextjs/cloudflare`).
- **Progress Tracking Statuses (per `project_manegment.md`):** `Completed` | `In Progress` | `Pending` | `Blocked` | `Needs Review`
  - **Completed:**
    - Governance, architecture, tech stack, color tokens, and 100% SEO standards defined in `.agent/*`.
    - 10-site editorial benchmark analysis documented in `.agent/editorial-benchmarks.md`.
    - Next.js App Router (`16.4.6`) + strict TypeScript + Tailwind CSS v4 + `shadcn/ui` primitives (`Button`, `Card`, `Badge`, `Input`, `Textarea`, `Label`, `Separator`).
    - Centralized CSS variable palette (`--brand-forest: #1E3B2F`, `--brand-sage: #7F8C6A`, `--brand-sand: #C8B48A`, `--brand-cream: #F5F0E6`) + WCAG AA/AAA dark/light contrast + zero-flash `ThemeSwitcher`.
    - Payload CMS 3 (`payload`, `@payloadcms/next`, `@payloadcms/richtext-lexical`, `@payloadcms/db-d1-sqlite`) embedded at `/admin` with collections (`users`, `media`, `categories`, `posts`, `public-works`, `contact-inquiries` -> D1 `contact`, `newsletter-subscribers` -> D1 `newsletter`), Cloudflare D1 binding (`blog_cloud_db` -> `blog-cloud-db`, `database_id: 0ba29433-7416-43d4-ad64-70c9334f6eda`) in `wrangler.jsonc`, baseline SQL migration (`migrations/0001_create_posts.sql`), tag-based Next.js caching (`payload:posts`, `payload:categories`, `payload:works`), automatic local JSON fallback, and `/api/revalidate` webhook.
    - Multi-category editorial publication covering 6 verticals (`share-market`, `technology-ai`, `global-news`, `personal-finance`, `business`, `lifestyle`) with interactive `BlogBrowser` (search + filter + pagination), `NewsletterCard` (`/api/newsletter`), YMYL `EditorialDisclaimer`, CLS-safe `AdSlot`, `AffiliateComparisonCard`, and RSS feed (`/feed.xml`).
    - Public Works (`/work`), Services (`/services`, `/services/[slug]`), Pricing & Sponsorships (`/pricing`), About (`/about`), Contact (`/contact` + `/api/contact`), and Legal (`/privacy`, `/terms`) — all maintaining 8-section page consistency.
    - AI & Webhook Blog Automation endpoint (`POST /api/automation/posts`) and interactive `/write` composer built with **Axios + TanStack Query + Zustand + shadcn/ui**.
  - **Pending (Cloudflare & Deployment Env Setup):**
    - Apply D1 migrations remotely (`npx wrangler d1 migrations apply blog-cloud-db --remote`) or boot `npm run dev` so Payload initializes schema in `blog_cloud_db`.
    - Populate real `NEXT_PUBLIC_SITE_URL`, `PAYLOAD_SECRET`, `REVALIDATE_SECRET`, `AUTOMATION_API_SECRET`, `GEMINI_API_KEY`/`OPENAI_API_KEY`, and analytics/AdSense keys in `.env.local` and Cloudflare Worker secrets.
    - Connect `/api/contact` and `/api/newsletter` to a live email/ESP provider (e.g., Resend, Beehiiv, ConvertKit).

---

## 2. Governance, Priority & Continuity Rules

Derived from `.agent/project_manegment.md`:
1. Explicit project Master Prompts (`.agent/agent.md`, `.agent/project_manegment.md`, `.agent/seo.md`, `.agent/context.md`).
2. Approved project architecture and technical decisions.
3. Explicit user requirements.
4. Established coding standards and conventions.
5. Industry best practices.

**Operating Rules:** Never silently override prior decisions, never fabricate metrics/rankings/test results, validate all external inputs with Zod, and inspect files before modifying. *(Note: User explicitly approved Payload CMS 3 + Cloudflare D1 SQLite storage over the earlier static-only CMS constraint.)*

---

## 3. Approved Technology Stack & State Boundaries

| Layer | Technology | Usage Boundary |
|---|---|---|
| Framework | **Next.js (App Router) + OpenNext Cloudflare** | Server Components by default; static prerendering + tag-based ISR + Workers edge runtime |
| Language | **TypeScript (Strict)** | Zero `any`; centralized interfaces in `src/types/` |
| UI & Styling | **shadcn/ui + Tailwind CSS v4** | CSS custom properties in `src/app/globals.css` as single source of truth |
| CMS & Database | **Payload CMS 3 + Cloudflare D1 (`blog-cloud-db`)** | Embedded `/admin`, D1 binding `blog_cloud_db` (`sqliteD1Adapter` + Lexical rich text), validated local JSON fallback |
| Caching | **Next.js `unstable_cache` + Tag Revalidation** | Tags `payload:posts`, `payload:categories`, `payload:works` (`revalidate: 3600`) + `/api/revalidate` |
| Client State | **Zustand** | Global UI state (`useUiStore`, `useThemeStore`, `useWriterStore`) only—never duplicates server state |
| Server/Mutation State | **TanStack Query + Axios** | Client mutations/queries (`ContactForm`, `AutomationWriter`) via centralized `apiClient` (`src/services/api-client.ts`) |
| Validation | **Zod** | Runtime validation for JSON content, contact form, newsletter, and automation APIs |
| Motion | **CSS Scroll-Driven + Deferred Lenis/GSAP** | Zero-JS GPU scroll reveals (`RevealGroup` + `globals.css`); Lenis + GSAP loaded lazily on desktop wheel |

---

## 4. Architecture & Route Map

```text
├── migrations/
│   └── 0001_create_posts.sql                 # Baseline Cloudflare D1 migration
├── open-next.config.ts                       # OpenNext Cloudflare adapter config
├── wrangler.jsonc                            # Cloudflare Worker + D1 binding ("blog_cloud_db" -> "blog-cloud-db")
└── src/
    ├── payload.config.ts                     # Payload CMS 3 config with sqliteD1Adapter & Lexical
    ├── collections/                          # Payload collections (Users, Media, Categories, Posts, PublicWorks, Contact, Newsletter)
    ├── app/
    │   ├── (website)/
    │   │   ├── page.tsx                      # Home (8 sections)
    │   │   ├── work/page.tsx                 # Public Works & Case Studies (8 sections)
    │   │   ├── services/page.tsx             # Services Catalog (8 sections)
    │   │   ├── services/[slug]/page.tsx      # Service Details + ServiceSchema (8 sections)
    │   │   ├── pricing/page.tsx              # Sponsorships, Products & Retainers (8 sections)
    │   │   ├── blog/page.tsx                 # Editorial Hub + Search + Newsletter + 6 Verticals (8 sections)
    │   │   ├── blog/[slug]/page.tsx          # Article Detail + TOC + YMYL Disclaimer + AdSlot (8 sections)
    │   │   ├── blog/category/[slug]/page.tsx # Category Hub (8 sections)
    │   │   ├── about/page.tsx                # Editorial & Engineering Story (8 sections)
    │   │   ├── contact/page.tsx              # Partnerships & Inquiries (8 sections)
    │   │   ├── write/page.tsx                # Private (noindex) AI & Webhook Blog Composer
    │   │   ├── privacy/page.tsx & terms/page.tsx
    │   │   └── not-found.tsx
    │   ├── (payload)/
    │   │   ├── admin/[[...segments]]/        # Private (noindex) Embedded Payload Admin UI
    │   │   ├── api/[...slug]/route.ts        # Payload REST API
    │   │   └── layout.tsx & custom.scss
    │   ├── api/
    │   │   ├── contact/route.ts              # Zod-validated inquiry endpoint
    │   │   ├── newsletter/route.ts           # Zod-validated subscriber endpoint
    │   │   ├── revalidate/route.ts           # Secret-protected ISR revalidation webhook
    │   │   └── automation/posts/route.ts     # Secret-protected AI & webhook blog writer -> Payload/D1
    │   ├── feed.xml/route.ts                 # RSS 2.0 XML Feed
    │   ├── sitemap.ts / robots.ts / manifest.ts / opengraph-image.tsx / icon.tsx
    │   └── globals.css                       # Design tokens + dark/light vars + scroll-driven reveals
    ├── components/
    │   ├── ui/ (button, card, badge, input, textarea, label, separator)
    │   ├── common/ (PageHeader, CtaBanner, TrackedCtaButton, RevealGroup, HorizontalCarousel, IconBadge, Section, ThemeSwitcher)
    │   ├── blog/ (BlogBrowser, BlogCard, CategoryFilter, NewsletterCard, EditorialDisclaimer, AdSlot, AffiliateComparisonCard)
    │   ├── automation/ (AutomationWriter)
    │   ├── contact/ (ContactForm)
    │   ├── home/ (HeroSlider, HomeSections)
    │   ├── layout/ (Header, Navigation, Footer, Breadcrumbs)
    │   ├── providers/ (AppProviders, QueryProvider, SmoothScrollProvider)
    │   ├── sections/ (MetricsStripSection, ProcessStepsSection, StandardsGridSection, ServicesCarouselSection, BlogCarouselSection, FaqGridSection)
    │   └── seo/ (JsonLd, OrganizationSchema, BreadcrumbSchema, ServiceSchema, ArticleSchema)
    ├── content/ (site.json, navigation.json, seo.json, sections.json, faqs.json, blog/posts.json, services/services.json, works/works.json, pages/*)
    ├── lib/ (content.ts, constants.ts, utils.ts, seo/*, analytics/*, validation/*)
    ├── store/ (theme-store.ts, ui-store.ts, writer-store.ts)
    ├── services/ (api-client.ts)
    ├── hooks/ (use-theme.ts, use-analytics.ts, use-reduced-motion.ts)
    └── types/ (site.ts, blog.ts, seo.ts)
```

---

## 5. 100% Technical SEO & Core Web Vitals Checklist

- **Native Metadata API:** Unique title (`%s | Copenhagen`), meta description, canonical URLs, `metadataBase`, Open Graph, Twitter cards, and `max-image-preview:large` for Google Discover.
- **Crawl & Indexation:** Programmatic `sitemap.xml`, `robots.txt` (allowing `/` and disallowing `/admin`, `/write`, `/api/`), and `noindex, nofollow` on `/admin` and `/write`.
- **Schema.org JSON-LD:** `Organization`, `WebSite`, `WebPage`, `BreadcrumbList`, `Service`, and `BlogPosting` (`articleSection`, `keywords`, `isAccessibleForFree`, `image`).
- **E-E-A-T & YMYL:** Automatic `EditorialDisclaimer` on `share-market` & `personal-finance`, explicit publish/update dates, and `rel="sponsored noopener noreferrer"` on affiliate links.
- **Core Web Vitals Discipline:** Inline critical CSS (`inlineCss: true`), `display: "optional"` fonts, `next/image` with `priority` + `fetchPriority="high"` on LCP images, `AdSlot` height reservation (`0.00 CLS`), and `npm run lighthouse` verification.

---

## 6. Cloudflare D1, Monetization & Automation Quick Reference

1. **Cloudflare D1 (`blog-cloud-db`) Commands:**
   - Bound in `wrangler.jsonc` (`binding: "blog_cloud_db"`, `database_id: "0ba29433-7416-43d4-ad64-70c9334f6eda"`, `remote: true`).
   - Apply SQL migrations: `npx wrangler d1 migrations apply blog-cloud-db --remote`.
   - Query live tables: `npx wrangler d1 execute blog-cloud-db --remote --command "SELECT name FROM sqlite_master WHERE type='table';"`
2. **Profitable Channels:** Newsletter sponsorships + Productized sprints (`/pricing`), AdSense via CLS-safe `AdSlot` + `public/ads.txt`, Affiliate comparison cards (`AffiliateComparisonCard`), and Newsletter capture (`NewsletterCard`).
3. **AI / Automation Blog Pipeline:** Send `POST /api/automation/posts` with header `Authorization: Bearer <AUTOMATION_API_SECRET>` (either `{ generateWithAI: true, aiTopic, categorySlug, targetKeyword, publish: false }` or full structured `{ title, excerpt, categorySlug, tags, sections, publish }`). Defaults to saving a Payload **draft** (`_status: "draft"`) in `/admin` for human review before publishing.

---

## 7. Source & Reference Index

- `.agent/agent.md` — Enterprise Next.js Master Prompt & Tech Stack
- `.agent/arch.md` — Starter `src/` Blueprint
- `.agent/color.md` — Brand Palette (`#1E3B2F`, `#7F8C6A`, `#C8B48A`, `#F5F0E6`)
- `.agent/project_manegment.md` — Governance, Continuity & Change Management
- `.agent/seo.md` — Senior Technical SEO Rules & Audit Framework
- `.agent/editorial-benchmarks.md` — 10-Site Media & Monetization Benchmark Study
