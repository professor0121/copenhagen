import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CtaBanner } from "@/components/common/CtaBanner";
import { IconBadge } from "@/components/common/IconBadge";
import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import { HeroSlider } from "@/components/home/HeroSlider";
import { BlogCarouselSection } from "@/components/sections/BlogCarouselSection";
import { MetricsStripSection } from "@/components/sections/MetricsStripSection";
import { ProcessStepsSection } from "@/components/sections/ProcessStepsSection";
import { ServicesCarouselSection } from "@/components/sections/ServicesCarouselSection";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { BlogCategory, BlogPost } from "@/types/blog";
import type {
  HomePageContent,
  PublicWorkItem,
  ServiceItem,
  SharedSectionsContent,
} from "@/types/site";

interface HomeSectionsProps {
  content: HomePageContent;
  services: ServiceItem[];
  posts: BlogPost[];
  categories: BlogCategory[];
  works: PublicWorkItem[];
  shared: SharedSectionsContent;
}

const STACK_ITEMS = [
  "Next.js App Router",
  "Strict TypeScript",
  "Tailwind CSS + Tokens",
  "shadcn/ui + Radix",
  "GSAP + Lenis",
  "Zustand + TanStack Query",
  "Axios + Zod",
  "JSON-LD + Metadata API",
] as const;

const TOKEN_SWATCHES = [
  { label: "--brand-forest", hex: "#1E3B2F", cssVar: "var(--brand-forest)" },
  { label: "--brand-sage", hex: "#7F8C6A", cssVar: "var(--brand-sage)" },
  { label: "--brand-sand", hex: "#C8B48A", cssVar: "var(--brand-sand)" },
  { label: "--brand-cream", hex: "#F5F0E6", cssVar: "var(--brand-cream)" },
] as const;

export function HomeSections({
  content,
  services,
  posts,
  categories,
  works,
  shared,
}: HomeSectionsProps) {
  const featuredPosts = posts.slice(0, 6);
  const featuredWork = works[0];
  return (
    <div>
      {/* 1. Home Hero Slider */}
      <HeroSlider slides={content.heroSlides} />

      {/* 2. Metrics Strip */}
      <MetricsStripSection
        items={shared.metricsStrip}
        className="bg-surface/40"
      />

      {/* 3. Core Engineering Pillars */}
      <Section id="capabilities" className="border-t border-border">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-secondary">
              Core Engineering Pillars
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {content.pillarsHeading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            {content.pillarsSubheading}
          </p>
        </div>

        <RevealGroup
          mode="scroll"
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
          {content.pillars.map((pillar) => (
            <Card
              key={pillar.id}
              data-reveal
              className="group flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-md"
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex rounded-full border border-border bg-background px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-secondary">
                    {pillar.tag}
                  </span>
                  <IconBadge name={pillar.icon} />
                </div>
                <CardTitle className="mt-4 text-xl">{pillar.title}</CardTitle>
                <CardDescription className="mt-2">
                  {pillar.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex justify-end pt-0">
                <Link
                  href="/services"
                  aria-label={`Explore ${pillar.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-200 group-hover:border-secondary group-hover:bg-primary group-hover:text-primary-foreground"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </RevealGroup>
      </Section>

      {/* 4. Enterprise Services Carousel */}
      <ServicesCarouselSection
        id="services-carousel"
        heading={content.servicesCarouselHeading}
        subheading={content.servicesCarouselSubheading}
        services={services}
        className="bg-surface/50"
      />

      {/* 5. Consistent Delivery Process */}
      <ProcessStepsSection
        eyebrow={shared.processSection.eyebrow}
        heading={shared.processSection.heading}
        subheading={shared.processSection.subheading}
        steps={shared.processSection.steps}
      />

      {/* 6. Common Hero Pattern & Design System Tokens */}
      <Section id="architecture" className="border-t border-border bg-surface/50">
        <RevealGroup
          mode="scroll"
          className="grid gap-8 lg:grid-cols-2 lg:items-stretch"
        >
          <Card data-reveal className="flex flex-col justify-between">
            <CardHeader>
              <p className="font-mono text-xs text-muted-foreground">
                Public Works / {featuredWork?.year ?? "2026"}
              </p>
              <span className="mt-3 inline-flex w-fit rounded-full border border-border bg-background px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-secondary">
                {featuredWork?.category ?? "Public Works Spotlight"}
              </span>
              <CardTitle className="mt-4 text-2xl sm:text-3xl">
                {featuredWork?.title ?? "Explore Copenhagen Public Works"}
              </CardTitle>
              <CardDescription className="mt-3 text-base">
                {featuredWork?.summary ??
                  "Real-world engineering builds, benchmarks, and CMS workflows stored in Payload CMS + Cloudflare D1."}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-2">
              {works.length > 1 ? (
                <ul className="space-y-1.5 border-t border-border pt-4 text-sm text-foreground">
                  {works.slice(0, 3).map((item) => (
                    <li key={item.slug} className="flex items-center justify-between gap-2">
                      <Link
                        href={item.href}
                        className="truncate transition-colors hover:text-secondary"
                      >
                        {item.title}
                      </Link>
                      <span className="shrink-0 font-mono text-xs text-muted-foreground">
                        {item.year}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-secondary"
                >
                  All Public Works &rarr;
                </Link>
                {featuredWork ? (
                  <Link
                    href={featuredWork.href}
                    className="rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-secondary"
                  >
                    Inspect Latest &rarr;
                  </Link>
                ) : null}
                <Link
                  href="/blog"
                  className="rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-secondary"
                >
                  Blog &rarr;
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card data-reveal>
            <CardHeader>
              <span className="font-mono text-xs uppercase tracking-wider text-secondary">
                Live Design Tokens
              </span>
              <CardTitle className="mt-1">
                CSS Custom Properties &amp; Stack
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {TOKEN_SWATCHES.map((token) => (
                  <div
                    key={token.label}
                    className="rounded-xl border border-border bg-background p-2.5"
                  >
                    <div
                      className="h-10 w-full rounded-lg border border-border"
                      style={{ backgroundColor: token.cssVar }}
                      aria-hidden="true"
                    />
                    <p className="mt-2 font-mono text-[11px] font-semibold text-foreground">
                      {token.hex}
                    </p>
                    <p className="truncate font-mono text-[10px] text-muted-foreground">
                      {token.label}
                    </p>
                  </div>
                ))}
              </div>

              <ul className="grid gap-2.5 border-t border-border pt-5 sm:grid-cols-2">
                {STACK_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </RevealGroup>
      </Section>

      {/* 7. Latest Engineering & Editorial Journal Carousel */}
      <BlogCarouselSection
        eyebrow="6 Editorial Verticals"
        heading="Latest Across Markets, Tech, Global News & More"
        subheading="Browse curated briefings across Share Market, Technology & AI, Global Economy, Personal Finance, Business, and Lifestyle."
        posts={featuredPosts}
        categories={categories}
      />

      {/* 8. Common CTA Banner */}
      <CtaBanner
        title={content.ctaBanner.title}
        description={content.ctaBanner.description}
        actionLabel={content.ctaBanner.action.label}
        actionHref={content.ctaBanner.action.href}
        trackingLocation="home_cta_banner"
      />
    </div>
  );
}
