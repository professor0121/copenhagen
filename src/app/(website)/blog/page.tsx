import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AdSlot } from "@/components/blog/AdSlot";
import { BlogBrowser } from "@/components/blog/BlogBrowser";
import { NewsletterCard } from "@/components/blog/NewsletterCard";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import { BlogCarouselSection } from "@/components/sections/BlogCarouselSection";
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
  fetchBlogContent,
  getServicesCatalogContent,
  getSharedSectionsContent,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageSchema } from "@/lib/seo/structured-data";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const blog = await fetchBlogContent();
  return buildPageMetadata({
    title: "Editorial Journal — Markets, Tech, Global News & Finance",
    description: blog.subheading,
    path: "/blog",
  });
}

export default async function BlogPage() {
  const blog = await fetchBlogContent();
  const shared = getSharedSectionsContent();
  const { services } = getServicesCatalogContent();
  const featuredPosts = blog.posts.slice(0, 6);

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
        eyebrow="Editorial Publication"
        title={blog.heading}
        subtitle={blog.subheading}
      />

      {/* 2. Metrics Strip */}
      <MetricsStripSection items={shared.metricsStrip} />

      {/* 3. Featured Editorial Carousel */}
      <BlogCarouselSection
        eyebrow="Featured Across Desks"
        heading="Editorial Highlights"
        subheading="Top briefings from our Share Market, Technology & AI, Global Economy, Personal Finance, Business, and Lifestyle desks."
        posts={featuredPosts}
        categories={blog.categories}
        prioritizeFirst
        className="bg-surface/50"
      />

      {/* 4. Interactive Search, Category Filter & Paginated Articles */}
      <Section className="border-t border-border">
        <div className="mb-8 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-secondary">
            Browse &amp; Search
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            All Published Briefings &amp; Guides
          </h2>
        </div>

        <BlogBrowser
          posts={blog.posts}
          categories={blog.categories}
          pageSize={6}
        />

        <AdSlot slotId="blog-index-banner" className="mt-10" />
      </Section>

      {/* 5. All 6 Editorial Categories */}
      <Section className="border-t border-border bg-surface/50">
        <p className="font-mono text-xs uppercase tracking-wider text-secondary">
          6 Editorial Verticals
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Explore by Category Hub
        </h2>
        <RevealGroup
          mode="scroll"
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {blog.categories.map((category) => (
            <Card
              key={category.slug}
              data-reveal
              className="group flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-md"
            >
              <CardHeader>
                <span className="font-mono text-[11px] uppercase tracking-wider text-secondary">
                  {category.isYMYL ? "Verified Sources" : "Editorial Desk"}
                </span>
                <CardTitle className="mt-1">{category.name}</CardTitle>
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

      {/* 6. Weekly Newsletter Capture */}
      <Section className="border-t border-border">
        <NewsletterCard />
      </Section>

      {/* 7. Related Capabilities Carousel */}
      <ServicesCarouselSection
        eyebrow="Agency Services"
        heading="Explore Our Development & Growth Services"
        subheading="Looking for custom Web Development, Mobile Apps, Workflow Automation, Technical SEO, or Editorial Blog Writing?"
        services={services}
        className="bg-surface/50"
      />

      {/* 8. Common CTA Banner */}
      <CtaBanner
        title="Work with Copenhagen Technology & Editorial Agency"
        description="Launch custom web and mobile software, automate manual pipelines, or scale organic traffic with SEO blog writing."
        actionLabel="Start a Project"
        actionHref="/contact"
        trackingLocation="blog_cta"
      />
    </>
  );
}
