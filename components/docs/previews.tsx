"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";

const ICONIFY_API = "https://api.iconify.design";

/* Web renderings of what each Dart sample produces. They use the real Solar
   artwork (via Iconify) and theme tokens, so they follow light/dark mode.
   Recipe previews approximate Material widgets; they are not pixel copies. */

export function SolarGlyph({
  icon,
  size = 24,
  className,
}: {
  icon: string;
  size?: number;
  className?: string;
}) {
  return <Icon icon={`solar:${icon}`} width={size} height={size} aria-hidden className={className} />;
}

export function IconRow({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-center justify-center gap-4">{children}</div>;
}

/** Icons laid out at the sizes in the Sizing sample. */
export function SizeLadder() {
  const sizes = [16, 20, 24, 32, 48];
  return (
    <div className="flex items-end gap-3">
      {sizes.map((s) => (
        <div key={s} className="flex flex-col items-center gap-1.5">
          <SolarGlyph icon="home-2-linear" size={s} />
          <span className="font-mono text-[10px] text-muted-foreground">{s}</span>
        </div>
      ))}
    </div>
  );
}

/** Icon-only button, filled button with leading icon, outlined button. */
export function ButtonsPreview() {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-full hover:bg-accent" title="Delete">
        <SolarGlyph icon="trash-bin-trash-linear" />
      </span>
      <span className="inline-flex h-10 items-center gap-2 rounded-full bg-brand px-5 text-sm font-medium text-brand-foreground">
        <SolarGlyph icon="download-linear" size={18} />
        Download
      </span>
      <span className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium text-brand-text">
        <SolarGlyph icon="share-linear" size={18} />
        Share
      </span>
    </div>
  );
}

export function ListTilePreview() {
  return (
    <div className="flex w-full items-center gap-4 rounded-xl px-2 py-2">
      <SolarGlyph icon="folder-bold-duotone" className="shrink-0 text-amber-500" />
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium">Documents</div>
        <div className="text-xs text-muted-foreground">12 files</div>
      </div>
      <SolarGlyph icon="alt-arrow-right-linear" size={18} className="shrink-0 text-muted-foreground" />
    </div>
  );
}

export function DialogPreview() {
  return (
    <div className="flex w-full flex-col items-center gap-2 rounded-2xl bg-muted px-4 py-4 text-center">
      <SolarGlyph icon="danger-triangle-bold-duotone" size={36} className="text-orange-500" />
      <div className="text-sm font-semibold">Delete this item?</div>
      <div className="text-xs text-muted-foreground">This action cannot be undone.</div>
      <div className="mt-1 flex gap-2 text-xs font-medium">
        <span className="rounded-full px-3 py-1.5 text-brand-text">Cancel</span>
        <span className="rounded-full bg-brand px-3 py-1.5 text-brand-foreground">Delete</span>
      </div>
    </div>
  );
}

