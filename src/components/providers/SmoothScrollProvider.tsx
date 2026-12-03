"use client";

import { useEffect, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Lazily initializes Lenis + GSAP ScrollTrigger on first desktop wheel input
 * so initial hydration, mobile scrolling, and Core Web Vitals (TBT, LCP) stay unblocked.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const initSmoothScroll = async () => {
      if (cancelled || cleanup) return;

      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
      });

      const handleScroll = () => {
        ScrollTrigger.update();
      };

      lenis.on("scroll", handleScroll);

      const tickerCallback = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);

      cleanup = () => {
        gsap.ticker.remove(tickerCallback);
        lenis.off("scroll", handleScroll);
        lenis.destroy();
      };
    };

    const onWheel = () => {
      void initSmoothScroll();
    };

    window.addEventListener("wheel", onWheel, {
      once: true,
      passive: true,
    });

    return () => {
      cancelled = true;
      window.removeEventListener("wheel", onWheel);
      cleanup?.();
    };
  }, [prefersReducedMotion]);

  return <>{children}</>;
}
