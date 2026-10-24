"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";

const GRADES = [
  { g: "D", note: "Default" },
  { g: "C", note: "Very high risk" },
  { g: "B", note: "High risk" },
  { g: "BB", note: "Moderate risk" },
  { g: "BBB", note: "Moderate safety" },
  { g: "A", note: "Adequate safety" },
  { g: "AA", note: "High safety" },
  { g: "AAA", note: "Highest safety" },
];
const FROM = 3; // BB
const TO = 5; // A

/** Scroll-linked marker climbing an (illustrative) long-term rating scale. */
export function RatingScale() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const pct = (i: number) => (i / (GRADES.length - 1)) * 100;
  // Reduced motion: final state is forced in CSS (motion-reduce:!…), identical on server and client.
  const left = useTransform(scrollYProgress, [0, 1], [`${pct(FROM)}%`, `${pct(TO)}%`]);
  const fill = useTransform(scrollYProgress, [0, 1], [pct(FROM) / 100, pct(TO) / 100]);

  return (
    <figure ref={ref} className="col-span-full py-6">
      <div className="relative mx-3 md:mx-8">
        <div className="h-px w-full bg-line" />
        <m.div
          className="absolute top-0 left-0 h-[2px] w-full origin-left bg-signal motion-reduce:![transform:scaleX(0.7143)]"
          style={{ scaleX: fill }}
          aria-hidden
        />
        <ol className="absolute inset-x-0 top-0">
          {GRADES.map((r, i) => (
            <li key={r.g} className="absolute -translate-x-1/2" style={{ left: `${pct(i)}%` }}>
              <span className="block h-3 w-px bg-ink/60" />
              <span
                className={`mt-3 block font-mono text-sm md:text-base ${i >= TO ? "font-semibold text-ink" : "text-muted"}`}
              >
                {r.g}
              </span>
              <span className="mt-1 hidden w-24 -translate-x-[calc(50%-0.75rem)] text-center text-xs text-muted lg:block">
                {r.note}
              </span>
            </li>
          ))}
        </ol>
        <m.span
          aria-hidden
          className="absolute top-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-bg bg-signal shadow-[0_0_0_1px_var(--signal)] motion-reduce:!left-[71.43%]"
          style={{ left }}
        />
      </div>
      <figcaption className="mt-24 max-w-[68ch] text-sm text-muted lg:mt-28">
        Illustrative long-term rating scale. Ratings are assigned independently by SEBI-registered
        Credit Rating Agencies. Our work improves the quality and completeness of what they assess.
      </figcaption>
    </figure>
  );
}
