import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";

export const alt = `${brand.name} – ${brand.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#15132d",
          color: "#fff",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 60, fontWeight: 800 }}>
          <span>ed</span>
          <span style={{ color: "#b49bf8" }}>X</span>
          <span>space</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.15, maxWidth: 980 }}>
            {brand.tagline}
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#b49bf8", fontWeight: 600 }}>
            Campus Employability &amp; Placement Training Partner
          </div>
        </div>
      </div>
    ),
    size,
  );
}
