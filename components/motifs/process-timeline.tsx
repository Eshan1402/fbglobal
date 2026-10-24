"use client";

import { useScroll } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";

/** Horizontal (desktop) / vertical (mobile) step timeline with a scroll-linked progress line. */
export function ProcessTimeline({
  steps,
  tone = "paper",
}: {
  steps: readonly { title: string; body: string }[];
  tone?: "paper" | "band";
}) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = scrollYProgress; // reduced motion: forced full via motion-reduce:! classes
  const line = tone === "band" ? "bg-band-line" : "bg-line";
  const bar = tone === "band" ? "bg-band-signal" : "bg-signal";
  const muted = tone === "band" ? "text-on-band-muted" : "text-muted";

  return (
    <ol
      ref={ref}
      className="relative col-span-full grid gap-10 pl-8 md:grid-cols-4 md:gap-8 md:pt-12 md:pl-0"
    >
      {/* track + progress (vertical on mobile, horizontal from md) */}
      <span
        aria-hidden
        className={`absolute top-1 bottom-1 left-[5px] w-px md:inset-x-0 md:top-[5px] md:bottom-auto md:h-px md:w-auto ${line}`}
      />
      <m.span
        aria-hidden
        className={`absolute top-1 bottom-1 left-[5px] w-px origin-top motion-reduce:![transform:none] md:hidden ${bar}`}
        style={{ scaleY: progress }}
      />
      <m.span
        aria-hidden
        className={`absolute inset-x-0 top-[5px] hidden h-px origin-left motion-reduce:![transform:none] md:block ${bar}`}
        style={{ scaleX: progress }}
      />
      {steps.map((s, i) => (
        <li key={s.title} className="relative">
          <span
            aria-hidden
            className={`absolute top-1 -left-8 size-[11px] rounded-full border md:-top-12 md:left-0 ${tone === "band" ? "border-on-band bg-band" : "border-ink bg-bg"}`}
          />
          <p className={`font-mono text-sm tabular ${muted}`}>{String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-2 font-display text-h3">{s.title}</h3>
          <p className={`mt-3 max-w-[34ch] ${muted}`}>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
