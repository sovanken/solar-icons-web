"use client";

import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { fetchCollection, type CollectionData } from "@/lib/iconify";
import { useStore } from "@/lib/store";
import { TopNav } from "@/components/top-nav";
import { Sidebar } from "@/components/sidebar";
import { IconGrid } from "@/components/icon-grid";
import { CommandMenu } from "@/components/command-menu";
import { SkeletonGrid, SidebarSkeleton } from "@/components/skeleton-grid";
import { UrlSync } from "@/components/url-sync";
import { StyleBar } from "@/components/browse/style-bar";
import { InspectorDialog, InspectorSheet } from "@/components/browse/inspector";
import { useFlatIcons, useVisibleIcons } from "@/components/browse/use-visible-icons";
import { DIALOG_QUERY, useMediaQuery } from "@/components/browse/use-media-query";

export function AppShell() {
  const [collection, setCollection] = useState<CollectionData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { selected, setSelected } = useStore();
  const wide = useMediaQuery(DIALOG_QUERY);

  useEffect(() => {
    let cancelled = false;
    fetchCollection()
      .then((data) => !cancelled && setCollection(data))
      .catch((err: Error) => !cancelled && setError(err.message));
    return () => {
      cancelled = true;
    };
  }, []);

  const flat = useFlatIcons(collection);
  const visible = useVisibleIcons(collection, flat);

  return (
    <div className="flex min-h-screen flex-col">
      <UrlSync />
      <TopNav />
      <h1 className="sr-only">Solar icons for Flutter: search by name or meaning</h1>
      {/* Two columns, as in the reference: the category list on the left,
          divided by a full-height line from the toolbar and the grid. */}
      <div className="page-container flex flex-1 items-stretch">
        {collection ? (
          <Sidebar categories={collection.categories} order={collection.order} total={collection.total} />
        ) : (
          <SidebarSkeleton />
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <StyleBar />
          <main className="flex flex-1 flex-col pt-3 pb-14 md:pt-0">
            {error ? (
          <div className="grid flex-1 place-items-center rounded-2xl border border-dashed border-border py-24">
            <div className="max-w-md px-6 text-center">
              <Icon
                icon="solar:danger-triangle-linear"
                aria-hidden="true"
                className="mx-auto mb-3 h-10 w-10 text-destructive"
              />
              <p className="text-sm font-semibold">Couldn&apos;t load the Solar collection</p>
              <p className="mt-1 text-[13px] text-muted-foreground">{error}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 h-9 rounded-full border border-border bg-card px-4 text-[13px] font-medium hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Try again
              </button>
            </div>
          </div>
            ) : collection ? (
              <IconGrid collection={collection} visible={visible} inspected={selected?.base ?? null} />
            ) : (
              <SkeletonGrid />
            )}
          </main>
        </div>
      </div>

      {collection && <CommandMenu categories={collection.categories} order={collection.order} />}
      {wide ? (
        <InspectorDialog
          selected={selected}
          onClose={() => setSelected(null)}
          items={flat}
          visible={visible}
          onNavigate={(item) => setSelected({ base: item.base, category: item.category })}
        />
      ) : (
        <InspectorSheet selected={selected} onClose={() => setSelected(null)} items={flat} />
      )}
    </div>
  );
}
