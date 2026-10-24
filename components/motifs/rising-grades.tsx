"use client";

import { useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

// Drawn from the FinBridge mark: ascending blue columns, crowned by the logo's orange.
const GRADES = ["BB", "BBB", "A", "AA", "AAA"];
const BASE = 330;
const W = 64;
const GAP = 34;
const X0 = 40;
const height = (i: number) => 60 + i * 56; // tallest top stays at y=46, leaving room for the end-point dot
const x = (i: number) => X0 + i * (W + GAP);
const top = (i: number) => BASE - height(i);

/** Page scroll (px) over which the chart builds. Short, so it completes while the hero is still in view. */
const SCROLL_RANGE = 420;

// Reduced motion: CSS forces the finished chart (identical on server and client).
const done = "motion-reduce:![transform:none]";

function Bar({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const last = i === GRADES.length - 1;
  const start = i * 0.11;
  const scaleY = useTransform(progress, [start, start + 0.4], [0.12, 1]);
  return (
    <g>
      <m.rect
        x={x(i)}
        y={top(i)}
        width={W}
        height={height(i)}
        rx="6"
        className={`${last ? "fill-brand-orange" : "fill-brand-blue"} ${done}`}
        style={{ scaleY, originY: 1, opacity: last ? 1 : 0.55 + i * 0.12 }}
      />
      <text
        x={x(i) + W / 2}
        y={BASE + 30}
        textAnchor="middle"
        className={`font-mono text-[15px] ${last ? "fill-ink font-semibold" : "fill-muted"}`}
      >
        {GRADES[i]}
      </text>
    </g>
  );
}

/** Hero visual: ratings rise column by column as the page scrolls, in the company's own colours. */
export function RisingGrades() {
  const { scrollY } = useScroll();
  const p = useTransform(scrollY, [0, SCROLL_RANGE], [0, 1], { clamp: true });
  const pathLength = useTransform(p, [0.6, 0.9], [0, 1]);
  const lineOpacity = useTransform(p, [0.58, 0.62], [0, 1]);
  const dot = useTransform(p, [0.88, 1], [0, 1]);
  const trend = GRADES.map((_, i) => `${i ? "L" : "M"} ${x(i) + W / 2} ${top(i) - 18}`).join(" ");

  return (
    <svg viewBox="0 0 560 380" className="h-auto w-full" role="img" aria-labelledby="grades-title">
      <title id="grades-title">Credit rating grades rising from BB to AAA</title>

      <g className="stroke-line" strokeWidth="1">
        {[0, 1, 2, 3].map((r) => (
          <line
            key={r}
            x1="16"
            x2="544"
            y1={BASE - 70 - r * 70}
            y2={BASE - 70 - r * 70}
            strokeDasharray="2 6"
          />
        ))}
      </g>

      {GRADES.map((g, i) => (
        <Bar key={g} i={i} progress={p} />
      ))}

      <line x1="16" x2="544" y1={BASE} y2={BASE} className="stroke-ink" strokeWidth="1.5" />

      <m.path
        d={trend}
        fill="none"
        className="stroke-ink motion-reduce:![opacity:1] motion-reduce:![stroke-dasharray:none]"
        strokeWidth="1.5"
        strokeLinecap="round"
        style={{ pathLength, opacity: lineOpacity }}
      />
      <m.circle
        cx={x(4) + W / 2}
        cy={top(4) - 18}
        r="6"
        className={`fill-brand-orange ${done}`}
        style={{ scale: dot }}
      />
    </svg>
  );
}

/** Tagline words ease up in sequence over the same scroll (transform only, so text keeps full contrast). */
export function RisingWord({
  i,
  children,
  className,
}: {
  i: number;
  children: ReactNode;
  className?: string;
}) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [i * 60, i * 60 + 220], [28, 0], { clamp: true });
  return (
    <m.span style={{ y }} className={`inline-block ${done} ${className ?? ""}`}>
      {children}
    </m.span>
  );
}
