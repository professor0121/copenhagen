import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { BlogCategory, BlogPost } from "@/types/blog";

interface BlogCardProps {
  post: BlogPost;
  category?: BlogCategory;
}

export function BlogCard({ post, category }: BlogCardProps) {
  return (
    <Card className="flex h-full flex-col justify-between transition-colors hover:border-secondary">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          {category ? (
            <Link
              href={`/blog/category/${category.slug}`}
              className="font-semibold uppercase tracking-wider text-secondary hover:underline"
            >
              {category.name}
            </Link>
          ) : (
            <span className="font-semibold uppercase tracking-wider text-secondary">
              {post.categorySlug}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {post.readingTimeMinutes} min read
          </span>
        </div>

        <CardTitle className="mt-3 text-xl">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-start gap-1.5 transition-colors hover:text-secondary"
          >
            <span>{post.title}</span>
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </CardTitle>

        <CardDescription className="mt-2">{post.excerpt}</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
        <time dateTime={post.publishedAt}>{post.publishedAt}</time>
        <div className="flex flex-wrap gap-1.5">
          {post.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-border bg-background px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

