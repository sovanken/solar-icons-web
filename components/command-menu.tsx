"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useStore } from "@/lib/store";
import { fuzzyFilter } from "@/lib/search";
import { Icon } from "@iconify/react";
import { PREFIX, STYLE_MAP, BASE_SUFFIX } from "@/lib/libraries";

interface Props {
  categories: Record<string, string[]>;
  order: string[];
}

/// How many results to put in the DOM. Ranking runs over the whole catalog;
/// only the top slice is rendered, because mounting ~1,500 <Icon> components
/// is what actually costs time here.
const MAX_RESULTS = 60;

/**
 * ⌘K / Ctrl+K palette: jump straight to any icon and open it in the
 * inspector, without changing the grid's search or category.
 */
export function CommandMenu({ categories, order }: Props) {
  const { commandOpen, setCommandOpen, setSelected, viewStyle } = useStore();
  const [query, setQuery] = useState("");
  const suffix = STYLE_MAP[viewStyle]?.suffix ?? BASE_SUFFIX;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setCommandOpen]);

  const flatIcons = useMemo(
    () => order.flatMap((cat) => categories[cat].map((base) => ({ base, category: cat }))),
    [categories, order],
  );

  // Rank the full catalog, then trim, so every icon is reachable.
  const results = useMemo(
    () => fuzzyFilter(flatIcons, query).slice(0, MAX_RESULTS),
    [flatIcons, query],
  );

  return (
    <CommandDialog
      open={commandOpen}
      onOpenChange={(open) => {
        setCommandOpen(open);
        // Start each visit from a clean query rather than the last search.
        if (!open) setQuery("");
      }}
      title="Search icons"
      description="Search the Solar icon set by name or purpose."
      className="rounded-2xl! border border-border sm:max-w-xl"
      // Ranking is ours (see lib/search.ts); cmdk's own matcher would
      // re-filter the already-ranked list and reorder it.
      commandProps={{ shouldFilter: false }}
    >
      <CommandInput
        placeholder="Jump to an icon: “settings”, “save”, “delete”…"
        value={query}
        onValueChange={setQuery}
      />
      <CommandList>
        <CommandEmpty>No icon matches “{query}”. Try a shorter or more general word.</CommandEmpty>
        {results.length > 0 && (
          <CommandGroup heading={query ? "Results" : "Icons"}>
            {results.map(({ base, category }) => (
              <CommandItem
                key={`${category}-${base}`}
                value={`${category}-${base}`}
                onSelect={() => {
                  setSelected({ base, category });
                  setCommandOpen(false);
                }}
                className="rounded-lg"
              >
                <Icon icon={`${PREFIX}:${base}${suffix}`} aria-hidden="true" className="mr-2 h-[18px] w-[18px] shrink-0" />
                <span className="flex-1 truncate text-[13px] font-medium">{base}</span>
                <span className="ml-2 max-w-[140px] shrink-0 truncate text-right text-[11px] text-muted-foreground">
                  {category}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
}
