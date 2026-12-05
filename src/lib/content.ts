import { unstable_cache } from "next/cache";
import { z } from "zod";
import siteJson from "@/content/site.json";
import navigationJson from "@/content/navigation.json";
import seoJson from "@/content/seo.json";
import homeJson from "@/content/pages/home.json";
import aboutJson from "@/content/pages/about.json";
import servicesJson from "@/content/services/services.json";
import pricingJson from "@/content/pages/pricing.json";
import contactJson from "@/content/pages/contact.json";
import legalJson from "@/content/pages/legal.json";
import faqsJson from "@/content/faqs.json";
import blogJson from "@/content/blog/posts.json";
import sectionsJson from "@/content/sections.json";
import worksJson from "@/content/works/works.json";
import { getPayloadClient, isD1BindingReady } from "@/lib/payload/client";
import type {
  AboutPageContent,
  ContactPageContent,
  FaqItem,
  HomePageContent,
  LegalPagesContent,
  NavigationConfig,
  PricingPageContent,
  PublicWorkItem,
  ServiceItem,
  ServicesCatalogContent,
  SharedSectionsContent,
  SiteConfigData,
  WorksCatalogContent,
} from "@/types/site";
import type { BlogCategory, BlogContentData, BlogPost } from "@/types/blog";
import type { SeoDefaults } from "@/types/seo";

const navItemSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  external: z.boolean().optional(),
});

const pageSeoCopySchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  keywords: z.array(z.string()).optional(),
});

const socialLinkSchema = z.object({
  platform: z.string().min(1),
  url: z.string().url(),
  label: z.string().min(1),
});

const siteSchema = z.object({
  name: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  email: z.string().email(),
  location: z.string().min(1),
  copyrightName: z.string().min(1),
  socialLinks: z.array(socialLinkSchema),
});

const navigationSchema = z.object({
  header: z.array(navItemSchema),
  cta: navItemSchema,
  footerColumns: z.array(
    z.object({
      title: z.string().min(1),
      links: z.array(navItemSchema),
    })
  ),
  legalLinks: z.array(navItemSchema),
});

const seoSchema = z.object({
  titleTemplate: z.string().min(1),
  defaultTitle: z.string().min(1),
  defaultDescription: z.string().min(1),
  keywords: z.array(z.string()),
  locale: z.string().min(1),
  twitterHandle: z.string().optional(),
  ogImagePath: z.string().min(1),
});

const homeSchema = z.object({
  heroSlides: z
    .array(
      z.object({
        id: z.string().min(1),
        eyebrow: z.string().min(1),
        title: z.string().min(1),
        subtitle: z.string().min(1),
        primaryCta: navItemSchema,
        secondaryCta: navItemSchema,
        image: z.string().min(1),
        imageAlt: z.string().min(1),
        caption: z.string().min(1),
      })
    )
    .min(1),
  pillarsHeading: z.string().min(1),
  pillarsSubheading: z.string().min(1),
  pillars: z.array(
    z.object({
      id: z.string().min(1),
      tag: z.string().min(1),
      icon: z.enum(["layers", "search", "zap", "database"]),
      title: z.string().min(1),
      description: z.string().min(1),
    })
  ),
  servicesCarouselHeading: z.string().min(1),
  servicesCarouselSubheading: z.string().min(1),
  ctaBanner: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    action: navItemSchema,
  }),
});

const aboutSchema = z.object({
  seo: pageSeoCopySchema,
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  storyHeading: z.string().min(1),
  storyParagraphs: z.array(z.string().min(1)),
  storyImage: z.string().min(1),
  storyImageAlt: z.string().min(1),
  valuesHeading: z.string().min(1),
  values: z.array(
    z.object({
      id: z.string().min(1),
      icon: z.enum(["shield", "cpu", "accessibility", "compass"]),
      title: z.string().min(1),
      description: z.string().min(1),
    })
  ),
  teamHeading: z.string().min(1),
  teamSubheading: z.string().min(1),
  team: z.array(
    z.object({
      id: z.string().min(1),
      name: z.string().min(1),
      role: z.string().min(1),
      bio: z.string().min(1),
    })
  ),
});

