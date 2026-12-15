import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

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

test("small screens keep figures visible and print tables keyboard-scrollable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/brand");
  await page.evaluate(() => document.fonts.ready);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.goto("/print");
  const tables = page.locator(".ds-table-wrap");
  await expect(tables).toHaveCount(2);
  for (const table of await tables.all()) {
    await table.focus();
    await expect(table).toBeFocused();
    if (await table.evaluate(e => e.scrollWidth > e.clientWidth)) {
      await page.keyboard.press("ArrowRight");
      await expect.poll(() => table.evaluate(e => e.scrollLeft)).toBeGreaterThan(0);
    }
  }
});

for (const route of routes) {
  test(`${route} has no WCAG 2.2 AA violations`, async ({ page }) => {
    // Measure final label contrast, not an intermediate frame of the counter reveal.
    // The interaction suite exercises the animated and reduced-motion versions.
    if (route === "/") await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await page.locator("#main-content[data-anchors-ready]").waitFor({ state: "attached" });
    await page.waitForLoadState("networkidle", { timeout: 10_000 }).catch(() => {});

    if (route === "/") await expect(page.locator(".ds-stats")).toHaveAttribute("data-complete", "true");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    const blocking = results.violations;

    const summary = blocking
      .map((v) => `${v.id} (${v.impact}): ${v.nodes.length} node(s)`)
      .join(" | ");

    expect(blocking, `axe violations on ${route}: ${summary}`).toEqual([]);
  });
}
