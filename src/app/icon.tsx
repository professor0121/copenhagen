import { ImageResponse } from "next/og";
import { getSiteConfig } from "@/config/site";
import { BRAND_PALETTE } from "@/config/theme";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  const { name } = getSiteConfig();
  const initial = name.charAt(0).toUpperCase() || "C";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "6px",
          backgroundColor: BRAND_PALETTE.forest,
          color: BRAND_PALETTE.sand,
          fontSize: "20px",
          fontWeight: 700,
        }}
      >
        {initial}
      </div>
    ),
    {
      ...size,
    }
  );
}

