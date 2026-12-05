"use client";

import { useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";

// Muted (5.07:1, AA at every moment) to ink. One layer per word, so nothing can drift out of register.
const FROM = "#566176";
const TO = "#0b1324";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const color = useTransform(progress, range, [FROM, TO]);
  return (
    <>
      <m.span style={{ color }} className="motion-reduce:![color:var(--ink)]">
        {children}
      </m.span>{" "}
    </>
  );
}

/**
 * Statement paragraph whose words darken as it scrolls through the viewport (Apple's "read-along" text).
 * Real text in the DOM, always legible; reduced motion shows it fully inked.
 * Left-aligned with no hyphenation, so words are never split while they change colour.
 */
export function WordReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "end 60%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={`text-left hyphens-none ${className ?? ""}`}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}
