import { ImageResponse } from "next/og";
import { business, areaCity } from "@/config/business";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
          backgroundColor: "#FAF8F4",
          color: "#241F1C",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 40, height: 2, backgroundColor: "#A98A56", display: "flex" }} />
          <div style={{ fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: "#A98A56", display: "flex" }}>
            {areaCity}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, lineHeight: 1.05, display: "flex" }}>{business.name}</div>
          <div style={{ fontSize: 30, color: "#4A4038", display: "flex" }}>{business.tagline}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: "#A98A56", display: "flex" }} />
          <div style={{ fontSize: 22, color: "#8C7B6B", display: "flex" }}>
            Premium hair, skin & bridal beauty studio
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
