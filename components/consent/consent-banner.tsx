"use client";

import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Button } from "@/components/ui/button";
import { ease } from "@/lib/motion";
import { useConsent } from "./consent-provider";

/** Non-modal banner. "Reject all" and "Accept all" share one style and size by design. */
export function ConsentBanner() {
  const { consent, panelOpen, openPanel, save } = useConsent();
  const show = !consent && !panelOpen;
  return (
    <AnimatePresence>
      {show && (
        <m.section
          data-consent
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease, delay: 0.6 } }}
          exit={{ opacity: 0, y: 12, transition: { duration: 0.25, ease } }}
          className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-[44rem] rounded-[22px] border border-line/60 bg-raised p-5 shadow-pop md:inset-x-auto md:bottom-6 md:left-6 md:p-6"
        >
          <h2 className="text-[1.0625rem] font-semibold text-ink">Your privacy choices</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            We use strictly necessary cookies to run this site. With your permission we would also
            use analytics to understand which pages are useful. Nothing optional runs until you
            choose. Read our{" "}
            <Link href="/cookie-policy" className="text-ink underline underline-offset-4">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
            <Button
              variant="secondary"
              onClick={() => save({ analytics: false, marketing: false }, "reject_all")}
            >
              Reject all
            </Button>
            <Button
              variant="secondary"
              onClick={() => save({ analytics: true, marketing: true }, "accept_all")}
            >
              Accept all
            </Button>
            <button
              type="button"
              onClick={openPanel}
              className="col-span-2 min-h-11 px-2 text-sm font-medium text-ink underline underline-offset-4 hover:text-accent sm:ml-auto"
            >
              Choose cookies
            </button>
          </div>
        </m.section>
      )}
    </AnimatePresence>
  );
}
