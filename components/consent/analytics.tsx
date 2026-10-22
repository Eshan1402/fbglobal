"use client";

import { useEffect } from "react";
import { useConsent } from "./consent-provider";

const SRC = process.env.NEXT_PUBLIC_ANALYTICS_SRC;
const DOMAIN = process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN;

/** Injects the analytics script only after explicit analytics consent. Allowed by CSP via 'strict-dynamic'. */
export function Analytics() {
  const { consent } = useConsent();
  const allowed = consent?.analytics === true;

  useEffect(() => {
    if (!allowed || !SRC || document.querySelector("script[data-analytics]")) return;
    const s = document.createElement("script");
    s.src = SRC;
    s.defer = true;
    s.dataset.analytics = "";
    if (DOMAIN) {
      s.dataset.domain = DOMAIN; // Plausible
      s.dataset.websiteId = DOMAIN; // Umami
    }
    document.head.appendChild(s);
  }, [allowed]);

  return null;
}
