import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { CtaBanner } from "@/components/common/CtaBanner";
import { IconBadge } from "@/components/common/IconBadge";
import { PageHeader } from "@/components/common/PageHeader";
import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import { FaqGridSection } from "@/components/sections/FaqGridSection";
import { ServicesCarouselSection } from "@/components/sections/ServicesCarouselSection";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  getFaqsContent,
  getServiceBySlug,
  getServicesCatalogContent,
} from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getServicesCatalogContent().services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const catalog = getServicesCatalogContent();
  const otherServices = catalog.services.filter((s) => s.slug !== service.slug);
  const faqs = getFaqsContent();

  return (
    <>
      <ServiceSchema service={service} />

      {/* 1. Common Hero */}
      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: service.title, href: `/services/${service.slug}` },
        ]}
        eyebrow={service.tag}
        title={service.title}
        subtitle={service.overview}
      />

      {/* 2. Featured Visual Banner */}
      <Section className="py-10 md:py-12">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface p-2 shadow-sm">
          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-xl bg-muted">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* 3. Deliverables & Engagement Snapshot */}
      <Section className="border-t border-border bg-surface/50">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-secondary">
                Scope
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Key Deliverables
              </h2>
            </div>
            <ul className="space-y-3.5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-border bg-background p-4 text-base text-foreground"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center gap-3">
                <IconBadge name={service.icon} />
                <CardTitle>Engagement Snapshot</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Typical Timeline
                  </p>
                  <p className="mt-1 font-semibold text-foreground">
                    {service.timeline}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Ideal For
                  </p>
                  <p className="mt-1 text-foreground">{service.idealFor}</p>
                </div>
              </CardContent>
            </Card>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to all services
            </Link>
          </aside>
        </div>
      </Section>

      {/* 4. Delivery Process */}
      <Section className="border-t border-border">
        <p className="font-mono text-xs uppercase tracking-wider text-secondary">
          Execution
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Delivery Process
        </h2>
        <RevealGroup mode="scroll" className="mt-8 grid gap-6 sm:grid-cols-3">
          {service.process.map((phase) => (
            <Card
              key={phase.step}
              data-reveal
              className="transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-md"
            >
              <CardHeader>
                <span className="font-mono text-xs font-semibold text-secondary">
                  Step {phase.step}
                </span>
                <CardTitle className="mt-2 text-lg">{phase.title}</CardTitle>
                <CardDescription className="mt-2">
                  {phase.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </RevealGroup>
      </Section>

      {/* 5. Expected Outcomes */}
      <Section className="border-t border-border bg-surface/50">
        <p className="font-mono text-xs uppercase tracking-wider text-secondary">
          Impact
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Expected Outcomes
        </h2>
        <RevealGroup mode="scroll" className="mt-8 grid gap-6 md:grid-cols-3">
          {service.outcomes.map((outcome, index) => (
            <Card
              key={outcome}
              data-reveal
              className="transition-all duration-300 hover:border-secondary"
            >
              <CardHeader>
                <span className="font-mono text-xs text-secondary">
                  0{index + 1}
                </span>
                <CardDescription className="mt-2 text-base font-medium text-foreground">
                  {outcome}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </RevealGroup>
      </Section>

      {/* 6. Related Services Carousel */}
      <ServicesCarouselSection
        eyebrow="Explore More"
        heading="Related Capabilities"
        subheading="Combine adjacent engineering and SEO services for a cohesive web platform."
        services={otherServices}
      />

      {/* 7. Frequently Asked Questions */}
      <FaqGridSection faqs={faqs} className="bg-surface/50" />

      {/* 8. Common CTA Banner */}
      <CtaBanner
        title={`Discuss ${service.title}`}
        description="Share your current stack and objectives so we can prepare a focused scope."
        actionLabel="Contact Our Team"
        actionHref="/contact"
        trackingLocation={`service_${service.slug}_cta`}
      />
    </>
  );
}
