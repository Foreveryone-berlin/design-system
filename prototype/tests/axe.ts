import { expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/**
 * An axe scan of the settled page. Mid-fade text blends into its background and
 * fails the contrast rule, so wait for every animation that ends to end first.
 */
export async function settledAxe(page: Page) {
  await expect.poll(() => page.evaluate(() => document.getAnimations().filter((animation) =>
    animation.playState === "running" && animation.effect?.getComputedTiming().endTime !== Infinity
  ).length), "animations still running before the axe scan").toBe(0);
  return new AxeBuilder({ page });
}
