import Image from "next/image";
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
  priority?: boolean;
}

export function BlogCard({ post, category, priority = false }: BlogCardProps) {
  return (
    <Card
      data-reveal
      className="group flex h-full flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-md"
    >
      <div>
        <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-muted">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority={priority}
            fetchPriority={priority ? "high" : "auto"}
            quality={75}
            sizes="(max-width: 768px) 92vw, 46vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>

        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            {category ? (
              <Link
                href={`/blog/category/${category.slug}`}
                className="font-mono font-semibold uppercase tracking-wider text-secondary hover:underline"
              >
                {category.name}
              </Link>
            ) : (
              <span className="font-mono font-semibold uppercase tracking-wider text-secondary">
                {post.categorySlug}
              </span>
            )}
            <span className="inline-flex items-center gap-1 font-mono">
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
              <ArrowUpRight
                className="mt-1 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </CardTitle>

          <CardDescription className="mt-2">{post.excerpt}</CardDescription>
        </CardHeader>
      </div>

      <CardContent className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
        <time dateTime={post.publishedAt} className="font-mono">
          {post.publishedAt}
        </time>
        <div className="flex flex-wrap gap-1.5">
          {post.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px]"
            >
              {tag}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
