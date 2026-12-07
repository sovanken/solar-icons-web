import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The solar_iconkit logo (sun mark + wordmark). Two raster variants, one per
 * theme, because the navy wordmark disappears on the dark background. Both
 * are 951x211 and drawn at most ~130px wide, so they stay sharp at 3x.
 */
export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex items-center", className)}>
      <Image
        src="/brand/logo-light.png"
        alt="solar_iconkit"
        width={951}
        height={211}
        priority
        className="h-7 w-auto dark:hidden"
      />
      <Image
        src="/brand/logo-dark.png"
        alt="solar_iconkit"
        width={951}
        height={211}
        priority
        className="hidden h-7 w-auto dark:block"
      />
    </span>
  );
}

/** The sun mark alone, as a vector that takes the current text colour. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
    >
      <rect
        x="7.87"
        y="7.87"
        width="8.26"
        height="8.26"
        rx="2.83"
        transform="rotate(45 12 12)"
        fill="currentColor"
      />
      <g stroke="currentColor" strokeWidth="3.04" strokeLinecap="round">
        <path d="M19.14 12L21.77 12" />
        <path d="M17.05 17.05L18.9 18.9" />
        <path d="M12 19.14L12 21.77" />
        <path d="M6.95 17.05L5.1 18.9" />
        <path d="M4.86 12L2.24 12" />
        <path d="M6.95 6.95L5.1 5.1" />
        <path d="M12 4.86L12 2.24" />
        <path d="M17.05 6.95L18.9 5.1" />
      </g>
    </svg>
  );
}
