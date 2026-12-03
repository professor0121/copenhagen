import type { Metadata } from "next";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAboutPageContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageSchema } from "@/lib/seo/structured-data";

export function generateMetadata(): Metadata {
  const about = getAboutPageContent();
  return buildPageMetadata({
    title: about.seo.title,
    description: about.seo.description,
    keywords: about.seo.keywords,
    path: "/about",
  });
}

export default function AboutPage() {
  const about = getAboutPageContent();

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: about.seo.title,
          description: about.seo.description,
          path: "/about",
        })}
      />

      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
        eyebrow={about.eyebrow}
        title={about.title}
        subtitle={about.subtitle}
      />

      <Section>
        <div className="max-w-3xl space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {about.storyHeading}
          </h2>
          {about.storyParagraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border bg-surface/50">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {about.valuesHeading}
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {about.values.map((value) => (
            <Card key={value.id}>
              <CardHeader>
                <CardTitle>{value.title}</CardTitle>
                <CardDescription className="mt-2">
                  {value.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {about.teamHeading}
          </h2>
          <p className="mt-2 text-base text-muted-foreground">
            {about.teamSubheading}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {about.team.map((member) => (
            <Card key={member.id}>
              <CardHeader>
                <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                  {member.role}
                </span>
                <CardTitle className="mt-1">{member.name}</CardTitle>
                <CardDescription className="mt-2">{member.bio}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      <CtaBanner
        title="Explore how we structure engagements"
        description="Review our service capabilities or reach out to discuss your upcoming web platform."
        actionLabel="View Services"
        actionHref="/services"
        trackingLocation="about_cta"
      />
    </>
  );
}

