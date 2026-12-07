"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export interface CodeTab {
  label: string;
  code: string;
}

interface Props {
  /** Single snippet. Ignored when `tabs` is given. */
  code?: string;
  lang?: string;
  filename?: string;
  /** Several variants of one snippet (e.g. pubspec.yaml / Terminal). */
  tabs?: CodeTab[];
  className?: string;
}

/**
 * Dark code panel from the redesign: optional tab row, a Copy button that is
 * always visible (not hover-only, so it works on touch), monospace body.
 * Stays dark in both themes, like the inspector panel.
 */
export function CodeBlock({ code, lang, filename, tabs, className }: Props) {
  const variants: CodeTab[] =
    tabs && tabs.length > 0 ? tabs : [{ label: filename ?? lang ?? "", code: code ?? "" }];
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const current = variants[Math.min(active, variants.length - 1)];
  const showTabs = variants.length > 1;
  const header = showTabs || Boolean(current.label);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Copy failed");
    }
  };

  const copyButton = (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : "Copy code"}
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-panel-border px-3 text-xs font-medium",
        "text-panel-foreground transition-colors hover:bg-panel-raised",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      )}
    >
      {copied && <Icon icon="solar:check-read-linear" width={14} height={14} />}
      {copied ? "Copied" : "Copy"}
    </button>
  );

  return (
    <div className={cn("overflow-hidden rounded-2xl bg-code text-code-foreground", className)}>
      {header ? (
        <div className="flex items-center justify-between gap-3 border-b border-panel-border px-3 py-2.5">
          <div className="flex min-w-0 items-center gap-1" role={showTabs ? "tablist" : undefined}>
            {showTabs ? (
              variants.map((t, i) => (
                <button
                  key={t.label}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                    i === active
                      ? "bg-panel-raised text-panel-foreground"
                      : "text-panel-muted hover:text-panel-foreground",
                  )}
                >
                  {t.label}
                </button>
              ))
            ) : (
              <span className="px-1 font-mono text-xs text-panel-muted">{current.label}</span>
            )}
          </div>
          {copyButton}
        </div>
      ) : null}
      <div className="relative">
        <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
          <code>{current.code}</code>
        </pre>
        {!header && <div className="absolute right-3 top-3">{copyButton}</div>}
      </div>
    </div>
  );
}
