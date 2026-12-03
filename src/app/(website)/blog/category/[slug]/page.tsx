import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/blog/BlogCard";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getBlogCategoryBySlug,
  getBlogContent,
  getBlogPostsByCategory,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageSchema } from "@/lib/seo/structured-data";

interface BlogCategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getBlogContent().categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogCategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getBlogCategoryBySlug(slug);

  if (!category) {
    return buildPageMetadata({
      title: "Category Not Found",
      path: `/blog/category/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${category.name} Articles`,
    description: category.description,
    path: `/blog/category/${category.slug}`,
  });
}

export default async function BlogCategoryPage({
  params,
}: BlogCategoryPageProps) {
  const { slug } = await params;
  const blog = getBlogContent();
  const category = getBlogCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const posts = getBlogPostsByCategory(category.slug);

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: `${category.name} — ${blog.heading}`,
          description: category.description,
          path: `/blog/category/${category.slug}`,
        })}
      />

      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: category.name, href: `/blog/category/${category.slug}` },
        ]}
        eyebrow="Blog Category"
        title={category.name}
        subtitle={category.description}
      />

      <Section>
        <CategoryFilter
          categories={blog.categories}
          activeSlug={category.slug}
        />

        {posts.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} category={category} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-base text-muted-foreground">
            No articles published in this category yet.
          </p>
        )}
      </Section>
    </>
  );
}

