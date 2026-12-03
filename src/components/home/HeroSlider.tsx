"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/common/Section";
import { useAnalytics } from "@/hooks/use-analytics";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import type { HomeHeroSlide } from "@/types/site";

interface HeroSliderProps {
  slides: HomeHeroSlide[];
}

const AUTOPLAY_INTERVAL_MS = 6500;

export function HeroSlider({ slides }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { trackCTAClick } = useAnalytics();

  const slideCount = slides.length;
  const activeSlide = slides[activeIndex] ?? slides[0];

  const goTo = useCallback(
    (nextIndex: number) => {
      if (slideCount === 0) return;
      setActiveIndex((nextIndex + slideCount) % slideCount);
    },
    [slideCount]
  );

  // Onload staggered entrance choreography
  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-onload]", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Subtle crossfade transition on slide change
  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-slide-content]",
        { opacity: 0.35, y: 10 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [activeIndex, prefersReducedMotion]);

  // Respectful autoplay that pauses on hover/focus and disables on reduced motion
  useEffect(() => {
    if (prefersReducedMotion || isPaused || slideCount <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, slideCount]);

  if (!activeSlide) return null;

  return (
    <Section className="pt-14 pb-16 md:pt-20 md:pb-24">
      <div
        ref={containerRef}
        id="top"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured highlights"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
      >
        <div className="lg:col-span-6">
          <div data-hero-onload data-slide-content>
            <p className="inline-flex items-center rounded-full border border-border bg-surface px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-secondary uppercase">
              {activeSlide.eyebrow}
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              {activeSlide.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {activeSlide.subtitle}
            </p>
          </div>

          <div
            data-hero-onload
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button asChild size="lg" className="group">
              <Link
                href={activeSlide.primaryCta.href}
                onClick={() =>
                  trackCTAClick(
                    activeSlide.primaryCta.label,
                    `hero_slide_${activeSlide.id}_primary`
                  )
                }
              >
                <span>{activeSlide.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link
                href={activeSlide.secondaryCta.href}
                onClick={() =>
                  trackCTAClick(
                    activeSlide.secondaryCta.label,
                    `hero_slide_${activeSlide.id}_secondary`
                  )
                }
              >
                {activeSlide.secondaryCta.label}
              </Link>
            </Button>
          </div>

          {slideCount > 1 ? (
            <div
              data-hero-onload
              className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-5"
            >
              <div className="flex items-center gap-2.5">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goTo(idx)}
                      aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs transition-all cursor-pointer",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-surface hover:text-foreground"
                      )}
                    >
                      <span>{String(idx + 1).padStart(2, "0")}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Previous hero slide"
                  onClick={() => goTo(activeIndex - 1)}
                  className="h-9 w-9 rounded-full"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Next hero slide"
                  onClick={() => goTo(activeIndex + 1)}
                  className="h-9 w-9 rounded-full"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          ) : null}
        </div>

        <div data-hero-onload className="lg:col-span-6">
          <div className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-2 shadow-md">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-muted">
              <Image
                key={activeSlide.image}
                src={activeSlide.image}
                alt={activeSlide.imageAlt}
                fill
                priority={activeIndex === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between px-3 pt-3 pb-1 text-xs">
              <span className="font-mono uppercase tracking-wider text-secondary">
                {activeSlide.caption}
              </span>
              <span className="font-mono text-muted-foreground">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(slideCount).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
