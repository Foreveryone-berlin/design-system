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
  test(`${route} has no unexpected WCAG 2.2 AA violations`, async ({ page }, testInfo) => {
    // Measure final label contrast, not an intermediate frame of the counter reveal.
    // The interaction suite exercises the animated and reduced-motion versions.
    if (route === "/") await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await page.locator("#main-content[data-anchors-ready]").waitFor({ state: "attached" });
    await page.waitForLoadState("networkidle", { timeout: 10_000 }).catch(() => {});

    if (route === "/") await expect(page.locator(".ds-stats")).toHaveAttribute("data-complete", "true");
    if (route === "/components") {
      // Axe only measures visible text. Centre the two orange columns on narrow screens.
      await page.locator("#button-states .ds-state-grid").evaluate(grid => {
        const hover = grid.querySelector(".fe-btn-primary.is-hover")!.getBoundingClientRect();
        const focus = grid.querySelector(".fe-btn-primary.is-focus")!.getBoundingClientRect();
        const bounds = grid.getBoundingClientRect();
        grid.scrollLeft += (hover.left + focus.right - bounds.left - bounds.right) / 2;
      });
    }
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    // A11Y-008: measure and report the four approved orange button specimens.
    // Any other selector, colour pair or rule still fails the scan.
    if (route === "/components") {
      const contrast = results.violations.find(v => v.id === "color-contrast");
      const pairs = contrast?.nodes.map(node => ({
        target: node.target,
        foreground: node.any[0]?.data?.fgColor,
        background: node.any[0]?.data?.bgColor,
      }));
      await testInfo.attach("A11Y-008: orange button contrast", {
        body: JSON.stringify(contrast?.nodes ?? []),
        contentType: "application/json",
      });
      expect(pairs).toEqual(["primary", "secondary"].flatMap(variant =>
        ["hover", "focus"].map(state => ({
          target: [`.fe-btn-${variant}.is-${state}[type="button"]`],
          foreground: "#ffffff",
          background: state === "hover" ? "#ff7a3a" : "#cc622e",
        }))
      ));
    }
    const blocking = results.violations.filter(v =>
      route !== "/components" || v.id !== "color-contrast"
    );

    const summary = blocking
      .map((v) => `${v.id} (${v.impact}): ${v.nodes.length} node(s)`)
      .join(" | ");

    expect(blocking, `axe violations on ${route}: ${summary}`).toEqual([]);
  });
}
