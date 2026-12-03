import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqGridSection } from "@/components/sections/FaqGridSection";
import { MetricsStripSection } from "@/components/sections/MetricsStripSection";
import { ProcessStepsSection } from "@/components/sections/ProcessStepsSection";
import { ServicesCarouselSection } from "@/components/sections/ServicesCarouselSection";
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
  getContactPageContent,
  getFaqsContent,
  getPricingPageContent,
  getServicesCatalogContent,
  getSharedSectionsContent,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageSchema } from "@/lib/seo/structured-data";

interface ContactPageProps {
  searchParams: Promise<{ plan?: string }>;
}

export function generateMetadata(): Metadata {
  const contact = getContactPageContent();
  return buildPageMetadata({
    title: contact.seo.title,
    description: contact.seo.description,
    keywords: contact.seo.keywords,
    path: "/contact",
  });
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const contact = getContactPageContent();
  const { plan } = await searchParams;
  const shared = getSharedSectionsContent();
  const { services } = getServicesCatalogContent();
  const pricing = getPricingPageContent();
  const faqs = getFaqsContent();

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: contact.seo.title,
          description: contact.seo.description,
          path: "/contact",
        })}
      />

      {/* 1. Common Hero */}
      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
        eyebrow={contact.eyebrow}
        title={contact.title}
        subtitle={contact.subtitle}
      />

      {/* 2. Metrics Strip */}
      <MetricsStripSection items={shared.metricsStrip} />

      {/* 3. Inquiry Form & Direct Channels + Studio Image */}
      <Section className="border-t border-border bg-surface/50">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContactForm
              heading={contact.formHeading}
              subheading={contact.formSubheading}
              inquiryTypes={contact.inquiryTypes}
              initialPlan={plan}
            />
          </div>

          <aside className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle as="h2">{contact.detailsHeading}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                {contact.details.map((item) => (
                  <div key={item.label}>
                    <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 inline-block font-semibold text-foreground underline-offset-4 hover:underline"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 font-semibold text-foreground">
                        {item.value}
                      </p>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="group overflow-hidden rounded-2xl border border-border bg-surface p-2 shadow-sm">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-muted">
                <Image
                  src={contact.studioImage}
                  alt={contact.studioImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <p className="rounded-xl border border-border bg-background p-5 text-xs leading-relaxed text-muted-foreground">
              {contact.responseNote}
            </p>
          </aside>
        </div>
      </Section>

      {/* 4. What Happens Next */}
      <ProcessStepsSection
        eyebrow="Onboarding"
        heading={shared.processSection.heading}
        subheading={shared.processSection.subheading}
        steps={shared.processSection.steps}
      />

      {/* 5. Capabilities Carousel */}
      <ServicesCarouselSection
        eyebrow="Capabilities"
        heading="Explore Service Tracks"
        subheading="Not sure which scope fits? Browse our engineering and SEO tracks."
        services={services}
        className="bg-surface/50"
      />

      {/* 6. Engagement Tiers Snapshot */}
      <Section className="border-t border-border">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-secondary">
            Engagement Models
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Structured Partnership Tiers
          </h2>
        </div>

        <RevealGroup mode="scroll" className="mt-8 grid gap-6 md:grid-cols-3">
          {pricing.tiers.map((tier) => (
            <Card
              key={tier.id}
              data-reveal
              className="flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-md"
            >
              <CardHeader>
                <span className="font-mono text-xs uppercase tracking-wider text-secondary">
                  {tier.priceLabel}
                </span>
                <CardTitle className="mt-2">{tier.name}</CardTitle>
                <CardDescription className="mt-2">
                  {tier.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" size="sm" className="w-full">
                  <Link href="/pricing">
                    <span>Compare Tiers</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </RevealGroup>
      </Section>

      {/* 7. Frequently Asked Questions */}
      <FaqGridSection faqs={faqs} className="bg-surface/50" />

      {/* 8. Common CTA Banner */}
      <CtaBanner
        title="Explore our engineering journal while you plan"
        description="Read practical deep dives on Next.js architecture, CSS custom properties, and technical SEO."
        actionLabel="Read Journal"
        actionHref="/blog"
        trackingLocation="contact_cta"
      />
    </>
  );
}
