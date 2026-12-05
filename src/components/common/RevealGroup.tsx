import type { ReactNode } from "react";

interface RevealGroupProps {
  children: ReactNode;
  mode?: "load" | "scroll";
  selector?: string;
  stagger?: number;
  className?: string;
}

/**
 * Zero-JS Server Component reveal container.
 * Child `[data-reveal]` elements animate smoothly via CSS Scroll-Driven Animations
 * in `globals.css` on the GPU compositor with zero React hydration overhead.
 */
export function RevealGroup({ children, className }: RevealGroupProps) {
  return <div className={className}>{children}</div>;
}
