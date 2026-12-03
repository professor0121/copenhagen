import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils";
import type { MetricItem } from "@/types/site";

interface MetricsStripSectionProps {
  items: MetricItem[];
  className?: string;
}

export function MetricsStripSection({
  items,
  className,
}: MetricsStripSectionProps) {
  return (
    <Section
      className={cn(
        "border-t border-border py-10 md:py-12",
        className
      )}
    >
      <RevealGroup
        mode="scroll"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {items.map((item) => (
          <div
            key={item.label}
            data-reveal
            className="rounded-xl border border-border bg-surface p-5 transition-colors hover:border-secondary"
          >
            <p className="font-mono text-[11px] uppercase tracking-wider text-secondary">
              {item.label}
            </p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
              {item.value}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {item.detail}
            </p>
          </div>
        ))}
      </RevealGroup>
    </Section>
  );
}
