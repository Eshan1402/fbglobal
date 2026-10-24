"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { legalVersions } from "@/config/site";
import { CONSENT_COOKIE, CONSENT_MAX_AGE, type Consent } from "@/lib/consent";
import { recordConsent } from "@/lib/forms/actions";

type Choice = { analytics: boolean; marketing: boolean };
type Action = "accept_all" | "reject_all" | "custom" | "withdraw";

type Ctx = {
  consent: Consent | null;
  panelOpen: boolean;
  openPanel: () => void;
  closePanel: () => void;
  save: (choice: Choice, action: Action) => void;
};

const ConsentContext = createContext<Ctx | null>(null);

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent outside ConsentProvider");
  return ctx;
}

export function ConsentProvider({
  initial,
  children,
}: {
  initial: Consent | null;
  children: ReactNode;
}) {
  // Re-ask when the cookie policy version changes.
  const [consent, setConsent] = useState(
    initial?.v === legalVersions.cookies.version ? initial : null,
  );
  const [panelOpen, setPanelOpen] = useState(false);

  const save = useCallback(
    (choice: Choice, action: Action) => {
      const next: Consent = {
        id: consent?.id ?? crypto.randomUUID(),
        v: legalVersions.cookies.version,
        ...choice,
        t: new Date().toISOString(),
      };
      const secure = location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(next))}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
      const withdrew = consent?.analytics && !choice.analytics;
      setConsent(next);
      setPanelOpen(false);
      void recordConsent({ subjectId: next.id, ...choice, action: withdrew ? "withdraw" : action });
      // Withdrawal must stop processing immediately: reload drops any already-loaded analytics script.
      if (withdrew) location.reload();
    },
    [consent],
  );

  const value = useMemo(
    () => ({
      consent,
      panelOpen,
      openPanel: () => setPanelOpen(true),
      closePanel: () => setPanelOpen(false),
      save,
    }),
    [consent, panelOpen, save],
  );
  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}
