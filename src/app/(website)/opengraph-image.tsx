import { ImageResponse } from "next/og";
import { getSiteConfig } from "@/config/site";
import { BRAND_PALETTE } from "@/config/theme";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  const site = getSiteConfig();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: BRAND_PALETTE.forest,
          color: BRAND_PALETTE.cream,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "24px",
            color: BRAND_PALETTE.sand,
          }}
        >
          <span
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              backgroundColor: BRAND_PALETTE.sand,
            }}
          />
          <span>{site.name}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "58px", fontWeight: 700, lineHeight: 1.15 }}>
            {site.tagline}
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: BRAND_PALETTE.cream,
              opacity: 0.85,
            }}
          >
            {site.description}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

