"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Card whose glow tracks the pointer. Writes CSS variables directly, so no React re-render per move. */
export function Spotlight({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn("spotlight", className)}
      onPointerMove={(e) => {
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - r.left}px`);
        el.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}
