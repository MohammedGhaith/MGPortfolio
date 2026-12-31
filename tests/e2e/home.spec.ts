import { expect, test } from "@playwright/test";

test("home page shows the brand promise and key sections", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Engineering the infrastructure behind intelligent enterprises.",
  );
  for (const name of [
    "Selected work",
    "About",
    "Career",
    "Expertise",
    "Consulting services",
    "Straight answers",
  ]) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  }
  await expect(page.getByRole("region", { name: "Key achievements" }).getByText("7,000+")).toBeVisible();
});

test("portrait image is served", async ({ request }) => {
  const res = await request.get("/portrait.webp");
  expect(res.status()).toBe(200);
});

test("FAQ answers open on click", async ({ page }) => {
  await page.goto("/");
  const answer = page.getByText("It is design and research", { exact: false });
  await expect(answer).toBeHidden();
  await page.getByText("Is your AI work in production?").click();
  await expect(answer).toBeVisible();
});

test("page never scrolls sideways", async ({ page }) => {
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("theme toggle switches between dark and light", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).toHaveClass(/dark/);
  await page
    .getByRole("button", { name: "Switch to light theme" })
    .first()
    .click();
  await expect(html).not.toHaveClass(/dark/);
});

test("contact form shows validation errors", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByLabel("Name").fill("A");
  await page.getByLabel("Work email").fill("not-an-email");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(
    page.getByText("Please enter a valid email address."),
  ).toBeVisible();
});

test("security headers are set", async ({ request }) => {
  const res = await request.get("/");
  expect(res.headers()["x-frame-options"]).toBe("DENY");
  expect(res.headers()["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
});
