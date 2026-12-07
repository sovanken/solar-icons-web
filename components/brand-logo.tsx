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
