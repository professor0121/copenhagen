import type { Metadata } from "next";
import { getSeoConfig } from "@/config/seo";
import { buildCanonicalUrl } from "@/lib/seo/canonical";
import type { PageSeoInput } from "@/types/seo";

/**
 * Generates consistent, Next.js App Router Metadata for pages and layouts,
 * including Google Discover large image preview directives.
 */
export function buildPageMetadata(input: PageSeoInput = {}): Metadata {
  const seo = getSeoConfig();
  const title = input.title ?? seo.defaultTitle;
  const description = input.description ?? seo.defaultDescription;
  const canonicalUrl = buildCanonicalUrl(input.path ?? "/");
  const ogImage = input.ogImage ?? seo.ogImagePath;

  return {
    title,
    description,
    keywords: input.keywords ?? seo.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: input.noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: seo.locale,
      url: canonicalUrl,
      siteName: seo.siteName,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      ...(seo.twitterHandle ? { creator: seo.twitterHandle } : {}),
    },
  };
}
