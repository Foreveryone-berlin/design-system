"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type MouseEvent, useEffect, useRef } from "react";
import { allNavLinks } from "./nav-sections";

/**
 * Previous and next page at the end of every page, in sidebar order, so a
 * reader who reaches the bottom has an obvious place to go. The home page shows
 * only Next, so a reader who scrolled past the cards can keep moving forward.
 */
export default function PageNav() {
  const pathname = usePathname();
  // Next.js scrolls only until the new page segment is in view, which leaves
  // the title under the header; these links open the next page at the very top.
  const toTop = useRef(false);
  useEffect(() => {
    if (!toTop.current) return;
    toTop.current = false;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  const followLink = (event: MouseEvent<HTMLAnchorElement>) => {
    // A modified click opens a new tab and leaves this page where it is.
    toTop.current = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  };
  const index = allNavLinks.findIndex((link) => link.href === pathname);
  if (index < 0) return null;

  const previous = allNavLinks[index - 1];
  const next = allNavLinks[index + 1];

  return (
    <nav className="ds-page-nav" aria-label={previous ? "Previous and next page" : "Next page"}>
      {previous && (
        <Link className="ds-overview-card ds-page-nav__link" href={previous.href} rel="prev"
          scroll={false} onClick={followLink}>
          <span className="ds-page-nav__direction">Previous</span>
          <span className="ds-overview-card__title">
            <span aria-hidden="true">&larr; </span>
            {previous.label}
          </span>
        </Link>
      )}
      {next && (
        <Link
          className="ds-overview-card ds-page-nav__link ds-page-nav__link--next"
          href={next.href}
          rel="next"
          scroll={false}
          onClick={followLink}
        >
          <span className="ds-page-nav__direction">Next</span>
          <span className="ds-overview-card__title">
            {next.label}
            <span aria-hidden="true"> &rarr;</span>
          </span>
        </Link>
      )}
    </nav>
  );
}
