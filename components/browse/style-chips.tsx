"use client";

import { Icon } from "@iconify/react";
import { useStore } from "@/lib/store";
import { PREFIX, STYLES } from "@/lib/libraries";
import { cn } from "@/lib/utils";

/**
 * The six Solar styles as chips, each with a heart drawn in that style. On
 * phones the row scrolls sideways and drops the sample icons, as in the mock.
 */
export function StyleChips() {
  const { viewStyle, setViewStyle } = useStore();

  return (
    <div
      role="group"
      aria-label="Icon style"
      className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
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
              "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap sm:px-3.5 sm:text-[13px]",
              "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              active
                ? "border-surface-active bg-surface-active text-background"
                : "border-border bg-card text-foreground hover:border-foreground",
            )}
          >
            <Icon
              icon={`${PREFIX}:heart${style.suffix}`}
              aria-hidden="true"
              className="hidden h-[18px] w-[18px] sm:block"
            />
            {style.label}
          </button>
        );
      })}
    </div>
  );
}
