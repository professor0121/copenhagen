import Link from "next/link";
import { cn } from "@/lib/utils";
import type { BlogCategory } from "@/types/blog";

interface CategoryFilterProps {
  categories: BlogCategory[];
  activeSlug?: string;
}

export function CategoryFilter({
  categories,
  activeSlug,
}: CategoryFilterProps) {
  return (
    <nav aria-label="Blog categories" className="flex flex-wrap gap-2">
      <Link
        href="/blog"
        aria-current={!activeSlug ? "page" : undefined}
        className={cn(
          "inline-flex min-h-10 items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
          !activeSlug
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-surface text-muted-foreground hover:text-foreground"
        )}
      >
        All Articles
      </Link>
      {categories.map((category) => {
        const isActive = activeSlug === category.slug;
        return (
          <Link
            key={category.slug}
            href={`/blog/category/${category.slug}`}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "inline-flex min-h-10 items-center rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              isActive
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-surface text-muted-foreground hover:text-foreground"
            )}
          >
            {category.name}
          </Link>
        );
      })}
    </nav>
  );
}
