import { getSiteConfig } from "@/config/site";
import { fetchBlogContent } from "@/lib/content";
import { buildCanonicalUrl } from "@/lib/seo/canonical";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const site = getSiteConfig();
  const blog = await fetchBlogContent();

  const itemsXml = blog.posts
    .map((post) => {
      const link = buildCanonicalUrl(`/blog/${post.slug}`);
      const pubDate = new Date(post.publishedAt).toUTCString();
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(post.categorySlug)}</category>
      <description>${escapeXml(post.excerpt)}</description>
    </item>`;
    })
    .join("\n");

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.name)} — ${escapeXml(blog.heading)}</title>
    <link>${escapeXml(site.url)}</link>
    <description>${escapeXml(blog.subheading)}</description>
    <language>en</language>
    <atom:link href="${escapeXml(buildCanonicalUrl("/feed.xml"))}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new Response(rssXml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
