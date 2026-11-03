import type { Transition, Variants } from "motion/react";

/** Shared motion presets. One easing, durations 0.4–0.8s, stagger 70ms. */
export const ease = [0.22, 1, 0.36, 1] as const;
export const duration = { micro: 0.2, ui: 0.4, reveal: 0.6, draw: 1.0 } as const;
export const viewportOnce = { once: true, margin: "-10%" } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: duration.reveal, ease } },
};

export const stagger = (step = 0.07, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren } },
});

export const reveal: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: duration.reveal, ease } },
};

export const drawPath: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: duration.draw, ease }, opacity: { duration: 0.2 } },
  },
};

/** Exit runs ~70% of enter. */
export const panel: Variants = {
  hidden: { opacity: 0, y: -6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.28, ease } },
  exit: { opacity: 0, y: -4, transition: { duration: 0.18, ease } },
};

export const counter: Transition = { duration: 1.1, ease };
