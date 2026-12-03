"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/common/Section";
import { useAnalytics } from "@/hooks/use-analytics";

interface CtaBannerProps {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  trackingLocation: string;
}

export function CtaBanner({
  title,
  description,
  actionLabel,
  actionHref,
  trackingLocation,
}: CtaBannerProps) {
  const { trackCTAClick } = useAnalytics();

  return (
    <Section className="border-t border-border">
      <div className="rounded-2xl border border-border bg-primary px-8 py-12 text-primary-foreground shadow-md md:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed opacity-90 sm:text-base">
              {description}
            </p>
          </div>
          <Button
            asChild
            variant="secondary"
            size="lg"
            className="shrink-0 bg-accent text-accent-foreground hover:opacity-90"
          >
            <Link
              href={actionHref}
              onClick={() => trackCTAClick(actionLabel, trackingLocation)}
            >
              {actionLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}

