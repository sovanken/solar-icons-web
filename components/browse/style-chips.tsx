"use client";

import { useStore } from "@/lib/store";
import { STYLES } from "@/lib/libraries";
import { cn } from "@/lib/utils";

/**
 * The six Solar styles as compact chips. On phones the row scrolls sideways.
 */
export function StyleChips() {
  const { viewStyle, setViewStyle } = useStore();

  return (
    <div
      role="group"
      aria-label="Icon style"
      className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-nowrap sm:overflow-visible sm:px-0 sm:gap-1.5 [&::-webkit-scrollbar]:hidden"
    >
      {STYLES.map((style) => {
        const active = viewStyle === style.id;
        return (
          <button
            key={style.id}
            type="button"
            onClick={() => setViewStyle(style.id)}
            aria-pressed={active}
            className={cn(
              "inline-flex h-8 shrink-0 items-center rounded-lg border px-3 text-[13px] font-medium whitespace-nowrap sm:h-9 sm:px-4 sm:text-sm",
              "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              active
                ? "border-surface-active bg-surface-active text-background"
                : "border-border bg-muted text-foreground hover:border-foreground/40 hover:bg-card",
            )}
          >
            {style.label}
          </button>
        );
      })}
    </div>
  );
}
