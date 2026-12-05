import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { AdSlot } from "@/components/blog/AdSlot";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { EditorialDisclaimer } from "@/components/blog/EditorialDisclaimer";
import { NewsletterCard } from "@/components/blog/NewsletterCard";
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
  fetchBlogCategoryBySlug,
  fetchBlogContent,
  fetchBlogPostBySlug,
  getServicesCatalogContent,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

function toAnchorId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const blog = await fetchBlogContent();
  return blog.posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchBlogPostBySlug(slug);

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
    ogImage: post.image,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = await fetchBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const blog = await fetchBlogContent();
  const category = await fetchBlogCategoryBySlug(post.categorySlug);
  const relatedPosts = blog.posts
    .filter((item) => item.slug !== post.slug)
    .sort((a, b) =>
      a.categorySlug === post.categorySlug && b.categorySlug !== post.categorySlug
        ? -1
        : 1
    )
    .slice(0, 4);
  const { services } = getServicesCatalogContent();
  const showFinancialDisclaimer = Boolean(post.isYMYL || category?.isYMYL);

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
              fetchPriority="high"
              quality={75}
              sizes="(max-width: 1200px) 94vw, 1160px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 pt-4 pb-2 text-xs text-muted-foreground sm:text-sm">
            <span>
              By <strong className="text-foreground">{post.author.name}</strong>{" "}
              &middot; {post.author.role}
            </span>
            <div className="flex flex-wrap items-center gap-4 font-mono">
              <span>
                Published{" "}
                <time dateTime={post.publishedAt}>{post.publishedAt}</time>
              </span>
              {post.updatedAt ? (
                <span>
                  Updated{" "}
                  <time dateTime={post.updatedAt}>{post.updatedAt}</time>
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readingTimeMinutes} min read
              </span>
            </div>
          </div>
        </div>
      </Section>

      {/* 3. Article Body, Jump-Link Outline & YMYL Disclaimer */}
      <Section className="border-t border-border bg-surface/50">
        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <Card className="lg:sticky lg:top-24">
              <CardHeader>
                <span className="font-mono text-xs uppercase tracking-wider text-secondary">
                  In This Article
                </span>
                <CardTitle className="mt-1 text-lg">Contents</CardTitle>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {post.sections.map((section, idx) => {
                    const anchorId = toAnchorId(section.heading);
                    return (
                      <li key={section.heading}>
                        <a
                          href={`#${anchorId}`}
                          className="inline-flex items-start gap-2 text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <span className="font-mono text-xs text-secondary">
                            0{idx + 1}.
                          </span>
                          <span>{section.heading}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </CardHeader>
            </Card>
          </aside>

          <article className="space-y-8 lg:col-span-8">
            {showFinancialDisclaimer ? (
              <EditorialDisclaimer categoryName={category?.name} />
            ) : null}

            <AdSlot slotId="article-top-banner" />

            <div className="space-y-10">
              {post.sections.map((section) => {
                const anchorId = toAnchorId(section.heading);
                return (
                  <div
                    key={section.heading}
                    id={anchorId}
                    className="scroll-mt-24 space-y-4"
                  >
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
                );
              })}
            </div>

            <AdSlot slotId="article-bottom-rectangle" format="rectangle" />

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

      {/* 4. Key Takeaways */}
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
        subheading="Explore related briefings across our 6 editorial categories."
        posts={relatedPosts}
        categories={blog.categories}
        className="bg-surface/50"
      />

      {/* 6. Newsletter Capture & Category Hub Filter */}
      <Section className="border-t border-border space-y-10">
        <NewsletterCard topic={post.categorySlug} />

        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-secondary">
              Topics
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
              Browse All Categories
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
        heading="Related Capabilities"
        subheading="Turn editorial authority and fast architecture into measurable organic growth."
        services={services}
        className="bg-surface/50"
      />

      {/* 8. Common CTA Banner */}
      <CtaBanner
        title="Interested in custom content platforms or sponsorships?"
        description="Connect with the Copenhagen team to discuss editorial partnerships or web engineering."
        actionLabel="Get in Touch"
        actionHref="/contact"
        trackingLocation={`blog_${post.slug}_cta`}
      />
    </>
  );
}
