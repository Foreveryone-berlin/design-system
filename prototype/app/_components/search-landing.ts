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

// The address the site was opened with. Loading the page interrupts the browser's
// own smooth scroll to it, which then stops at the wrong section.
let opened = typeof window === "undefined" ? "" : window.location.pathname + window.location.hash;

/** Finish the browser's jump to a direct link, once, when the headings are ready. */
export function settleDirectLink(): void {
  const { pathname, hash } = window.location;
  const direct = hash !== "" && opened === pathname + hash;
  opened = "";
  // After a reload or Back, the browser restores the reader's own position.
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (direct && entry?.type === "navigate") holdLanding(decodeURIComponent(hash.slice(1)));
}

/** Land, and land again while late fonts still move the page, until the reader takes over. */
function holdLanding(id: string): void {
  const main = document.getElementById("main-content");
  if (!main) return;
  const observer = new ResizeObserver(() => landOn(id));
  const inputs = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
  const release = () => {
    observer.disconnect();
    inputs.forEach((input) => window.removeEventListener(input, release));
  };
  // Observing also reports the size once at the start, which is the first landing.
  observer.observe(main);
  inputs.forEach((input) => window.addEventListener(input, release, { passive: true }));
  window.setTimeout(release, 5000);
}

/** Apply the remembered target, unless the reader ended up on another page. */
export function settleSearchLanding(): void {
  const landing = pending;
  pending = null;
  if (landing?.path === window.location.pathname) landOn(landing.hash);
}
