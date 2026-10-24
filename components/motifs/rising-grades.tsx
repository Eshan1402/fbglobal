"use client";

import * as m from "motion/react-m";
import { ease } from "@/lib/motion";

// Drawn from the FinBridge mark: ascending blue columns, crowned by the logo's orange.
const GRADES = ["BB", "BBB", "A", "AA", "AAA"];
const BASE = 330;
const W = 64;
const GAP = 34;
const X0 = 40;
const height = (i: number) => 60 + i * 56; // tallest top stays at y=46, leaving room for the end-point dot
const x = (i: number) => X0 + i * (W + GAP);
const top = (i: number) => BASE - height(i);

/** Hero visual: ratings rising column by column, in the company's own colours. Total < 1.2s. */
export function RisingGrades() {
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

      {GRADES.map((g, i) => {
        const last = i === GRADES.length - 1;
        return (
          <g key={g}>
            <m.rect
              x={x(i)}
              y={top(i)}
              width={W}
              height={height(i)}
              rx="6"
              className={last ? "fill-brand-orange" : "fill-brand-blue"}
              style={{ originY: 1, opacity: last ? 1 : 0.55 + i * 0.12 }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.6, ease, delay: 0.1 + i * 0.09 }}
            />
            <text
              x={x(i) + W / 2}
              y={BASE + 30}
              textAnchor="middle"
              className={`font-mono text-[15px] ${last ? "fill-ink font-semibold" : "fill-muted"}`}
            >
              {g}
            </text>
          </g>
        );
      })}

      <line x1="16" x2="544" y1={BASE} y2={BASE} className="stroke-ink" strokeWidth="1.5" />

      <m.path
        d={trend}
        fill="none"
        className="stroke-ink"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="1 0"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
          pathLength: { duration: 0.5, ease, delay: 0.6 },
          opacity: { duration: 0.1, delay: 0.6 },
        }}
      />
      <m.circle
        cx={x(4) + W / 2}
        cy={top(4) - 18}
        r="6"
        className="fill-brand-orange"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3, ease, delay: 1.0 }}
      />
    </svg>
  );
}
