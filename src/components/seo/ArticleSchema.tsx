import { JsonLd } from "@/components/seo/JsonLd";
import { buildArticleSchema } from "@/lib/seo/structured-data";
import type { BlogPost } from "@/types/blog";

interface ArticleSchemaProps {
  post: BlogPost;
}

export function ArticleSchema({ post }: ArticleSchemaProps) {
  return <JsonLd data={buildArticleSchema(post)} />;
}

