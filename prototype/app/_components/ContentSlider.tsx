"use client";

import { type PointerEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import FeIcon from "./FeIcon";

const MAX_DOTS = 5;
// Rem widths from css/utilities.css: below FULL_ROW the arrows and full-size dots
// no longer share a row; ARROWS is both arrow buttons; DOT is one compact dot,
// plus ACTIVE_EXTRA for the wider current-dot pill.
const FULL_ROW = 17;
const ARROWS = 6;
const DOT = 1.5;
const ACTIVE_EXTRA = 0.5;

export default function ContentSlider({ items, label, itemLabel, gallery = false }: {
  items: { id: string; content: ReactNode; caption?: string }[];
  label: string;
  itemLabel: string;
  gallery?: boolean;
}) {
  const viewportId = useId();
  const viewportRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [perPage, setPerPage] = useState(1);
  const [active, setActive] = useState(0);
  const [widthRem, setWidthRem] = useState(Infinity);
  // Mouse drag needs this script, so the grab cursor waits for hydration.
  const [hydrated, setHydrated] = useState(false);
  const drag = useRef<{ id: number; x: number; left: number; page: number } | null>(null);
  const dragged = useRef(false);
  const pageCount = Math.ceil(items.length / perPage);
  // With many pages or a narrow column, show compact dots in a window around the
  // current page, so the arrows and dots always share one row; the arrows and
  // the live status still reach every page.
  // Too narrow for even one dot beside the arrows: keep the stacked fallback.
  const fit = Math.floor((widthRem - ARROWS - ACTIVE_EXTRA) / DOT);
  const windowed = (pageCount > MAX_DOTS || widthRem < FULL_ROW) && fit >= 1;
  const dotCount = Math.min(pageCount, MAX_DOTS, Math.max(1, fit));
  const firstDot = Math.min(Math.max(0, active - Math.floor(dotCount / 2)), pageCount - dotCount);

  const pageStart = (page: number, count: number) =>
    Math.min(page * count, Math.max(0, items.length - count));

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    setHydrated(true);
    let count = 1;
    const updateActive = () => {
      const pages = Math.ceil(items.length / count);
      const edge = viewport.getBoundingClientRect().left;
      let closest = 0;
      let distance = Infinity;
      for (let page = 0; page < pages; page++) {
        const index = Math.min(page * count, Math.max(0, items.length - count));
        const slide = slideRefs.current[index];
        if (!slide) continue;
        const delta = Math.abs(slide.getBoundingClientRect().left - edge);
        if (delta < distance) { closest = page; distance = delta; }
      }
      setActive(closest);
    };
    const resize = new ResizeObserver(() => {
      const first = slideRefs.current[0];
      if (!first) return;
      const gap = parseFloat(getComputedStyle(first.parentElement!).columnGap) || 0;
      count = viewport.scrollWidth <= viewport.clientWidth
        ? items.length
        : Math.max(1, Math.round((viewport.clientWidth + gap) / (first.getBoundingClientRect().width + gap)));
      setPerPage(count);
      setWidthRem(viewport.clientWidth / parseFloat(getComputedStyle(document.documentElement).fontSize));
      updateActive();
    });
    resize.observe(viewport);
    viewport.addEventListener("scroll", updateActive, { passive: true });
    return () => {
      resize.disconnect();
      viewport.removeEventListener("scroll", updateActive);
    };
  }, [items.length]);

  const goTo = (page: number) => {
    const viewport = viewportRef.current;
    const slide = slideRefs.current[pageStart(page, perPage)];
    if (!viewport || !slide) return;
    // CSS owns smooth scrolling and its reduced-motion opt-out.
    viewport.scrollLeft += slide.getBoundingClientRect().left - viewport.getBoundingClientRect().left;
  };

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    drag.current = null;
    if (!dragged.current) return;
    const viewport = event.currentTarget;
    delete viewport.dataset.dragging;
    const delta = start.x - event.clientX;
    const step = event.type === "pointerup" && Math.abs(delta) > 24 ? Math.sign(delta) : 0;
    goTo(Math.max(0, Math.min(pageCount - 1, start.page + step)));
  }

  return (
    <div className={`fe-testimonial-slider fe-testimonial-slider--arrows${gallery ? " fe-facilitator-gallery" : ""}`}>
      <div ref={viewportRef} id={viewportId} className="fe-testimonial-slider__viewport"
        role="group" aria-label={label} tabIndex={pageCount > 1 ? 0 : undefined}
        data-draggable={hydrated && pageCount > 1 ? "" : undefined}
        onDragStart={event => event.preventDefault()}
        onPointerDown={event => {
          dragged.current = false;
          if (event.pointerType === "touch" || event.button !== 0 || pageCount < 2) return;
          drag.current = { id: event.pointerId, x: event.clientX, left: event.currentTarget.scrollLeft, page: active };
        }}
        onPointerMove={event => {
          const start = drag.current;
          if (!start || start.id !== event.pointerId || !(event.buttons & 1)) return;
          const viewport = event.currentTarget;
          const delta = start.x - event.clientX;
          if (!dragged.current && Math.abs(delta) < 6) return;
          if (!dragged.current) {
            viewport.setPointerCapture(event.pointerId);
            viewport.dataset.dragging = "";
            dragged.current = true;
          }
          viewport.scrollLeft = start.left + delta;
        }}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
        onClickCapture={event => {
          if (dragged.current && event.detail) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}>
        <ul className="fe-testimonial-slider__track" role="list">
          {items.map((item, i) => (
            <li key={item.id} ref={(node) => { slideRefs.current[i] = node; }}
              className="fe-testimonial-slider__slide">
              {item.caption ? (
                <figure className="fe-slideshow__figure">
                  {item.content}
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ) : item.content}
            </li>
          ))}
        </ul>
      </div>
      {pageCount > 1 && <>
        <span className="fe-visually-hidden" role="status">{itemLabel} {active + 1} of {pageCount}</span>
        <button type="button" className="fe-icon-btn fe-testimonial-slider__arrow fe-testimonial-slider__arrow--previous"
          aria-label={`Previous ${itemLabel.toLowerCase()}`} aria-controls={viewportId}
          onClick={() => goTo((active - 1 + pageCount) % pageCount)}>
          <FeIcon set="ui" name="chevron-down" size="md" />
        </button>
        <div className="fe-testimonial-slider__dots" role="group" aria-label={`Choose a ${itemLabel.toLowerCase()}`}
          data-windowed={windowed ? "" : undefined}>
          {Array.from({ length: pageCount }, (_, i) => (
            <button key={i} type="button" className="fe-testimonial-slider__dot"
              hidden={windowed && (i < firstDot || i >= firstDot + dotCount)}
              aria-current={i === active} aria-label={`${itemLabel} ${i + 1} of ${pageCount}`}
              aria-controls={viewportId} onClick={() => goTo(i)} />
          ))}
        </div>
        <button type="button" className="fe-icon-btn fe-testimonial-slider__arrow fe-testimonial-slider__arrow--next"
          aria-label={`Next ${itemLabel.toLowerCase()}`} aria-controls={viewportId}
          onClick={() => goTo((active + 1) % pageCount)}>
          <FeIcon set="ui" name="chevron-down" size="md" />
        </button>
      </>}
    </div>
  );
}
