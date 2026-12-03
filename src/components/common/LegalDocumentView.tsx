import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildWebPageSchema } from "@/lib/seo/structured-data";
import type { LegalDocumentContent } from "@/types/site";

interface LegalDocumentViewProps {
  document: LegalDocumentContent;
  path: string;
}

export function LegalDocumentView({ document, path }: LegalDocumentViewProps) {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: document.seo.title,
          description: document.seo.description,
          path,
        })}
      />
      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: document.title, href: path },
        ]}
        eyebrow={`Last updated ${document.lastUpdated}`}
        title={document.title}
        subtitle={document.intro}
      />
      <Section>
        <div className="max-w-3xl space-y-10">
          {document.sections.map((section) => (
            <article key={section.heading} className="space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}

