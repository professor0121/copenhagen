import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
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
import { getFaqsContent, getPricingPageContent } from "@/lib/content";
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

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: pricing.seo.title,
          description: pricing.seo.description,
          path: "/pricing",
        })}
      />

      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Pricing", href: "/pricing" },
        ]}
        eyebrow={pricing.eyebrow}
        title={pricing.title}
        subtitle={pricing.subtitle}
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {pricing.tiers.map((tier) => (
            <Card
              key={tier.id}
              className={cn(
                "flex flex-col justify-between",
                tier.highlighted && "border-primary shadow-md"
              )}
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  {tier.badge ? (
                    <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">
                      {tier.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
                  {tier.priceLabel}
                </p>
                <p className="text-xs text-muted-foreground">
                  {tier.billingNote}
                </p>
                <CardDescription className="mt-3">
                  {tier.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between space-y-6">
                <ul className="space-y-2.5">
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
                  <Link href={tier.cta.href}>{tier.cta.label}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border bg-surface/50">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {pricing.faqHeading}
          </h2>
          <p className="mt-2 text-base text-muted-foreground">
            {pricing.faqSubheading}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {faqs.map((faq) => (
            <Card key={faq.id}>
              <CardHeader>
                <CardTitle className="text-base">{faq.question}</CardTitle>
                <CardDescription className="mt-2">{faq.answer}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}

