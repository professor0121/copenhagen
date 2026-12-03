import { JsonLd } from "@/components/seo/JsonLd";
import { buildServiceSchema } from "@/lib/seo/structured-data";
import type { ServiceItem } from "@/types/site";

interface ServiceSchemaProps {
  service: ServiceItem;
}

export function ServiceSchema({ service }: ServiceSchemaProps) {
  return <JsonLd data={buildServiceSchema(service)} />;
}

