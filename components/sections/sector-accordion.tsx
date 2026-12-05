"use client";

import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/cn";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export type SectorPanel = {
  title: string;
  description: string | readonly string[];
  /** Small line above the description, e.g. a partner's credentials. */
  meta?: string;
  /** Without one, the panel shows the title's initials. */
  image?: StaticImageData;
  /** Rendered icon element (components cannot cross the server/client boundary). Give it className="acc-icon". */
  icon?: ReactNode;
};

const initials = (name: string) =>
  name
    .replace(/^(CA|Dr\.)\s+/, "")
    .split(/\s+/)
    .map((w) => w[0])
    .filter((ch, i, all) => i === 0 || i === all.length - 1)
    .join("");

/**
 * Horizontal accordion of expanding photo panels. One panel open at a time (the first on load);
 * opens on mouse hover, click/tap and keyboard focus. CSS transitions only (styles in globals.css, .acc-*).
 */
export function SectorAccordion({
  label,
  heading,
  panels,
  portraits,
}: {
  label: string;
  heading: string;
  panels: SectorPanel[];
  /** People rather than places: faces stay in frame and the open panel shows the photo in colour. */
  portraits?: boolean;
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
    <section
      ref={ref}
      aria-labelledby="acc-h"
      className={cn("acc", portraits && "acc--portraits")}
      data-shown={shown || undefined}
    >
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
            {p.image ? (
              <Image
                src={p.image}
                alt=""
                fill
                sizes="(max-width: 960px) 100vw, 60vw"
                className="acc-photo"
              />
            ) : (
              <span aria-hidden className="acc-photo acc-monogram">
                {initials(p.title)}
              </span>
            )}
            <div className="acc-text">
              <h3 className="acc-title font-semibold tracking-[-0.016em]">
                {p.icon}
                <span lang="en">{p.title}</span>
              </h3>
              <div className="acc-desc">
                {p.meta && <p className="acc-meta">{p.meta}</p>}
                {[p.description].flat().map((d) => (
                  <p key={d}>{d}</p>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
