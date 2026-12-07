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
 * One grid tile: the icon and its name on a white card. Phones show the icon
 * alone (the name stays as the accessible label). The selected tile carries
 * the brand ring and tint.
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
        "icon-card-anim group relative flex h-16 flex-col items-center justify-center gap-3 rounded-[14px] border px-2 sm:h-28 sm:justify-start sm:pt-7",
        "cursor-pointer transition-[border-color,box-shadow,background-color] duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        selected
          ? "border-foreground bg-brand-soft ring-[3px] ring-brand"
          : focused
            ? "border-foreground bg-card"
            : "border-border bg-card hover:border-foreground",
      )}
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 112px" }}
    >
      {isNew && (
        <span
          aria-hidden="true"
          className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-brand"
        />
      )}
      {/* Sized wrapper so the tile keeps its layout while the SVG loads. */}
      <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center sm:h-[30px] sm:w-[30px]">
        <Icon icon={`${PREFIX}:${base}${suffix}`} className="h-full w-full text-foreground" />
      </span>
      {/* Two lines, wrapping anywhere: Solar names share long prefixes, so a
          single truncated line renders different icons identically. */}
      <span
        aria-hidden="true"
        className="line-clamp-2 w-full text-center text-xs leading-tight font-medium text-muted-foreground [overflow-wrap:anywhere] max-sm:hidden"
      >
        {base}
      </span>
    </button>
  );
});
