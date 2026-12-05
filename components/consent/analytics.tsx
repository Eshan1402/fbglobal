"use client";

import { useEffect, useRef, useState } from "react";
import { consently } from "./consently";

const SRC = process.env.NEXT_PUBLIC_ANALYTICS_SRC;
const DOMAIN = process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN;

/** Injects the analytics script only after analytics consent in Consently. Allowed by CSP via 'strict-dynamic'. */
export function Analytics() {
  const [allowed, setAllowed] = useState(false);
  const was = useRef(false);

  useEffect(() => {
    const read = () =>
      setAllowed(consently()?.getConsent()?.categories?.includes("analytics") === true);
    read();
    window.addEventListener("consentlyUpdate", read);
    return () => window.removeEventListener("consentlyUpdate", read);
  }, []);

  useEffect(() => {
    // Withdrawal must stop processing immediately: reload drops the already-loaded script.
    if (was.current && !allowed) location.reload();
    was.current = allowed;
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
