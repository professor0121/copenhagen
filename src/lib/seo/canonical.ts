import { getSiteConfig } from "@/config/site";

/**
 * Resolves a route path into an absolute canonical URL based on NEXT_PUBLIC_SITE_URL.
 */
export function buildCanonicalUrl(path = "/"): string {
  const { url } = getSiteConfig();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (normalizedPath === "/") {
    return `${url}/`;
  }
  return `${url}${normalizedPath.replace(/\/+$/, "")}`;
}

