import Image from "next/image";
import { site } from "@/config/site";
import logo from "@/public/brand/finbridge-logo.png";

// Client artwork (raster, from the supplied file), always in its original colours.
// [REVIEW: client] replace with the original SVG when available.

/** Company logo, the full artwork (with tagline) everywhere: navbar, mobile menu and footer. */
export function Logo({ height = 32, priority = false }: { height?: number; priority?: boolean }) {
  const width = Math.round((logo.width / logo.height) * height);
  return (
    <Image
      src={logo}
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
