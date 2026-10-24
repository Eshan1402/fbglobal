"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Display text drawn as an outline; a soft spotlight fills it wherever the cursor passes.
 * Tracks the pointer across the whole enclosing section, so the text lights up as the cursor moves
 * through it. Writes CSS variables directly (no re-render per move). Touch devices see solid text.
 */
export function StrokeReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const area = el?.closest("section") ?? el;
    if (!el || !area) return;
    let radius = 0;
    let target = 0;
    let raf = 0;
    // Radius eases in and out so the fill blooms rather than popping.
    const tick = () => {
      radius += (target - radius) * 0.15;
      el.style.setProperty("--r", `${radius.toFixed(1)}px`);
      raf = Math.abs(target - radius) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
      target = 180;
      kick();
    };
    const leave = () => {
      target = 0;
      kick();
    };
    area.addEventListener("pointermove", move as EventListener, { passive: true });
    area.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      area.removeEventListener("pointermove", move as EventListener);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <span ref={ref} className={cn("relative inline-block", className)}>
      <span className="stroke-outline">{children}</span>
      <span aria-hidden className="pointer-events-none absolute inset-0 stroke-fill">
        {children}
      </span>
    </span>
  );
}
