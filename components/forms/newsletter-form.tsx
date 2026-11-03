"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Checkbox, Field, Input, describedBy } from "@/components/ui/field";
import { submitNewsletter } from "@/lib/forms/actions";
import { type NewsletterInput, newsletterSchema } from "@/lib/forms/schemas";
import { FormShell } from "./form-shell";

export function NewsletterForm() {
  const form = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { consent: undefined as unknown as true },
    mode: "onTouched",
  });
  const {
    register,
    formState: { errors: e },
  } = form;

  return (
    <FormShell
      form={form}
      action={submitNewsletter}
      testId="newsletter"
      purpose="We use your email only to send these updates. Unsubscribe at any time."
      submitLabel="Subscribe"
      successTitle="You're subscribed."
      successBody={() => <p>Look out for our next regulatory update in your inbox.</p>}
    >
      <Field id="nl-email" label="Work email" error={e.email?.message}>
        <Input
          id="nl-email"
          type="email"
          autoComplete="email"
          aria-invalid={!!e.email}
          aria-describedby={describedBy("nl-email", false, e.email?.message)}
          {...register("email")}
        />
      </Field>
      <Checkbox id="nl-consent" error={e.consent?.message} {...register("consent")}>
        Send me regulatory updates from FinBridge Advisors, as described in the{" "}
        <Link href="/privacy-policy" className="underline underline-offset-4">
          Privacy Policy
        </Link>
        .
      </Checkbox>
    </FormShell>
  );
}
