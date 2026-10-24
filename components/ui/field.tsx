import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const control =
  "w-full rounded-xs border border-field bg-raised px-4 py-3 text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-muted hover:border-ink focus-visible:border-accent focus-visible:shadow-[0_0_0_4px_color-mix(in_srgb,var(--accent)_18%,transparent)] focus-visible:outline-none aria-[invalid=true]:border-danger";

type FieldProps = {
  id: string;
  label: string;
  optional?: boolean;
  hint?: ReactNode;
  error?: string;
  children: ReactNode;
};

/** Label above, hint and error below, all wired with aria-describedby by the control. */
export function Field({ id, label, optional, hint, error, children }: FieldProps) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {optional && <span className="ml-1.5 font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export const describedBy = (id: string, hint?: boolean, error?: string) =>
  [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

export const Input = ({ className, ...p }: ComponentProps<"input">) => (
  <input className={cn(control, "min-h-11", className)} {...p} />
);
export const Textarea = ({ className, ...p }: ComponentProps<"textarea">) => (
  <textarea className={cn(control, "min-h-36 resize-y", className)} {...p} />
);
export const Select = ({ className, ...p }: ComponentProps<"select">) => (
  <div className="relative">
    <select className={cn(control, "min-h-11 appearance-none pr-10", className)} {...p} />
    <ChevronDown
      aria-hidden
      strokeWidth={1.5}
      className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted"
    />
  </div>
);

export function Checkbox({
  id,
  error,
  children,
  ...p
}: ComponentProps<"input"> & { id: string; error?: string; children: ReactNode }) {
  return (
    <div className="grid gap-2">
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          className="mt-0.5 size-5 shrink-0 cursor-pointer rounded-xs border border-muted accent-[var(--ink)]"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          {...p}
        />
        <label htmlFor={id} className="text-sm leading-relaxed text-ink">
          {children}
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} className="pl-8 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
