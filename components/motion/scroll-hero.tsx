"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef, type ReactNode } from "react";

/**
 * Apple product-page hero: as you scroll, the copy eases up and fades while the visual tile
 * grows to full width. Scroll-linked (cancellable by definition); reduced motion pins the final state.
 */
export function ScrollHero({ copy, visual }: { copy: ReactNode; visual: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 0.5], [0, -40]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.35], [0.9, 1]);

  return (
    <div ref={ref} className="relative">
      <m.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="motion-reduce:![transform:none] motion-reduce:![opacity:1]"
      >
        {copy}
      </m.div>
      <m.div style={{ scale }} className="origin-top px-3 motion-reduce:![transform:none] md:px-4">
        {visual}
      </m.div>
    </div>
  );
}
