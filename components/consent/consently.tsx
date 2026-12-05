"use client";

import { CONSENTLY_ID } from "@/config/site";

type ConsentlyApi = {
  openSettings: () => void;
  getConsent: () => { categories?: string[] } | null;
};

/** Consently's per-widget API (window.Consently[id]); undefined until widget.js has run. */
export function consently(): ConsentlyApi | undefined {
  return (window as unknown as { Consently?: Record<string, ConsentlyApi> }).Consently?.[
    CONSENTLY_ID
  ];
}

export function ManageCookiesButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => consently()?.openSettings()} className={className}>
      Manage cookie preferences
    </button>
  );
}
