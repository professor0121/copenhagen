"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeSwitcher } from "@/components/common/ThemeSwitcher";
import { useUiStore } from "@/store/ui-store";
import { useAnalytics } from "@/hooks/use-analytics";
import type { NavItem } from "@/types/site";

interface NavigationProps {
  items: NavItem[];
  cta: NavItem;
}

export function Navigation({ items, cta }: NavigationProps) {
  const isMobileMenuOpen = useUiStore((state) => state.isMobileMenuOpen);
  const toggleMobileMenu = useUiStore((state) => state.toggleMobileMenu);
  const closeMobileMenu = useUiStore((state) => state.closeMobileMenu);
  const { trackCTAClick } = useAnalytics();

  return (
    <>
      <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
        {items.map((item) => (
          <Link
            key={item.href + item.label}
            href={item.href}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="hidden items-center gap-3 md:flex">
        <ThemeSwitcher />
        <Button asChild size="sm">
          <Link
            href={cta.href}
            onClick={() => trackCTAClick(cta.label, "header")}
          >
            {cta.label}
          </Link>
        </Button>
      </div>

      <div className="flex items-center gap-2 md:hidden">
        <ThemeSwitcher />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={toggleMobileMenu}
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </Button>
      </div>

      {isMobileMenuOpen ? (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full border-b border-border bg-background px-6 py-5 shadow-md md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {items.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={closeMobileMenu}
                className="text-base font-medium text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-2 w-full">
              <Link
                href={cta.href}
                onClick={() => {
                  trackCTAClick(cta.label, "mobile_header");
                  closeMobileMenu();
                }}
              >
                {cta.label}
              </Link>
            </Button>
          </nav>
        </div>
      ) : null}
    </>
  );
}

