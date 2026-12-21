import { test, expect, type ConsoleMessage } from "@playwright/test";

const routes = [
  "/",
  "/brand",
  "/logo",
  "/foundations",
  "/components",
  "/patterns",
  "/visual-elements",
  "/print",
  "/guidelines",
  "/accessibility",
  "/governance",
  "/getting-started",
  "/agent-skills",
  "/credits",
] as const;

for (const route of routes) {
  test(`loads ${route} without console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg: ConsoleMessage) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err: Error) => errors.push(err.message));

    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status(), `HTTP status for ${route}`).toBeLessThan(400);

    await expect(page.locator("main").first()).toBeVisible();
    await expect(page.locator("footer").first()).toBeVisible();

    await page.waitForLoadState("networkidle", { timeout: 10_000 }).catch(() => {});

    expect(errors, `console errors on ${route}: ${errors.join(" | ")}`).toEqual([]);
  });
}

test("homepage hero image is reachable", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator('img[src*="hero-community"]').first();
  await expect(hero).toBeVisible();
});

test("previous and next page links open the new page at the top", async ({ page }) => {
  await page.goto("/foundations");
  const next = page.getByRole("navigation", { name: "Previous and next page" }).getByRole("link", { name: /Next/ });
  await next.scrollIntoViewIfNeeded();
  await next.click();
  await page.waitForURL("**/visual-elements");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
});

test("the home page ends with a link to the next page", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Next page" });
  await expect(nav.getByRole("link")).toHaveCount(1);
  await expect(nav.getByRole("link", { name: /Next\s*Foundations/ })).toHaveAttribute("href", "/foundations");
});
