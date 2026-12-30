import { test, expect, type Page } from "@playwright/test";
import { searchDocs, searchIndex, type SearchEntry } from "../app/_components/search-index";

const sectionOf = (href: string) => searchIndex.find((entry) => entry.href === href)!;

async function ready(page: Page, path: string) {
  await page.goto(path);
  await page.locator("#main-content[data-anchors-ready]").waitFor({ state: "attached" });
}

async function choose(page: Page, entry: SearchEntry) {
  const menu = page.getByRole("button", { name: "Open navigation" });
  if (await menu.isVisible()) await menu.click();
  const query = entry.section ?? entry.title;
  await page.getByRole("combobox", { name: "Search the design system" }).fill(query);
  const position = searchDocs(query).findIndex((result) => result.href === entry.href);
  expect(position, `${entry.href} is listed for "${query}"`).toBeGreaterThanOrEqual(0);
  await page.getByRole("option").nth(position).click();
}

/** The chosen heading, or the page top, is on screen and stays there. */
async function expectLanding(page: Page, entry: SearchEntry) {
  await expect(page).toHaveURL(entry.href);
  // Any late scroll or page transition would move the page after the landing.
  await page.waitForTimeout(700);
  const state = await page.evaluate(({ hash, section }) => {
    const target = hash ? document.getElementById(hash) : null;
    const heading = target?.matches("h2, h3") ? target : target?.querySelector("h2, h3");
    const box = heading?.getBoundingClientRect();
    // Sticky bars must not cover the heading.
    const hit = box && document.elementFromPoint(box.left + 4, box.top + box.height / 2);
    return {
      named: !section || Boolean(heading?.textContent?.trim().startsWith(section)),
      uncovered: !section || Boolean(hit && target?.contains(hit)),
      top: box?.top ?? 0,
      focused: !hash || document.activeElement === target,
      scrollY,
      atEnd: scrollY + innerHeight >= document.documentElement.scrollHeight - 2,
    };
  }, { hash: entry.href.split("#")[1], section: entry.section });
  const label = `${entry.href} ${JSON.stringify(state)}`;
  if (!entry.section) return expect(state.scrollY, label).toBe(0);
  expect(state.named && state.uncovered && state.focused, label).toBe(true);
  // A section near the end of a page cannot reach the top of the window.
  if (!state.atEnd) expect(state.top, label).toBeLessThan(200);
}

for (const width of [1440, 768, 390]) {
  test.describe(`${width}px`, () => {
    test.use({ viewport: { width, height: 844 } });

    test("search lands on a section of another page", async ({ page }) => {
      for (const href of ["/components#overlays", "/foundations#motion", "/credits#photography"]) {
        await ready(page, "/");
        await choose(page, sectionOf(href));
        await expectLanding(page, sectionOf(href));
      }
    });

    test("search lands on sections of the open page, one after another", async ({ page }) => {
      await ready(page, "/components");
      for (const href of ["/components#overlays", "/components#forms-inputs", "/components#slideshow"]) {
        await choose(page, sectionOf(href));
        await expectLanding(page, sectionOf(href));
      }
    });

    test("a direct link opens its section, also when the fonts come late", async ({ page }) => {
      await page.route(/\.woff2?(\?|$)/, async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        await route.continue();
      });
      for (const href of ["/foundations#motion", "/components#overlays"]) {
        await page.goto("about:blank");
        await ready(page, href);
        await page.evaluate(() => document.fonts.ready);
        await expectLanding(page, sectionOf(href));
      }
    });

    test("search opens a page at its very top", async ({ page }) => {
      await ready(page, "/components#overlays");
      for (const href of ["/logo", "/logo#incorrect-usage", "/logo"]) {
        await choose(page, sectionOf(href));
        await expectLanding(page, sectionOf(href));
      }
    });
  });
}

test("search still reaches the section when the page loads slowly", async ({ page }) => {
  // Longer than the two seconds the old lookup waited.
  await page.route(/[?&]_rsc=/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 3500));
    await route.continue();
  });
  await ready(page, "/");
  const entry = sectionOf("/foundations#motion");
  await choose(page, entry);
  await expect(page).toHaveURL(entry.href, { timeout: 15_000 });
  await expectLanding(page, entry);
});

test("a section on the open page replaces a slow navigation", async ({ page }) => {
  await page.route(/\/foundations.*[?&]_rsc=/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await route.continue().catch(() => {});
  });
  await ready(page, "/components");
  await choose(page, sectionOf("/foundations#motion"));
  await choose(page, sectionOf("/components#overlays"));
  await page.waitForTimeout(2000);
  await expectLanding(page, sectionOf("/components#overlays"));
});

test("results stay open when the search field is left and re-entered", async ({ page }) => {
  await ready(page, "/components");
  const menu = page.getByRole("button", { name: "Open navigation" });
  if (await menu.isVisible()) await menu.click();
  const search = page.getByRole("combobox", { name: "Search the design system" });
  await search.fill("Overlays");
  await search.evaluate((input) => { input.blur(); input.focus(); });
  await page.waitForTimeout(250);
  await expect(page.getByRole("option").first()).toBeVisible();
  await search.blur();
  await expect(page.getByRole("option")).toHaveCount(0);
});

test("back from a search result returns to the page before it", async ({ page }) => {
  await ready(page, "/logo");
  for (const href of ["/components#overlays", "/components#slideshow"]) {
    await choose(page, sectionOf(href));
    await expectLanding(page, sectionOf(href));
  }
  await page.goBack();
  await expect(page).toHaveURL("/logo");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Logo");
});

test("every search entry has its section on the page", async ({ page }) => {
  test.setTimeout(120_000);
  for (const route of new Set(searchIndex.map((entry) => entry.route))) {
    await ready(page, route);
    const missing = await page.evaluate(
      (ids) => ids.filter((id) => !document.getElementById(id)),
      searchIndex.filter((entry) => entry.route === route && entry.section)
        .map((entry) => entry.href.split("#")[1]),
    );
    expect(missing, route).toEqual([]);
  }
});
