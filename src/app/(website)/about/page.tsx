import type { Metadata } from "next";
import Image from "next/image";
import { CtaBanner } from "@/components/common/CtaBanner";
import { IconBadge } from "@/components/common/IconBadge";
import { PageHeader } from "@/components/common/PageHeader";
import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import { BlogCarouselSection } from "@/components/sections/BlogCarouselSection";
import { MetricsStripSection } from "@/components/sections/MetricsStripSection";
import { StandardsGridSection } from "@/components/sections/StandardsGridSection";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  fetchBlogContent,
  getAboutPageContent,
  getSharedSectionsContent,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageSchema } from "@/lib/seo/structured-data";

export function generateMetadata(): Metadata {
  const about = getAboutPageContent();
  return buildPageMetadata({
    title: about.seo.title,
    description: about.seo.description,
    keywords: about.seo.keywords,
    path: "/about",
  });
}

export default async function AboutPage() {
  const about = getAboutPageContent();
  const blog = await fetchBlogContent();
  const shared = getSharedSectionsContent();
  const featuredPosts = blog.posts.filter((_, idx) => idx % 2 === 0);

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: about.seo.title,
          description: about.seo.description,
          path: "/about",
        })}
      />

      {/* 1. Common Hero */}
      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
        eyebrow={about.eyebrow}
        title={about.title}
        subtitle={about.subtitle}
      />

      {/* 2. Metrics Strip */}
      <MetricsStripSection items={shared.metricsStrip} />

      {/* 3. Engineering Philosophy Split + Studio Imagery */}
      <Section className="border-t border-border bg-surface/50">
        <RevealGroup
          mode="scroll"
          className="grid items-center gap-10 lg:grid-cols-12"
        >
          <div data-reveal className="space-y-5 lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-wider text-secondary">
              Philosophy
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {about.storyHeading}
            </h2>
            {about.storyParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div data-reveal className="lg:col-span-6">
            <div className="group overflow-hidden rounded-2xl border border-border bg-surface p-2 shadow-sm">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-muted">
                <Image
                  src={about.storyImage}
                  alt={about.storyImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </RevealGroup>
      </Section>

      {/* 4. Operating Principles */}
      <Section className="border-t border-border">
        <p className="font-mono text-xs uppercase tracking-wider text-secondary">
          Principles
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {about.valuesHeading}
        </h2>
        <RevealGroup mode="scroll" className="mt-8 grid gap-6 md:grid-cols-2">
          {about.values.map((value) => (
            <Card
              key={value.id}
              data-reveal
              className="group transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-md"
            >
              <CardHeader>
                <IconBadge name={value.icon} />
                <CardTitle className="mt-4">{value.title}</CardTitle>
                <CardDescription className="mt-2">
                  {value.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </RevealGroup>
      </Section>

      {/* 5. Engineering Baseline Standards */}
      <StandardsGridSection
        eyebrow={shared.standardsSection.eyebrow}
        heading={shared.standardsSection.heading}
        subheading={shared.standardsSection.subheading}
        items={shared.standardsSection.items}
        className="bg-surface/50"
      />

      {/* 6. Core Practice Leads */}
      <Section className="border-t border-border">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-secondary">
            Leadership
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {about.teamHeading}
          </h2>
          <p className="mt-2 text-base text-muted-foreground">
            {about.teamSubheading}
          </p>
        </div>

        <RevealGroup mode="scroll" className="mt-8 grid gap-6 md:grid-cols-3">
          {about.team.map((member) => (
            <Card
              key={member.id}
              data-reveal
              className="transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-md"
            >
              <CardHeader>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
                  {member.role}
                </span>
                <CardTitle className="mt-2">{member.name}</CardTitle>
                <CardDescription className="mt-2">{member.bio}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </RevealGroup>
      </Section>

      {/* 7. Journal Carousel */}
      <BlogCarouselSection
        heading="Editorial Notes & Briefings"
        subheading="Recent publications across markets, technology & AI, global economy, and personal finance."
        posts={featuredPosts}
        categories={blog.categories}
        className="bg-surface/50"
      />

      {/* 8. Common CTA Banner */}
      <CtaBanner
        title="Explore how we structure engagements"
        description="Review our service capabilities or reach out to discuss your upcoming web platform."
        actionLabel="View Services"
        actionHref="/services"
        trackingLocation="about_cta"
      />
    </>
  );
}
