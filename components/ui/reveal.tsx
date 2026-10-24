"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

/** One focal group per viewport: wrap the group, mark children with <RevealItem>. */
export function Reveal({
  children,
  className,
  as = "div",
  step,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
  step?: number;
}) {
  const Tag = as === "ul" ? m.ul : as === "ol" ? m.ol : m.div;
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={stagger(step)}
    >
      {children}
    </Tag>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const Tag = as === "li" ? m.li : m.div;
  return (
    <Tag className={className} variants={fadeUp}>
      {children}
    </Tag>
  );
}
