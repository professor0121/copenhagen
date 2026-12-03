import { BlogCard } from "@/components/blog/BlogCard";
import { HorizontalCarousel } from "@/components/common/HorizontalCarousel";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils";
import type { BlogCategory, BlogPost } from "@/types/blog";

interface BlogCarouselSectionProps {
  eyebrow?: string;
  heading: string;
  subheading: string;
  posts: BlogPost[];
  categories: BlogCategory[];
  prioritizeFirst?: boolean;
  className?: string;
}

export function BlogCarouselSection({
  eyebrow = "Engineering Journal",
  heading,
  subheading,
  posts,
  categories,
  prioritizeFirst = false,
  className,
}: BlogCarouselSectionProps) {
  const categoryMap = new Map(categories.map((cat) => [cat.slug, cat]));

  return (
    <Section className={cn("border-t border-border", className)}>
      <HorizontalCarousel
        label={heading}
        itemClassName="w-[85%] sm:w-[68%] lg:w-[calc((100%-1.5rem)/2)]"
        headerExtra={
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-secondary">
              {eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {heading}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
              {subheading}
            </p>
          </div>
        }
        items={posts.map((post, index) => (
          <BlogCard
            key={post.slug}
            post={post}
            category={categoryMap.get(post.categorySlug)}
            priority={prioritizeFirst && index === 0}
          />
        ))}
      />
    </Section>
  );
}
