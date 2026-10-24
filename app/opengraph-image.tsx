import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name}: credit rating and capital markets advisory`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(path.join(process.cwd(), "public/brand/finbridge-logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#ffffff",
        padding: 80,
      }}
    >
      <img src={src} width={534} height={104} alt="" />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 80,
          lineHeight: 1.05,
          letterSpacing: -2,
          fontWeight: 600,
          color: "#1d1d1f",
        }}
      >
        <span>Prepared for the rating.</span>
        <span>Ready for the capital.</span>
      </div>
      <div style={{ display: "flex", fontSize: 28, color: "#6e6e73" }}>
        Credit rating and capital markets advisory · Rewa, India
      </div>
    </div>,
    size,
  );
}
