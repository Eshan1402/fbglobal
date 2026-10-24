"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Vertical scroll drives a horizontal track while the section is pinned (large screens, motion allowed).
 * Small screens or reduced motion: a native horizontal scroller, so touch and keyboard still work.
 */
export function HorizontalPan({ header, children }: { header: ReactNode; children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - el.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.08, 0.92], [0, -distance]);

  return (
    <section ref={section} className="relative lg:motion-safe:h-[260vh]">
      <div className="lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:flex lg:motion-safe:h-dvh lg:motion-safe:flex-col lg:motion-safe:justify-center lg:motion-safe:overflow-hidden">
        {header}
        <m.ul
          ref={track}
          style={{ x }}
          className="flex snap-x snap-mandatory scroll-px-[var(--margin)] [scrollbar-width:none] gap-5 overflow-x-auto px-[var(--margin)] pb-4 motion-reduce:![transform:none] max-lg:![transform:none] lg:motion-safe:snap-none lg:motion-safe:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {children}
        </m.ul>
      </div>
    </section>
  );
}
