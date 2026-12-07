import Link from "next/link";
import { Icon } from "@iconify/react";
import { TopNav } from "@/components/top-nav";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopNav />
      <main className="grid flex-1 place-items-center px-6 py-20">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-3xl bg-brand-soft text-brand-text">
            <Icon icon="solar:magnifier-bug-linear" width={40} height={40} aria-hidden />
          </div>
          <p className="text-sm font-semibold text-brand-text">404</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">Page not found</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist. It may have moved,
            or the link is out of date.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <Link
              href="/"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-brand-foreground transition-[filter] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Browse icons
            </Link>
            <Link
              href="/docs"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Read the docs
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
