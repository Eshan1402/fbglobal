import { ArrowUpRight } from "lucide-react";
import type { NavLink } from "@/config/nav";

/** Outward arrow plus screen-reader text for links that open the sister site in a new tab. */
export function ExternalMark() {
  return (
    <>
      <ArrowUpRight
        aria-hidden
        strokeWidth={1.75}
        className="ml-1 inline size-[0.9em] align-[-0.05em]"
      />
      <span className="sr-only"> (opens DPDP Edge in a new tab)</span>
    </>
  );
}

/** Props that make a NavLink open in a new tab when it points off-site. */
export const externalProps = (l: NavLink) =>
  l.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
