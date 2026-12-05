"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";
import { PointerGlow } from "@/components/motion/pointer-glow";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        {children}
        <PointerGlow />
      </MotionConfig>
    </LazyMotion>
  );
}
