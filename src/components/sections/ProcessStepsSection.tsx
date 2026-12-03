import { RevealGroup } from "@/components/common/RevealGroup";
import { Section } from "@/components/common/Section";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ServiceProcessStep } from "@/types/site";

interface ProcessStepsSectionProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  steps: ServiceProcessStep[];
  className?: string;
}

export function ProcessStepsSection({
  eyebrow,
  heading,
  subheading,
  steps,
  className,
}: ProcessStepsSectionProps) {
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

      <RevealGroup mode="scroll" className="mt-8 grid gap-6 md:grid-cols-3">
        {steps.map((step) => (
          <Card
            key={step.step}
            data-reveal
            className="transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-md"
          >
            <CardHeader>
              <span className="inline-flex w-fit rounded-full border border-border bg-background px-3 py-1 font-mono text-xs font-semibold text-secondary">
                Step {step.step}
              </span>
              <CardTitle className="mt-3 text-lg">{step.title}</CardTitle>
              <CardDescription className="mt-2">
                {step.description}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </RevealGroup>
    </Section>
  );
}