/** Material 3 NavigationBar: linear when idle, bold when selected. */
export function NavBarPreview() {
  const items = [
    { icon: "home-2", label: "Home", selected: true },
    { icon: "magnifier", label: "Search", selected: false },
    { icon: "user", label: "Profile", selected: false },
  ];
  return (
    <div className="flex w-full justify-around rounded-xl bg-muted px-2 pb-2 pt-3">
      {items.map((it) => (
        <div key={it.label} className="flex flex-col items-center gap-1">
          <span
            className={cn(
              "grid h-8 w-14 place-items-center rounded-full",
              it.selected && "bg-brand-soft text-brand-text",
            )}
          >
            <SolarGlyph icon={`${it.icon}-${it.selected ? "bold" : "linear"}`} />
          </span>
          <span className={cn("text-[11px]", it.selected ? "font-semibold" : "text-muted-foreground")}>
            {it.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function AppBarPreview() {
  return (
    <div className="flex h-14 w-full items-center gap-3 rounded-xl bg-muted px-3">
      <SolarGlyph icon="hamburger-menu-linear" />
      <span className="flex-1 text-base font-medium">Solar</span>
      <SolarGlyph icon="bell-linear" />
      <SolarGlyph icon="settings-linear" />
    </div>
  );
}

export function TabBarPreview() {
  const tabs = ["gallery", "video-library", "music-library-2"];
  return (
    <div className="flex w-full border-b border-border">
      {tabs.map((t, i) => (
        <div
          key={t}
          className={cn(
            "flex flex-1 justify-center border-b-2 py-3",
            i === 0 ? "border-brand text-brand-text" : "border-transparent text-muted-foreground",
          )}
        >
          <SolarGlyph icon={`${t}-linear`} />
        </div>
      ))}
    </div>
  );
}

export function TextFieldPreview() {
  return (
    <div className="flex h-12 w-full items-center gap-3 rounded-md border border-foreground/40 px-3 text-sm">
      <SolarGlyph icon="magnifier-linear" size={18} className="shrink-0 text-muted-foreground" />
      <span className="flex-1 truncate text-muted-foreground">Search...</span>
      <SolarGlyph icon="close-circle-linear" size={18} className="shrink-0 text-muted-foreground" />
    </div>
  );
}

/** Clickable version of the AnimatedSwitcher sample. */
export function LikeToggle() {
  const [liked, setLiked] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setLiked((v) => !v)}
      aria-pressed={liked}
      aria-label={liked ? "Unlike" : "Like"}
      className="flex flex-col items-center gap-2 rounded-xl p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="relative h-12 w-12">
        <SolarGlyph
          icon="heart-linear"
          size={48}
          className={cn("absolute inset-0 transition-opacity duration-200", liked && "opacity-0")}
        />
        <SolarGlyph
          icon="heart-bold"
          size={48}
          className={cn(
            "absolute inset-0 text-red-500 transition-opacity duration-200",
            !liked && "opacity-0",
          )}
        />
      </span>
      <span className="text-xs text-muted-foreground">Tap to toggle</span>
    </button>
  );
}

/** Two arrows: one in an LTR context, one mirrored by matchTextDirection. */
export function RtlPreview() {
  return (
    <div className="flex gap-6">
      {[
        { dir: "LTR", flip: false },
        { dir: "RTL", flip: true },
      ].map((d) => (
        <div key={d.dir} className="flex flex-col items-center gap-1.5">
          <SolarGlyph icon="alt-arrow-right-linear" size={32} className={cn(d.flip && "-scale-x-100")} />
          <span className="font-mono text-[11px] text-muted-foreground">{d.dir}</span>
        </div>
      ))}
    </div>
  );
}

/* Custom-effect previews. Colours mirror the Dart samples (Tailwind's
   palette has the same values: orange-500 = 0xFFF97316 and so on). */

export function GradientPreview() {
  // ShaderMask approximation: a gradient box masked by the icon shape.
  return (
    <span
      aria-hidden
      className="block h-14 w-14 bg-gradient-to-br from-orange-300 to-pink-500"
      style={{
        maskImage: `url(${ICONIFY_API}/solar/heart-bold-duotone.svg)`,
        WebkitMaskImage: `url(${ICONIFY_API}/solar/heart-bold-duotone.svg)`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
      }}
    />
  );
}

export function TilePreview() {
  return (
    <span className="grid h-[72px] w-[72px] place-items-center rounded-[22px] bg-gradient-to-br from-orange-500 to-orange-600 shadow-[0_14px_32px_-6px_color-mix(in_oklab,var(--color-orange-500)_50%,transparent)]">
      <SolarGlyph icon="rocket-bold-duotone" size={36} className="text-white" />
    </span>
  );
}

export function GlowPreview() {
  return (
    <SolarGlyph
      icon="star-bold-duotone"
      size={56}
      className="text-yellow-400 [filter:drop-shadow(0_6px_12px_color-mix(in_oklab,var(--color-yellow-400)_60%,transparent))]"
    />
  );
}

export function NeonPreview() {
  return (
    <span className="grid h-[88px] w-[88px] place-items-center rounded-xl bg-panel">
      <SolarGlyph
        icon="star-bold"
        size={48}
        className="text-white [filter:drop-shadow(0_0_3px_var(--color-cyan-400))_drop-shadow(0_0_8px_var(--color-cyan-400))_drop-shadow(0_0_16px_var(--color-cyan-400))]"
      />
    </span>
  );
}

export function GlassPreview() {
  return (
    <span className="relative grid h-[72px] w-[72px] place-items-center overflow-hidden rounded-[22px] bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-500">
      <span className="absolute inset-0 rounded-[22px] border border-white/30 bg-white/15 backdrop-blur-md" />
      <SolarGlyph icon="magic-wand-3-bold-duotone" size={36} className="relative text-white" />
    </span>
  );
}

export function OutlineGlowPreview() {
  return (
    <span className="relative grid h-[60px] w-[60px] place-items-center">
      <SolarGlyph icon="heart-bold" size={60} className="absolute inset-0 text-rose-400/25" />
      <SolarGlyph icon="heart-bold-duotone" size={48} className="relative text-rose-400" />
    </span>
  );
}

export function ShadowPreview() {
  return (
    <SolarGlyph
      icon="heart-bold"
      size={56}
      className="text-red-500 [filter:drop-shadow(0_2px_3px_rgb(0_0_0/0.25))]"
    />
  );
}
