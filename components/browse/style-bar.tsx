"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { StyleChips } from "./style-chips";

/**
 * The style chips in a bar that pins under the header while the grid
 * scrolls, so the style can be switched from anywhere in the list. A hairline
 * appears only once the bar is actually stuck.
 */
export function StyleBar() {
  const sentinel = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    // The sentinel sits just above the bar; once it scrolls under the
    // 64px header, the bar is pinned.
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting), {
      rootMargin: "-64px 0px 0px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinel} aria-hidden="true" className="h-px" />
      <div
        className={cn(
          "sticky top-16 z-20 border-b bg-background/90 backdrop-blur-xl transition-colors",
          stuck ? "border-border" : "border-transparent",
        )}
      >
        <div className="page-container py-3">
          <StyleChips />
        </div>
      </div>
    </>
  );
}
