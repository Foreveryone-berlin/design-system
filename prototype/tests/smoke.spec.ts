import { test, expect, type ConsoleMessage } from "@playwright/test";
import { routes } from "./routes";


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
  // The contents bar moves the page down when it appears; a click before that can miss.
  await page.locator("#main-content[data-anchors-ready]").waitFor({ state: "attached" });
  const next = page.getByRole("navigation", { name: "Previous and next page" }).getByRole("link", { name: /Next/ });
  await next.scrollIntoViewIfNeeded();
  await next.click();
  await page.waitForURL("**/visual-elements");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
});

for (const width of [1440, 768, 390]) {
  test(`menu links open the new page at the very top at ${width}px, and back restores the position`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    for (const start of [20, 48, 3000]) {
      await page.goto("/components");
      await page.locator("#main-content[data-anchors-ready]").waitFor({ state: "attached" });
      await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), start);
      const menu = page.getByRole("button", { name: "Open navigation" });
      if (await menu.isVisible()) await menu.click();
      const nav = page.getByRole("navigation", { name: "Design system" });
      const link = nav.locator('a[href="/patterns"]');
      if (!(await link.isVisible())) await nav.locator("summary", { hasText: "Components" }).click();
      const before = await page.evaluate(() => window.scrollY);
      await link.click();
      await page.waitForURL("**/patterns");
      // A late or smooth scroll would move the page after it opens.
      await page.waitForTimeout(700);
      expect(await page.evaluate(() => window.scrollY), `from ${start}px`).toBe(0);
      if (start !== 3000) continue;
      await page.goBack();
      await page.waitForURL("**/components");
      // Within one screen: WebKit does not correct for images that load above the reader.
      await expect.poll(() => page.evaluate((top) => Math.abs(window.scrollY - top), before)).toBeLessThan(844);
    }
  });
}

test("the home page ends with a link to the next page", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Next page" });
  await expect(nav.getByRole("link")).toHaveCount(1);
  await expect(nav.getByRole("link", { name: /Next\s*Foundations/ })).toHaveAttribute("href", "/foundations");
});
