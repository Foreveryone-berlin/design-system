"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Next.js can leave the rendered route stale after browser back/forward when
 * the history stack mixes same-pathname hash entries with cross-page navigations
 * (e.g. on-this-page anchor → sidebar link → back). Sync the App Router to the
 * active history entry on popstate without pushing a new one.
 */
export default function NavigationHistory() {
  const pathname = usePathname();
  const router = useRouter();
  const pathnameRef = useRef(pathname);

  useEffect(() => {
    pathnameRef.current = pathname;
    if (pathname !== "/components") return;
    // URL fragments are not sent to the server, so route old bookmarks here.
    const redirectTestimonial = () => {
      // The old heading permalink had a suffix because the section owned the base ID.
      if (["#testimonial-slider", "#testimonial-slider-2"].includes(window.location.hash)) {
        window.location.replace("/patterns" + window.location.search + "#testimonial-slider");
      }
    };
    redirectTestimonial();
    window.addEventListener("hashchange", redirectTestimonial);
    return () => window.removeEventListener("hashchange", redirectTestimonial);
  }, [pathname]);

  useEffect(() => {
    const onPopState = () => {
      const target =
        window.location.pathname +
        window.location.search +
        window.location.hash;
      if (window.location.pathname !== pathnameRef.current) {
        router.replace(target);
      }
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [router]);

  return null;
}
