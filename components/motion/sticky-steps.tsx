"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";

/**
 * Pinned step sequence (Apple product-page storytelling). One list in the DOM, so screen readers get every step.
 * Large screens with motion allowed: the stage pins and steps cross-fade as you scroll.
 * Small screens or reduced motion: a plain stacked list.
 */
export function StickySteps({
  title,
  intro,
  steps,
  tone = "paper",
}: {
  title: string;
  intro: string;
  steps: readonly { title: string; body: string }[];
  tone?: "paper" | "band";
}) {
  const muted = tone === "band" ? "text-on-band-muted" : "text-muted";
  const headingId = `steps-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setActive(Math.min(steps.length - 1, Math.floor(v * steps.length))),
  );

  return (
    <section ref={ref} aria-labelledby={headingId} className="relative lg:motion-safe:h-[300vh]">
      <div className="mx-auto grid max-w-[calc(var(--max)+2*var(--margin))] gap-12 px-[var(--margin)] py-24 lg:grid-cols-2 lg:motion-safe:sticky lg:motion-safe:top-[var(--header-h)] lg:motion-safe:h-[calc(100dvh-var(--header-h))] lg:motion-safe:content-center lg:motion-safe:py-0">
        <div>
          <h2 id={headingId} className="text-h2">
            {title}
          </h2>
          <p className={`mt-5 max-w-[34ch] text-lead ${muted}`}>{intro}</p>
          <div aria-hidden className="mt-10 hidden gap-2 lg:motion-safe:flex">
            {steps.map((s, i) => (
              <span
                key={s.title}
                className={`h-1 w-10 overflow-hidden rounded-full ${tone === "band" ? "bg-band-line" : "bg-line"}`}
              >
                <m.span
                  className={`block h-full origin-left rounded-full ${tone === "band" ? "bg-band-accent" : "bg-accent"}`}
                  animate={{ scaleX: i <= active ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                />
              </span>
            ))}
          </div>
        </div>
        <ol className="grid gap-10 lg:motion-safe:relative lg:motion-safe:block lg:motion-safe:min-h-[22rem]">
          {steps.map((s, i) => (
            <li
              key={s.title}
              data-active={i === active || undefined}
              className="transition-[opacity,translate] duration-500 ease-brand lg:motion-safe:absolute lg:motion-safe:inset-0 lg:motion-safe:translate-y-6 lg:motion-safe:opacity-0 lg:motion-safe:data-[active]:translate-y-0 lg:motion-safe:data-[active]:opacity-100"
            >
              <p
                aria-hidden
                className={`text-[clamp(4rem,3rem+4vw,8rem)] leading-none font-semibold tracking-[-0.04em] tabular ${tone === "band" ? "text-on-band-muted" : "text-muted"}`}
              >
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-h2">{s.title}</h3>
              <p className={`mt-4 max-w-[36ch] text-lead ${muted}`}>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
