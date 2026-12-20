"use client";

import { useEffect } from "react";

/**
 * Records whether the last input came from a pointer or the keyboard on
 * `<html data-input>`. Browsers decide on their own whether focus moved by
 * script shows a ring: Safari shows one on a dialog's close button after a
 * tap, and on the trigger the dialog returns focus to. The stylesheet hides
 * the ring while `data-input="pointer"`, and any key brings it back.
 */
export default function InputModality() {
  useEffect(() => {
    const root = document.documentElement;
    const pointer = () => {
      root.dataset.input = "pointer";
    };
    const keyboard = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      root.dataset.input = "keyboard";
    };
    document.addEventListener("pointerdown", pointer, true);
    document.addEventListener("keydown", keyboard, true);
    return () => {
      document.removeEventListener("pointerdown", pointer, true);
      document.removeEventListener("keydown", keyboard, true);
      delete root.dataset.input;
    };
  }, []);

  return null;
}
