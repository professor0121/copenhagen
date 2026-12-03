my-website/
│
├── public/
│   ├── images/
│   ├── icons/
│   ├── fonts/
│   ├── favicon.ico
│   ├── og-image.png
│   └── robots.txt
│
├── src/
│   ├── app/
│   │   ├── (website)/
│   │   │   ├── page.tsx                 # Home
│   │   │   ├── about/page.tsx           # About
│   │   │   ├── services/page.tsx        # Services
│   │   │   ├── contact/page.tsx         # Contact
│   │   │   ├── pricing/page.tsx         # Pricing
│   │   │   ├── blog/
│   │   │   │   ├── page.tsx             # Blog listing
│   │   │   │   ├── [slug]/page.tsx      # Blog details
│   │   │   │   └── category/[slug]/
│   │   │   │       └── page.tsx         # Blog categories
│   │   │   ├── services/[slug]/
│   │   │   │   └── page.tsx             # Service details
│   │   │   └── not-found.tsx
│   │   │
│   │   ├── layout.tsx
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   ├── manifest.ts
│   │   ├── opengraph-image.tsx
│   │   ├── icon.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── Breadcrumbs.tsx
│   │   │
│   │   ├── seo/
│   │   │   ├── JsonLd.tsx
│   │   │   ├── OrganizationSchema.tsx
│   │   │   ├── ArticleSchema.tsx
│   │   │   └── BreadcrumbSchema.tsx
│   │   │
│   │   ├── blog/
│   │   ├── common/
│   │   └── ui/
│   │
│   ├── content/
│   │   ├── blog/
│   │   ├── pages/
│   │   └── services/
│   │
│   ├── lib/
│   │   ├── seo/
│   │   │   ├── metadata.ts
│   │   │   ├── canonical.ts
│   │   │   └── structured-data.ts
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
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md



add more as per requirement .