"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";
import { type CollectionData } from "@/lib/iconify";
import { STYLE_MAP } from "@/lib/libraries";
import { NEW_ICON_NAMES } from "@/lib/whats-new";
import { IconCard } from "./icon-card";
import { MobileNav } from "./mobile-nav";
import { flutterSnippet } from "./browse/flutter-code";
import { type VisibleItem } from "./browse/use-visible-icons";

interface Props {
  collection: CollectionData;
  visible: VisibleItem[];
  /// The icon the inspector shows, highlighted in the grid.
  inspected: string | null;
}

function isTypingInField(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable ||
    target.getAttribute("role") === "combobox" ||
    target.getAttribute("role") === "slider"
  );
}

export function IconGrid({ collection, visible, inspected }: Props) {
  const { viewStyle, activeCategory, setActiveCategory, filter, setFilter, setSelected } =
    useStore();
  const newSet = useMemo(() => new Set(NEW_ICON_NAMES), []);

  // Grid keyboard focus. Null means no icon is focused; the user arrows
  // into the grid to start. Reset whenever the visible list changes.
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const activeStyle = STYLE_MAP[viewStyle];
  const suffix = activeStyle?.suffix ?? "";
  const styleLabel = activeStyle?.label ?? "—";

  const copyCode = useCallback(
    async (base: string) => {
      try {
        await navigator.clipboard.writeText(flutterSnippet(base, viewStyle));
        toast.success(`Copied Flutter code for ${base}`);
      } catch {
        toast.error("Clipboard write failed");
      }
    },
    [viewStyle],
  );

  const onActivate = useCallback(
    (base: string, category: string, shift: boolean) => {
      if (shift) void copyCode(base);
      else setSelected({ base, category });
    },
    [copyCode, setSelected],
  );

  // Adjusted during render rather than in an effect: an effect would paint
  // one frame with the stale index still highlighted.
  const listKey = `${activeCategory}|${filter}|${viewStyle}`;
  const [prevListKey, setPrevListKey] = useState(listKey);
  if (listKey !== prevListKey) {
    setPrevListKey(listKey);
    setFocusedIndex(null);
  }

  // Arrow keys move through the grid, Enter inspects the focused icon,
  // Shift+Enter copies its code, Esc clears focus and the selection. Keys
  // are ignored while typing so search keeps its input.
  useEffect(() => {
    const measureColumns = (): number => {
      const cards = gridRef.current?.querySelectorAll<HTMLElement>('[data-icon-card="1"]');
      if (!cards || cards.length === 0) return 1;
      const firstTop = cards[0].offsetTop;
      let cols = 0;
      for (const card of cards) {
        if (card.offsetTop !== firstTop) break;
        cols += 1;
      }
      return Math.max(1, cols);
    };

    const handler = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (isTypingInField(e.target)) return;
      // Leave keys alone inside open dialogs (command menu, bottom sheet).
      if (e.target instanceof HTMLElement && e.target.closest('[role="dialog"]')) return;

      if (e.key === "Escape") {
        setFocusedIndex(null);
        setSelected(null);
        return;
      }
      if (visible.length === 0) return;

      const cols = measureColumns();
      const clamp = (n: number) => Math.max(0, Math.min(visible.length - 1, n));
      const move = (delta: number) => {
        e.preventDefault();
        setFocusedIndex((cur) => (cur === null ? 0 : clamp(cur + delta)));
      };

      switch (e.key) {
        case "ArrowRight":
          return move(1);
        case "ArrowLeft":
          return move(-1);
        case "ArrowDown":
          return move(cols);
        case "ArrowUp":
          return move(-cols);
        case "Home":
          e.preventDefault();
          return setFocusedIndex(0);
        case "End":
          e.preventDefault();
          return setFocusedIndex(visible.length - 1);
        case "Enter":
          if (focusedIndex !== null) {
            e.preventDefault();
            const item = visible[focusedIndex];
            onActivate(item.base, item.category, e.shiftKey);
          }
          return;
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [focusedIndex, visible, setSelected, onActivate]);

  // Scroll the focused card into view whenever the index changes.
  useEffect(() => {
    if (focusedIndex === null) return;
    const cards = gridRef.current?.querySelectorAll<HTMLElement>('[data-icon-card="1"]');
    const target = cards?.[focusedIndex];
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    target.focus({ preventScroll: true });
  }, [focusedIndex]);

  // "Arrows", "starred" or "new" — slotted in front of "icons".
  const adjective =
    activeCategory === "__all__"
      ? ""
      : activeCategory === "__new__"
        ? "new "
        : activeCategory === "__favorites__"
          ? "starred "
          : `${activeCategory} `;
  const count = visible.length.toLocaleString("en-US");
  const noun = visible.length === 1 ? "icon" : "icons";

  return (
    <section aria-label="Icons" className="flex min-w-0 flex-1 flex-col gap-3 sm:gap-4">
      {/* Phones: "1,576 icons · Linear" plus the categories sheet. */}
      <div className="flex items-center justify-between gap-3 md:hidden">
        <p className="text-[13px] font-medium text-muted-foreground" aria-live="polite">
          {count} {adjective}
          {noun} · {styleLabel}
        </p>
        <MobileNav
          categories={collection.categories}
          order={collection.order}
          total={collection.total}
        />
      </div>

      <div className="hidden flex-wrap items-center justify-between gap-2 md:flex">
        <p className="text-sm font-medium text-muted-foreground" aria-live="polite">
          Showing <strong className="font-semibold text-foreground">{count}</strong>{" "}
          {adjective}
          {noun} in {styleLabel}
        </p>
        <p className="text-[13px] text-muted-foreground">
          Click an icon for code and downloads. Shift-click to copy code.
        </p>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          starredView={activeCategory === "__favorites__" && !filter}
          filter={filter}
          inCategory={activeCategory !== "__all__"}
          onClearSearch={() => setFilter("")}
          onSearchAll={() => setActiveCategory("__all__")}
        />
      ) : (
        <div
          ref={gridRef}
          className="grid-fade grid grid-cols-4 border-t border-l border-border sm:grid-cols-[repeat(auto-fill,minmax(112px,1fr))]"
        >
          {visible.map((item, i) => (
            <IconCard
              key={`${item.base}-${item.category}`}
              base={item.base}
              category={item.category}
              suffix={suffix}
              onActivate={onActivate}
              focused={i === focusedIndex}
              selected={item.base === inspected}
              // Redundant in the New view, where every tile qualifies.
              isNew={activeCategory !== "__new__" && newSet.has(item.base)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function EmptyState({
  starredView,
  filter,
  inCategory,
  onClearSearch,
  onSearchAll,
}: {
  starredView: boolean;
  filter: string;
  inCategory: boolean;
  onClearSearch: () => void;
  onSearchAll: () => void;
}) {
  if (starredView) {
    return (
      <div className="grid place-items-center rounded-2xl border border-dashed border-border px-6 py-20 text-center">
        <Icon icon="solar:star-linear" aria-hidden="true" className="mb-3 h-10 w-10 text-brand-text" />
        <p className="text-sm font-semibold">No starred icons yet</p>
        <p className="mt-1 max-w-sm text-[13px] text-muted-foreground">
          Inspect any icon and tap the star to keep it here for quick access across
          sessions.
        </p>
      </div>
    );
  }
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-border px-6 py-20 text-center">
      <Icon
        icon="solar:magnifier-bug-linear"
        aria-hidden="true"
        className="mb-3 h-10 w-10 text-muted-foreground"
      />
      <p className="text-sm font-semibold">
        {filter ? <>No icons match “{filter}”.</> : "Nothing here yet."}
      </p>
      <p className="mt-1 max-w-sm text-[13px] text-muted-foreground">
        {inCategory
          ? "It may exist in another category."
          : "Try a shorter or more general word. Search understands purposes, so “delete”, “save” and “wifi” all work."}
      </p>
      <div className="mt-4 flex items-center gap-2">
        {filter && (
          <button
            type="button"
            onClick={onClearSearch}
            className="h-9 rounded-full border border-border bg-card px-4 text-[13px] font-medium hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Clear search
          </button>
        )}
        {inCategory && (
          <button
            type="button"
            onClick={onSearchAll}
            className="h-9 rounded-full border border-border bg-card px-4 text-[13px] font-medium hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Search all icons
          </button>
        )}
      </div>
    </div>
  );
}
