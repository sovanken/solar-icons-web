"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Icon } from "@iconify/react";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { PUB_URL, REPO_URL } from "@/lib/site-stats";

const LINKS = [
  { href: "/", label: "Browse" },
  { href: "/docs", label: "Docs" },
  { href: "/mcp", label: "MCP" },
] as const;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/**
 * Site-wide header: logo, Browse / Docs / MCP, theme toggle, and the
 * "Get the package" call to action. Page-specific controls (search, style
 * chips, categories) live in each page's body, not here.
 */
export function TopNav({ className }: { className?: string }) {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setCommandOpen } = useStore();

  // The search palette lives on Browse (it needs the icon catalog). From
  // another page, go there and open it; the store survives the navigation.
  const openSearch = () => {
    if (pathname !== "/") router.push("/");
    setCommandOpen(true);
  };

  const searchButton = (extra?: string) => (
    <button
      type="button"
      onClick={openSearch}
      aria-label="Search icons (Ctrl+K)"
      title="Search icons (Ctrl+K)"
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        extra,
      )}
    >
      <Icon icon="solar:magnifier-linear" className="h-5 w-5" />
    </button>
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-30 shrink-0 border-b border-border bg-background",
        className,
      )}
    >
      <div className="page-container flex h-16 items-center justify-between gap-3 md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label="solar_iconkit home"
          className="justify-self-start rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandLogo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => {
            const active = isActive(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md py-1 text-[15px] transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "font-semibold text-foreground"
                    : "font-medium text-muted-foreground hover:text-foreground",
                )}
              >
                {l.label}
              </Link>
            );
          })}
          {searchButton("-ml-2")}
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          {searchButton("md:hidden")}
          <ThemeToggle />
          <a
            href={PUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "hidden h-10 items-center rounded-full bg-brand px-5 text-sm font-semibold text-brand-foreground sm:inline-flex",
              "transition-[filter] hover:brightness-110",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            )}
          >
            Get the package
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card md:hidden",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              )}
            >
              <Icon icon="solar:hamburger-menu-linear" className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>
                  <BrandLogo />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Main" className="flex flex-col gap-1 px-4">
                {LINKS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(pathname, l.href) ? "page" : undefined}
                    className={cn(
                      "rounded-xl px-3 py-2.5 text-[15px] font-medium",
                      isActive(pathname, l.href) ? "bg-accent" : "hover:bg-accent",
                    )}
                  >
                    {l.label}
                  </Link>
                ))}
                <a
                  href={PUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex h-11 items-center justify-center rounded-full bg-brand text-sm font-semibold text-brand-foreground"
                >
                  Get the package
                </a>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-border text-sm font-medium"
                >
                  GitHub
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
