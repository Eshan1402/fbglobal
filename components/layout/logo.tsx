import { getImageProps } from "next/image";
import { site } from "@/config/site";
import full from "@/public/brand/finbridge-logo.png";
import fullDark from "@/public/brand/finbridge-logo-dark.png";
import compact from "@/public/brand/finbridge-logo-compact.png";
import compactDark from "@/public/brand/finbridge-logo-compact-dark.png";

// Client artwork (raster, from the supplied PNG). [REVIEW: client] replace with the original SVG when available.
// Dark variant: brand blue reversed to off-white so the wordmark stays legible on dark surfaces.
const variants = { compact: [compact, compactDark], full: [full, fullDark] } as const;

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
  const [light, dark] = variants[variant];
  const width = Math.round((light.width / light.height) * height);
  const common = { alt: site.name, width, height, priority, sizes: `${width}px` };
  const { props: lightProps } = getImageProps({ ...common, src: light });
  const {
    props: { srcSet: darkSrcSet },
  } = getImageProps({ ...common, src: dark });

  return (
    <picture className="block shrink-0">
      <source media="(prefers-color-scheme: dark)" srcSet={darkSrcSet} />
      <img
        {...lightProps}
        alt={lightProps.alt}
        className="h-auto"
        style={{ width, height: "auto" }}
      />
    </picture>
  );
}

export const logoLabel = `${site.name}, home`;
