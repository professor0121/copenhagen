import Link from "next/link";
import { Navigation } from "@/components/layout/Navigation";
import { getNavigationContent } from "@/lib/content";
import { getSiteConfig } from "@/config/site";

export function Header() {
  const site = getSiteConfig();
  const navigation = getNavigationContent();

  return (
    <header className="sticky top-0 z-[var(--z-header)] border-b border-border bg-background/90 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 w-full max-w-[var(--container-max)] items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-foreground"
        >
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 rounded-full bg-accent"
          />
          <span>{site.name}</span>
        </Link>

        <Navigation items={navigation.header} cta={navigation.cta} />
      </div>
    </header>
  );
}

