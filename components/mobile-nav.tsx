"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { LATEST_RELEASE, NEW_ICON_NAMES } from "@/lib/whats-new";
import { useFavorites } from "@/lib/favorites";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

interface Props {
  categories: Record<string, string[]>;
  order: string[];
  total: number;
}

/**
 * Categories on phones and tablets, where the sidebar is hidden: a pill that
 * names the active category and opens the full list in a sheet. Without it a
 * phone landing on ?category=Devices had no way back to All icons.
 */
export function MobileNav({ categories, order, total }: Props) {
  const { activeCategory, setActiveCategory } = useStore();
  const { favorites } = useFavorites();
  const [open, setOpen] = useState(false);

  const pick = (cat: string) => {
    setActiveCategory(cat);
    setOpen(false);
  };

  const activeLabel =
    activeCategory === "__all__"
      ? "All icons"
      : activeCategory === "__new__"
        ? `New in ${LATEST_RELEASE.version}`
        : activeCategory === "__favorites__"
          ? "Starred"
          : activeCategory;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label={`Categories: ${activeLabel}`}
        className={cn(
          "inline-flex h-8 max-w-[55%] shrink-0 items-center gap-1.5 rounded-lg border border-border bg-muted pr-2 pl-3 text-[13px] font-medium",
          "transition-colors hover:border-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        )}
      >
        <span className="truncate">{activeLabel}</span>
        <Icon icon="solar:alt-arrow-down-linear" aria-hidden="true" className="h-4 w-4 shrink-0" />
      </SheetTrigger>
      <SheetContent side="left" className="flex w-[300px] flex-col gap-0 bg-background p-0">
        <SheetHeader className="border-b border-border px-5 py-4">
          <SheetTitle className="text-[15px] font-semibold text-foreground">
            Category
          </SheetTitle>
        </SheetHeader>
        <div className="flex-1 space-y-0.5 overflow-y-auto py-3 pr-4 pl-5">
          <MobileItem
            active={activeCategory === "__all__"}
            onClick={() => pick("__all__")}
            label="All icons"
            count={total}
          />
          <MobileItem
            active={activeCategory === "__new__"}
            onClick={() => pick("__new__")}
            label={`New in ${LATEST_RELEASE.version}`}
            count={NEW_ICON_NAMES.length}
          />
          <MobileItem
            active={activeCategory === "__favorites__"}
            onClick={() => pick("__favorites__")}
            label="Starred"
            count={favorites.size}
          />

          <div className="my-3 ml-4 h-px shrink-0 bg-border" role="presentation" />

          {order.map((cat) => (
            <MobileItem
              key={cat}
              active={activeCategory === cat}
              onClick={() => pick(cat)}
              label={cat}
              count={categories[cat].length}
            />
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}

function MobileItem({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={cn(
        "relative flex h-11 w-full items-center justify-between gap-2 rounded-md pr-1 pl-4 text-left text-[15px] transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "before:absolute before:inset-y-3 before:left-0 before:w-[3px] before:rounded-full",
        active ? "font-semibold text-foreground before:bg-brand" : "font-normal text-muted-foreground before:bg-transparent",
      )}
    >
      <span className="truncate">{label}</span>
      <span className={cn("shrink-0 text-xs tabular-nums", active ? "text-foreground" : "text-muted-foreground/70")}>
        {count.toLocaleString("en-US")}
      </span>
    </button>
  );
}
