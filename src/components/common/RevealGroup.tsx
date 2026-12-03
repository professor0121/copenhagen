"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

interface RevealGroupProps {
  children: ReactNode;
  mode?: "load" | "scroll";
  selector?: string;
  stagger?: number;
  className?: string;
}

/**
 * Reusable GSAP reveal wrapper for onload hero choreography and ScrollTrigger card grids.
 * Respects `prefers-reduced-motion` and cleans up all GSAP instances on unmount.
 */
export function RevealGroup({
  children,
  mode = "scroll",
  selector = "[data-reveal]",
  stagger = 0.08,
  className,
}: RevealGroupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const targets = containerRef.current?.querySelectorAll(selector);
      if (!targets || targets.length === 0) return;

      gsap.from(targets, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger,
        ease: "power3.out",
        ...(mode === "scroll"
          ? {
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 82%",
                once: true,
              },
            }
          : {}),
      });
    }, containerRef);

    return () => ctx.revert();
  }, [mode, prefersReducedMotion, selector, stagger]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
