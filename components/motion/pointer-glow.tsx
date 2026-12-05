"use client";

import { useEffect } from "react";

/**
 * One document-level listener that feeds the cursor glow on every .bezel-core and .tile box
 * (styles in globals.css). Writes CSS variables only, so there is no React re-render per move.
 */
export function PointerGlow() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element | null)?.closest<HTMLElement>(".bezel-core, .tile");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
      el.style.setProperty("--mix", `${Math.round((x / r.width) * 100)}%`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
