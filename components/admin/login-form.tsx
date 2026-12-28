"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { describedBy, Field, Input } from "@/components/ui/field";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, "");
  return (
    <form action={action} className="mx-auto grid w-full max-w-md gap-6 px-5 py-24">
      <h1 className="text-h2">Admin login</h1>
      <Field id="admin-password" label="Password" error={error || undefined}>
        <Input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={!!error}
          aria-describedby={describedBy("admin-password", false, error)}
        />
      </Field>
      <Button type="submit" disabled={pending}>
        {pending ? "Logging in…" : "Log in"}
      </Button>
    </form>
  );
}
