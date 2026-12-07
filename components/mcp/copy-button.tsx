"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

/**
 * Copy button for the MCP page. `solid` is the navy call-to-action used in
 * the server URL field; `ghost` sits on the dark command panels.
 */
export function CopyButton({
  text,
  variant = "ghost",
  label = "Copy",
  className,
}: {
  text: string;
  variant?: "solid" | "ghost";
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Copy failed");
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-1.5 font-semibold transition-[filter,background-color]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        variant === "solid"
          ? "h-9 rounded-lg bg-brand px-4 text-sm font-medium text-brand-foreground hover:brightness-110"
          : "h-8 rounded-lg border border-panel-border px-3 text-xs text-panel-foreground hover:bg-panel-raised",
        className,
      )}
    >
      {copied && <Icon icon="solar:check-read-linear" width={14} height={14} aria-hidden />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
