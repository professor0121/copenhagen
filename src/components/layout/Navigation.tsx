"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeSwitcher } from "@/components/common/ThemeSwitcher";
import { useUiStore } from "@/store/ui-store";
import { useAnalytics } from "@/hooks/use-analytics";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/site";

interface NavigationProps {
  items: NavItem[];
  cta: NavItem;
}

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navigation({ items, cta }: NavigationProps) {
  const pathname = usePathname();
  const isMobileMenuOpen = useUiStore((state) => state.isMobileMenuOpen);
  const toggleMobileMenu = useUiStore((state) => state.toggleMobileMenu);
  const closeMobileMenu = useUiStore((state) => state.closeMobileMenu);
  const { trackCTAClick } = useAnalytics();

  return (
    <>
      <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
        {items.map((item) => {
          const active = isRouteActive(pathname, item.href);
          return (
            <Link
              key={item.href + item.label}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative py-1 text-sm font-medium transition-colors",
                active
                  ? "text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
            </Link>
          );
        })}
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
            {items.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMobileMenu}
                  className={cn(
                    "text-base font-medium",
                    active ? "text-primary underline underline-offset-4" : "text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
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
