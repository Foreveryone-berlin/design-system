"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { searchDocs, type SearchEntry } from "./search-index";
import { landOn, setSearchLanding } from "./search-landing";

export default function Search({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const results: SearchEntry[] = open ? searchDocs(query) : [];

  // Global shortcut: "/" or Cmd/Ctrl+K focuses the search input.
  useEffect(() => {
    const isInputVisible = () => {
      const input = inputRef.current;
      return Boolean(input && input.offsetParent !== null);
    };

    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";
      if (!isInputVisible()) return;
      if ((e.key === "/" && !typing) || ((e.metaKey || e.ctrlKey) && e.key === "k")) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function go(entry: SearchEntry | undefined) {
    if (!entry) return;
    setOpen(false);
    setQuery("");
    onNavigate?.();

    const [path, hash = ""] = entry.href.split("#");
    // Next's own scroll runs after ours and would pull the page back to the top.
    const options = { scroll: false };
    if (path === window.location.pathname) {
      setSearchLanding(null);
      // Replace, so back does not stop on hash-only entries.
      router.replace(entry.href, options);
      // Wait for the mobile menu to close: the page behind it is inert until then.
      requestAnimationFrame(() => landOn(hash));
      return;
    }
    setSearchLanding({ path, hash });
    router.push(entry.href, options);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      if (!open || !query.trim()) return;
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
      setQuery("");
      return;
    }
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[active]);
    }
  }

  const optionId = (i: number) => `${listId}-opt-${i}`;

  const statusMessage =
    open && query.trim()
      ? results.length > 0
        ? `${results.length} result${results.length === 1 ? "" : "s"}`
        : "No results"
      : "";

  return (
    <div className="ds-search">
      <span aria-live="polite" className="fe-visually-hidden">
        {statusMessage}
      </span>
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open && results.length > 0}
        aria-controls={open && results.length ? listId : undefined}
        aria-autocomplete="list"
        aria-activedescendant={
          open && results.length ? optionId(active) : undefined
        }
        aria-label="Search the design system"
        placeholder="Search…"
        className="fe-input ds-search__input"
        value={query}
        onChange={(e) => {
          setActive(0);
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        // Pressing a result keeps focus here, so the list can close at once. A delay
        // would close a list that was reopened in the meantime.
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
      />
      {open && results.length > 0 && (
        <ul id={listId} role="listbox" className="ds-search__results">
          {results.map((entry, i) => (
            <li
              key={entry.href}
              id={optionId(i)}
              role="option"
              aria-selected={i === active}
              className={`ds-search__result${
                i === active ? " is-active" : ""
              }`}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => {
                // Keep focus in the field, so blur does not close the list first.
                e.preventDefault();
                go(entry);
              }}
            >
              <span className="ds-search__result-title">{entry.title}</span>
              {entry.section && (
                <span className="ds-search__result-section">
                  {entry.section}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
