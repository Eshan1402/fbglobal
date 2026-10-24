"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, type ReactNode } from "react";

/** Horizontal snap carousel (Apple "explore" rows). Native scroll, so touch, trackpad and keyboard all work. */
export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const page = (dir: 1 | -1) =>
    ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });
  const btn =
    "grid size-11 place-items-center rounded-full bg-surface text-ink transition-[background-color,transform] hover:bg-line active:scale-95";
  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={ref}
        className="flex snap-x snap-mandatory scroll-px-[var(--margin)] [scrollbar-width:none] gap-4 overflow-x-auto px-[var(--margin)] pb-4 motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
      <div className="mx-auto mt-4 flex max-w-[calc(var(--max)+2*var(--margin))] justify-end gap-3 px-[var(--margin)]">
        <button type="button" className={btn} onClick={() => page(-1)} aria-label="Previous">
          <ChevronLeft aria-hidden strokeWidth={2} className="size-5" />
        </button>
        <button type="button" className={btn} onClick={() => page(1)} aria-label="Next">
          <ChevronRight aria-hidden strokeWidth={2} className="size-5" />
        </button>
      </div>
    </div>
  );
}
