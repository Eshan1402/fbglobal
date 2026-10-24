"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Checkbox, Field, Input, Select, Textarea, describedBy } from "@/components/ui/field";
import { submitDataRights } from "@/lib/forms/actions";
import { type DataRightsInput, dataRightsSchema, requestTypes } from "@/lib/forms/schemas";
import { FormShell } from "./form-shell";

export function DataRightsForm() {
  const form = useForm<DataRightsInput>({
    resolver: zodResolver(dataRightsSchema),
    mode: "onTouched",
    defaultValues: { requestType: "" },
  });
  const {
    register,
    formState: { errors: e },
  } = form;

  return (
    <FormShell
      form={form}
      action={submitDataRights}
      testId="data-rights"
      purpose="We use these details only to verify your identity and act on your request. We keep a record of the request as evidence that we handled it."
      submitLabel="Submit request"
      successTitle="Your request has been logged."
      successBody={(ref) => (
        <p>
          {ref && (
            <>
              Your reference is <span className="font-mono text-ink tabular">{ref}</span>.{" "}
            </>
          )}
          We have emailed you an acknowledgement. Quote this reference in any follow-up.
        </p>
      )}
    >
      <Field id="dr-type" label="Request type" error={e.requestType?.message}>
        <Select
          id="dr-type"
          aria-invalid={!!e.requestType}
          aria-describedby={describedBy("dr-type", false, e.requestType?.message)}
          {...register("requestType")}
        >
          <option value="" disabled>
            Choose one
          </option>
          {requestTypes.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </Select>
      </Field>
      <div className="grid gap-6 md:grid-cols-2">
        <Field id="dr-name" label="Full name" error={e.name?.message}>
          <Input
            id="dr-name"
            autoComplete="name"
            aria-invalid={!!e.name}
            aria-describedby={describedBy("dr-name", false, e.name?.message)}
            {...register("name")}
          />
        </Field>
        <Field
          id="dr-email"
          label="Email"
          hint="Use the address you used with us, so we can find your records."
          error={e.email?.message}
        >
          <Input
            id="dr-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!e.email}
            aria-describedby={describedBy("dr-email", true, e.email?.message)}
            {...register("email")}
          />
        </Field>
        <Field id="dr-phone" label="Phone" optional error={e.phone?.message}>
          <Input
            id="dr-phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!e.phone}
            {...register("phone")}
          />
        </Field>
      </div>
      <Field id="dr-description" label="Describe your request" error={e.description?.message}>
        <Textarea
          id="dr-description"
          aria-invalid={!!e.description}
          aria-describedby={describedBy("dr-description", false, e.description?.message)}
          {...register("description")}
        />
      </Field>
      <div className="border-l-2 border-line pl-4 text-sm text-muted">
        <p className="font-medium text-ink">Identity verification</p>
        <p className="mt-1">
          To protect your data, we will confirm your identity before acting, usually by replying to
          the email address above. We will never ask for passwords, and we ask for an identity
          document only where strictly necessary.
        </p>
      </div>
      <Checkbox id="dr-consent" error={e.consent?.message} {...register("consent")}>
        I agree to FinBridge Advisors processing these details to handle my request, as described in
        the{" "}
        <Link href="/privacy-policy" className="underline underline-offset-4">
          Privacy Policy
        </Link>
        .
      </Checkbox>
    </FormShell>
  );
}
