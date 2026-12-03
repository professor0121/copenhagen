import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getContactPageContent } from "@/lib/content";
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

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: contact.seo.title,
          description: contact.seo.description,
          path: "/contact",
        })}
      />

      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
        eyebrow={contact.eyebrow}
        title={contact.title}
        subtitle={contact.subtitle}
      />

      <Section>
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
                <CardTitle>{contact.detailsHeading}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                {contact.details.map((item) => (
                  <div key={item.label}>
                    <p className="font-medium text-muted-foreground">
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

            <p className="rounded-xl border border-border bg-surface p-5 text-xs leading-relaxed text-muted-foreground">
              {contact.responseNote}
            </p>
          </aside>
        </div>
      </Section>
    </>
  );
}

