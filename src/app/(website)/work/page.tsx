import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CtaBanner } from "@/components/common/CtaBanner";
import { HorizontalCarousel } from "@/components/common/HorizontalCarousel";
import { PageHeader } from "@/components/common/PageHeader";
import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import { FaqGridSection } from "@/components/sections/FaqGridSection";
import { MetricsStripSection } from "@/components/sections/MetricsStripSection";
import { ProcessStepsSection } from "@/components/sections/ProcessStepsSection";
import { StandardsGridSection } from "@/components/sections/StandardsGridSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  fetchWorksCatalogContent,
  getFaqsContent,
  getSharedSectionsContent,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageSchema } from "@/lib/seo/structured-data";

export const revalidate = 60;

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Public Works & Case Studies",
    description:
      "Explore Copenhagen's public engineering works, editorial benchmarks, and verified Core Web Vitals case studies.",
    path: "/work",
  });
}

export default async function PublicWorksPage() {
  const worksCatalog = await fetchWorksCatalogContent();
  const shared = getSharedSectionsContent();
  const faqs = getFaqsContent();

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: worksCatalog.seo.title,
          description: worksCatalog.seo.description,
          path: "/work",
        })}
      />

      {/* 1. Common Hero */}
      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Public Works", href: "/work" },
        ]}
        eyebrow={worksCatalog.eyebrow}
        title={worksCatalog.title}
        subtitle={worksCatalog.subtitle}
      />

      {/* 2. Verified Benchmarks Strip */}
      <MetricsStripSection items={shared.metricsStrip} />

      {/* 3. Interactive Public Works Carousel */}
      <Section className="border-t border-border bg-surface/50">
        <HorizontalCarousel
          label="Featured Public Works"
          itemClassName="w-[85%] sm:w-[68%] lg:w-[calc((100%-1.5rem)/2)]"
          headerExtra={
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-secondary">
                Highlights
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Featured Case Studies
              </h2>
            </div>
          }
          items={worksCatalog.works.map((work, idx) => (
            <Card
              key={work.slug}
              className="group flex h-full flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-md"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-muted">
                  <Image
                    src={work.image}
                    alt={work.imageAlt}
                    fill
                    priority={idx === 0}
                    fetchPriority={idx === 0 ? "high" : "auto"}
                    quality={75}
                    sizes="(max-width: 768px) 90vw, 46vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge>{work.category}</Badge>
                    <span className="font-mono text-xs text-muted-foreground">
                      {work.year}
                    </span>
                  </div>
                  <CardTitle className="mt-3 text-xl">{work.title}</CardTitle>
                  <CardDescription className="mt-2">
                    {work.summary}
                  </CardDescription>
                </CardHeader>
              </div>
              <CardContent>
                <Link
                  href={work.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-secondary"
                >
                  <span>Inspect Implementation</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          ))}
        />
      </Section>

      {/* 4. Complete Public Works Breakdown */}
      <Section className="border-t border-border">
        <div className="mb-8 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-secondary">
            Architecture &amp; Outcomes
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Detailed Works &amp; Deliverables
          </h2>
        </div>

        <RevealGroup mode="scroll" className="grid gap-6 md:grid-cols-2">
          {worksCatalog.works.map((work) => (
            <Card
              key={work.slug}
              data-reveal
              className="flex flex-col justify-between transition-all duration-300 hover:border-secondary hover:shadow-md"
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline">{work.category}</Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {work.year}
                  </span>
                </div>
                <CardTitle className="mt-3 text-xl">{work.title}</CardTitle>
                <CardDescription className="mt-2">
                  {work.summary}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-5">
                {work.metrics.length > 0 ? (
                  <div className="rounded-xl border border-border bg-surface p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-secondary">
                      Measured Outcomes
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-foreground">
                      {work.metrics.map((metric) => (
                        <li key={metric} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                            aria-hidden="true"
                          />
                          <span>{metric}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {work.deliverables.length > 0 ? (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      Deliverables
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-muted-foreground sm:text-sm">
                      {work.deliverables.map((item) => (
                        <li key={item}>&bull; {item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <Link
                  href={work.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-secondary"
                >
                  <span>Inspect Implementation</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </RevealGroup>
      </Section>

      {/* 5. Three-Phase Methodology */}
      <ProcessStepsSection
        eyebrow={shared.processSection.eyebrow}
        heading={shared.processSection.heading}
        subheading={shared.processSection.subheading}
        steps={shared.processSection.steps}
        className="bg-surface/50"
      />

      {/* 6. Engineering Baseline */}
      <StandardsGridSection
        eyebrow={shared.standardsSection.eyebrow}
        heading={shared.standardsSection.heading}
        subheading={shared.standardsSection.subheading}
        items={shared.standardsSection.items}
      />

      {/* 7. FAQs */}
      <FaqGridSection faqs={faqs} className="bg-surface/50" />

      {/* 8. Common CTA Banner */}
      <CtaBanner
        title="Ready to launch a product or automate your workflow?"
        description="Book custom Web Development, Mobile Apps, Workflow Automation, Technical SEO, or Editorial Blog Writing with our team."
        actionLabel="View Packages"
        actionHref="/pricing"
        trackingLocation="work_cta"
      />
    </>
  );
}
