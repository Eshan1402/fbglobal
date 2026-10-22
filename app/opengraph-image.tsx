import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name}: credit rating and capital markets advisory`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0f1a2a", color: "#ece8df", padding: 72, flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 2, color: "#d2a857" }}>FINBRIDGE ADVISORS</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.05 }}>
          <span>Prepared for the rating.</span>
          <span>Ready for the capital.</span>
        </div>
        <svg width="1056" height="120" viewBox="0 0 1056 120">
          <path d="M20 110 Q 528 -60 1036 110" fill="none" stroke="#ece8df" strokeWidth="3" />
          <path d="M0 110 H1056" stroke="#26344b" strokeWidth="2" />
        </svg>
      </div>
    ),
    size,
  );
}
