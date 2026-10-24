import Image from "next/image";
import { site } from "@/config/site";
import full from "@/public/brand/finbridge-logo.png";
import compact from "@/public/brand/finbridge-logo-compact.png";

// Client artwork (raster, from the supplied PNG), always in its original colours.
// [REVIEW: client] replace with the original SVG when available.
const variants = { compact, full } as const;

/** Company logo. `compact` (no tagline) for the nav; `full` (with tagline) for the footer. */
export function Logo({
  variant = "compact",
  height = 32,
  priority = false,
}: {
  variant?: "compact" | "full";
  height?: number;
  priority?: boolean;
}) {
  const src = variants[variant];
  const width = Math.round((src.width / src.height) * height);
  return (
    <Image
      src={src}
      alt={site.name}
      width={width}
      height={height}
      priority={priority}
      sizes={`${width}px`}
      className="block h-auto shrink-0"
    />
  );
}

export const logoLabel = `${site.name}, home`;
