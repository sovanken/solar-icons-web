"use client";

import { memo } from "react";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { PREFIX } from "@/lib/libraries";

interface Props {
  base: string;
  category: string;
  suffix: string;
  /// Shift-click (or Shift+Enter) copies code instead of inspecting.
  onActivate: (base: string, category: string, shift: boolean) => void;
  focused?: boolean;
  selected?: boolean;
  /// Shipped in the current release recorded in lib/whats-new.ts.
  isNew?: boolean;
}

/**
 * One grid cell: the icon alone in a square divided by hairlines. The name
 * appears on hover and focus (and is always the accessible label). The
 * selected cell is tinted navy.
 */
export const IconCard = memo(function IconCard({
  base,
  category,
  suffix,
  onActivate,
  focused,
  selected,
  isNew,
}: Props) {
  return (
    <button
      type="button"
      onClick={(e) => onActivate(base, category, e.shiftKey)}
      data-icon-card="1"
      tabIndex={focused ? 0 : -1}
      aria-pressed={selected}
      aria-label={`${base}${isNew ? " (recently added)" : ""}`}
      title={base}
      className={cn(
        "icon-card-anim group relative grid aspect-square place-items-center border-r border-b border-border",
        "cursor-pointer transition-colors duration-150",
        "focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
        selected
          ? "bg-brand-soft text-brand-text"
          : focused
            ? "bg-accent text-foreground"
            : "text-foreground hover:bg-accent",
      )}
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 120px" }}
    >
      {isNew && (
        <span
          aria-hidden="true"
          className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-brand"
        />
      )}
      {/* Sized wrapper so the cell keeps its layout while the SVG loads. */}
      <span aria-hidden="true" className="grid h-8 w-8 place-items-center sm:h-9 sm:w-9">
        <Icon icon={`${PREFIX}:${base}${suffix}`} className="h-full w-full" />
      </span>
      {/* The name shows on hover and focus, so the grid stays calm. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1.5 bottom-2 truncate text-center text-[11px] leading-tight text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 max-sm:hidden"
      >
        {base}
      </span>
    </button>
  );
});
