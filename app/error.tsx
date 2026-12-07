"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { TopNav } from "@/components/top-nav";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to your observability backend here if desired.
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopNav />
      <main className="grid flex-1 place-items-center px-6 py-20">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-3xl bg-destructive/10 text-destructive">
            <Icon icon="solar:danger-triangle-linear" width={40} height={40} aria-hidden />
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Something went wrong</h1>
          <p className="mt-3 break-words text-[15px] leading-relaxed text-muted-foreground">
            {error.message || "An unexpected error occurred."}
          </p>
          {error.digest && (
            <p className="mt-2 font-mono text-xs text-muted-foreground">
              digest: {error.digest}
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-brand-foreground transition-[filter] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Icon icon="solar:refresh-linear" width={16} height={16} aria-hidden />
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Go home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
