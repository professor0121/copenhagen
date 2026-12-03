import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import { FaqGridSection } from "@/components/sections/FaqGridSection";
import { MetricsStripSection } from "@/components/sections/MetricsStripSection";
import { ProcessStepsSection } from "@/components/sections/ProcessStepsSection";
import { ServicesCarouselSection } from "@/components/sections/ServicesCarouselSection";
import { StandardsGridSection } from "@/components/sections/StandardsGridSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getFaqsContent,
  getPricingPageContent,
  getServicesCatalogContent,
  getSharedSectionsContent,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageSchema } from "@/lib/seo/structured-data";
import { cn } from "@/lib/utils";

export function generateMetadata(): Metadata {
  const pricing = getPricingPageContent();
  return buildPageMetadata({
    title: pricing.seo.title,
    description: pricing.seo.description,
    keywords: pricing.seo.keywords,
    path: "/pricing",
  });
}

export default function PricingPage() {
  const pricing = getPricingPageContent();
  const faqs = getFaqsContent();
  const shared = getSharedSectionsContent();
  const { services } = getServicesCatalogContent();

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: pricing.seo.title,
          description: pricing.seo.description,
          path: "/pricing",
        })}
      />

      {/* 1. Common Hero */}
      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Pricing", href: "/pricing" },
        ]}
        eyebrow={pricing.eyebrow}
        title={pricing.title}
        subtitle={pricing.subtitle}
      />

      {/* 2. Metrics Strip */}
      <MetricsStripSection items={shared.metricsStrip} />

      {/* 3. Pricing Tiers Grid */}
      <Section className="border-t border-border bg-surface/50">
        <RevealGroup mode="scroll" className="grid gap-6 lg:grid-cols-3">
          {pricing.tiers.map((tier) => (
            <Card
              key={tier.id}
              data-reveal
              className={cn(
                "group flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md",
                tier.highlighted
                  ? "border-primary shadow-md"
                  : "hover:border-secondary"
              )}
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle as="h2" className="text-xl">
                    {tier.name}
                  </CardTitle>
                  {tier.badge ? (
                    <span className="rounded-full bg-primary px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary-foreground">
                      {tier.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
                  {tier.priceLabel}
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  {tier.billingNote}
                </p>
                <CardDescription className="mt-3">
                  {tier.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between space-y-6">
                <ul className="space-y-2.5 border-t border-border pt-5">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  variant={tier.highlighted ? "default" : "outline"}
                  className="w-full"
                >
                  <Link href={tier.cta.href}>
                    <span>{tier.cta.label}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </RevealGroup>
      </Section>

      {/* 4. Included Baseline Standards */}
      <StandardsGridSection
        eyebrow={shared.standardsSection.eyebrow}
        heading={shared.standardsSection.heading}
        subheading={shared.standardsSection.subheading}
        items={shared.standardsSection.items}
      />

      {/* 5. Services Overview Carousel */}
      <ServicesCarouselSection
        eyebrow="Included Capabilities"
        heading="Explore Core Services"
        subheading="Each engagement draws from our modular engineering, design-system, and SEO practices."
        services={services}
        className="bg-surface/50"
      />

      {/* 6. Delivery Process */}
      <ProcessStepsSection
        eyebrow={shared.processSection.eyebrow}
        heading={shared.processSection.heading}
        subheading={shared.processSection.subheading}
        steps={shared.processSection.steps}
      />

      {/* 7. Frequently Asked Questions */}
      <FaqGridSection
        heading={pricing.faqHeading}
        subheading={pricing.faqSubheading}
        faqs={faqs}
        className="bg-surface/50"
      />

      {/* 8. Common CTA Banner */}
      <CtaBanner
        title="Ready to scope your engagement?"
        description="Tell us about your platform goals and timeline to receive a tailored milestone plan."
        actionLabel="Start Inquiry"
        actionHref="/contact"
        trackingLocation="pricing_cta"
      />
    </>
  );
}
