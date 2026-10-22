import type { ReactNode } from "react";

/** Visible marker for content the client still has to supply. Listed in the final report. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded-xs bg-accent-wash px-1 font-mono text-[0.85em] text-accent [box-decoration-break:clone]">
      [PLACEHOLDER: {children}]
    </mark>
  );
}

export function ReviewBanner({ children = "Legal text must be reviewed by a qualified lawyer/CA before going live" }: { children?: ReactNode }) {
  if (process.env.NODE_ENV === "production" && process.env.SHOW_REVIEW_BANNERS !== "true") return null;
  return (
    <div role="note" data-no-print className="border-b border-accent/40 bg-accent-wash px-[var(--margin)] py-2.5 text-center font-mono text-xs text-accent">
      [REVIEW: {children}]
    </div>
  );
}
