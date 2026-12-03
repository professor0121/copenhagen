import { IconBadge } from "@/components/common/IconBadge";
import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { StandardItem } from "@/types/site";

interface StandardsGridSectionProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  items: StandardItem[];
  className?: string;
}

export function StandardsGridSection({
  eyebrow,
  heading,
  subheading,
  items,
  className,
}: StandardsGridSectionProps) {
  return (
    <Section className={cn("border-t border-border", className)}>
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-wider text-secondary">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {heading}
        </h2>
        <p className="mt-2 text-base text-muted-foreground">{subheading}</p>
      </div>

      <RevealGroup mode="scroll" className="mt-8 grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <Card
            key={item.id}
            data-reveal
            className="group transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-md"
          >
            <CardHeader>
              <IconBadge name={item.icon} />
              <CardTitle className="mt-4 text-lg">{item.title}</CardTitle>
              <CardDescription className="mt-2">
                {item.description}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </RevealGroup>
    </Section>
  );
}
