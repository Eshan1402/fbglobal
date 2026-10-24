"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

/**
 * Endless type band. Loops on its own and also slides with page scroll, so it reacts to the reader.
 * Screen readers get the content once; the visual copies are aria-hidden. Reduced motion: still.
 */
export function Marquee({ label, children }: { label: string; children: ReactNode }) {
  const { scrollY } = useScroll();
  const x = useTransform(scrollY, [0, 3000], [0, -480]);
  return (
    <div className="overflow-hidden" role="group" aria-label={label}>
      <m.div style={{ x }} className="motion-reduce:![transform:none]">
        <div className="flex w-max motion-safe:animate-[marquee_48s_linear_infinite]">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0">
              {children}
            </div>
          ))}
        </div>
      </m.div>
    </div>
  );
}
