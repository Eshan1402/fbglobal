import { expect, test } from "@playwright/test";
import { waitForTurnstile } from "./helpers";

test("an enquiry can be read and deleted in the admin, only after login", async ({ page }) => {
  // The Consently widgets put their own consent steps in front of forms; this test is about ours.
  await page.route("https://www.consently.in/**", (route) => route.abort());

  await page.goto("/contact");
  const form = page.getByTestId("enquiry");
  await form.getByLabel("Full name").fill("Admin Check");
  await form.getByLabel("Work email").fill("admin.check@example.com");
  await form.getByLabel("Your message").fill("Please show up on the admin page.");
  await form.getByRole("checkbox").check();
  await waitForTurnstile(page);
  await form.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByTestId("enquiry-success")).toBeVisible({ timeout: 15_000 });

  const res = await page.goto("/admin");
  expect(await res!.text()).not.toMatch(/Admin Check|consently\.in\/(cdn|dpdpa)/);
  await page.getByLabel("Password").fill("wrong-password");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByText("That password is not right.")).toBeVisible();

  await page.getByLabel("Password").fill("e2e-admin-password");
  await page.getByRole("button", { name: "Log in" }).click();
  await page.getByRole("button", { name: /Admin Check/ }).click();
  await expect(page.getByText("Please show up on the admin page.")).toBeVisible();

  page.on("dialog", (d) => d.accept());
  await page.getByRole("button", { name: "Delete" }).click();
  await expect(page.getByRole("button", { name: /Admin Check/ })).toHaveCount(0);

  await page.getByRole("button", { name: "Log out" }).click();
  await expect(page.getByRole("heading", { name: "Admin login" })).toBeVisible();
});
