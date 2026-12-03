import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import type { BreadcrumbItem } from "@/types/seo";

interface BreadcrumbSchemaProps {
  items: BreadcrumbItem[];
}

export function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
  return <JsonLd data={buildBreadcrumbSchema(items)} />;
}

