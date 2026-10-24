import { site } from "@/config/site";

/** Mark: a single bridge arc resting on a ledger line. Wordmark set in the display face. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg
        viewBox="0 0 32 32"
        aria-hidden
        className="size-8 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
      >
        <path d="M4 24 C 9 9, 23 9, 28 24" />
        <path d="M2 24 H30" />
        <path d="M10 24 V17.5 M16 24 V14.5 M22 24 V17.5" strokeWidth="1.25" />
      </svg>
      <span className="font-display text-[1.25rem] leading-none font-semibold tracking-[-0.022em]">
        FinBridge<span className="sr-only"> Advisors</span>
      </span>
    </span>
  );
}

export const logoLabel = `${site.name}, home`;