const servicesSchema = z.object({
  seo: pageSeoCopySchema,
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  services: z.array(
    z.object({
      slug: z.string().min(1),
      tag: z.string().min(1),
      icon: z.enum(["code", "smartphone", "workflow", "search", "pen-tool", "palette", "gauge"]),
      image: z.string().min(1),
      imageAlt: z.string().min(1),
      title: z.string().min(1),
      shortDescription: z.string().min(1),
      overview: z.string().min(1),
      timeline: z.string().min(1),
      idealFor: z.string().min(1),
      deliverables: z.array(z.string().min(1)),
      outcomes: z.array(z.string().min(1)),
      process: z.array(
        z.object({
          step: z.string().min(1),
          title: z.string().min(1),
          description: z.string().min(1),
        })
      ),
      seo: pageSeoCopySchema,
    })
  ),
});

const pricingSchema = z.object({
  seo: pageSeoCopySchema,
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  tiers: z.array(
    z.object({
      id: z.string().min(1),
      name: z.string().min(1),
      badge: z.string().optional(),
      priceLabel: z.string().min(1),
      billingNote: z.string().min(1),
      description: z.string().min(1),
      highlighted: z.boolean().optional(),
      features: z.array(z.string().min(1)),
      cta: navItemSchema,
    })
  ),
  faqHeading: z.string().min(1),
  faqSubheading: z.string().min(1),
});

const contactSchema = z.object({
  seo: pageSeoCopySchema,
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  formHeading: z.string().min(1),
  formSubheading: z.string().min(1),
  inquiryTypes: z.array(z.string().min(1)),
  detailsHeading: z.string().min(1),
  details: z.array(
    z.object({
      label: z.string().min(1),
      value: z.string().min(1),
      href: z.string().optional(),
    })
  ),
  studioImage: z.string().min(1),
  studioImageAlt: z.string().min(1),
  responseNote: z.string().min(1),
});

const legalDocumentSchema = z.object({
  seo: pageSeoCopySchema,
  title: z.string().min(1),
  lastUpdated: z.string().min(1),
  intro: z.string().min(1),
  sections: z.array(
    z.object({
      heading: z.string().min(1),
      body: z.array(z.string().min(1)),
    })
  ),
});

const legalSchema = z.object({
  privacy: legalDocumentSchema,
  terms: legalDocumentSchema,
});

const faqsSchema = z.array(
  z.object({
    id: z.string().min(1),
    question: z.string().min(1),
    answer: z.string().min(1),
  })
);

const blogSchema = z.object({
  heading: z.string().min(1),
  subheading: z.string().min(1),
  categories: z.array(
    z.object({
      slug: z.string().min(1),
      name: z.string().min(1),
      description: z.string().min(1),
      isYMYL: z.boolean().optional(),
    })
  ),
  posts: z.array(
    z.object({
      slug: z.string().min(1),
      title: z.string().min(1),
      excerpt: z.string().min(1),
      categorySlug: z.string().min(1),
      publishedAt: z.string().min(1),
      updatedAt: z.string().optional(),
      readingTimeMinutes: z.number().positive(),
      image: z.string().min(1),
      imageAlt: z.string().min(1),
      author: z.object({
        name: z.string().min(1),
        role: z.string().min(1),
      }),
      tags: z.array(z.string().min(1)),
      isYMYL: z.boolean().optional(),
      sections: z.array(
        z.object({
          heading: z.string().min(1),
          paragraphs: z.array(z.string().min(1)),
        })
      ),
    })
  ),
});

