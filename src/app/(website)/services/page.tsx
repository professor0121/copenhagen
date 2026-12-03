import type { Metadata } from "next";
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
import { ServiceCard } from "@/components/services/ServiceCard";
import {
  getFaqsContent,
  getServicesCatalogContent,
  getSharedSectionsContent,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageSchema } from "@/lib/seo/structured-data";

export function generateMetadata(): Metadata {
  const catalog = getServicesCatalogContent();
  return buildPageMetadata({
    title: catalog.seo.title,
    description: catalog.seo.description,
    keywords: catalog.seo.keywords,
    path: "/services",
  });
}

export default function ServicesPage() {
  const catalog = getServicesCatalogContent();
  const shared = getSharedSectionsContent();
  const faqs = getFaqsContent();

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: catalog.seo.title,
          description: catalog.seo.description,
          path: "/services",
        })}
      />

      {/* 1. Common Hero */}
      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ]}
        eyebrow={catalog.eyebrow}
        title={catalog.title}
        subtitle={catalog.subtitle}
      />

      {/* 2. Metrics Strip */}
      <MetricsStripSection items={shared.metricsStrip} />

      {/* 3. Featured Capabilities Carousel */}
      <ServicesCarouselSection
        eyebrow="Featured Carousel"
        heading="Capabilities Overview"
        subheading="Browse our modular services interactively or jump straight into detailed technical scope."
        services={catalog.services}
        prioritizeFirst
        className="bg-surface/50"
      />

      {/* 4. All Services Grid */}
      <Section className="border-t border-border">
        <div className="mb-8 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-secondary">
            Full Catalog
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Detailed Service Tracks
          </h2>
        </div>

        <RevealGroup mode="scroll" className="grid gap-6 md:grid-cols-2">
          {catalog.services.map((service) => (
            <ServiceCard
              key={service.slug}
              service={service}
              deliverableLimit={3}
            />
          ))}
        </RevealGroup>
      </Section>

      {/* 5. Delivery Process */}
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

      {/* 7. Frequently Asked Questions */}
      <FaqGridSection faqs={faqs} className="bg-surface/50" />

      {/* 8. Common CTA Banner */}
      <CtaBanner
        title="Need a tailored technical roadmap?"
        description="Compare engagement models on our pricing page or send us your project requirements."
        actionLabel="View Pricing"
        actionHref="/pricing"
        trackingLocation="services_cta"
      />
    </>
  );
}
