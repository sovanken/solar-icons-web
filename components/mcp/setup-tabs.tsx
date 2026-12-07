"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { CopyButton } from "@/components/mcp/copy-button";

export interface SetupOption {
  id: string;
  label: string;
  /** One line above the block: where the snippet goes, or what to click. */
  note: React.ReactNode;
  /** The snippet to paste. Omitted for clients set up through their UI. */
  code?: string;
  /** Config file the snippet belongs in, shown above it. */
  filename?: string;
  /** Short commands wrap instead of scrolling, so the whole line is visible. */
  wrap?: boolean;
}

/**
 * "Set up in" pills, each switching the dark snippet below them. The pill
 * row scrolls sideways on narrow screens rather than wrapping.
 */
export function SetupTabs({ options }: { options: SetupOption[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const current = options[active];

  return (
    <div className="space-y-3">
      <div
        role="tablist"
        aria-label="Set up in"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0"
      >
        {options.map((o, i) => (
          <button
            key={o.id}
            id={`${base}-tab-${o.id}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${base}-panel`}
            onClick={() => setActive(i)}
            className={cn(
              "h-9 shrink-0 whitespace-nowrap rounded-lg border px-4 text-sm font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              i === active
                ? "border-surface-active bg-surface-active text-background"
                : "border-border bg-muted text-foreground hover:bg-card",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${current.id}`}
        className="space-y-3"
      >
        <p className="text-sm leading-relaxed text-muted-foreground">{current.note}</p>
        {current.code ? (
          <div className="overflow-hidden rounded-2xl border border-panel-border bg-code text-code-foreground">
            {current.filename ? (
              <div className="flex items-center justify-between gap-3 border-b border-panel-border py-2 pl-4 pr-3">
                <span className="truncate font-mono text-xs text-panel-muted">
                  {current.filename}
                </span>
                <CopyButton text={current.code} label="Copy config" />
              </div>
            ) : null}
            <div className="flex items-start gap-3 p-4">
              <pre
                className={cn(
                  "min-w-0 flex-1 font-mono text-[13px] leading-relaxed",
                  current.wrap ? "whitespace-pre-wrap break-all" : "overflow-x-auto",
                )}
              >
                <code>{current.code}</code>
              </pre>
              {current.filename ? null : (
                <CopyButton text={current.code} label="Copy command" />
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
