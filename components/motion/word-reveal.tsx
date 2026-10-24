"use client";

import { useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0, 1]);
  // Base word is muted (5.07:1, AA at every moment); an ink copy fades in on top as it is read.
  return (
    <span className="relative text-muted">
      {children}
      <m.span
        aria-hidden
        style={{ opacity }}
        className="absolute inset-0 text-ink motion-reduce:![opacity:1]"
      >
        {children}
      </m.span>{" "}
    </span>
  );
}

/**
 * Statement paragraph whose words darken as it scrolls through the viewport (Apple's "read-along" text).
 * Real text in the DOM, always legible; reduced motion shows it fully inked.
 */
export function WordReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}
