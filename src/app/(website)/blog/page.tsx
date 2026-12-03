import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlogCard } from "@/components/blog/BlogCard";
import { CategoryFilter } from "@/components/blog/CategoryFilter";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import { BlogCarouselSection } from "@/components/sections/BlogCarouselSection";
import { MetricsStripSection } from "@/components/sections/MetricsStripSection";
import { ServicesCarouselSection } from "@/components/sections/ServicesCarouselSection";
import { StandardsGridSection } from "@/components/sections/StandardsGridSection";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getBlogContent,
  getServicesCatalogContent,
  getSharedSectionsContent,
} from "@/lib/content";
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
  const shared = getSharedSectionsContent();
  const { services } = getServicesCatalogContent();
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

      {/* 1. Common Hero */}
      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
        ]}
        eyebrow="Insights & Architecture"
        title={blog.heading}
        subtitle={blog.subheading}
      />

      {/* 2. Metrics Strip */}
      <MetricsStripSection items={shared.metricsStrip} />

      {/* 3. Featured Editorial Carousel */}
      <BlogCarouselSection
        eyebrow="Featured"
        heading="Editorial Highlights"
        subheading="Browse our latest technical deep dives in the interactive carousel."
        posts={blog.posts}
        categories={blog.categories}
        prioritizeFirst
        className="bg-surface/50"
      />

      {/* 4. Category Filter & All Articles Grid */}
      <Section className="border-t border-border">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-secondary">
              Archive
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              All Published Articles
            </h2>
          </div>
          <CategoryFilter categories={blog.categories} />
        </div>

        <RevealGroup mode="scroll" className="mt-8 grid gap-6 md:grid-cols-2">
          {blog.posts.map((post) => (
            <BlogCard
              key={post.slug}
              post={post}
              category={categoryMap.get(post.categorySlug)}
            />
          ))}
        </RevealGroup>
      </Section>

      {/* 5. Topic Categories Breakdown */}
      <Section className="border-t border-border bg-surface/50">
        <p className="font-mono text-xs uppercase tracking-wider text-secondary">
          Topics
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Explore by Practice Area
        </h2>
        <RevealGroup mode="scroll" className="mt-8 grid gap-6 md:grid-cols-3">
          {blog.categories.map((category) => (
            <Card
              key={category.slug}
              data-reveal
              className="group transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-md"
            >
              <CardHeader>
                <CardTitle>{category.name}</CardTitle>
                <CardDescription className="mt-2">
                  {category.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link
                  href={`/blog/category/${category.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-secondary"
                >
                  <span>Browse {category.name}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </RevealGroup>
      </Section>

      {/* 6. Engineering Baseline */}
      <StandardsGridSection
        eyebrow={shared.standardsSection.eyebrow}
        heading={shared.standardsSection.heading}
        subheading={shared.standardsSection.subheading}
        items={shared.standardsSection.items}
      />

      {/* 7. Related Services Carousel */}
      <ServicesCarouselSection
        eyebrow="From Theory to Production"
        heading="Related Capabilities"
        subheading="Turn these architectural standards into your live Next.js web platform."
        services={services}
        className="bg-surface/50"
      />

      {/* 8. Common CTA Banner */}
      <CtaBanner
        title="Have a technical challenge in mind?"
        description="Connect with our engineering team to review your architecture or SEO roadmap."
        actionLabel="Get in Touch"
        actionHref="/contact"
        trackingLocation="blog_cta"
      />
    </>
  );
}
