import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/blog/BlogCard";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { EditorialDisclaimer } from "@/components/blog/EditorialDisclaimer";
import { NewsletterCard } from "@/components/blog/NewsletterCard";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import { FaqGridSection } from "@/components/sections/FaqGridSection";
import { MetricsStripSection } from "@/components/sections/MetricsStripSection";
import { ServicesCarouselSection } from "@/components/sections/ServicesCarouselSection";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  fetchBlogCategoryBySlug,
  fetchBlogContent,
  fetchBlogPostsByCategory,
  getFaqsContent,
  getServicesCatalogContent,
  getSharedSectionsContent,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageSchema } from "@/lib/seo/structured-data";

interface BlogCategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const blog = await fetchBlogContent();
  return blog.categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogCategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await fetchBlogCategoryBySlug(slug);

  if (!category) {
    return buildPageMetadata({
      title: "Category Not Found",
      path: `/blog/category/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${category.name} — Editorial Desk`,
    description: category.description,
    path: `/blog/category/${category.slug}`,
  });
}

export default async function BlogCategoryPage({
  params,
}: BlogCategoryPageProps) {
  const { slug } = await params;
  const blog = await fetchBlogContent();
  const category = await fetchBlogCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const posts = await fetchBlogPostsByCategory(category.slug);
  const shared = getSharedSectionsContent();
  const { services } = getServicesCatalogContent();
  const faqs = getFaqsContent();

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: `${category.name} — ${blog.heading}`,
          description: category.description,
          path: `/blog/category/${category.slug}`,
        })}
      />

      {/* 1. Common Hero */}
      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: category.name, href: `/blog/category/${category.slug}` },
        ]}
        eyebrow="Editorial Vertical"
        title={category.name}
        subtitle={category.description}
      />

      {/* 2. Metrics Strip */}
      <MetricsStripSection items={shared.metricsStrip} />

      {/* 3. Category Filter & Filtered Articles Grid */}
      <Section className="border-t border-border bg-surface/50">
        {category.isYMYL ? (
          <EditorialDisclaimer categoryName={category.name} />
        ) : null}

        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <CategoryFilter
            categories={blog.categories}
            activeSlug={category.slug}
          />
          <p className="font-mono text-xs text-muted-foreground">
            {posts.length} {posts.length === 1 ? "article" : "articles"}
          </p>
        </div>

        {posts.length > 0 ? (
          <RevealGroup mode="scroll" className="mt-8 grid gap-6 md:grid-cols-2">
            {posts.map((post, idx) => (
              <BlogCard
                key={post.slug}
                post={post}
                category={category}
                priority={idx === 0}
              />
            ))}
          </RevealGroup>
        ) : (
          <p className="mt-8 text-base text-muted-foreground">
            No articles published in this category yet.
          </p>
        )}
      </Section>

      {/* 4. Browse All 6 Categories */}
      <Section className="border-t border-border">
        <p className="font-mono text-xs uppercase tracking-wider text-secondary">
          Topics
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          All Editorial Categories
        </h2>
        <RevealGroup
          mode="scroll"
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {blog.categories.map((item) => (
            <Card
              key={item.slug}
              data-reveal
              className="transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-md"
            >
              <CardHeader>
                <CardTitle>{item.name}</CardTitle>
                <CardDescription className="mt-2">
                  {item.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link
                  href={`/blog/category/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-secondary"
                >
                  <span>View Articles</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </RevealGroup>
      </Section>

      {/* 5. Category Newsletter Subscription */}
      <Section className="border-t border-border bg-surface/50">
        <NewsletterCard
          topic={category.slug}
          heading={`Get ${category.name} Briefings`}
          description={`Subscribe for weekly research-backed updates from our ${category.name} desk.`}
        />
      </Section>

      {/* 6. Related Capabilities Carousel */}
      <ServicesCarouselSection
        eyebrow="Capabilities"
        heading="Explore Our Services"
        subheading="Turn editorial research into reliable Next.js software."
        services={services}
      />

      {/* 7. Frequently Asked Questions */}
      <FaqGridSection faqs={faqs} className="bg-surface/50" />

      {/* 8. Common CTA Banner */}
      <CtaBanner
        title="Ready to collaborate with Copenhagen?"
        description="Start a project conversation about web engineering, editorial platforms, or sponsorships."
        actionLabel="Get in Touch"
        actionHref="/contact"
        trackingLocation={`blog_category_${category.slug}_cta`}
      />
    </>
  );
}
