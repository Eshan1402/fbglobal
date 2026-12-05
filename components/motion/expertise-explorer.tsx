"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Aurora } from "@/components/motion/aurora";
import { ButtonLink } from "@/components/ui/button";

type Item = { t: string; d: string };

/**
 * Expertise explorer: a hairline list of offerings beside one dark detail panel that tracks the
 * active row (hover/focus/tap). Replaces a grid of boxes with a single engaging panel.
 * Desktop shows the panel; on small screens each row shows its own description inline.
 */
export function ExpertiseExplorer({ items }: { items: readonly Item[] }) {
  const [active, setActive] = useState(0);
  const current = items[active]!;

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ol className="border-t border-line lg:col-span-7">
        {items.map((o, i) => (
          <li key={o.t} className="border-b border-line">
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              data-active={i === active || undefined}
              className="group flex w-full items-start gap-3 py-4 text-left transition-colors hover:text-accent data-[active]:text-accent lg:py-2"
            >
              <span className="w-7 shrink-0 pt-0.5 font-mono text-[0.8125rem] text-muted tabular transition-colors group-hover:text-accent group-data-[active]:text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[1rem] font-semibold tracking-[-0.01em]">{o.t}</span>
                <span className="mt-1 block text-muted lg:hidden">{o.d}</span>
              </span>
              <ArrowUpRight
                aria-hidden
                strokeWidth={1.75}
                className="mt-1 hidden size-4 shrink-0 opacity-0 transition-opacity group-data-[active]:opacity-100 lg:block"
              />
            </button>
          </li>
        ))}
      </ol>

      <div className="hidden lg:col-span-5 lg:block">
        <div className="relative tile isolate flex min-h-[20rem] flex-col justify-between overflow-hidden bg-band p-8 text-on-band lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
          <Aurora variant="band" />
          <AnimatePresence mode="wait">
            <m.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[4rem] leading-none font-semibold tracking-[-0.04em] text-white/12 tabular">
                {String(active + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-6 text-h3">{current.t}</h3>
              <p className="mt-3 text-on-band-muted">{current.d}</p>
            </m.div>
          </AnimatePresence>
          <ButtonLink href="/contact" variant="on-band" arrow className="mt-10 self-start">
            Talk to us about this
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
