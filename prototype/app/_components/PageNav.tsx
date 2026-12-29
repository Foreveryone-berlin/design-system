"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { allNavLinks } from "./nav-sections";

/**
 * Previous and next page at the end of every page, in sidebar order, so a
 * reader who reaches the bottom has an obvious place to go. The home page shows
 * only Next, so a reader who scrolled past the cards can keep moving forward.
 */
export default function PageNav() {
  const pathname = usePathname();
  const index = allNavLinks.findIndex((link) => link.href === pathname);
  if (index < 0) return null;

  const previous = allNavLinks[index - 1];
  const next = allNavLinks[index + 1];

  return (
    <nav className="ds-page-nav" aria-label={previous ? "Previous and next page" : "Next page"}>
      {previous && (
        <Link className="ds-overview-card ds-page-nav__link" href={previous.href} rel="prev">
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
