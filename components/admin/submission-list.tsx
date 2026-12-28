"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deleteSubmission, logout } from "@/app/admin/actions";
import { Accordion } from "@/components/ui/accordion";
import { buttonClass } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import type { Submission } from "@/lib/admin";

const KINDS: Record<string, string> = {
  enquiry: "Enquiry",
  application: "Career application",
  dataRights: "Data rights request",
  newsletter: "Newsletter",
};

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

const small = (variant: "primary" | "secondary" = "secondary") =>
  buttonClass(variant, "min-h-11", "sm");

export function SubmissionList({ items }: { items: Submission[] }) {
  const router = useRouter();
  const [kind, setKind] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  const run = (work: () => Promise<void>) =>
    start(async () => {
      setError("");
      try {
        await work();
      } catch {
        setError("That didn't work. Please refresh the page and try again.");
      }
    });

  const words = search.trim().toLowerCase();
  const shown = items.filter(
    (s) =>
      (!kind || s.kind === kind) &&
      [s.id, s.name, s.email, s.phone, ...s.details.map((d) => d[1])]
        .join(" ")
        .toLowerCase()
        .includes(words),
  );

  const body = (s: Submission) => (
    <div className="grid gap-5">
      <dl className="grid gap-3">
        {[
          ["Reference", s.id],
          ["Email", s.email],
          ["Phone", s.phone],
          ...s.details,
          ["Deleted automatically", when(s.expiresAt)],
        ]
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm">{label}</dt>
              <dd className="break-words whitespace-pre-line text-ink">{value}</dd>
            </div>
          ))}
      </dl>
      <div className="flex flex-wrap gap-2">
        <a href={`mailto:${s.email}`} className={small("primary")}>
          Email
        </a>
        {s.phone && (
          <a href={`tel:${s.phone.replace(/[^+\d]/g, "")}`} className={small()}>
            Call
          </a>
        )}
        {s.cvHref && (
          <a href={s.cvHref} download className={small()}>
            Download CV
          </a>
        )}
        <button
          type="button"
          disabled={pending}
          className={small()}
          onClick={() => {
            const who = s.name || s.email;
            if (
              window.confirm(`Permanently delete the details from ${who}? This cannot be undone.`)
            )
              run(() => deleteSubmission(s.id));
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-6 px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-h2">Submissions</h1>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={pending}
            className={small()}
            onClick={() => start(() => router.refresh())}
          >
            Refresh
          </button>
          <button type="button" disabled={pending} className={small()} onClick={() => run(logout)}>
            Log out
          </button>
        </div>
      </div>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      <Field id="admin-search" label="Search">
        <Input
          id="admin-search"
          type="search"
          placeholder="Name, email, company or message"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Field>
      <div role="group" aria-label="Filter by form" className="flex flex-wrap gap-2">
        {[["", "All"], ...Object.entries(KINDS)].map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={kind === value}
            onClick={() => setKind(value!)}
            className={small(kind === value ? "primary" : "secondary")}
          >
            {label} ({value ? items.filter((s) => s.kind === value).length : items.length})
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {shown.length} shown
      </p>
      {shown.length ? (
        <Accordion
          type="multiple"
          items={shown.map((s) => ({
            id: s.id,
            title: (
              <span className="grid min-w-0 gap-1">
                <span className="text-sm font-normal text-muted">
                  {KINDS[s.kind] ?? s.kind} · {when(s.receivedAt)}
                </span>
                <span className="break-words">{s.name || s.email}</span>
              </span>
            ),
            body: body(s),
          }))}
        />
      ) : (
        <p className="text-muted">
          {items.length ? "Nothing matches this search." : "No submissions yet."}
        </p>
      )}
    </div>
  );
}
