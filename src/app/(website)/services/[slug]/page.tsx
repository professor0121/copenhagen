import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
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

  return (
    <>
      <ServiceSchema service={service} />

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

      <Section>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Key Deliverables
              </h2>
              <ul className="mt-4 space-y-3">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base text-foreground"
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

            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Delivery Process
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {service.process.map((phase) => (
                  <Card key={phase.step}>
                    <CardHeader>
                      <span className="text-xs font-mono font-semibold text-secondary">
                        Step {phase.step}
                      </span>
                      <CardTitle className="mt-1 text-base">
                        {phase.title}
                      </CardTitle>
                      <CardDescription className="mt-1.5">
                        {phase.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Engagement Snapshot</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div>
                  <p className="font-medium text-muted-foreground">
                    Typical Timeline
                  </p>
                  <p className="mt-1 font-semibold text-foreground">
                    {service.timeline}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-muted-foreground">Ideal For</p>
                  <p className="mt-1 text-foreground">{service.idealFor}</p>
                </div>
                <div>
                  <p className="font-medium text-muted-foreground">
                    Expected Outcomes
                  </p>
                  <ul className="mt-2 space-y-2 text-muted-foreground">
                    {service.outcomes.map((outcome) => (
                      <li key={outcome}>&bull; {outcome}</li>
                    ))}
                  </ul>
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

