import { expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/**
 * An axe scan of the settled page. Mid-fade text blends into its background and
 * fails the contrast rule, so wait for every visible animation that ends to end
 * first. Firefox never starts a transition inside closed details, so skip those.
 */
export async function settledAxe(page: Page) {
  await expect.poll(() => page.evaluate(() => document.getAnimations().filter(({ playState, effect }) =>
    playState === "running" && effect?.getComputedTiming().endTime !== Infinity &&
    (effect as KeyframeEffect | null)?.target?.checkVisibility()
  ).length), "animations still running before the axe scan").toBe(0);
  return new AxeBuilder({ page });
}
