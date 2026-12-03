import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import type { BreadcrumbItem } from "@/types/seo";

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  subtitle: string;
}

/**
 * Common Hero Section shared consistently across all inner pages.
 */
export function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  subtitle,
}: PageHeaderProps) {
  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <Section className="border-b border-border bg-surface/40 pt-14 pb-12 md:pt-20 md:pb-16">
        <RevealGroup mode="load" stagger={0.07}>
          <div data-reveal>
            <Breadcrumbs items={breadcrumbs} />
          </div>
          <div className="max-w-3xl">
            <p
              data-reveal
              className="inline-flex items-center rounded-full border border-border bg-background px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-secondary"
            >
              {eyebrow}
            </p>
            <h1
              data-reveal
              className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              {title}
            </h1>
            <p
              data-reveal
              className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {subtitle}
            </p>
          </div>
        </RevealGroup>
      </Section>
    </>
  );
}
