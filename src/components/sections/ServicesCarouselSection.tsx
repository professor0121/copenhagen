import { HorizontalCarousel } from "@/components/common/HorizontalCarousel";
import { Section } from "@/components/common/Section";
import { ServiceCard } from "@/components/services/ServiceCard";
import { cn } from "@/lib/utils";
import type { ServiceItem } from "@/types/site";

interface ServicesCarouselSectionProps {
  eyebrow?: string;
  heading: string;
  subheading: string;
  services: ServiceItem[];
  prioritizeFirst?: boolean;
  className?: string;
  id?: string;
}

export function ServicesCarouselSection({
  eyebrow = "Capabilities",
  heading,
  subheading,
  services,
  prioritizeFirst = false,
  className,
  id,
}: ServicesCarouselSectionProps) {
  return (
    <Section id={id} className={cn("border-t border-border", className)}>
      <HorizontalCarousel
        label={heading}
        headerExtra={
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-secondary">
              {eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
              {subheading}
            </p>
          </div>
        }
        items={services.map((service, index) => (
          <ServiceCard
            key={service.slug}
            service={service}
            priority={prioritizeFirst && index === 0}
          />
        ))}
      />
    </Section>
  );
}
