"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAnalytics } from "@/hooks/use-analytics";

interface TrackedCtaButtonProps {
  label: string;
  href: string;
  trackingLocation: string;
}

export function TrackedCtaButton({
  label,
  href,
  trackingLocation,
}: TrackedCtaButtonProps) {
  const { trackCTAClick } = useAnalytics();

  return (
    <Button asChild variant="accent" size="lg" className="group shrink-0">
      <Link href={href} onClick={() => trackCTAClick(label, trackingLocation)}>
        <span>{label}</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </Button>
  );
}
