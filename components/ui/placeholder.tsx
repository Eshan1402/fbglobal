import type { ReactNode } from "react";

/** Visible marker for content the client still has to supply. Listed in the final report. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded-xs bg-signal/15 [box-decoration-break:clone] px-1 font-mono text-[0.85em] text-ink">
      [PLACEHOLDER: {children}]
    </mark>
  );
}

export function ReviewBanner({
  children = "Legal text must be reviewed by a qualified lawyer/CA before going live",
}: {
  children?: ReactNode;
}) {
  if (process.env.NODE_ENV === "production" && process.env.SHOW_REVIEW_BANNERS !== "true")
    return null;
  return (
    <div
      role="note"
      data-no-print
      className="border-b border-signal/40 bg-signal/15 px-[var(--margin)] py-2.5 text-center font-mono text-xs text-ink"
    >
      [REVIEW: {children}]
    </div>
  );
}
