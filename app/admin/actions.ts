"use server";

import { revalidatePath } from "next/cache";
import {
  adminConfigured,
  endSession,
  hasSession,
  passwordMatches,
  removeSubmission,
  startSession,
} from "@/lib/admin";
import { audit } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/security";

/** Returns the error to show, or an empty string once logged in. */
export async function login(_: string, form: FormData): Promise<string> {
  if (!adminConfigured())
    return "Admin access is not set up. Set ADMIN_PASSWORD (at least 12 characters) on the server and restart.";
  if (!rateLimit(`admin:${await clientIp()}`, 5, 15 * 60_000))
    return "Too many attempts. Please wait 15 minutes and try again.";
  if (!passwordMatches(String(form.get("password") ?? ""))) {
    audit("admin.login_failed");
    return "That password is not right.";
  }
  await startSession();
  revalidatePath("/admin");
  return "";
}

export async function logout() {
  await endSession();
  revalidatePath("/admin");
}

export async function deleteSubmission(id: string) {
  if (await hasSession()) await removeSubmission(String(id));
  // Without a session this shows the login form again.
  revalidatePath("/admin");
}
