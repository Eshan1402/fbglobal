import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/login-form";
import { SubmissionList } from "@/components/admin/submission-list";
import { hasSession, listSubmissions } from "@/lib/admin";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  return (await hasSession()) ? <SubmissionList items={listSubmissions()} /> : <LoginForm />;
}
