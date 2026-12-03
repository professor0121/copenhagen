import { getSiteContent } from "@/lib/content";
import { DEFAULT_SITE_URL } from "@/lib/constants";

function normalizeSiteUrl(rawUrl: string | undefined): string {
  const candidate = rawUrl?.trim() || DEFAULT_SITE_URL;
  return candidate.endsWith("/") ? candidate.slice(0, -1) : candidate;
}

export function getSiteConfig() {
  const content = getSiteContent();
  const url = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const name = process.env.NEXT_PUBLIC_SITE_NAME?.trim() || content.name;

  return {
    ...content,
    name,
    url,
  };
}

