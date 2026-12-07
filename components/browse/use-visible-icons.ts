"use client";

import { useMemo } from "react";
import { useStore } from "@/lib/store";
import { type CollectionData } from "@/lib/iconify";
import { NEW_ICON_NAMES } from "@/lib/whats-new";
import { fuzzyFilter } from "@/lib/search";
import { useFavorites } from "@/lib/favorites";

export interface VisibleItem {
  base: string;
  category: string;
}

/// Every icon in the catalog, in category order.
export function useFlatIcons(collection: CollectionData | null): VisibleItem[] {
  return useMemo(() => {
    if (!collection) return [];
    return collection.order.flatMap((c) =>
      collection.categories[c].map((base) => ({ base, category: c })),
    );
  }, [collection]);
}

/// The icons the grid shows for the active category, favorites and search.
/// Shared by the grid, the result count and the inspector, which previews
/// the first result when nothing is selected.
export function useVisibleIcons(
  collection: CollectionData | null,
  flat: VisibleItem[],
): VisibleItem[] {
  const { activeCategory, filter } = useStore();
  const { favorites } = useFavorites();

  return useMemo<VisibleItem[]>(() => {
    if (!collection) return [];
    const { categories } = collection;
    let all: VisibleItem[];
    if (activeCategory === "__all__") {
      all = flat;
    } else if (activeCategory === "__new__" || activeCategory === "__favorites__") {
      // Locate each icon's real category. Names are checked against the
      // live catalog so a stale entry drops out rather than rendering a
      // broken tile; a favorite whose icon left upstream keeps "Starred".
      const catByBase = new Map(flat.map((i) => [i.base, i.category]));
      if (activeCategory === "__new__") {
        all = NEW_ICON_NAMES.filter((b) => catByBase.has(b)).map((base) => ({
          base,
          category: catByBase.get(base)!,
        }));
      } else {
        all = [...favorites].map((base) => ({
          base,
          category: catByBase.get(base) ?? "Starred",
        }));
      }
    } else {
      all = (categories[activeCategory] ?? []).map((b) => ({
        base: b,
        category: activeCategory,
      }));
    }
    return fuzzyFilter(all, filter);
  }, [collection, flat, activeCategory, filter, favorites]);
}
