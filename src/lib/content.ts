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
import type {
  AboutPageContent,
  ContactPageContent,
  FaqItem,
  HomePageContent,
  LegalPagesContent,
  NavigationConfig,
  PricingPageContent,
  ServiceItem,
  ServicesCatalogContent,
  SharedSectionsContent,
  SiteConfigData,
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
      icon: z.enum(["code", "search", "palette", "gauge"]),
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
