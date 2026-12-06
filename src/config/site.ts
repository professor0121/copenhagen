import { getSiteContent } from "@/lib/content";
import { DEFAULT_SITE_URL } from "@/lib/constants";

function normalizeSiteUrl(rawUrl: string | undefined): string {
  const trimmed = rawUrl?.trim();
  const isLocalhost =
    trimmed?.startsWith("http://localhost") ||
    trimmed?.startsWith("http://127.0.0.1");

  if (trimmed && !(process.env.VERCEL && isLocalhost)) {
    return trimmed.endsWith("/") ? trimmed.slice(0, -1) : trimmed;
  }

  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();

  if (vercelHost) {
    return `https://${vercelHost.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return DEFAULT_SITE_URL;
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
