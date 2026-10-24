"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { counter } from "@/lib/motion";

/** Count-up for real statistics only. Renders the final value on the server (no-JS and SEO safe). */
export function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  useEffect(() => {
    if (!inView || !ref.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    const controls = animate(0, value, {
      ...counter,
      onUpdate: (v) => (el.textContent = Math.round(v).toLocaleString("en-IN")),
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{value.toLocaleString("en-IN")}</span>;
}
