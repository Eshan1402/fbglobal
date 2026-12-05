"use client";

import { useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { useRef, type CSSProperties, type ReactNode } from "react";

type Step = { title: string; body: string; icon?: ReactNode };

/** One stop on the rail: the node lights up (logo orange) once the scroll-linked fill reaches it. */
function Stop({
  step,
  i,
  at,
  progress,
}: {
  step: Step;
  i: number;
  at: number;
  progress: MotionValue<number>;
}) {
  const lit = useTransform(progress, [at - 0.08, at], [0, 1]);
  const scale = useTransform(lit, [0, 1], [0.9, 1]);
  // Without an icon the node shows the step number.
  const mark = step.icon ?? (
    <span className="text-[0.9375rem] font-semibold tabular">{String(i + 1).padStart(2, "0")}</span>
  );
  return (
    <li className="relative grid grid-cols-[3.5rem_1fr] gap-5 lg:grid-cols-1 lg:justify-items-center lg:gap-6 lg:text-center">
      <m.span
        style={{ scale }}
        className="relative z-10 grid size-14 place-items-center rounded-full bg-raised text-accent shadow-tile ring-1 ring-line motion-reduce:![transform:none]"
      >
        <m.span
          aria-hidden
          style={{ opacity: lit }}
          className="absolute inset-0 rounded-full bg-brand-orange shadow-[0_0_0_6px_color-mix(in_srgb,var(--brand-orange)_18%,transparent)] motion-reduce:![opacity:1]"
        />
        <span className="relative">{mark}</span>
        <m.span
          aria-hidden
          style={{ opacity: lit }}
          className="absolute inset-0 grid place-items-center text-white motion-reduce:![opacity:1]"
        >
          {mark}
        </m.span>
      </m.span>
      <div className="pb-2 lg:max-w-[16rem]">
        <p className="font-mono text-[0.8125rem] tracking-[0.12em] text-highlight-ink uppercase lg:text-center">
          Step {String(i + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-1.5 text-h3">{step.title}</h3>
        <p className="mt-2 text-left text-muted lg:text-center">{step.body}</p>
      </div>
    </li>
  );
}

/**
 * The site's process timeline: one rail that fills from logo blue to logo orange as it scrolls,
 * lighting each step's node as it arrives. Horizontal from lg (one column per step), vertical below.
 * Reduced motion: rail full, every node lit.
 */
export function StepRail({ steps, className }: { steps: readonly Step[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const n = steps.length;
  return (
    <div ref={ref} className={`relative ${className ?? ""}`} style={{ "--n": n } as CSSProperties}>
      {/* Rail runs node centre to node centre: half a column in from each side on lg. */}
      <div
        aria-hidden
        className="absolute top-7 bottom-0 left-7 w-0.5 -translate-x-1/2 overflow-hidden rounded-full bg-line lg:right-[calc(50%/var(--n))] lg:bottom-auto lg:left-[calc(50%/var(--n))] lg:h-0.5 lg:w-auto lg:translate-x-0"
      >
        <m.span
          style={{ scaleY: scrollYProgress }}
          className="block h-full w-full origin-top bg-[linear-gradient(180deg,var(--brand-blue),var(--brand-orange))] motion-reduce:![transform:none] lg:hidden"
        />
        <m.span
          style={{ scaleX: scrollYProgress }}
          className="hidden h-full w-full origin-left bg-[linear-gradient(90deg,var(--brand-blue),var(--brand-orange))] motion-reduce:![transform:none] lg:block"
        />
      </div>
      <ol className="grid gap-10 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:gap-6">
        {steps.map((s, i) => (
          <Stop
            key={s.title}
            step={s}
            i={i}
            at={n > 1 ? i / (n - 1) : 1}
            progress={scrollYProgress}
          />
        ))}
      </ol>
    </div>
  );
}

/** "The FinBridge Way" on the home page: centred header above the rail. */
export function WorkSteps({
  eyebrow,
  title,
  intro,
  steps,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  steps: readonly Step[];
}) {
  return (
    <div className="mx-auto max-w-[calc(var(--max)+2*var(--margin))] px-[var(--margin)]">
      <div className="text-center">
        <p className="label text-accent">{eyebrow}</p>
        <h2 className="mt-3 text-center text-h2">{title}</h2>
        {intro && <p className="mt-5 text-center text-lead text-muted">{intro}</p>}
      </div>
      <StepRail steps={steps} className="mt-16" />
    </div>
  );
}
