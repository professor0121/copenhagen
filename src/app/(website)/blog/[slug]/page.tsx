import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { ArticleSchema } from "@/components/seo/ArticleSchema";
import {
  getBlogCategoryBySlug,
  getBlogContent,
  getBlogPostBySlug,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getBlogContent().posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const category = getBlogCategoryBySlug(post.categorySlug);

  return (
    <>
      <ArticleSchema post={post} />

      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          ...(category
            ? [
                {
                  name: category.name,
                  href: `/blog/category/${category.slug}`,
                },
              ]
            : []),
          { name: post.title, href: `/blog/${post.slug}` },
        ]}
        eyebrow={category?.name ?? post.categorySlug}
        title={post.title}
        subtitle={post.excerpt}
      />

      <Section>
        <article className="mx-auto max-w-3xl">
          <div className="mb-8 flex flex-wrap items-center gap-4 border-b border-border pb-5 text-sm text-muted-foreground">
            <span>
              By <strong className="text-foreground">{post.author.name}</strong>{" "}
              ({post.author.role})
            </span>
            <span>&middot;</span>
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            <span>&middot;</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {post.readingTimeMinutes} min read
            </span>
          </div>

          <div className="space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-muted-foreground sm:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All articles
            </Link>
          </div>
        </article>
      </Section>

      <CtaBanner
        title="Applying these patterns to your website?"
        description="Explore our Next.js engineering and technical SEO services or start a conversation."
        actionLabel="Explore Services"
        actionHref="/services"
        trackingLocation={`blog_${post.slug}_cta`}
      />
    </>
  );
}

