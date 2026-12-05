"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { BlogCard } from "@/components/blog/BlogCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { BlogCategory, BlogPost } from "@/types/blog";

interface BlogBrowserProps {
  posts: BlogPost[];
  categories: BlogCategory[];
  pageSize?: number;
}

export function BlogBrowser({
  posts,
  categories,
  pageSize = 6,
}: BlogBrowserProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const categoryMap = useMemo(
    () => new Map(categories.map((cat) => [cat.slug, cat])),
    [categories]
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      counts.set(post.categorySlug, (counts.get(post.categorySlug) ?? 0) + 1);
    }
    return counts;
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return posts.filter((post) => {
      if (
        selectedCategory !== "all" &&
        post.categorySlug !== selectedCategory
      ) {
        return false;
      }

      if (!normalizedQuery) return true;

      const catName =
        categoryMap.get(post.categorySlug)?.name.toLowerCase() ?? "";
      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.excerpt.toLowerCase().includes(normalizedQuery) ||
        catName.includes(normalizedQuery) ||
        post.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [categoryMap, posts, query, selectedCategory]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter articles by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setVisibleCount(pageSize);
            }}
            aria-pressed={selectedCategory === "all"}
            className={cn(
              "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer",
              selectedCategory === "all"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-surface text-muted-foreground hover:text-foreground"
            )}
          >
            <span>All Topics</span>
            <span className="font-mono text-xs opacity-80">
              ({posts.length})
            </span>
          </button>

          {categories.map((category) => {
            const isActive = selectedCategory === category.slug;
            const count = categoryCounts.get(category.slug) ?? 0;
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => {
                  setSelectedCategory(category.slug);
                  setVisibleCount(pageSize);
                }}
                aria-pressed={isActive}
                className={cn(
                  "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-muted-foreground hover:text-foreground"
                )}
              >
                <span>{category.name}</span>
                <span className="font-mono text-xs opacity-80">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(pageSize);
            }}
            placeholder="Search markets, AI, news..."
            className="h-11 w-full rounded-full border border-border bg-surface pr-10 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {visiblePosts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {visiblePosts.map((post) => (
            <BlogCard
              key={post.slug}
              post={post}
              category={categoryMap.get(post.categorySlug)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-surface p-10 text-center">
          <p className="text-base font-medium text-foreground">
            No articles matched your filter.
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try clearing your search or switching to another editorial vertical.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-5"
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
            }}
          >
            Reset Filters
          </Button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <p className="font-mono text-xs text-muted-foreground">
          Showing {visiblePosts.length} of {filteredPosts.length} articles
          {selectedCategory !== "all" ? (
            <>
              {" · "}
              <Link
                href={`/blog/category/${selectedCategory}`}
                className="text-secondary underline-offset-4 hover:underline"
              >
                Open dedicated category hub
              </Link>
            </>
          ) : null}
        </p>

        {hasMore ? (
          <Button
            type="button"
            variant="outline"
            onClick={() => setVisibleCount((prev) => prev + pageSize)}
          >
            Load More Articles
          </Button>
        ) : null}
      </div>
    </div>
  );
}
