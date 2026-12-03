"use client";

import { useEffect, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Lazily initializes Lenis + GSAP ScrollTrigger after idle / first interaction
 * so initial hydration and Core Web Vitals (TBT, FCP, LCP) stay unblocked.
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

    const onFirstScrollInput = () => {
      void initSmoothScroll();
    };

    window.addEventListener("wheel", onFirstScrollInput, {
      once: true,
      passive: true,
    });
    window.addEventListener("touchstart", onFirstScrollInput, {
      once: true,
      passive: true,
    });

    const idleTimer = window.setTimeout(() => {
      void initSmoothScroll();
    }, 2000);

    return () => {
      cancelled = true;
      window.clearTimeout(idleTimer);
      window.removeEventListener("wheel", onFirstScrollInput);
      window.removeEventListener("touchstart", onFirstScrollInput);
      cleanup?.();
    };
  }, [prefersReducedMotion]);

  return <>{children}</>;
}
