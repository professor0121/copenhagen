import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import { BlogCarouselSection } from "@/components/sections/BlogCarouselSection";
import { ServicesCarouselSection } from "@/components/sections/ServicesCarouselSection";
import { ArticleSchema } from "@/components/seo/ArticleSchema";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getBlogCategoryBySlug,
  getBlogContent,
  getBlogPostBySlug,
  getServicesCatalogContent,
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

  const blog = getBlogContent();
  const category = getBlogCategoryBySlug(post.categorySlug);
  const relatedPosts = blog.posts.filter((item) => item.slug !== post.slug);
  const { services } = getServicesCatalogContent();

  return (
    <>
      <ArticleSchema post={post} />

      {/* 1. Common Hero */}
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

      {/* 2. Article Cover Image & Metadata Strip */}
      <Section className="py-10 md:py-12">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface p-2 shadow-sm">
          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-xl bg-muted">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 pt-4 pb-2 text-xs text-muted-foreground sm:text-sm">
            <span>
              By <strong className="text-foreground">{post.author.name}</strong>{" "}
              &middot; {post.author.role}
            </span>
            <div className="flex items-center gap-4 font-mono">
              <time dateTime={post.publishedAt}>{post.publishedAt}</time>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readingTimeMinutes} min read
              </span>
            </div>
          </div>
        </div>
      </Section>

      {/* 3. Article Body & Section Outline */}
      <Section className="border-t border-border bg-surface/50">
        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <Card className="lg:sticky lg:top-24">
              <CardHeader>
                <span className="font-mono text-xs uppercase tracking-wider text-secondary">
                  In This Article
                </span>
                <CardTitle className="mt-1 text-lg">Outline</CardTitle>
                <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                  {post.sections.map((section, idx) => (
                    <li key={section.heading}>
                      <span className="font-mono text-xs text-secondary">
                        0{idx + 1}.{" "}
                      </span>
                      <span className="text-foreground">{section.heading}</span>
                    </li>
                  ))}
                </ul>
              </CardHeader>
            </Card>
          </aside>

          <article className="space-y-10 lg:col-span-8">
            {post.sections.map((section) => (
              <div key={section.heading} className="space-y-4">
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
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border bg-background px-3 py-1 font-mono text-xs font-medium text-foreground"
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
        </div>
      </Section>

      {/* 4. Practice Takeaways */}
      <Section className="border-t border-border">
        <p className="font-mono text-xs uppercase tracking-wider text-secondary">
          Key Sections
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Article Summary
        </h2>
        <RevealGroup mode="scroll" className="mt-8 grid gap-6 md:grid-cols-2">
          {post.sections.map((section) => (
            <Card key={section.heading} data-reveal>
              <CardHeader>
                <CardTitle className="text-lg">{section.heading}</CardTitle>
                <CardDescription className="mt-2">
                  {section.paragraphs[0]}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </RevealGroup>
      </Section>

      {/* 5. More Articles Carousel */}
      <BlogCarouselSection
        eyebrow="Keep Reading"
        heading="More from the Journal"
        subheading="Explore additional engineering notes and technical SEO guides."
        posts={relatedPosts}
        categories={blog.categories}
        className="bg-surface/50"
      />

      {/* 6. Browse Categories */}
      <Section className="border-t border-border">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-secondary">
              Topics
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
              Browse by Category
            </h2>
          </div>
          <CategoryFilter
            categories={blog.categories}
            activeSlug={post.categorySlug}
          />
        </div>
      </Section>

      {/* 7. Related Capabilities Carousel */}
      <ServicesCarouselSection
        eyebrow="Implementation"
        heading="Related Services"
        subheading="See how Copenhagen puts these engineering patterns into production."
        services={services}
        className="bg-surface/50"
      />

      {/* 8. Common CTA Banner */}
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
