import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("lightbox opens the selected slide, wraps and returns focus", async ({ page }) => {
  await page.goto("/patterns");
  await page.locator("#main-content[data-anchors-ready]").waitFor({ state: "attached" });
  const previews = page.locator("#slideshow-lightbox .fe-lightbox-trigger");
  await page.locator("#slideshow-lightbox").getByRole("button", { name: "Next slide" }).click();
  const opener = previews.nth(1);
  // The slideshow sits above the page navigation; bring the whole photo into the window.
  // Scroll the window only: scrollIntoView would also move the slider itself.
  await opener.evaluate(element => window.scrollBy(0, element.getBoundingClientRect().top - 80));
  await expect(opener).toBeInViewport({ ratio: 0.95 });
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "Workshop and event photos" });
  const close = dialog.getByRole("button", { name: "Close" });
  await expect(close).toBeFocused();
  await expect(dialog.locator(".fe-lightbox__caption")).toContainText("yoga");
  await expect(dialog.getByRole("img")).toHaveAttribute("alt", (await opener.locator("img").getAttribute("alt"))!);
  await dialog.evaluate(element => Promise.all(element.getAnimations().map(animation => animation.finished)));
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByRole("status")).toHaveText(/^1 of 9: \S/);
  // The frame fits the current photo: no letterbox margins as photos change shape.
  await expect.poll(() => dialog.evaluate(element => {
    const frame = element.querySelector(".fe-lightbox__frame")!.getBoundingClientRect();
    const photo = element.querySelector(".fe-lightbox__photo")!.getBoundingClientRect();
    return Math.abs(frame.width - photo.width) < 2 && Math.abs(frame.height - photo.height) < 2;
  })).toBe(true);
  await dialog.getByRole("button", { name: "Previous photo" }).click();
  await expect(dialog.getByRole("status")).toHaveText(/^9 of 9: \S/);
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("status")).toHaveText(/^1 of 9: \S/);
  await dialog.getByRole("button", { name: "Next photo" }).click();
  await expect(dialog.getByRole("status")).toHaveText(/^2 of 9: \S/);
  await expect((await new AxeBuilder({ page }).include(".fe-lightbox").analyze()).violations).toEqual([]);
  await page.setViewportSize({ width: 844, height: 390 });
  await expect.poll(() => dialog.evaluate(element =>
    element.scrollHeight <= element.clientHeight && element.scrollWidth <= element.clientWidth
  )).toBe(true);
  await expect(dialog.getByRole("img")).toBeInViewport({ ratio: 0.99 });
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
  await opener.press("Enter");
  await close.click();
  await expect(opener).toBeFocused();
  await opener.click();
  await page.mouse.click(5, 5);
  await expect(dialog).not.toBeVisible();
  await expect(opener).toBeFocused();
});

test("lightbox retries failed first and subsequent photos without losing the selection", async ({ page }) => {
  const blocked = new Set(["us-pottery.jpg", "us-wellbeing.jpg"]);
  await page.route("**/_next/image**", route => {
    const file = [...blocked].find(name => route.request().url().includes(name));
    if (!file) return route.continue();
    blocked.delete(file);
    return route.abort();
  });
  await page.goto("/patterns");
  await page.locator("#main-content[data-anchors-ready]").waitFor({ state: "attached" });
  const opener = page.locator("#slideshow-lightbox .fe-lightbox-trigger").first();
  await opener.click();
  const dialog = page.locator("dialog[open]");
  const retry = dialog.getByRole("button", { name: "Try again" });
  await expect(dialog.getByRole("alert")).toContainText("Photo 1");
  await retry.press("Enter");
  await expect(dialog.getByRole("img")).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("alert")).toContainText("Photo 2");
  await expect(dialog.getByRole("status")).toHaveText(/^1 of 9: \S/);
  await expect(dialog.getByRole("img")).toBeVisible();
  await retry.click();
  await expect(dialog.getByRole("status")).toHaveText(/^2 of 9: \S/);
  await expect(retry).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
});

test("lightbox reserves the decoded photo's space on slow connections", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  let release!: () => void;
  const held = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/_next/image**", async route => {
    if (route.request().url().includes("us-wellbeing.jpg")) await held;
    await route.continue();
  });
  await page.goto("/patterns", { waitUntil: "domcontentloaded" });
  await page.locator("#main-content[data-anchors-ready]").waitFor({ state: "attached" });
  for (const id of ["testimonial-slider", "facilitator-slider", "slideshow-lightbox"]) {
    const section = page.locator("#" + id);
    await expect.poll(() => section.evaluate(e => e.scrollWidth <= e.clientWidth)).toBe(true);
  }
  await page.locator("#slideshow-lightbox .fe-lightbox-trigger").first().click();
  const dialog = page.locator(".fe-lightbox[open]");
  await expect(dialog.getByRole("img")).toBeVisible();
  await dialog.getByRole("button", { name: "Next photo" }).click();
  const pending = dialog.locator(".fe-lightbox__pending");
  await expect(pending).toBeAttached();
  await expect(dialog.getByRole("status")).toHaveText(/^1 of 9: \S/);
  const size = await pending.evaluate(e => [e.clientWidth, e.clientHeight]);
  expect(Math.min(...size)).toBeGreaterThan(0);
  release();
  await expect(dialog.getByRole("status")).toHaveText(/^2 of 9: \S/);
  expect(await dialog.getByRole("img").evaluate(e => [e.clientWidth, e.clientHeight])).toEqual(size);
});

