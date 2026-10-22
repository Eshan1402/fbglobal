import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f1a2a" }}>
        <svg width="120" height="120" viewBox="0 0 32 32">
          <g fill="none" stroke="#ece8df" strokeWidth="2">
            <path d="M6 23 C 10 11, 22 11, 26 23" />
            <path d="M4 23 H28" />
          </g>
          <path d="M11 23 V18 M16 23 V15.5 M21 23 V18" stroke="#d2a857" strokeWidth="1.5" />
        </svg>
      </div>
    ),
    size,
  );
}
