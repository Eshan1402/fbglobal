"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useConsent } from "./consent-provider";

const categories = [
  {
    key: "necessary",
    title: "Strictly necessary",
    body: "Security, load balancing and remembering your privacy choice. These cannot be switched off.",
    locked: true,
  },
  {
    key: "analytics",
    title: "Analytics",
    body: "Privacy-friendly, cookieless page statistics. No cross-site tracking, no advertising profiles.",
  },
  {
    key: "marketing",
    title: "Marketing",
    body: "We do not currently use marketing cookies. If that changes, we will ask you first.",
  },
] as const;

function Switch({
  id,
  checked,
  onChange,
  disabled,
}: {
  id: string;
  checked: boolean;
  onChange?: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className="relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-muted transition-colors duration-200 disabled:opacity-60 aria-checked:border-ink aria-checked:bg-ink"
    >
      <span
        className={`size-5 rounded-full bg-muted transition-transform duration-200 ease-brand ${checked ? "translate-x-6 bg-bg" : "translate-x-1"}`}
      />
    </button>
  );
}

export function ConsentPanel() {
  const { panelOpen, closePanel } = useConsent();
  return (
    <Dialog.Root open={panelOpen} onOpenChange={(o) => !o && closePanel()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/30 backdrop-blur-[6px] data-[state=open]:animate-[fade-in_200ms_var(--ease)]" />
        <Dialog.Content
          data-consent
          className="fixed inset-x-3 bottom-3 z-50 max-h-[90dvh] overflow-y-auto rounded-[22px] bg-raised p-6 shadow-pop focus:outline-none data-[state=open]:animate-[fade-in_240ms_var(--ease)] md:inset-x-auto md:top-1/2 md:bottom-auto md:left-1/2 md:w-[36rem] md:-translate-x-1/2 md:-translate-y-1/2 md:p-8"
        >
          <PanelBody />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Mounted only while the dialog is open, so the toggles start from the saved choice each time. */
function PanelBody() {
  const { consent, closePanel, save } = useConsent();
  const [choice, setChoice] = useState({
    analytics: consent?.analytics ?? false,
    marketing: consent?.marketing ?? false,
  });

  return (
    <>
      <div className="flex items-start justify-between gap-6">
        <Dialog.Title className="font-display text-h3 text-ink">Cookie preferences</Dialog.Title>
        <Dialog.Close
          className="-m-2 grid size-11 place-items-center text-muted hover:text-ink"
          aria-label="Close"
        >
          <X strokeWidth={1.5} className="size-5" />
        </Dialog.Close>
      </div>
      <Dialog.Description className="mt-2 text-sm text-muted">
        Choose which optional categories we may use. You can change this at any time from
        &ldquo;Manage cookie preferences&rdquo; in the footer.
      </Dialog.Description>

      <ul className="mt-6 divide-y divide-line border-y border-line">
        {categories.map((c) => (
          <li key={c.key} className="flex items-start justify-between gap-6 py-5">
            <div>
              <label htmlFor={`consent-${c.key}`} className="font-medium text-ink">
                {c.title}
              </label>
              <p className="mt-1 text-sm text-muted">{c.body}</p>
            </div>
            {"locked" in c ? (
              <Switch id={`consent-${c.key}`} checked disabled />
            ) : (
              <Switch
                id={`consent-${c.key}`}
                checked={choice[c.key]}
                onChange={(v) => setChoice((s) => ({ ...s, [c.key]: v }))}
              />
            )}
          </li>
        ))}
      </ul>

      <div className="mt-6 grid grid-cols-2 gap-3">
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
        <Button className="col-span-2" onClick={() => save(choice, "custom")}>
          Save my choices
        </Button>
      </div>
      <p className="mt-4 text-xs text-muted">
        Details in our{" "}
        <Link href="/cookie-policy" className="underline underline-offset-4" onClick={closePanel}>
          Cookie Policy
        </Link>
        .
      </p>
    </>
  );
}

export function ManageCookiesButton({ className }: { className?: string }) {
  const { openPanel } = useConsent();
  return (
    <button type="button" onClick={openPanel} className={className}>
      Manage cookie preferences
    </button>
  );
}
