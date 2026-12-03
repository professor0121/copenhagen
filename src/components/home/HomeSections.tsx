"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CtaBanner } from "@/components/common/CtaBanner";
import { Section } from "@/components/common/Section";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useAnalytics } from "@/hooks/use-analytics";
import type { HomePageContent } from "@/types/site";

gsap.registerPlugin(ScrollTrigger);

interface HomeSectionsProps {
  content: HomePageContent;
}

const STACK_ITEMS = [
  "Next.js App Router",
  "Strict TypeScript",
  "Tailwind CSS + Tokens",
  "shadcn/ui + Radix",
  "GSAP + Lenis",
  "Zustand + TanStack Query",
  "Axios + Zod",
  "JSON-LD + Metadata API",
] as const;

export function HomeSections({ content }: HomeSectionsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { trackCTAClick } = useAnalytics();

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.from("[data-pillar-card]", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#capabilities",
          start: "top 80%",
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={containerRef} id="top">
      <Section className="pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="max-w-3xl">
          <p
            data-hero-reveal
            className="inline-flex items-center rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-medium tracking-wide text-secondary"
          >
            {content.hero.eyebrow}
          </p>
          <h1
            data-hero-reveal
            className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {content.hero.title}
          </h1>
          <p
            data-hero-reveal
            className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            {content.hero.subtitle}
          </p>
          <div data-hero-reveal className="mt-9 flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <Link
                href={content.hero.primaryCta.href}
                onClick={() =>
                  trackCTAClick(content.hero.primaryCta.label, "hero_primary")
                }
              >
                {content.hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link
                href={content.hero.secondaryCta.href}
                onClick={() =>
                  trackCTAClick(
                    content.hero.secondaryCta.label,
                    "hero_secondary"
                  )
                }
              >
                {content.hero.secondaryCta.label}
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <Section id="capabilities" className="border-t border-border bg-surface/50">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {content.pillarsHeading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {content.pillarsSubheading}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {content.pillars.map((pillar) => (
            <Card
              key={pillar.id}
              data-pillar-card
              className="flex flex-col justify-between hover:border-secondary"
            >
              <CardHeader>
                <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                  {pillar.tag}
                </span>
                <CardTitle className="mt-2">{pillar.title}</CardTitle>
                <CardDescription className="mt-2">
                  {pillar.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="architecture" className="border-t border-border">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Production Stack &amp; Design System
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Every color token, route, metadata rule, and analytics hook lives
              in one centralized layer so expanding from the core foundation to
              full service, pricing, and blog pages stays clean and predictable.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {[
                { label: "--brand-forest", cssVar: "var(--brand-forest)" },
                { label: "--brand-sage", cssVar: "var(--brand-sage)" },
                { label: "--brand-sand", cssVar: "var(--brand-sand)" },
                { label: "--brand-cream", cssVar: "var(--brand-cream)" },
              ].map((token) => (
                <span
                  key={token.label}
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-mono"
                >
                  <span
                    className="h-3 w-3 rounded-sm border border-border"
                    style={{ backgroundColor: token.cssVar }}
                    aria-hidden="true"
                  />
                  {token.label}
                </span>
              ))}
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Active Foundation Modules</CardTitle>
              <CardDescription>
                Pre-wired and ready for feature expansion.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-3 sm:grid-cols-2">
                {STACK_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-foreground"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </Section>

      <CtaBanner
        title={content.ctaBanner.title}
        description={content.ctaBanner.description}
        actionLabel={content.ctaBanner.action.label}
        actionHref={content.ctaBanner.action.href}
        trackingLocation="home_cta_banner"
      />
    </div>
  );
}
