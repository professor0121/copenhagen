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
 * Lightweight, Core-Web-Vitals-safe reveal wrapper.
 * Above-the-fold elements (`mode="load"`) remain immediately visible on SSR paint
 * so FCP and LCP are never delayed. Below-the-fold grids animate smoothly via
 * GPU-composited transitions when entering the viewport.
 */
export function RevealGroup({
  children,
  mode = "scroll",
  selector = "[data-reveal]",
  stagger = 0.06,
  className,
}: RevealGroupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (prefersReducedMotion || !container || mode === "load") return;

    const targets = Array.from(container.querySelectorAll<HTMLElement>(selector));
    if (targets.length === 0) return;

    const rect = container.getBoundingClientRect();
    if (
      rect.top <= window.innerHeight * 0.95 ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    for (const el of targets) {
      el.style.opacity = "0";
      el.style.transform = "translate3d(0, 14px, 0)";
    }

    let revealed = false;
    const revealAll = () => {
      if (revealed) return;
      revealed = true;
      targets.forEach((el, index) => {
        el.style.transition = `opacity 450ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.round(
          index * stagger * 1000
        )}ms, transform 450ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.round(
          index * stagger * 1000
        )}ms`;
        el.style.opacity = "1";
        el.style.transform = "translate3d(0, 0, 0)";
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          revealAll();
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px 40px 0px" }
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
