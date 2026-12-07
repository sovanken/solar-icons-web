"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { DocsToc, useScrollSpy } from "@/components/docs-toc";
import { DOC_ANCHOR_IDS, DOC_GROUPS, SECTION_OF } from "@/components/docs/nav-data";

/// Three-column docs layout: grouped section nav (left), the page content,
/// and the "On this page" rail (right). Below `lg` the left nav collapses
/// into a sticky "Sections" disclosure and the rail is hidden.
export function DocsFrame({ children }: { children: React.ReactNode }) {
  const activeId = useScrollSpy(DOC_ANCHOR_IDS);
  const activeSection = SECTION_OF[activeId] ?? activeId;

  return (
    <>
      <MobileSections activeSection={activeSection} />
      <div className="page-container flex items-start gap-12 py-8">
        <aside className="sticky top-24 hidden max-h-[calc(100vh-7rem)] w-[220px] shrink-0 overflow-y-auto pb-6 lg:block">
          <SectionNav activeSection={activeSection} />
        </aside>
        <article className="min-w-0 max-w-[760px] flex-1">{children}</article>
        <aside className="sticky top-24 hidden max-h-[calc(100vh-7rem)] w-[200px] shrink-0 overflow-y-auto pb-6 xl:block">
          <DocsToc activeId={activeId} />
        </aside>
      </div>
    </>
  );
}

function SectionNav({
  activeSection,
  onNavigate,
}: {
  activeSection: string;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Docs sections" className="flex flex-col gap-0.5">
      {DOC_GROUPS.map((g, gi) => (
        <div key={g.label} className="flex flex-col gap-0.5">
          <p
            className={cn(
              "mb-2 ml-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground/80",
              gi === 0 ? "mt-0" : "mt-5",
            )}
          >
            {g.label}
          </p>
          {g.sections.map((s) => {
            const active = s.id === activeSection;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={onNavigate}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "relative flex min-h-9 items-center rounded-md py-1.5 pl-4 pr-2 text-sm transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  "before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-full before:transition-colors",
                  active
                    ? "font-semibold text-foreground before:bg-brand"
                    : "font-normal text-muted-foreground before:bg-transparent hover:text-foreground",
                )}
              >
                {s.label}
              </a>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

function MobileSections({ activeSection }: { activeSection: string }) {
  const [open, setOpen] = useState(false);
  const label =
    DOC_GROUPS.flatMap((g) => g.sections).find((s) => s.id === activeSection)?.label ??
    "Introduction";

  return (
    <div className="sticky top-[65px] z-20 border-b border-border bg-background lg:hidden">
      <div className="page-container">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="docs-mobile-sections"
          className="flex h-12 w-full items-center gap-2 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Icon icon="solar:list-linear" className="h-4 w-4 shrink-0 text-muted-foreground" />
          <span className="shrink-0 text-muted-foreground">Sections</span>
          <span className="text-muted-foreground">/</span>
          <span className="min-w-0 flex-1 truncate font-semibold">{label}</span>
          <Icon
            icon="solar:alt-arrow-down-linear"
            className={cn("h-4 w-4 shrink-0 transition-transform", open && "rotate-180")}
          />
        </button>
      </div>
      {open && (
        <div
          id="docs-mobile-sections"
          className="max-h-[70vh] overflow-y-auto border-t border-border px-2 pb-4 pt-3 sm:px-6"
        >
          <SectionNav activeSection={activeSection} onNavigate={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}