const sharedSectionsSchema = z.object({
  metricsStrip: z.array(
    z.object({
      label: z.string().min(1),
      value: z.string().min(1),
      detail: z.string().min(1),
    })
  ),
  processSection: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    subheading: z.string().min(1),
    steps: z.array(
      z.object({
        step: z.string().min(1),
        title: z.string().min(1),
        description: z.string().min(1),
      })
    ),
  }),
  standardsSection: z.object({
    eyebrow: z.string().min(1),
    heading: z.string().min(1),
    subheading: z.string().min(1),
    items: z.array(
      z.object({
        id: z.string().min(1),
        icon: z.enum(["layers", "search", "zap", "shield"]),
        title: z.string().min(1),
        description: z.string().min(1),
      })
    ),
  }),
});

const worksSchema = z.object({
  seo: pageSeoCopySchema,
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  works: z.array(
    z.object({
      slug: z.string().min(1),
      category: z.string().min(1),
      year: z.string().min(1),
      title: z.string().min(1),
      summary: z.string().min(1),
      image: z.string().min(1),
      imageAlt: z.string().min(1),
      metrics: z.array(z.string().min(1)),
      deliverables: z.array(z.string().min(1)),
      href: z.string().min(1),
    })
  ),
});

function createCachedLoader<T>(schema: z.ZodType<T>, rawData: unknown): () => T {
  let cached: T | null = null;
  return () => {
    if (!cached) {
      cached = schema.parse(rawData);
    }
    return cached;
  };
}

export const getSiteContent = createCachedLoader<SiteConfigData>(
  siteSchema,
  siteJson
);
export const getNavigationContent = createCachedLoader<NavigationConfig>(
  navigationSchema,
  navigationJson
);
export const getSeoContent = createCachedLoader<SeoDefaults>(
  seoSchema,
  seoJson
);
export const getHomePageContent = createCachedLoader<HomePageContent>(
  homeSchema,
  homeJson
);
export const getAboutPageContent = createCachedLoader<AboutPageContent>(
  aboutSchema,
  aboutJson
);
export const getServicesCatalogContent =
  createCachedLoader<ServicesCatalogContent>(servicesSchema, servicesJson);
export const getPricingPageContent = createCachedLoader<PricingPageContent>(
  pricingSchema,
  pricingJson
);
export const getContactPageContent = createCachedLoader<ContactPageContent>(
  contactSchema,
  contactJson
);
export const getLegalPagesContent = createCachedLoader<LegalPagesContent>(
  legalSchema,
  legalJson
);
export const getFaqsContent = createCachedLoader<FaqItem[]>(
  faqsSchema,
  faqsJson
);
export const getBlogContent = createCachedLoader<BlogContentData>(
  blogSchema,
  blogJson
);
export const getSharedSectionsContent =
  createCachedLoader<SharedSectionsContent>(
    sharedSectionsSchema,
    sectionsJson
  );
export const getWorksCatalogContent = createCachedLoader<WorksCatalogContent>(
  worksSchema,
  worksJson
);

interface PayloadMediaRef {
  url?: string | null;
  alt?: string | null;
}

interface PayloadCategoryDoc {
  slug?: string | null;
  name?: string | null;
  description?: string | null;
  isYMYL?: boolean | null;
}

interface PayloadPostDoc {
  slug?: string | null;
  title?: string | null;
  excerpt?: string | null;
  category?: PayloadCategoryDoc | number | string | null;
  coverImage?: PayloadMediaRef | number | string | null;
  fallbackImagePath?: string | null;
  imageAlt?: string | null;
  authorName?: string | null;
  authorRole?: string | null;
  publishedAt?: string | null;
  updatedAtDate?: string | null;
  readingTimeMinutes?: number | null;
  tags?: Array<{ tag?: string | null }> | null;
  isYMYL?: boolean | null;
  sections?: Array<{
    heading?: string | null;
    paragraphs?: Array<{ text?: string | null }> | null;
  }> | null;
}

