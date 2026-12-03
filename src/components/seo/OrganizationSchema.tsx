import { JsonLd } from "@/components/seo/JsonLd";
import { buildOrganizationSchema } from "@/lib/seo/structured-data";

export function OrganizationSchema() {
  return <JsonLd data={buildOrganizationSchema()} />;
}

