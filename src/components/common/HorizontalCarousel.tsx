"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HorizontalCarouselProps {
  label: string;
  items: ReactNode[];
  itemClassName?: string;
  headerExtra?: ReactNode;
}

/**
 * Accessible horizontal snap carousel with prev/next buttons, pagination dots,
 * and keyboard navigation.
 */
export function HorizontalCarousel({
  label,
  items,
  itemClassName = "w-[85%] sm:w-[62%] lg:w-[calc((100%-3rem)/3)]",
  headerExtra,
}: HorizontalCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || items.length === 0) return;

      const clamped = (index + items.length) % items.length;
      const children = Array.from(track.children) as HTMLElement[];
      const target = children[clamped];
      if (target) {
        track.scrollTo({
          left: target.offsetLeft - track.offsetLeft,
          behavior: "smooth",
        });
        setActiveIndex(clamped);
      }
    },
    [items.length]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      const children = Array.from(track.children) as HTMLElement[];
      if (children.length === 0) return;

      let closestIndex = 0;
      let minDistance = Number.POSITIVE_INFINITY;
      for (let i = 0; i < children.length; i += 1) {
        const child = children[i];
        if (!child) continue;
        const dist = Math.abs(child.offsetLeft - track.offsetLeft - track.scrollLeft);
        if (dist < minDistance) {
          minDistance = dist;
          closestIndex = i;
        }
      }
      setActiveIndex(closestIndex);
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => track.removeEventListener("scroll", handleScroll);
  }, []);

  if (items.length === 0) return null;

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>{headerExtra}</div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={`Previous ${label} slide`}
            onClick={() => scrollToIndex(activeIndex - 1)}
            className="h-10 w-10 rounded-full"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={`Next ${label} slide`}
            onClick={() => scrollToIndex(activeIndex + 1)}
            className="h-10 w-10 rounded-full"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            scrollToIndex(activeIndex + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            scrollToIndex(activeIndex - 1);
          }
        }}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scroll-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, idx) => (
          <div
            key={idx}
            className={cn("shrink-0 snap-start", itemClassName)}
          >
            {item}
          </div>
        ))}
      </div>

      {items.length > 1 ? (
        <div className="mt-4 flex items-center justify-center gap-1">
          {items.map((_, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => scrollToIndex(idx)}
                className="inline-flex h-10 min-w-10 items-center justify-center rounded-full px-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2 rounded-full transition-all",
                    isActive
                      ? "w-7 bg-primary"
                      : "w-2 bg-border hover:bg-secondary"
                  )}
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
