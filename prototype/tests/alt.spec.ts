import { test, expect } from "@playwright/test";

test("homepage hero photo has meaningful alt text", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator('img[src*="hero-community"]').first();
  await expect(hero).toBeVisible();
  const alt = await hero.getAttribute("alt");
  expect(alt?.trim().length).toBeGreaterThan(10);
});

test("homepage decorative underline is hidden from assistive tech", async ({
  page,
}) => {
  await page.goto("/");
  const underline = page.locator(".fe-headline-underline");
  await expect(underline).toHaveAttribute("aria-hidden", "true");
  const heading = await page.locator(".fe-headline-with-underline h1").boundingBox();
  const mark = await underline.boundingBox();
  expect(mark!.width).toBeCloseTo(heading!.width, 0);
  expect(mark!.height).toBeCloseTo(mark!.width * 54 / 500, 0);
});

test("the shared underline follows a short word, not the intrinsic SVG width", async ({ page }) => {
  await page.goto("/");
  const { word, width, height } = await page.evaluate(async () => {
    const wrapper = document.createElement("span");
    wrapper.className = "fe-headline-with-underline";
    const text = document.createTextNode("lakes");
    const image = new Image();
    image.className = "fe-headline-underline";
    image.alt = "";
    image.src = "/illustrations/headline-underline.svg";
    wrapper.append(text, image);
    document.body.append(wrapper);
    await image.decode();
    await document.fonts.ready;
    const range = document.createRange();
    range.selectNodeContents(text);
    const word = range.getBoundingClientRect().width;
    const { width, height } = image.getBoundingClientRect();
    wrapper.remove();
    return { word, width, height };
  });
  expect(width).toBeCloseTo(word, 0);
  expect(height).toBeCloseTo(word * 54 / 500, 0);
});

test("patterns workshop cards expose non-empty photo alt text", async ({
  page,
}) => {
  await page.goto("/patterns");
  const cards = page.locator("#events-workshops-switcher .fe-card__media img");
  const count = await cards.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {
    const alt = await cards.nth(i).getAttribute("alt");
    expect(alt?.trim().length).toBeGreaterThan(10);
  }
});

test("logo page lockup images have non-empty alt text", async ({ page }) => {
  await page.goto("/logo");
  const logos = page.locator(".ds-section img");
  const count = await logos.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {
    const alt = await logos.nth(i).getAttribute("alt");
    expect(alt?.trim().length).toBeGreaterThan(3);
  }
});
