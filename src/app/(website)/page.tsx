import type { Metadata } from "next";
import { HomeSections } from "@/components/home/HomeSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSeoConfig } from "@/config/seo";
import {
  getBlogContent,
  getHomePageContent,
  getServicesCatalogContent,
  getSharedSectionsContent,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageSchema } from "@/lib/seo/structured-data";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    path: "/",
  });
}

export default function HomePage() {
  const content = getHomePageContent();
  const { services } = getServicesCatalogContent();
  const blog = getBlogContent();
  const shared = getSharedSectionsContent();
  const seo = getSeoConfig();

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: seo.defaultTitle,
          description: seo.defaultDescription,
          path: "/",
        })}
      />
      <HomeSections
        content={content}
        services={services}
        posts={blog.posts}
        categories={blog.categories}
        shared={shared}
      />
    </>
  );
}
