// Where a search result should land once its page has rendered. Search can
// unmount during the navigation (the mobile menu closes), so the target lives
// here and OnThisPage applies it when the new page's headings are ready.
let pending: { path: string; hash: string } | null = null;

/** Remember the target of a navigation that is starting; null forgets it. */
export function setSearchLanding(landing: typeof pending): void {
  pending = landing;
}

/**
 * Go to a heading and focus it, or to the very top of the page without one.
 * Every jump on the site uses this: "instant" after a page change, "auto" within
 * a page, where the stylesheet decides between smooth and reduced motion.
 */
export function landOn(hash: string, behavior: ScrollBehavior = "instant"): void {
  if (!hash) {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const target = document.getElementById(hash);
  if (!target) return;
  target.scrollIntoView({ block: "start", behavior });
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

/** Apply the remembered target, unless the reader ended up on another page. */
export function settleSearchLanding(): void {
  const landing = pending;
  pending = null;
  if (landing?.path === window.location.pathname) landOn(landing.hash);
}