interface PayloadWorkDoc {
  slug?: string | null;
  category?: string | null;
  year?: string | null;
  title?: string | null;
  summary?: string | null;
  coverImage?: PayloadMediaRef | number | string | null;
  fallbackImagePath?: string | null;
  imageAlt?: string | null;
  metrics?: Array<{ label?: string | null }> | null;
  deliverables?: Array<{ item?: string | null }> | null;
  href?: string | null;
}

function resolveMediaUrl(
  media: PayloadMediaRef | number | string | null | undefined,
  fallback: string
): string {
  if (media && typeof media === "object" && typeof media.url === "string" && media.url) {
    return media.url;
  }
  return fallback;
}

const queryPayloadCategoriesAndPosts = unstable_cache(
  async (): Promise<{
    categories: BlogCategory[];
    posts: BlogPost[];
  } | null> => {
    const payload = await getPayloadClient();
    if (!payload) return null;

    const [catResult, postResult] = await Promise.all([
      payload.find({
        collection: "categories",
        limit: 50,
        sort: "name",
      }),
      payload.find({
        collection: "posts",
        limit: 100,
        depth: 2,
        where: {
          _status: { equals: "published" },
        },
        sort: "-publishedAt",
      }),
    ]);

    const rawCategories = catResult.docs as unknown as PayloadCategoryDoc[];
    const rawPosts = postResult.docs as unknown as PayloadPostDoc[];

    const categories: BlogCategory[] = rawCategories
      .filter((c): c is Required<Pick<PayloadCategoryDoc, "slug" | "name" | "description">> & PayloadCategoryDoc =>
        Boolean(c.slug && c.name && c.description)
      )
      .map((c) => ({
        slug: c.slug!,
        name: c.name!,
        description: c.description!,
        isYMYL: Boolean(c.isYMYL),
      }));

    const posts: BlogPost[] = rawPosts
      .filter((p) => Boolean(p.slug && p.title && p.excerpt))
      .map((row) => {
        const categorySlug =
          row.category && typeof row.category === "object" && row.category.slug
            ? row.category.slug
            : "technology-ai";
        const sections = (row.sections ?? [])
          .filter((sec) => Boolean(sec.heading))
          .map((sec) => ({
            heading: sec.heading!,
            paragraphs: (sec.paragraphs ?? [])
              .map((p) => p.text ?? "")
              .filter(Boolean),
          }))
          .filter((sec) => sec.paragraphs.length > 0);

        return {
          slug: row.slug!,
          title: row.title!,
          excerpt: row.excerpt!,
          categorySlug,
          publishedAt: row.publishedAt || new Date().toISOString().slice(0, 10),
          updatedAt: row.updatedAtDate ?? undefined,
          readingTimeMinutes: row.readingTimeMinutes || 5,
          image: resolveMediaUrl(
            row.coverImage,
            row.fallbackImagePath || "/images/hero-studio.jpg"
          ),
          imageAlt: row.imageAlt || row.title!,
          author: {
            name: row.authorName || "Copenhagen Editorial Desk",
            role: row.authorRole || "Research & Markets Team",
          },
          tags: (row.tags ?? []).map((t) => t.tag ?? "").filter(Boolean),
          isYMYL: Boolean(row.isYMYL),
          sections:
            sections.length > 0
              ? sections
              : [{ heading: "Overview", paragraphs: [row.excerpt!] }],
        };
      });

    return { categories, posts };
  },
  ["payload-blog-content"],
  {
    tags: ["payload:posts", "payload:categories"],
    revalidate: 60,
  }
);

function normalizeWorkHref(href?: string | null): string {
  const value = href?.trim();
  if (!value) return "/contact";
  if (value.startsWith("/") || value.startsWith("https://") || value.startsWith("http://")) {
    return value;
  }
  return `/${value}`;
}

