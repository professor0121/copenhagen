"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface RevealGroupProps {
  children: ReactNode;
  mode?: "load" | "scroll";
  selector?: string;
  stagger?: number;
  className?: string;
}

/**
 * Zero-reflow, Core-Web-Vitals-safe reveal wrapper.
 * Uses IntersectionObserver asynchronously without synchronous layout reads
 * so TBT and forced-reflow stay minimal while below-the-fold sections animate smoothly.
 */
export function RevealGroup({
  children,
  mode = "scroll",
  selector = "[data-reveal]",
  stagger = 0.05,
  className,
}: RevealGroupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (
      prefersReducedMotion ||
      !container ||
      mode === "load" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const targets = Array.from(container.querySelectorAll<HTMLElement>(selector));
    if (targets.length === 0) return;

    let initialized = false;
    let revealed = false;

    const revealAll = () => {
      if (revealed) return;
      revealed = true;
      targets.forEach((el, index) => {
        const delayMs = Math.round(index * stagger * 1000);
        el.style.transition = `opacity 420ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 420ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`;
        el.style.opacity = "1";
        el.style.transform = "translate3d(0, 0, 0)";
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (!initialized) {
          initialized = true;
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            observer.disconnect();
            return;
          }
          for (const el of targets) {
            el.style.opacity = "0";
            el.style.transform = "translate3d(0, 12px, 0)";
          }
          return;
        }

        if (entry.isIntersecting) {
          observer.disconnect();
          revealAll();
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [mode, prefersReducedMotion, selector, stagger]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
