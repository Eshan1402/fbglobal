"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { cn } from "@/lib/cn";

const drift = {
  a: "motion-safe:animate-[drift-a_22s_var(--ease)_infinite]",
  b: "motion-safe:animate-[drift-b_28s_var(--ease)_infinite]",
  c: "motion-safe:animate-[drift-c_34s_var(--ease)_infinite]",
};

// Blob layouts per placement. Hero is the loudest; "soft" sits behind inner-page titles; "band" lights dark blocks.
const layouts = {
  hero: [
    `[--c:var(--aurora-1)] -top-[20%] right-[-10%] size-[70vmax] ${drift.a}`,
    `[--c:var(--aurora-2)] top-[10%] right-[25%] size-[45vmax] ${drift.b}`,
    `[--c:var(--aurora-3)] top-[35%] right-[-5%] size-[38vmax] ${drift.c}`,
    `[--c:var(--aurora-4)] -bottom-[30%] left-[-15%] size-[40vmax] !opacity-[calc(var(--aurora-alpha)*0.6)] ${drift.b}`,
  ],
  soft: [
    `[--c:var(--aurora-1)] -top-[40%] right-[-15%] size-[55vmax] ${drift.a}`,
    `[--c:var(--aurora-2)] -top-[30%] right-[20%] size-[35vmax] !opacity-[calc(var(--aurora-alpha)*0.7)] ${drift.b}`,
    `[--c:var(--aurora-3)] top-[20%] right-[-10%] size-[26vmax] !opacity-[calc(var(--aurora-alpha)*0.6)] ${drift.c}`,
  ],
  band: [
    `[--c:#2f6bff] -top-[30%] -right-[10%] size-[60vmax] !opacity-60 ${drift.a}`,
    `[--c:#22b8f0] top-[30%] right-[30%] size-[30vmax] !opacity-30 ${drift.b}`,
    `[--c:#ff6a3d] -bottom-[40%] -left-[10%] size-[40vmax] !opacity-35 ${drift.c}`,
  ],
} as const;

/**
 * Animated aurora background (decorative, aria-hidden). Blobs drift on slow loops; with `parallax`
 * the whole field sinks and fades as the page scrolls. Reduced motion: still, fully rendered.
 */
export function Aurora({
  variant = "hero",
  parallax = false,
  className,
}: {
  variant?: keyof typeof layouts;
  parallax?: boolean;
  className?: string;
}) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, parallax ? 220 : 0]);
  const opacity = useTransform(scrollY, [0, 900], [1, parallax ? 0.35 : 1]);
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      <m.div
        style={{ y, opacity }}
        className="absolute inset-0 motion-reduce:![transform:none] motion-reduce:![opacity:1]"
      >
        {layouts[variant].map((c) => (
          <span key={c} className={cn("aurora-blob", c)} />
        ))}
      </m.div>
    </div>
  );
}
