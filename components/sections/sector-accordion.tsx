"use client";

import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/cn";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export type SectorPanel = {
  title: string;
  description: string;
  image: StaticImageData;
  /** Rendered icon element (components cannot cross the server/client boundary). Give it className="acc-icon". */
  icon: ReactNode;
};

/**
 * Horizontal accordion of expanding photo panels. One panel open at a time (the first on load);
 * opens on mouse hover, click/tap and keyboard focus. CSS transitions only (styles in globals.css, .acc-*).
 */
export function SectorAccordion({
  label,
  heading,
  panels,
}: {
  label: string;
  heading: string;
  panels: SectorPanel[];
}) {
  const [openIndex, setOpenIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLElement>(null);

  // Entry fade-up, once, when the section scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const step = (i: number) => ({ "--i": i }) as CSSProperties;

  return (
    <section ref={ref} aria-labelledby="acc-h" className="acc" data-shown={shown || undefined}>
      <p
        className="acc-in inline-flex rounded-full border border-glass-line bg-raised/70 px-4 py-1.5 text-[0.875rem] font-medium text-ink"
        style={step(0)}
      >
        {label}
      </p>
      <h2 id="acc-h" className="acc-in mt-5 max-w-[18ch] text-h1" style={step(1)}>
        {heading}
      </h2>
      <ul className="acc-in acc-row mt-10" style={step(2)}>
        {panels.map((p, i) => (
          <li
            key={p.title}
            tabIndex={0}
            className={cn("acc-panel", i === openIndex && "is-open")}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpenIndex(i)}
            onClick={() => setOpenIndex(i)}
            onFocus={() => setOpenIndex(i)}
          >
            <Image
              src={p.image}
              alt=""
              fill
              sizes="(max-width: 960px) 100vw, 60vw"
              className="acc-photo"
            />
            <div className="acc-text">
              <h3 className="acc-title font-semibold tracking-[-0.016em]">
                {p.icon}
                <span lang="en">{p.title}</span>
              </h3>
              <p className="acc-desc">{p.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
