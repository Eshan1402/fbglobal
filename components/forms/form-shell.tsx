"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { useState, type BaseSyntheticEvent, type ReactNode } from "react";
import type { FieldValues, UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import type { ActionResult } from "@/lib/forms/schemas";
import { ease } from "@/lib/motion";
import { Turnstile } from "./turnstile";

type Props<T extends FieldValues> = {
  form: UseFormReturn<T>;
  action: (data: FormData) => Promise<ActionResult>;
  purpose: ReactNode;
  submitLabel: string;
  successTitle: string;
  successBody: (ref?: string) => ReactNode;
  children: ReactNode;
  encType?: "multipart/form-data";
  testId: string;
};

/** Shared form chrome: purpose statement, honeypot, Turnstile, server errors, success state. */
export function FormShell<T extends FieldValues>({
  form,
  action,
  purpose,
  submitLabel,
  successTitle,
  successBody,
  children,
  encType,
  testId,
}: Props<T>) {
  const [serverError, setServerError] = useState("");
  const [done, setDone] = useState<{ ref?: string } | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const {
    handleSubmit,
    setError,
    formState: { isSubmitting },
  } = form;

  const onValid = async (_: T, event?: BaseSyntheticEvent) => {
    const formEl = event?.target as HTMLFormElement | undefined;
    if (!formEl) return;
    setServerError("");
    const result = await action(new FormData(formEl));
    if (result.ok) {
      setDone({ ref: result.ref });
      form.reset();
      return;
    }
    setServerError(result.error);
    for (const [name, message] of Object.entries(result.fieldErrors ?? {})) {
      setError(name as never, { message });
    }
    setResetKey((k) => k + 1); // fresh Turnstile token
  };

  return (
    <div aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <m.div
            key="done"
            data-testid={`${testId}-success`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease } }}
            className="border-t-2 border-accent bg-surface p-6 md:p-8"
          >
            <CircleCheck aria-hidden strokeWidth={1.5} className="size-7 text-accent" />
            <h3 className="mt-4 font-display text-h3">{successTitle}</h3>
            <div className="mt-2 text-muted">{successBody(done.ref)}</div>
            <button
              type="button"
              onClick={() => setDone(null)}
              className="mt-6 text-sm font-medium text-ink underline underline-offset-4 hover:text-accent"
            >
              Send another
            </button>
          </m.div>
        ) : (
          <m.form
            key="form"
            data-testid={testId}
            noValidate
            encType={encType}
            onSubmit={handleSubmit(onValid)}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="grid gap-6"
          >
            <p className="text-sm text-muted">{purpose}</p>
            {/* Honeypot: hidden from people and assistive tech. */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor={`${testId}-website`}>Leave this field empty</label>
              <input
                id={`${testId}-website`}
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            {children}
            <Turnstile resetKey={resetKey} />
            {serverError && (
              <p role="alert" className="border-l-2 border-danger pl-4 text-sm text-danger">
                {serverError}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending…" : submitLabel}
              </Button>
              <p className="text-xs text-muted">
                See our{" "}
                <Link
                  href="/privacy-policy"
                  className="underline underline-offset-4 hover:text-ink"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