test("dragging a preview moves the slideshow without opening it", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/patterns");
  await page.locator("#main-content[data-anchors-ready]").waitFor({ state: "attached" });
  const section = page.locator("#slideshow-lightbox");
  const viewport = section.locator(".fe-testimonial-slider__viewport");
  await viewport.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await viewport.locator("img").first().evaluate((img: HTMLImageElement) => img.decode());
  await viewport.scrollIntoViewIfNeeded();
  const box = (await viewport.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.25, box.y + box.height / 2, { steps: 10 });
  await page.mouse.up();
  await expect(section.locator(".fe-testimonial-slider__dot").nth(1)).toHaveAttribute("aria-current", "true");
  await expect(section.locator("dialog")).not.toBeVisible();
});

test("slides and controls fit a narrow screen with larger text", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/patterns");
  await page.locator("#main-content[data-anchors-ready]").waitFor({ state: "attached" });
  await page.evaluate(() => { document.documentElement.style.fontSize = "125%"; });
  const sliders = page.locator(".fe-testimonial-slider");
  await expect(sliders).toHaveCount(3);
  for (const slider of await sliders.all()) {
    await expect.poll(() => slider.evaluate(el => el.scrollWidth - el.clientWidth)).toBe(0);
    await slider.locator(".fe-testimonial-slider__arrow--next").click();
    await expect(slider.locator(".fe-testimonial-slider__dot").nth(1)).toHaveAttribute("aria-current", "true");
  }
});

for (const width of [1440, 1024, 768, 390]) {
  for (const specimen of [
    { route: "/components", section: "#slideshow", item: "Slide", count: 9 },
    { route: "/patterns", section: "#testimonial-slider", item: "Testimonial", count: 5 },
    { route: "/patterns", section: "#facilitator-slider", item: "Facilitator page", count: width === 1440 ? 2 : width === 1024 ? 3 : 4 },
  ]) {
    test(`${specimen.item} slider navigation at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(specimen.route);
      await page.locator("#main-content[data-anchors-ready]").waitFor({ state: "attached" });
      await page.evaluate(() => document.fonts.ready);
      const section = page.locator(specimen.section);
      const viewport = section.locator(".fe-testimonial-slider__viewport");
      const dots = section.locator(".fe-testimonial-slider__dot");
      const next = section.getByRole("button", { name: `Next ${specimen.item.toLowerCase()}` });
      const previous = section.getByRole("button", { name: `Previous ${specimen.item.toLowerCase()}` });

      await expect(dots).toHaveCount(specimen.count);
      await expect(dots.first()).toHaveAttribute("aria-current", "true");
      if (width === 1440 && specimen.item === "Slide" && await page.evaluate(() => matchMedia("(hover: hover)").matches)) {
        await next.hover();
        const white = await next.evaluate(el => {
          const sample = document.createElement("span");
          sample.style.color = "var(--color-white)";
          el.append(sample);
          const color = getComputedStyle(sample).color;
          sample.remove();
          return color;
        });
        await expect(next.locator("svg")).toHaveCSS("stroke", white);
      }
      await previous.click();
      await expect(dots.last()).toHaveAttribute("aria-current", "true");
      await next.click();
      await expect(dots.first()).toHaveAttribute("aria-current", "true");
      await next.focus();
      await page.keyboard.press("Enter");
      await expect(dots.nth(1)).toHaveAttribute("aria-current", "true");
      await expect(section.getByRole("status")).toHaveText(`${specimen.item} 2 of ${specimen.count}`);
      await dots.first().click();
      await expect(dots.first()).toHaveAttribute("aria-current", "true");
      await viewport.focus();
      await page.keyboard.press("ArrowRight");
      await expect.poll(() => viewport.evaluate((e) => e.scrollLeft)).toBeGreaterThan(0);
      await expect(next).toHaveAttribute("aria-controls", await viewport.getAttribute("id") as string);
      expect(await next.evaluate((e) => e.getBoundingClientRect().width)).toBeGreaterThanOrEqual(44);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(await viewport.evaluate((e) => getComputedStyle(e).scrollBehavior)).toBe("auto");

      const results = await new AxeBuilder({ page }).include(specimen.section).analyze();
      expect(results.violations).toEqual([]);
      await dots.first().click();
      await expect(dots.first()).toHaveAttribute("aria-current", "true");
      await page.evaluate(() => document.fonts.ready);
      await section.locator(".fe-testimonial-slider").screenshot({ path: `test-results/${specimen.item.toLowerCase().replaceAll(" ", "-")}-slider-${width}.png` });
    });
  }
}
