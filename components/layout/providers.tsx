"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";
import { ConsentProvider } from "@/components/consent/consent-provider";
import type { Consent } from "@/lib/consent";

export function Providers({ consent, children }: { consent: Consent | null; children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <ConsentProvider initial={consent}>{children}</ConsentProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
