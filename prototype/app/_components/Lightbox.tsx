"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState, type ReactNode } from "react";
import FeIcon from "./FeIcon";

type Photo = {
  image: string;
  preview?: { src: string; width: number; height: number };
  caption?: string;
  alt: string;
  width: number;
  height: number;
};

export default function Lightbox({ photos, label, children }: {
  photos: Photo[];
  label: string;
  children: (slides: { id: string; content: ReactNode; caption?: string }[]) => ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const outside = useRef(false);
  const keyboard = useRef(false);
  const [index, setIndex] = useState<number | null>(null);
  const [pending, setPending] = useState<number | null>(null);
  const [failed, setFailed] = useState<number | null>(null);
  const retry = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const [previous, setPrevious] = useState<number | null>(null);
  const loading = useRef<HTMLImageElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const ratios = photos.map(photo => photo.width / photo.height);
  const current = index ?? pending ?? failed ?? 0;
  useEffect(() => {
    const image = loading.current;
    if (pending === null || !image) return;
    let active = true;
    image.decode().then(() => {
      if (!active || !dialog.current?.open) return;
      if (document.activeElement === retry.current) close.current?.focus();
      setFailed(null);
      setPrevious(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? null : index);
      setIndex(pending);
      setPending(null);
    }, () => {
      if (!active || !dialog.current?.open) return;
      setFailed(pending);
      setPending(null);
    });
    return () => { active = false; };
  }, [pending, index]);

  // The dialog width is the photo height times its ratio, so it needs the real
  // height of the caption bar: a caption that wraps would otherwise letterbox the photo.
  useEffect(() => {
    const element = bar.current;
    const box = dialog.current;
    if (!element || !box) return;
    const observer = new ResizeObserver(() => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const content = getComputedStyle(element.parentElement!);
      const chrome = element.offsetHeight + parseFloat(content.rowGap) +
        parseFloat(content.paddingBlockStart) + parseFloat(content.paddingBlockEnd);
      box.style.setProperty("--lightbox-chrome", `${chrome / rem}rem`);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function move(step: number) {
    if (photos.length < 2) return;
    if (document.activeElement === retry.current) close.current?.focus();
    setFailed(null);
    setPending(target => {
      const next = ((target ?? failed ?? index ?? 0) + step + photos.length) % photos.length;
      return next === index ? null : next;
    });
  }

  return <>
    {children(photos.map(({ image, preview, alt, width, height, caption }, i) => ({
      id: image,
      caption,
      content: (
        <button ref={node => { triggers.current[i] = node; }} type="button" className="fe-lightbox-trigger" aria-haspopup="dialog"
          aria-label={`Enlarge photo ${i + 1}: ${alt}`}
          onClick={event => {
            // The dialog hands focus back by itself to what had it on opening. Firefox
            // then scrolls the slideshow to this photo, after onClose moved it on.
            event.currentTarget.blur();
            keyboard.current = event.detail === 0;
            setPending(i);
            dialog.current?.showModal();
          }}
          onKeyDown={event => event.currentTarget.classList.remove("is-quiet")}
          onBlur={event => event.currentTarget.classList.remove("is-quiet")}>
          <Image src={preview?.src ?? image} alt={alt} width={preview?.width ?? width} height={preview?.height ?? height} />
        </button>
      ),
    })))}
    <dialog ref={dialog} className="fe-popup fe-lightbox" aria-modal="true" aria-label={label}
      style={{ "--photo-ratio": ratios[current] } as CSSProperties}
      onPointerDown={event => { outside.current = event.target === event.currentTarget; }}
      onClick={event => {
        if (outside.current && event.target === event.currentTarget) event.currentTarget.close();
      }}
      onClose={() => {
        setFailed(null);
        setIndex(null);
        setPending(null);
        setPrevious(null);
        // Return to the photo last shown, so a slideshow behind the dialog follows along.
        // Scroll separately: the slide should line up at once, without a smooth scroll past the others.
        const trigger = triggers.current[current];
        trigger?.scrollIntoView({ block: "nearest", inline: "start", behavior: "instant" });
        // Escape is a key press, so browsers would outline the photo even for a reader
        // who opened it with a mouse or a finger. Any key brings the outline back.
        trigger?.classList.toggle("is-quiet", !keyboard.current);
        trigger?.focus({ preventScroll: true });
      }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}>
      <div className="fe-popup__content">
        <button ref={close} type="button" className="fe-icon-btn fe-lightbox__close" aria-label="Close" onClick={() => dialog.current?.close()}>
          <FeIcon set="ui" name="close" size="md" />
        </button>
        <div className="fe-lightbox__frame">
          {[previous === pending ? null : previous, index, pending].map(i => {
            if (i === null) return null;
            const photo = photos[i];
            return <Image key={photo.image} ref={i === pending ? loading : null}
              className={i === pending ? "fe-lightbox__pending" : i === index ? "fe-lightbox__photo" : "fe-lightbox__outgoing"}
              src={photo.image} width={photo.width} height={photo.height}
              style={{ "--image-ratio": ratios[i] } as CSSProperties}
              sizes="(max-width: 1200px) 100vw, 1200px" loading="eager"
              alt={i === index ? photo.alt : ""} aria-hidden={i !== index}
              onAnimationEnd={i === index ? () => setPrevious(null) : undefined} />;
          })}
          {failed !== null && <div className="fe-lightbox__error">
            <p role="alert">{pending !== null ? "Loading photo…" : photos.length === 1
              ? "This photo couldn’t load." : `Photo ${failed + 1} couldn’t load.`}</p>
            <button type="button" ref={retry} className="fe-btn-primary"
              aria-disabled={pending !== null} onClick={() => setPending(failed)}>Try again</button>
          </div>}
        </div>
        {(photos.length > 1 || photos[0]?.caption) && <div ref={bar} className="fe-lightbox__bar">
          {photos.length > 1 && <>
          <button type="button" className="fe-icon-btn" aria-label="Previous photo" onClick={() => move(-1)}>
            <FeIcon set="ui" name="chevron-down" size="md" />
          </button>
          <span role="status" aria-atomic="true">{current + 1} of {photos.length}
            <span className="fe-visually-hidden">: {photos[current]?.caption || photos[current]?.alt}</span>
          </span>
          <button type="button" className="fe-icon-btn" aria-label="Next photo" onClick={() => move(1)}>
            <FeIcon set="ui" name="chevron-down" size="md" />
          </button>
          </>}
          {photos.map((photo, i) => photo.caption && (
            <p key={photo.image} className={i === index ? "fe-lightbox__caption" : "fe-lightbox__reserve"}
              aria-hidden={i !== index}>{photo.caption}</p>
          ))}
        </div>}
      </div>
    </dialog>
  </>;
}
