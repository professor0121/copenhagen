import type { Metadata } from "next";
import { BlogCard } from "@/components/blog/BlogCard";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBlogContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageSchema } from "@/lib/seo/structured-data";

export function generateMetadata(): Metadata {
  const blog = getBlogContent();
  return buildPageMetadata({
    title: "Blog",
    description: blog.subheading,
    path: "/blog",
  });
}

export default function BlogPage() {
  const blog = getBlogContent();
  const categoryMap = new Map(
    blog.categories.map((category) => [category.slug, category])
  );

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: blog.heading,
          description: blog.subheading,
          path: "/blog",
        })}
      />

      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
        ]}
        eyebrow="Insights & Architecture"
        title={blog.heading}
        subtitle={blog.subheading}
      />

      <Section>
        <CategoryFilter categories={blog.categories} />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {blog.posts.map((post) => (
            <BlogCard
              key={post.slug}
              post={post}
              category={categoryMap.get(post.categorySlug)}
            />
          ))}
        </div>
      </Section>
    </>
  );
}

