import { test, expect, type Page } from "@playwright/test";
import { routes } from "./routes";

// Rules that hold on every page. A bug found in one place gets its check here,
// so the same bug elsewhere fails too.

async function ready(page: Page, path: string) {
  await page.goto(path);
  await page.locator("#main-content[data-anchors-ready]").waitFor({ state: "attached" });
}

for (const route of routes) {
  test(`${route} follows the site rules on a phone`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await ready(page, route);
    const menu = page.getByRole("button", { name: "Open navigation", exact: true }).first();
    await menu.click();
    const found = await page.evaluate(() => {
      // iOS Safari zooms the page into any text field below 16px.
      const fields = [...document.querySelectorAll<HTMLElement>("input, textarea, select")]
        .filter((field) => !field.matches("[type=checkbox], [type=radio], [type=hidden], [type=range]"))
        .filter((field) => parseFloat(getComputedStyle(field).fontSize) < 16)
        .map((field) => field.outerHTML.slice(0, 120));
      // JSX drops the space at a line break before or after an inline element.
      const joined = [...document.querySelectorAll("main p, main li, main td, main dd, main figcaption")]
        .filter((element) => !element.querySelector("p, li, pre, br, div"))
        .flatMap((element) => (element.textContent ?? "").match(/\S*[a-z)][.!?][A-Z][a-z]+ \S*/g) ?? []);
      // A block that scrolls sideways hides content on a phone. Only slideshows are meant to.
      const sideways = [...document.querySelectorAll<HTMLElement>("main *")]
        .filter((block) => !block.matches(".fe-testimonial-slider__viewport"))
        .filter((block) => /auto|scroll/.test(getComputedStyle(block).overflowX) && block.scrollWidth > block.clientWidth + 1)
        .map((block) => `${block.closest("section[id]")?.id ?? "page"}: ${block.className || block.tagName}`);
      return { fields, joined, sideways };
    });
    expect(found.fields, "text fields below 16px").toEqual([]);
    expect(found.joined, "sentences without a space between them").toEqual([]);
    expect(found.sideways, "blocks that scroll sideways").toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no sideways scrolling").toBe(true);
  });
}

for (const width of [1440, 390]) {
  test(`every way to open a page starts at its top at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    const ways = [
      { name: "logo", from: "/components", link: () => page.locator(".ds-sidebar__logo:visible, .ds-mobile-header__logo:visible") },
      { name: "home card", from: "/", link: () => page.locator("main a.ds-overview-card").first() },
      { name: "setup link", from: "/", link: () => page.locator("main a.ds-home-start") },
      { name: "next page", from: "/components", link: () => page.locator("main a[rel=next]") },
      { name: "previous page", from: "/components", link: () => page.locator("main a[rel=prev]") },
    ];
    for (const way of ways) {
      await ready(page, way.from);
      const link = way.link();
      await link.scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollBy({ top: 40, behavior: "instant" }));
      const href = (await link.getAttribute("href"))!;
      await link.click();
      await expect(page).toHaveURL(href);
      // A late or smooth scroll would move the page after it opens.
      await page.waitForTimeout(700);
      expect(await page.evaluate(() => window.scrollY), way.name).toBe(0);
    }
  });
}
