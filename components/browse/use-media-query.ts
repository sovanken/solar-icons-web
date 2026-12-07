"use client";

import { useCallback, useSyncExternalStore } from "react";

/// True when the media query matches. Renders `false` on the server and
/// during hydration, then the real value, without a mount effect.
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/// The breakpoint at which the inspector sits beside the grid instead of
/// opening as a bottom sheet. Matches Tailwind's `lg`.
/// Icon details open as a centred dialog from here up, a bottom sheet below.
export const DIALOG_QUERY = "(min-width: 768px)";
