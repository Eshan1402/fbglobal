"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Checkbox, Field, Input, Textarea, describedBy } from "@/components/ui/field";
import { retentionDays } from "@/config/site";
import { submitApplication } from "@/lib/forms/actions";
import { type ApplicationInput, applicationSchema } from "@/lib/forms/schemas";
import { FormShell } from "./form-shell";

export function CareersForm() {
  const form = useForm<ApplicationInput & { cv?: FileList }>({
    resolver: zodResolver(applicationSchema),
    mode: "onTouched",
  });
  const {
    register,
    formState: { errors: e },
  } = form;
  const cvError = (e as { cv?: { message?: string } }).cv?.message;

  return (
    <FormShell
      form={form}
      action={submitApplication}
      testId="careers"
      encType="multipart/form-data"
      purpose={`We use your application only to assess you for roles at FinBridge Advisors, and delete it after ${retentionDays.application} days unless you join us.`}
      submitLabel="Send application"
      successTitle="Application received."
      successBody={(ref) => (
        <p>
          Thank you.{" "}
          {ref && (
            <>
              Your reference is <span className="font-mono text-ink tabular">{ref}</span>.{" "}
            </>
          )}
          If your profile matches a role, we will be in touch.
        </p>
      )}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Field id="ap-name" label="Full name" error={e.name?.message}>
          <Input
            id="ap-name"
            autoComplete="name"
            aria-invalid={!!e.name}
            aria-describedby={describedBy("ap-name", false, e.name?.message)}
            {...register("name")}
          />
        </Field>
        <Field id="ap-email" label="Email" error={e.email?.message}>
          <Input
            id="ap-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!e.email}
            aria-describedby={describedBy("ap-email", false, e.email?.message)}
            {...register("email")}
          />
        </Field>
        <Field id="ap-phone" label="Phone" optional error={e.phone?.message}>
          <Input
            id="ap-phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!e.phone}
            {...register("phone")}
          />
        </Field>
        <Field id="ap-role" label="Role or area of interest" optional>
          <Input id="ap-role" {...register("role")} />
        </Field>
      </div>
      <Field id="ap-cv" label="CV" hint="PDF or Word (.docx), up to 5 MB." error={cvError}>
        <Input
          id="ap-cv"
          type="file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          aria-describedby={describedBy("ap-cv", true, cvError)}
          aria-invalid={!!cvError}
          className="file:mr-4 file:rounded-full file:border-0 file:bg-surface file:px-3 file:py-1.5 file:text-sm file:text-ink"
          {...register("cv")}
        />
      </Field>
      <Field id="ap-message" label="Anything you'd like us to know" optional>
        <Textarea id="ap-message" {...register("message")} />
      </Field>
      <Checkbox id="ap-consent" error={e.consent?.message} {...register("consent")}>
        I agree to FinBridge Advisors processing my application as described in the{" "}
        <Link href="/privacy-policy" className="underline underline-offset-4">
          Privacy Policy
        </Link>
        .
      </Checkbox>
    </FormShell>
  );
}
