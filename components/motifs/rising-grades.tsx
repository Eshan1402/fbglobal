"use client";

import { useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";

// Drawn from the FinBridge mark: ascending blue columns, crowned by the logo's orange.
const GRADES = ["BB", "BBB", "A", "AA", "AAA"];
const BASE = 330;
const W = 64;
const GAP = 34;
const X0 = 40;
const height = (i: number) => 60 + i * 56; // tallest top stays at y=46, leaving room for the end-point dot
const x = (i: number) => X0 + i * (W + GAP);
const top = (i: number) => BASE - height(i);

const tones = {
  paper: {
    grid: "stroke-line",
    label: "fill-muted",
    strong: "fill-ink",
    axis: "stroke-ink/40",
    trend: "stroke-ink",
  },
  band: {
    grid: "stroke-white/15",
    label: "fill-on-band-muted",
    strong: "fill-on-band",
    axis: "stroke-white/40",
    trend: "stroke-on-band",
  },
};
type Tone = keyof typeof tones;

// Reduced motion: CSS forces the finished chart (identical on server and client).
const done = "motion-reduce:![transform:none]";

function Bar({ i, progress, tone }: { i: number; progress: MotionValue<number>; tone: Tone }) {
  const last = i === GRADES.length - 1;
  const start = i * 0.08;
  const scaleY = useTransform(progress, [start, start + 0.4], [0.12, 1]);
  return (
    <g>
      <m.rect
        x={x(i)}
        y={top(i)}
        width={W}
        height={height(i)}
        rx="10"
        fill={last ? "url(#grade-hot)" : "url(#grade-cool)"}
        className={done}
        style={{ scaleY, originY: 1, opacity: last ? 1 : 0.55 + i * 0.12 }}
      />
      <text
        x={x(i) + W / 2}
        y={BASE + 30}
        textAnchor="middle"
        className={`font-mono text-[15px] ${last ? `${tones[tone].strong} font-semibold` : tones[tone].label}`}
      >
        {GRADES[i]}
      </text>
    </g>
  );
}

/** Rating path that builds column by column as it scrolls into view, in the company's own colours. */
export function RisingGrades({ tone = "paper" }: { tone?: Tone }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end 70%"] });
  const t = tones[tone];
  const pathLength = useTransform(p, [0.6, 0.9], [0, 1]);
  const lineOpacity = useTransform(p, [0.58, 0.62], [0, 1]);
  const dot = useTransform(p, [0.88, 1], [0, 1]);
  const trend = GRADES.map((_, i) => `${i ? "L" : "M"} ${x(i) + W / 2} ${top(i) - 18}`).join(" ");

  return (
    <div ref={ref}>
      <svg
        viewBox="0 0 560 380"
        className="h-auto w-full"
        role="img"
        aria-labelledby="grades-title"
      >
        <title id="grades-title">Credit rating grades rising from BB to AAA</title>
        <defs>
          <linearGradient id="grade-cool" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5aa7e6" />
            <stop offset="1" stopColor="#31518b" />
          </linearGradient>
          <linearGradient id="grade-hot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffb547" />
            <stop offset="1" stopColor="#d55432" />
          </linearGradient>
        </defs>

        <g className={t.grid} strokeWidth="1">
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
          <Bar key={g} i={i} progress={p} tone={tone} />
        ))}

        <line x1="16" x2="544" y1={BASE} y2={BASE} className={t.axis} strokeWidth="1.5" />

        <m.path
          d={trend}
          fill="none"
          className={`${t.trend} motion-reduce:![opacity:1] motion-reduce:![stroke-dasharray:none]`}
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{ pathLength, opacity: lineOpacity }}
        />
        <m.circle
          cx={x(4) + W / 2}
          cy={top(4) - 18}
          r="7"
          className={`fill-brand-orange ${done}`}
          style={{ scale: dot }}
        />
      </svg>
    </div>
  );
}
