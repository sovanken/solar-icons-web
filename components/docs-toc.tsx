"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { DOC_GROUPS, SECTION_OF } from "@/components/docs/nav-data";

/// Distance from the top of the viewport at which a heading counts as
/// "reached": below the sticky header (and the mobile section bar), a little
/// past where anchor links land (scroll-mt-32 = 128 px).
const SPY_OFFSET = 150;

/// Scroll-spy over the window: returns the id of the last anchor whose top
/// has crossed SPY_OFFSET. At the very bottom of the page the last anchor
/// wins, so short trailing sections can still become active.
export function useScrollSpy(ids: string[]): string {
  const [activeId, setActiveId] = useState(ids[0] ?? "");

  useEffect(() => {
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      let current = targets[0].id;
      for (const el of targets) {
        if (el.getBoundingClientRect().top - SPY_OFFSET <= 0) current = el.id;
        else break;
      }
      const doc = document.documentElement;
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 4) {
        current = targets[targets.length - 1].id;
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (raf === 0) raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf !== 0) cancelAnimationFrame(raf);
    };
  }, [ids]);

  return activeId;
}

/// Right-hand "On this page" rail. Lists the sections of the nav group the
/// reader is in; the active section also lists its sub-headings. The active
/// entry carries a brand-coloured marker on the guide line.
export function DocsToc({ activeId }: { activeId: string }) {
  const sectionId = SECTION_OF[activeId] ?? activeId;
  const group =
    DOC_GROUPS.find((g) => g.sections.some((s) => s.id === sectionId)) ?? DOC_GROUPS[0];

  return (
    <nav aria-label="On this page" className="flex flex-col gap-3">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
        On this page
      </p>
      <ul className="flex flex-col">
        {group.sections.map((s) => {
          const open = s.id === sectionId;
          return (
            <li key={s.id}>
              <TocLink id={s.id} label={s.label} active={activeId === s.id} />
              {open && s.subs && s.subs.length > 0 && (
                <ul className="flex flex-col">
                  {s.subs.map((sub) => (
                    <li key={sub.id}>
                      <TocLink id={sub.id} label={sub.label} active={activeId === sub.id} nested />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function TocLink({
  id,
  label,
  active,
  nested,
}: {
  id: string;
  label: string;
  active: boolean;
  nested?: boolean;
}) {
  return (
    <a
      href={`#${id}`}
      aria-current={active ? "location" : undefined}
      className={cn(
        "block border-l-2 py-1.5 text-[13px] leading-snug transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        nested ? "pl-6 text-[12.5px]" : "pl-3.5",
        active
          ? "border-brand font-semibold text-foreground"
          : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
      )}
    >
      {label}
    </a>
  );
}