const queryPayloadWorks = unstable_cache(
  async (): Promise<PublicWorkItem[] | null> => {
    const payload = await getPayloadClient();
    if (!payload) return null;

    const result = await payload.find({
      collection: "public-works",
      limit: 50,
      depth: 1,
      sort: "-createdAt",
    });

    const rawWorks = result.docs as unknown as PayloadWorkDoc[];
    if (!rawWorks.length) {
      return null;
    }

    return rawWorks
      .filter((w) => Boolean(w.slug && w.title && w.summary))
      .map((item) => ({
        slug: item.slug!,
        category: item.category || "Editorial Systems",
        year: item.year || "2026",
        title: item.title!,
        summary: item.summary!,
        image: resolveMediaUrl(
          item.coverImage,
          item.fallbackImagePath || "/images/service-architecture.jpg"
        ),
        imageAlt: item.imageAlt || item.title!,
        metrics: (item.metrics ?? []).map((m) => m.label ?? "").filter(Boolean),
        deliverables: (item.deliverables ?? [])
          .map((d) => d.item ?? "")
          .filter(Boolean),
        href: normalizeWorkHref(item.href),
      }));
  },
  ["payload-public-works"],
  {
    tags: ["payload:works"],
    revalidate: 60,
  }
);

/**
 * Fetches blog categories & posts from Payload CMS + Cloudflare D1 using Next.js
 * tag-based caching, falling back gracefully to validated local JSON when D1 is uninitialized or empty.
 */
export async function fetchBlogContent(): Promise<BlogContentData> {
  const local = getBlogContent();

  try {
    if (!(await isD1BindingReady())) {
      return {
        heading: local.heading,
        subheading: local.subheading,
        categories: local.categories,
        posts: [],
      };
    }

    const cached = await queryPayloadCategoriesAndPosts();
    if (!cached) {
      return {
        heading: local.heading,
        subheading: local.subheading,
        categories: local.categories,
        posts: [],
      };
    }

    const payloadCategorySlugs = new Set(
      cached.categories.map((cat) => cat.slug)
    );
    const mergedCategories = [
      ...cached.categories,
      ...local.categories.filter((cat) => !payloadCategorySlugs.has(cat.slug)),
    ];

    return {
      heading: local.heading,
      subheading: local.subheading,
      categories: mergedCategories,
      posts: cached.posts,
    };
  } catch {
    return {
      heading: local.heading,
      subheading: local.subheading,
      categories: local.categories,
      posts: [],
    };
  }
}

export async function fetchBlogPostBySlug(
  slug: string
): Promise<BlogPost | undefined> {
  const blog = await fetchBlogContent();
  return blog.posts.find((post) => post.slug === slug);
}

export async function fetchBlogCategoryBySlug(
  slug: string
): Promise<BlogCategory | undefined> {
  const blog = await fetchBlogContent();
  return blog.categories.find((cat) => cat.slug === slug);
}

export async function fetchBlogPostsByCategory(
  categorySlug: string
): Promise<BlogPost[]> {
  const blog = await fetchBlogContent();
  return blog.posts.filter((post) => post.categorySlug === categorySlug);
}

export async function fetchWorksCatalogContent(): Promise<WorksCatalogContent> {
  const local = getWorksCatalogContent();

  try {
    if (!(await isD1BindingReady())) {
      return local;
    }

    const works = await queryPayloadWorks();
    if (!works || works.length === 0) {
      return local;
    }

    const payloadSlugs = new Set(works.map((item) => item.slug));
    const mergedWorks = [
      ...works,
      ...local.works.filter((item) => !payloadSlugs.has(item.slug)),
    ];

    return {
      ...local,
      works: mergedWorks,
    };
  } catch {
    return local;
  }
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return getServicesCatalogContent().services.find(
    (service) => service.slug === slug
  );
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getBlogContent().posts.find((post) => post.slug === slug);
}

export function getBlogCategoryBySlug(slug: string): BlogCategory | undefined {
  return getBlogContent().categories.find((cat) => cat.slug === slug);
}

export function getBlogPostsByCategory(categorySlug: string): BlogPost[] {
  return getBlogContent().posts.filter(
    (post) => post.categorySlug === categorySlug
  );
}
