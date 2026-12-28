import { expect, test } from "@playwright/test";
import { dismissConsent, waitForTurnstile } from "./helpers";

test.beforeEach(async ({ context, baseURL }) => {
  await dismissConsent(context, baseURL!);
  // Consently's DPDPA notice opens over a form on submit; these tests cover the form itself.
  await context.route("https://www.consently.in/dpdpa-widget.js*", (route) => route.abort());
});

test("contact form shows linked validation errors", async ({ page }) => {
  await page.goto("/contact");
  const form = page.getByTestId("enquiry");
  await form.getByRole("button", { name: "Send enquiry" }).click();
  const name = form.getByLabel("Full name");
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("#eq-name-error")).toHaveText("Please enter your full name.");
  await expect(name).toHaveAttribute("aria-describedby", /eq-name-error/);
  await expect(page.locator("#eq-consent-error")).toBeVisible();
  // Consent must never be pre-ticked.
  await expect(form.getByRole("checkbox")).not.toBeChecked();
});

test("contact form submits and returns a reference", async ({ page }) => {
  await page.goto("/contact?service=credit-rating-advisory");
  const form = page.getByTestId("enquiry");
  await expect(form.getByLabel("What can we help with?")).toHaveValue("credit-rating-advisory");
  await form.getByLabel("Full name").fill("Asha Verma");
  await form.getByLabel("Work email").fill("asha.verma@example.com");
  await form
    .getByLabel("Your message")
    .fill("We are preparing for our first bank loan rating next quarter.");
  await form.getByRole("checkbox").check();
  await waitForTurnstile(page);
  await form.getByRole("button", { name: "Send enquiry" }).click();
  const success = page.getByTestId("enquiry-success");
  await expect(success).toBeVisible({ timeout: 15_000 });
  await expect(success).toContainText(/EQ-\d{6}-[A-Z0-9]{6}/);
});

test("data rights form creates a tracked request", async ({ page }) => {
  await page.goto("/data-rights");
  const form = page.getByTestId("data-rights");
  await form.getByLabel("Request type").selectOption("access");
  await form.getByLabel("Full name").fill("Rahul Mehta");
  await form.getByLabel("Email").fill("rahul.mehta@example.com");
  await form
    .getByLabel("Describe your request")
    .fill("Please send me a summary of the personal data you hold about me.");
  await form.getByRole("checkbox").check();
  await waitForTurnstile(page);
  await form.getByRole("button", { name: "Submit request" }).click();
  await expect(page.getByTestId("data-rights-success")).toContainText(/DR-\d{6}-[A-Z0-9]{6}/, {
    timeout: 15_000,
  });
});

test("honeypot submissions are silently dropped", async ({ page }) => {
  await page.goto("/contact");
  const form = page.getByTestId("enquiry");
  await form.getByLabel("Full name").fill("Bot");
  await form.getByLabel("Work email").fill("bot@example.com");
  await form.getByLabel("Your message").fill("Buy cheap links now please thanks");
  await form.getByRole("checkbox").check();
  await page.locator('input[name="website"]').fill("http://spam.example", { force: true });
  await waitForTurnstile(page);
  await form.getByRole("button", { name: "Send enquiry" }).click();
  // Looks successful to the bot, but no reference is issued.
  await expect(page.getByTestId("enquiry-success")).toBeVisible();
  await expect(page.getByTestId("enquiry-success")).not.toContainText("EQ-");
});

test("careers upload accepts a real PDF and rejects a disguised file", async ({ page }) => {
  await page.goto("/careers");
  const form = page.getByTestId("careers");
  const fill = async () => {
    await form.getByLabel("Full name").fill("Neha Gupta");
    await form.getByLabel("Email").fill("neha.gupta@example.com");
    await form.getByRole("checkbox").check();
  };

  // Executable bytes renamed to .pdf: magic-byte check must reject it.
  await fill();
  await form.getByLabel("CV").setInputFiles({
    name: "cv.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("MZ\x90\x00 not a pdf"),
  });
  await waitForTurnstile(page);
  await form.getByRole("button", { name: "Send application" }).click();
  await expect(page.locator("#ap-cv-error")).toHaveText("Only PDF or DOCX files are accepted.", {
    timeout: 15_000,
  });

  await form.getByLabel("CV").setInputFiles({
    name: "cv.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("%PDF-1.4\n%test\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF"),
  });
  await waitForTurnstile(page);
  await form.getByRole("button", { name: "Send application" }).click();
  await expect(page.getByTestId("careers-success")).toContainText(/AP-\d{6}-[A-Z0-9]{6}/, {
    timeout: 15_000,
  });
});
