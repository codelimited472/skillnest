import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";

export const alt = `${brand.name} – ${brand.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b1f3a", color: "#fff", padding: 80 }}>
        <div style={{ display: "flex", fontSize: 56, fontWeight: 700 }}>
          {brand.wordmark.main}
          <span style={{ color: "#5fd1c8" }}>{brand.wordmark.accent}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 950 }}>{brand.tagline}</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#5fd1c8" }}>Campus employability &amp; placement training partner</div>
        </div>
      </div>
    ),
    size,
  );
}

