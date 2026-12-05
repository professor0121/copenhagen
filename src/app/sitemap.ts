import type { MetadataRoute } from "next";
import { getSiteConfig } from "@/config/site";
import { fetchBlogContent, getServicesCatalogContent } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { url } = getSiteConfig();
  const services = getServicesCatalogContent().services;
  const blog = await fetchBlogContent();
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${url}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${url}/work`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${url}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${url}/pricing`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${url}/blog`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${url}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${url}/contact`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${url}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${url}/services/${service.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogCategoryRoutes: MetadataRoute.Sitemap = blog.categories.map(
    (category) => ({
      url: `${url}/blog/category/${category.slug}`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.7,
    })
  );

  const blogPostRoutes: MetadataRoute.Sitemap = blog.posts.map((post) => ({
    url: `${url}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...blogCategoryRoutes,
    ...blogPostRoutes,
  ];
}
