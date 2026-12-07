"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "./use-media-query";

/// Every example here returns results with lib/search.ts; multi-word
/// purposes only match when one icon carries both words, so "delete
/// account" or "dark mode" would land on an empty grid.
const PLACEHOLDER = "Try “delete account”, “dark mode” or “more options”";
const PLACEHOLDER_SHORT = "Try “delete account” or “dark mode”";

function isTypingInField(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable ||
    target.getAttribute("role") === "combobox"
  );
}

/**
 * The hero search. Drives the store's `filter` (URL-synced as ?q=), which the
 * grid ranks with the meaning-aware matcher in lib/search.ts. Pressing "/"
 * (or "s") anywhere outside a field focuses it.
 */
export function SearchField() {
  const { filter, setFilter } = useStore();
  const ref = useRef<HTMLInputElement>(null);
  const wide = useMediaQuery("(min-width: 640px)");

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (isTypingInField(e.target)) return;
      if (e.key === "/" || e.key === "s") {
        e.preventDefault();
        ref.current?.focus();
        ref.current?.select();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <label
      className={cn(
        "flex h-[52px] items-center gap-2.5 rounded-[14px] border-[1.5px] border-foreground bg-card px-4 sm:h-14 sm:gap-3 sm:rounded-2xl sm:px-5",
        "transition-shadow focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background",
      )}
    >
      <Icon
        icon="solar:magnifier-linear"
        aria-hidden="true"
        className="h-5 w-5 shrink-0 sm:h-[22px] sm:w-[22px]"
      />
      <span className="sr-only">Search icons by name or purpose</span>
      <input
        ref={ref}
        type="search"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            if (filter) setFilter("");
            else e.currentTarget.blur();
          }
        }}
        placeholder={wide ? PLACEHOLDER : PLACEHOLDER_SHORT}
        autoComplete="off"
        spellCheck={false}
        className={cn(
          "h-full min-w-0 flex-1 bg-transparent text-base outline-none",
          "placeholder:text-muted-foreground",
          "[&::-webkit-search-cancel-button]:appearance-none",
        )}
      />
      {filter ? (
        <button
          type="button"
          onClick={() => {
            setFilter("");
            ref.current?.focus();
          }}
          aria-label="Clear search"
          className="shrink-0 rounded-lg px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Clear
        </button>
      ) : (
        <kbd
          aria-hidden="true"
          className="hidden shrink-0 rounded-md border border-border px-[7px] py-[5px] font-mono text-xs leading-none font-medium text-muted-foreground sm:block"
        >
          /
        </kbd>
      )}
    </label>
  );
}
