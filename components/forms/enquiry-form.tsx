"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Checkbox, Field, Input, Select, Textarea, describedBy } from "@/components/ui/field";
import { site } from "@/config/site";
import { submitEnquiry } from "@/lib/forms/actions";
import { type EnquiryInput, enquirySchema, serviceOptions } from "@/lib/forms/schemas";
import { FormShell } from "./form-shell";

const groups = [...new Set(serviceOptions.map((o) => o.group))];

export function EnquiryForm({ defaultService = "general" }: { defaultService?: string }) {
  const form = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { service: defaultService, consent: undefined as unknown as true },
    mode: "onTouched",
  });
  const {
    register,
    formState: { errors: e },
  } = form;

  return (
    <FormShell
      form={form}
      action={submitEnquiry}
      testId="enquiry"
      purpose="We use these details only to respond to your enquiry. Fields marked optional can be left blank."
      submitLabel="Send enquiry"
      successTitle="Thank you. We have your enquiry."
      successBody={(ref) => (
        <p>
          {ref && (
            <>
              Your reference is <span className="font-mono text-ink tabular">{ref}</span>.{" "}
            </>
          )}
          A senior FinBridge professional will reply within one working day. If it is urgent, call{" "}
          {site.contact.phone}.
        </p>
      )}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Field id="eq-name" label="Full name" error={e.name?.message}>
          <Input
            id="eq-name"
            autoComplete="name"
            aria-invalid={!!e.name}
            aria-describedby={describedBy("eq-name", false, e.name?.message)}
            {...register("name")}
          />
        </Field>
        <Field id="eq-email" label="Work email" error={e.email?.message}>
          <Input
            id="eq-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!e.email}
            aria-describedby={describedBy("eq-email", false, e.email?.message)}
            {...register("email")}
          />
        </Field>
        <Field id="eq-phone" label="Phone" optional error={e.phone?.message}>
          <Input
            id="eq-phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!e.phone}
            aria-describedby={describedBy("eq-phone", false, e.phone?.message)}
            {...register("phone")}
          />
        </Field>
        <Field id="eq-company" label="Company" optional>
          <Input id="eq-company" autoComplete="organization" {...register("company")} />
        </Field>
      </div>
      <Field id="eq-service" label="What can we help with?" error={e.service?.message}>
        <Select id="eq-service" aria-invalid={!!e.service} {...register("service")}>
          {groups.map((g) => (
            <optgroup key={g} label={g}>
              {serviceOptions
                .filter((o) => o.group === g)
                .map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
            </optgroup>
          ))}
        </Select>
      </Field>
      <Field
        id="eq-message"
        label="Your message"
        hint="Please don't include financial statements or account numbers here. We'll arrange a secure way to share documents."
        error={e.message?.message}
      >
        <Textarea
          id="eq-message"
          aria-invalid={!!e.message}
          aria-describedby={describedBy("eq-message", true, e.message?.message)}
          {...register("message")}
        />
      </Field>
      <Checkbox id="eq-consent" error={e.consent?.message} {...register("consent")}>
        I agree to FinBridge Advisors processing these details to respond to my enquiry, as
        described in the{" "}
        <Link href="/privacy-policy" className="underline underline-offset-4">
          Privacy Policy
        </Link>
        . I can withdraw this at any time.
      </Checkbox>
    </FormShell>
  );
}
