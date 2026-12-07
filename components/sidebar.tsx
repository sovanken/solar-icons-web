"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { useFavorites } from "@/lib/favorites";
import { LATEST_RELEASE, NEW_ICON_NAMES } from "@/lib/whats-new";
import { fuzzyFilter } from "@/lib/search";

interface Props {
  categories: Record<string, string[]>;
  order: string[];
  total: number;
}

/// Categories listed before "Show all categories" expands the rest.
const COLLAPSED_COUNT = 10;

/**
 * The CATEGORIES list beside the grid. All icons, New and Starred come first
 * (views over the whole catalog), then Solar's categories, collapsed to the
 * first ten until "Show all categories" is pressed. While searching, counts
 * follow the search and empty categories drop out.
 */
export function Sidebar({ categories, order, total }: Props) {
  const { activeCategory, setActiveCategory, filter } = useStore();
  const { favorites } = useFavorites();
  const [expanded, setExpanded] = useState(false);
  const searching = filter.trim().length > 0;

  const flat = useMemo(
    () => order.flatMap((c) => categories[c].map((base) => ({ base, category: c }))),
    [categories, order],
  );

  /// One `fuzzyFilter` pass over the whole catalog rather than one per
  /// category: the ranker drops query words that match nothing, and that
  /// must be decided against the full set or the per-category tallies would
  /// not sum to what the grid shows.
  const matches = useMemo(() => {
    if (!searching) return null;
    const byCategory = new Map<string, number>();
    const newSet = new Set(NEW_ICON_NAMES);
    let starred = 0;
    let fresh = 0;
    const matched = fuzzyFilter(flat, filter);
    for (const item of matched) {
      byCategory.set(item.category, (byCategory.get(item.category) ?? 0) + 1);
      if (favorites.has(item.base)) starred++;
      if (newSet.has(item.base)) fresh++;
    }
    return { byCategory, total: matched.length, starred, fresh };
  }, [searching, flat, filter, favorites]);

  const visibleOrder = matches
    ? order.filter((c) => (matches.byCategory.get(c) ?? 0) > 0)
    : order;
  const collapsible = visibleOrder.length > COLLAPSED_COUNT + 1;
  const shown =
    collapsible && !expanded
      ? visibleOrder.filter(
          (c, i) => i < COLLAPSED_COUNT || c === activeCategory,
        )
      : visibleOrder;

  return (
    <nav
      aria-label="Categories"
      className="sticky top-[132px] hidden max-h-[calc(100vh-148px)] w-[180px] shrink-0 flex-col gap-0.5 overflow-y-auto pb-4 md:flex xl:w-[200px]"
    >
      <p className="mb-3 ml-4 text-[11px] leading-none font-semibold tracking-[0.1em] text-muted-foreground/80 uppercase">
        Categories
      </p>

      <CatButton
        active={activeCategory === "__all__"}
        onClick={() => setActiveCategory("__all__")}
        alwaysCount={searching}
        label="All icons"
        count={matches ? matches.total : total}
      />
      <CatButton
        active={activeCategory === "__new__"}
        onClick={() => setActiveCategory("__new__")}
        alwaysCount={searching}
        label={`New in ${LATEST_RELEASE.version}`}
        count={matches ? matches.fresh : NEW_ICON_NAMES.length}
        dot
      />
      <CatButton
        active={activeCategory === "__favorites__"}
        onClick={() => setActiveCategory("__favorites__")}
        alwaysCount={searching}
        label="Starred"
        count={matches ? matches.starred : favorites.size}
      />

      <div role="presentation" className="my-3 ml-4 h-px bg-border" />

      {shown.map((cat) => (
        <CatButton
          key={cat}
          active={activeCategory === cat}
          onClick={() => setActiveCategory(cat)}
          alwaysCount={searching}
          label={cat}
          count={matches ? (matches.byCategory.get(cat) ?? 0) : categories[cat].length}
        />
      ))}

      {matches && visibleOrder.length === 0 && (
        <p className="px-3 py-3 text-[13px] text-muted-foreground">
          No category matches “{filter.trim()}”.
        </p>
      )}

      {collapsible && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className={cn(
            "mt-1 flex h-9 w-full items-center gap-1.5 rounded-md pl-4 text-left text-[13px] font-medium text-brand-text",
            "transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          )}
        >
          {expanded ? "Show fewer" : "Show all categories"}
        </button>
      )}
    </nav>
  );
}

function CatButton({
  active,
  onClick,
  label,
  count,
  dot,
  alwaysCount,
}: {
  alwaysCount?: boolean;
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  dot?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={cn(
        "group relative flex h-9 w-full shrink-0 items-center justify-between gap-2 rounded-md pl-4 pr-2 text-left text-sm",
        "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-full before:transition-colors",
        active
          ? "font-semibold text-foreground before:bg-brand"
          : "font-normal text-muted-foreground before:bg-transparent hover:text-foreground",
      )}
    >
      <span className="flex min-w-0 items-center gap-2">
        <span className="truncate">{label}</span>
        {dot && <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />}
      </span>
      <span
        className={cn(
          "shrink-0 text-xs tabular-nums text-muted-foreground transition-opacity",
          !active && !alwaysCount && "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
        )}
      >
        {count.toLocaleString("en-US")}
      </span>
    </button>
  );
}
