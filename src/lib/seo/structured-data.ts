import { getSiteConfig } from "@/config/site";
import { buildCanonicalUrl } from "@/lib/seo/canonical";
import type { BlogPost } from "@/types/blog";
import type { ServiceItem } from "@/types/site";
import type { BreadcrumbItem } from "@/types/seo";

export function buildOrganizationSchema() {
  const site = getSiteConfig();

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: site.description,
    email: site.email,
    sameAs: site.socialLinks.map((item) => item.url),
  };
}

export function buildWebSiteSchema() {
  const site = getSiteConfig();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
  };
}

export function buildWebPageSchema(params: {
  title: string;
  description: string;
  path?: string;
}) {
  const url = buildCanonicalUrl(params.path ?? "/");

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: params.title,
    description: params.description,
    url,
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildCanonicalUrl(item.href),
    })),
  };
}

export function buildServiceSchema(service: ServiceItem) {
  const site = getSiteConfig();
  const url = buildCanonicalUrl(`/services/${service.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.overview,
    url,
    provider: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  };
}

export function buildArticleSchema(post: BlogPost) {
  const site = getSiteConfig();
  const url = buildCanonicalUrl(`/blog/${post.slug}`);
  const imageUrl = post.image.startsWith("http")
    ? post.image
    : buildCanonicalUrl(post.image);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: [imageUrl],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    articleSection: post.categorySlug,
    keywords: post.tags.join(", "),
    isAccessibleForFree: true,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Organization",
      name: post.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  };
}
