import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types/site";

interface FaqGridSectionProps {
  heading?: string;
  subheading?: string;
  faqs: FaqItem[];
  className?: string;
}

export function FaqGridSection({
  heading = "Frequently Asked Questions",
  subheading = "Common questions around project architecture, content management, and SEO readiness.",
  faqs,
  className,
}: FaqGridSectionProps) {
  return (
    <Section className={cn("border-t border-border", className)}>
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-wider text-secondary">
          FAQ
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {heading}
        </h2>
        <p className="mt-2 text-base text-muted-foreground">{subheading}</p>
      </div>

      <RevealGroup mode="scroll" className="mt-8 grid gap-6 md:grid-cols-2">
        {faqs.map((faq) => (
          <Card
            key={faq.id}
            data-reveal
            className="transition-all duration-300 hover:border-secondary"
          >
            <CardHeader>
              <CardTitle className="text-base">{faq.question}</CardTitle>
              <CardDescription className="mt-2">{faq.answer}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </RevealGroup>
    </Section>
  );
}
