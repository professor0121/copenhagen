import type { MetadataRoute } from "next";
import { getSiteConfig } from "@/config/site";
import { BRAND_PALETTE } from "@/config/theme";

export default function manifest(): MetadataRoute.Manifest {
  const site = getSiteConfig();

  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: BRAND_PALETTE.cream,
    theme_color: BRAND_PALETTE.forest,
  };
}

