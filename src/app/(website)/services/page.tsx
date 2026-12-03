import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getServicesCatalogContent } from "@/lib/content";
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

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: catalog.seo.title,
          description: catalog.seo.description,
          path: "/services",
        })}
      />

      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ]}
        eyebrow={catalog.eyebrow}
        title={catalog.title}
        subtitle={catalog.subtitle}
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {catalog.services.map((service) => (
            <Card
              key={service.slug}
              className="flex flex-col justify-between transition-colors hover:border-secondary"
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                    {service.tag}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {service.timeline}
                  </span>
                </div>
                <CardTitle className="mt-2 text-2xl">{service.title}</CardTitle>
                <CardDescription className="mt-2">
                  {service.shortDescription}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-5">
                <ul className="space-y-2">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Button asChild variant="outline" className="w-full justify-between">
                  <Link href={`/services/${service.slug}`}>
                    <span>View Service Details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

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

