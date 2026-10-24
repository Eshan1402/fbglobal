"use client";

import * as m from "motion/react-m";
import { ease } from "@/lib/motion";

const GRADES = ["D", "C", "B", "BB", "BBB", "A", "AA", "AAA"];
const W = 560;
const DECK = 330;
const L = 40;
const R = 520;

// Quadratic arc from (L, DECK) to (R, DECK), control point lifts the crown to y≈110.
const arcY = (x: number) => {
  const t = (x - L) / (R - L);
  return (1 - t) * (1 - t) * DECK + 2 * (1 - t) * t * -110 + t * t * DECK;
};
const hangers = Array.from({ length: 11 }, (_, i) => L + ((R - L) / 12) * (i + 1));

/** Hero motif: a bridge arc drawn over ledger rules, standing on a credit rating scale. Total < 1.2s. */
export function BridgeArc({ tone = "paper" }: { tone?: "paper" | "band" }) {
  const band = tone === "band";
  return (
    <svg
      viewBox={`0 0 ${W} 440`}
      className={`h-auto w-full ${band ? "text-on-band" : "text-ink"}`}
      role="img"
      aria-labelledby="arc-title"
    >
      <title id="arc-title">A bridge arc spanning a credit rating scale from D to AAA</title>

      {/* ledger rules */}
      <g className={band ? "stroke-band-line" : "stroke-line"} strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1="0" x2={W} y1={30 + i * 40} y2={30 + i * 40} />
        ))}
        <line x1={L} x2={L} y1="10" y2="400" strokeDasharray="2 4" />
        <line x1={R} x2={R} y1="10" y2="400" strokeDasharray="2 4" />
      </g>

      {/* hangers */}
      <g stroke="currentColor" strokeWidth="1" opacity="0.55">
        {hangers.map((x, i) => (
          <m.line
            key={x}
            x1={x}
            x2={x}
            y1={DECK}
            y2={arcY(x)}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, ease, delay: 0.35 + i * 0.045 }}
          />
        ))}
      </g>

      {/* arc */}
      <m.path
        d={`M ${L} ${DECK} Q ${W / 2} -110 ${R} ${DECK}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease }}
      />

      {/* deck */}
      <line x1="16" x2={W - 16} y1={DECK} y2={DECK} stroke="currentColor" strokeWidth="2" />

      {/* rating scale */}
      <g className="font-mono" fontSize="12" fill="currentColor">
        {GRADES.map((g, i) => {
          const x = L + ((R - L) / (GRADES.length - 1)) * i;
          return (
            <g key={g}>
              <line
                x1={x}
                x2={x}
                y1={DECK + 8}
                y2={DECK + 18}
                stroke="currentColor"
                strokeWidth="1"
              />
              <text
                x={x}
                y={DECK + 40}
                textAnchor="middle"
                className={
                  i >= 5
                    ? band
                      ? "fill-band-signal"
                      : "fill-ink"
                    : band
                      ? "fill-on-band-muted"
                      : "fill-muted"
                }
              >
                {g}
              </text>
            </g>
          );
        })}
      </g>
      <m.circle
        cx={L + ((R - L) / 7) * 6}
        cy={DECK + 13}
        r="5"
        className={band ? "fill-band-signal" : "fill-signal"}
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease, delay: 0.85 }}
      />
    </svg>
  );
}
