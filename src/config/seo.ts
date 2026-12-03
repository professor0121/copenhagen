import { getSeoContent } from "@/lib/content";
import { getSiteConfig } from "@/config/site";

export function getSeoConfig() {
  const seo = getSeoContent();
  const site = getSiteConfig();
  const gscVerification =
    process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || undefined;

  return {
    ...seo,
    siteName: site.name,
    siteUrl: site.url,
    gscVerification,
  };
}

