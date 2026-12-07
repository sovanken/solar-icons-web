"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { Dialog } from "@base-ui/react/dialog";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { STYLES, STYLE_MAP, PREFIX } from "@/lib/libraries";
import { fetchIconSvg } from "@/lib/iconify";
import { useStore, type SelectedIcon } from "@/lib/store";
import { useFavorites } from "@/lib/favorites";
import { fuzzyFilter } from "@/lib/search";
import { meaningsOf } from "@/lib/icon-meanings";
import { cn } from "@/lib/utils";
import {
  PNG_SIZES,
  downloadBlob,
  downloadPngZip,
  downloadString,
  svgToJpgBlob,
  svgToPngBlob,
  svgToWebpBlob,
} from "@/lib/converters";
import { dartConstant, flutterSnippet } from "./flutter-code";
import { type VisibleItem } from "./use-visible-icons";

/* -------------------------------------------------------------------------- */
/* Data                                                                       */
/* -------------------------------------------------------------------------- */

/// Preview colours. These are values a developer pastes into Flutter code
/// (`Color(0xFF163494)`), not page styling, so they are literal hex. Navy is
/// the solar_iconkit brand colour and leads the row.
const SWATCHES = [
  { name: "Navy", hex: "#163494" },
  { name: "Light navy", hex: "#7B98F4" },
  { name: "Cream", hex: "#F3EEE4" },
  { name: "Coral", hex: "#F2735B" },
  { name: "Sky", hex: "#5BB3F2" },
] as const;

/// Flutter's default icon size.
const DEFAULT_SIZE = 24;
const SIZE_MIN = 16;
const SIZE_MAX = 96;
const RASTER_DEFAULT = 256;

type Tab = "flutter" | "name" | "svg";
const TABS: { id: Tab; label: string; copyLabel: string }[] = [
  { id: "flutter", label: "Flutter", copyLabel: "Copy Flutter code" },
  { id: "name", label: "Name", copyLabel: "Copy icon name" },
  { id: "svg", label: "SVG", copyLabel: "Copy SVG" },
];

/// True for colours too dark to read on the dark panel, which then previews
/// the icon on a light tile instead.
function isDark(hex: string): boolean {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.2;
}

/* -------------------------------------------------------------------------- */
/* State shared by the desktop panel and the mobile sheet                     */
/* -------------------------------------------------------------------------- */

function useInspector(target: SelectedIcon | null, items: VisibleItem[]) {
  const { viewStyle } = useStore();
  const { toggle, isFavorite } = useFavorites();

  // Per-icon style override. Inspecting a different icon, or changing the
  // page's style, snaps it back to the page style.
  const [variant, setVariant] = useState<string>(viewStyle);
  const resetKey = `${target?.base ?? ""}|${viewStyle}`;
  const [prevResetKey, setPrevResetKey] = useState(resetKey);
  if (resetKey !== prevResetKey) {
    setPrevResetKey(resetKey);
    setVariant(viewStyle);
  }

  // Defaults match Flutter's: 24px and the ambient IconTheme colour. Copied
  // code only names a size or colour once the user changes it, so the
  // default copy is the plain widget.
  const [size, setSize] = useState(DEFAULT_SIZE);
  const { resolvedTheme } = useTheme();
  /// null = no colour chosen: the preview uses the theme's text colour.
  const [color, setColor] = useState<string | null>(null);
  const darkTheme = resolvedTheme === "dark";
  const [withExtras, setWithExtras] = useState(true);
  const [tab, setTab] = useState<Tab>("flutter");
  const [rasterSize, setRasterSize] = useState<number>(RASTER_DEFAULT);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [justCopied, setJustCopied] = useState<string | null>(null);
  // The fetched SVG is stored with the name it belongs to, so "loading" is
  // derived by comparison rather than tracked as its own flag.
  const [loaded, setLoaded] = useState<{ name: string; svg: string } | null>(null);

  const activeStyle = STYLE_MAP[variant] ?? STYLES[0];
  const base = target?.base ?? "";
  // A selection from the URL or the Starred view may not carry its real
  // category; the catalog knows it.
  const category = useMemo(() => {
    if (!target) return "";
    if (target.category !== "__all__" && target.category !== "Starred") return target.category;
    return items.find((i) => i.base === target.base)?.category ?? target.category;
  }, [target, items]);
  const iconName = target ? `${PREFIX}:${base}${activeStyle.suffix}` : "";
  const fileBase = target ? `${base}${activeStyle.suffix}` : "icon";

  useEffect(() => {
    if (!iconName) return;
    let cancelled = false;
    fetchIconSvg(iconName)
      .then((svg) => !cancelled && setLoaded({ name: iconName, svg }))
      .catch(() => !cancelled && setLoaded({ name: iconName, svg: "" }));
    return () => {
      cancelled = true;
    };
  }, [iconName]);

  const svgSource = loaded?.name === iconName ? loaded.svg : "";
  const loadFailed = loaded?.name === iconName && loaded.svg === "";
  const ready = svgSource !== "";

  /// Searches that actually land on this icon. Meanings come from
  /// lib/icon-meanings; each is kept only if the grid's own search returns
  /// the icon for it, so the line never promises a search that fails.
  const foundBy = useMemo(() => {
    if (!base || items.length === 0) return [];
    const ownWords = new Set(base.split("-"));
    return meaningsOf(base)
      .filter((m) => !ownWords.has(m))
      .filter((m) => fuzzyFilter(items, m).some((i) => i.base === base))
      .slice(0, 6);
  }, [base, items]);

  const flutterFull = target
    ? flutterSnippet(
        base,
        variant,
        withExtras
          ? { size: size !== DEFAULT_SIZE ? size : undefined, colorHex: color ?? undefined }
          : {},
      )
    : "";
  const flutterShort = target ? flutterSnippet(base, variant) : "";
  const tabText: Record<Tab, string> = {
    flutter: flutterFull,
    name: iconName,
    svg: svgSource,
  };

  const copy = async (text: string, what: string, key: string) => {
    if (!text) {
      toast.error("SVG source not loaded yet");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`Copied ${what}`);
      setJustCopied(key);
      setTimeout(() => setJustCopied((cur) => (cur === key ? null : cur)), 1400);
    } catch {
      toast.error("Clipboard write failed");
    }
  };

  const withBusy = async (label: string, fn: () => Promise<void>) => {
    setDownloading(label);
    try {
      await fn();
    } catch (err) {
      toast.error(`Download failed: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setDownloading(null);
    }
  };

  const download = {
    svg: () =>
      withBusy("svg", async () => {
        downloadString(svgSource, `${fileBase}.svg`, "image/svg+xml");
        toast.success("Downloaded SVG");
      }),
    png: () =>
      withBusy("png", async () => {
        downloadBlob(await svgToPngBlob(svgSource, rasterSize), `${fileBase}-${rasterSize}.png`);
        toast.success(`Downloaded PNG ${rasterSize}px`);
      }),
    jpg: () =>
      withBusy("jpg", async () => {
        downloadBlob(await svgToJpgBlob(svgSource, rasterSize), `${fileBase}-${rasterSize}.jpg`);
        toast.success(`Downloaded JPG ${rasterSize}px`);
      }),
    webp: () =>
      withBusy("webp", async () => {
        downloadBlob(await svgToWebpBlob(svgSource, rasterSize), `${fileBase}-${rasterSize}.webp`);
        toast.success(`Downloaded WebP ${rasterSize}px`);
      }),
    zip: () =>
      withBusy("zip", async () => {
        await downloadPngZip(svgSource, fileBase);
        toast.success("Downloaded ZIP with SVG + all PNG sizes");
      }),
  };

  return {
    target,
    base,
    category,
    variant,
    setVariant,
    activeStyle,
    iconName,
    size,
    setSize,
    color,
    darkTheme,
    setColor,
    withExtras,
    setWithExtras,
    tab,
    setTab,
    tabText,
    flutterShort,
    rasterSize,
    setRasterSize,
    downloading,
    justCopied,
    svgSource,
    loadFailed,
    ready,
    foundBy,
    favorite: target ? isFavorite(base) : false,
    toggleFavorite: () => target && toggle(base),
    copy,
    download,
  };
}

type InspectorState = ReturnType<typeof useInspector>;

/* -------------------------------------------------------------------------- */
/* Tablet and desktop: dialog                                                 */
/* -------------------------------------------------------------------------- */

interface DialogProps {
  selected: SelectedIcon | null;
  onClose: () => void;
  /// The whole catalog, for "Also found by".
  items: VisibleItem[];
  /// The icons the grid shows, in order, for previous / next.
  visible: VisibleItem[];
  onNavigate: (item: VisibleItem) => void;
}

/**
 * Everything about one icon in a single screen: preview, style, size and
 * colour on the left; name, code and downloads on the right. Sized to fit
 * without scrolling. Left / right arrow keys (or the header arrows) step
 * through the icons the grid shows.
 */
export function InspectorDialog({ selected, onClose, items, visible, onNavigate }: DialogProps) {
  const s = useInspector(selected, items);
  const index = selected ? visible.findIndex((v) => v.base === selected.base) : -1;
  const prev = index > 0 ? visible[index - 1] : null;
  const next = index >= 0 && index < visible.length - 1 ? visible[index + 1] : null;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const t = e.target as HTMLElement;
    if (t.closest("input, select, textarea, [role='tab']")) return;
    if (e.key === "ArrowLeft" && prev) {
      e.preventDefault();
      onNavigate(prev);
    } else if (e.key === "ArrowRight" && next) {
      e.preventDefault();
      onNavigate(next);
    }
  };

  const navButton =
    "grid h-9 w-9 place-items-center rounded-full text-panel-muted transition-colors hover:bg-panel-raised hover:text-panel-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-30";

  return (
    <Dialog.Root open={!!selected} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop
          className={cn(
            "fixed inset-0 z-50 bg-black/30 backdrop-blur-md",
            "motion-safe:transition-opacity motion-safe:duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0",
          )}
        />
        <Dialog.Popup
          aria-label={selected ? `${selected.base} icon details` : "Icon details"}
          onKeyDown={onKeyDown}
          className={cn(
            "fixed top-1/2 left-1/2 z-50 max-h-[92vh] w-[min(920px,calc(100vw-3rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto",
            "rounded-3xl border border-white/10 bg-panel p-6 text-panel-foreground shadow-2xl outline-none ring-1 ring-black/5",
            "motion-safe:transition-[opacity,transform] motion-safe:duration-150",
            "data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0",
          )}
        >
          {selected && (
            <div className="grid grid-cols-[300px_minmax(0,1fr)] gap-7">
              <div className="flex flex-col gap-4">
                <PreviewTile s={s} className="aspect-square" iconSize={s.size} keyline />
                <StyleVariants s={s} />
                <SizeAndColor s={s} />
              </div>

              <div className="flex min-w-0 flex-col gap-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-col gap-1">
                    <Dialog.Title className="truncate text-2xl leading-tight font-semibold" title={s.base}>
                      {s.base}
                    </Dialog.Title>
                    <div className="flex">
                      <ConstantButton s={s} />
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-0.5">
                    <FavoriteButton s={s} />
                    <div aria-hidden="true" className="mx-1.5 h-5 w-px bg-panel-border" />
                    <button
                      type="button"
                      onClick={() => prev && onNavigate(prev)}
                      disabled={!prev}
                      aria-label={prev ? `Previous icon: ${prev.base}` : "Previous icon"}
                      title="Previous (←)"
                      className={navButton}
                    >
                      <Icon icon="solar:alt-arrow-left-linear" aria-hidden="true" className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => next && onNavigate(next)}
                      disabled={!next}
                      aria-label={next ? `Next icon: ${next.base}` : "Next icon"}
                      title="Next (→)"
                      className={navButton}
                    >
                      <Icon icon="solar:alt-arrow-right-linear" aria-hidden="true" className="h-5 w-5" />
                    </button>
                    <Dialog.Close aria-label="Close" title="Close (Esc)" className={cn(navButton, "ml-1")}>
                      <Icon icon="solar:close-circle-linear" aria-hidden="true" className="h-5 w-5" />
                    </Dialog.Close>
                  </div>
                </div>
                <p
                  className="-mt-2 h-5 truncate text-[13px] leading-5 text-panel-muted"
                  title={s.foundBy.length ? s.foundBy.join(", ") : undefined}
                >
                  {s.foundBy.length > 0 ? `Also found by: ${s.foundBy.join(", ")}` : `${s.category} icon`}
                </p>
                <CodeTabs s={s} />
                <Downloads s={s} />
              </div>
            </div>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/* -------------------------------------------------------------------------- */
/* Mobile: dark bottom sheet                                                  */
/* -------------------------------------------------------------------------- */

interface SheetProps {
  selected: SelectedIcon | null;
  onClose: () => void;
  items: VisibleItem[];
}

export function InspectorSheet({ selected, onClose, items }: SheetProps) {
  const s = useInspector(selected, items);
  const [more, setMore] = useState(false);
  const [dragY, setDragY] = useState(0);
  const dragStart = useRef<number | null>(null);

  // Collapse "More options" each time a new icon opens.
  const [prevBase, setPrevBase] = useState(selected?.base);
  if (selected?.base !== prevBase) {
    setPrevBase(selected?.base);
    setMore(false);
  }

  const endDrag = () => {
    if (dragStart.current === null) return;
    dragStart.current = null;
    if (dragY > 90) onClose();
    setDragY(0);
  };

  return (
    <Dialog.Root open={!!selected} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop
          className={cn(
            "fixed inset-0 z-50 bg-panel/35",
            "motion-safe:transition-opacity motion-safe:duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0",
          )}
        />
        <Dialog.Popup
          aria-label={selected ? `${selected.base} icon details` : "Icon details"}
          style={dragY ? { transform: `translateY(${dragY}px)`, transition: "none" } : undefined}
          className={cn(
            "fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[88dvh] max-w-xl flex-col rounded-t-3xl bg-panel text-panel-foreground shadow-2xl outline-none",
            "motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out",
            "data-ending-style:translate-y-full data-starting-style:translate-y-full",
          )}
        >
          {/* Drag handle: pull down to dismiss. Tapping the backdrop or
              pressing Esc also closes the sheet. */}
          <div
            aria-hidden="true"
            className="flex shrink-0 cursor-grab touch-none justify-center pt-3 pb-1"
            onPointerDown={(e) => {
              dragStart.current = e.clientY;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (dragStart.current === null) return;
              setDragY(Math.max(0, e.clientY - dragStart.current));
            }}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <span className="h-1 w-10 rounded-full bg-panel-border" />
          </div>

          {selected && (
            <div className="flex flex-col gap-4 overflow-y-auto px-5 pt-2 pb-6 [&>*]:shrink-0">
              <div className="flex items-center gap-4">
                <PreviewTile s={s} className="h-[72px] w-[72px] shrink-0 rounded-2xl" iconSize={40} />
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <Dialog.Title className="truncate font-heading text-[22px] leading-none font-semibold">
                    {s.base}
                  </Dialog.Title>
                  <Dialog.Description render={<span />} className="truncate font-mono text-xs text-panel-muted">
                    {dartConstant(s.base)}
                  </Dialog.Description>
                </div>
                <FavoriteButton s={s} />
              </div>

              {/* Collapsed: the mock's quick actions. Expanded: the full
                  inspector below takes over copying and downloads. */}
              {!more && (
                <>
                <pre className="overflow-x-auto rounded-xl bg-code px-4 py-3.5 font-mono text-[13px] leading-[1.6] text-code-foreground">
                  {s.flutterShort}
                </pre>

                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => s.copy(s.flutterShort, "Flutter code", "short")}
                    className={primaryButton("h-[52px] flex-1 rounded-[14px]")}
                  >
                    <CopyLabel copied={s.justCopied === "short"} label="Copy Flutter code" />
                  </button>
                  <button
                    type="button"
                    onClick={s.download.svg}
                    disabled={!s.ready || s.downloading === "svg"}
                    aria-label="Download SVG"
                    className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-[14px] border border-panel-border transition-colors hover:border-panel-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                  >
                    <Icon icon="solar:download-minimalistic-linear" aria-hidden="true" className="h-[22px] w-[22px]" />
                  </button>
                </div>

                </>
              )}

              <button
                type="button"
                onClick={() => setMore((v) => !v)}
                aria-expanded={more}
                className="flex h-10 items-center justify-center gap-1.5 rounded-xl text-[13px] font-medium text-panel-muted transition-colors hover:text-panel-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {more ? "Fewer options" : "Styles, size, colour and downloads"}
                <Icon
                  icon="solar:alt-arrow-down-linear"
                  aria-hidden="true"
                  className={cn("h-4 w-4 motion-safe:transition-transform", more && "rotate-180")}
                />
              </button>

              {more && (
                <div className="flex flex-col gap-5">
                  {s.foundBy.length > 0 && (
                    <p className="text-[13px] text-panel-muted">Also found by: {s.foundBy.join(", ")}</p>
                  )}
                  <StyleVariants s={s} />
                  <SizeAndColor s={s} />
                  <CodeTabs s={s} />
                  <Downloads s={s} />
                  <InContext iconName={s.iconName} />
                </div>
              )}
            </div>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/* -------------------------------------------------------------------------- */
/* Sections                                                                   */
/* -------------------------------------------------------------------------- */

function primaryButton(extra: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 bg-brand text-[15px] font-semibold text-brand-foreground",
    "transition-[filter] hover:brightness-110 disabled:opacity-50",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-panel-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-panel",
    extra,
  );
}

function CopyLabel({ copied, label }: { copied: boolean; label: string }) {
  return copied ? (
    <>
      <Icon icon="solar:check-read-linear" aria-hidden="true" className="h-5 w-5" />
      Copied
    </>
  ) : (
    <>{label}</>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs leading-none font-semibold tracking-[0.08em] text-panel-muted uppercase">{children}</p>
  );
}

/// Icon keylines on a 24-unit grid, as in Solar's own design template: the
/// square frame, grid lines, diagonals, the circle and the inner square. Drawn
/// in the tile's text colour at low opacity.
function Keyline() {
  const lines = [2, 6, 10, 14, 18, 22];
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="pointer-events-none absolute inset-[6%] h-[88%] w-[88%] opacity-[0.14]"
      fill="none"
      stroke="currentColor"
      strokeWidth={0.06}
    >
      <rect x="0.5" y="0.5" width="23" height="23" rx="5" />
      {lines.map((v) => (
        <g key={v}>
          <line x1={v} y1="0.5" x2={v} y2="23.5" />
          <line x1="0.5" y1={v} x2="23.5" y2={v} />
        </g>
      ))}
      <line x1="0.5" y1="0.5" x2="23.5" y2="23.5" />
      <line x1="23.5" y1="0.5" x2="0.5" y2="23.5" />
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="5" />
      <rect x="4" y="4" width="16" height="16" rx="2" />
    </svg>
  );
}

function PreviewTile({
  s,
  className,
  iconSize,
  keyline,
}: {
  s: InspectorState;
  className?: string;
  iconSize: number;
  keyline?: boolean;
}) {
  // No colour chosen: the tile follows the theme and the icon takes its
  // text colour. A chosen colour gets whichever tile it contrasts with.
  const light = s.color ? isDark(s.color) : !s.darkTheme;
  return (
    <div
      className={cn(
        "relative grid place-items-center overflow-hidden rounded-[14px] transition-colors",
        light ? "bg-panel-foreground text-panel" : "bg-panel-raised text-panel-foreground",
        className,
      )}
    >
      {keyline && <Keyline />}
      <Icon
        icon={s.iconName}
        role="img"
        aria-label={`${s.base} icon, ${s.activeStyle.label} style`}
        className={keyline ? "absolute inset-[6%] h-[88%] w-[88%]" : "relative"}
        style={{
          ...(s.color ? { color: s.color } : {}),
          ...(keyline ? {} : { width: iconSize, height: iconSize }),
        }}
      />
    </div>
  );
}

function FavoriteButton({ s, onLight }: { s: InspectorState; onLight?: boolean }) {
  return (
    <button
      type="button"
      onClick={s.toggleFavorite}
      aria-pressed={s.favorite}
      aria-label={s.favorite ? "Remove from starred" : "Add to starred"}
      title={s.favorite ? "Starred" : "Star this icon"}
      className={cn(
        "grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        onLight
          ? "text-panel hover:bg-panel/10"
          : s.favorite
            ? "bg-panel-border text-panel-foreground"
            : "text-panel-muted hover:bg-panel-border hover:text-panel-foreground",
      )}
    >
      <Icon icon={s.favorite ? "solar:star-bold" : "solar:star-linear"} aria-hidden="true" className="h-5 w-5" />
    </button>
  );
}

function ConstantButton({ s }: { s: InspectorState }) {
  const constant = dartConstant(s.base);
  return (
    <button
      type="button"
      onClick={() => s.copy(constant, constant, "constant")}
      title={`Copy ${constant}`}
      className="max-w-full min-w-0 truncate rounded font-mono text-xs text-panel-muted transition-colors hover:text-panel-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {s.justCopied === "constant" ? "Copied" : constant}
    </button>
  );
}

function StyleVariants({ s }: { s: InspectorState }) {
  return (
    <div role="group" aria-label="Preview style" className="grid grid-cols-6 gap-1.5">
      {STYLES.map((style) => {
        const active = s.variant === style.id;
        return (
          <button
            key={style.id}
            type="button"
            onClick={() => s.setVariant(style.id)}
            aria-pressed={active}
            aria-label={`${style.label} style`}
            title={style.label}
            className={cn(
              "grid h-10 place-items-center rounded-[10px] border transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active
                ? "border-panel-foreground bg-panel-raised text-panel-foreground"
                : "border-panel-border text-panel-muted hover:text-panel-foreground",
            )}
          >
            <Icon icon={`${PREFIX}:${s.base}${style.suffix}`} aria-hidden="true" className="h-5 w-5" />
          </button>
        );
      })}
    </div>
  );
}

function SizeAndColor({ s }: { s: InspectorState }) {
  return (
    <div className="flex flex-col gap-2.5">
      <SectionLabel>Size in code · {s.size} px</SectionLabel>
      <input
        type="range"
        min={SIZE_MIN}
        max={SIZE_MAX}
        value={s.size}
        onChange={(e) => s.setSize(Number(e.target.value))}
        aria-label="Preview size"
        aria-valuetext={`${s.size} pixels`}
        className="w-full accent-brand focus-visible:outline-none"
      />
      <div role="group" aria-label="Preview colour" className="flex gap-2">
        <button
          type="button"
          onClick={() => s.setColor(null)}
          aria-pressed={s.color === null}
          aria-label="Default colour (follows the theme; no colour in code)"
          title="Default: follows IconTheme, no colour in the code"
          style={{ backgroundImage: "linear-gradient(135deg, #F3EEE4 50%, #1B1A17 50%)" }}
          className={cn(
            "h-10 w-10 rounded-full border-2 transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-panel",
            s.color === null ? "border-panel-foreground" : "border-panel-border",
          )}
        />
        {SWATCHES.map((sw) => {
          const active = s.color === sw.hex;
          return (
            <button
              key={sw.hex}
              type="button"
              onClick={() => s.setColor(sw.hex)}
              aria-pressed={active}
              aria-label={sw.name}
              title={`${sw.name} ${sw.hex}`}
              style={{ backgroundColor: sw.hex }}
              className={cn(
                "h-10 w-10 rounded-full border-2 transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-panel",
                active ? "border-panel-foreground" : "border-panel-border",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}

function CodeTabs({ s }: { s: InspectorState }) {
  const current = TABS.find((t) => t.id === s.tab) ?? TABS[0];
  const text = s.tabText[s.tab];
  const svgPlaceholder = s.loadFailed
    ? "Couldn't load this icon's SVG from Iconify. Pick it again to retry."
    : "Loading…";

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex h-8 items-center justify-between gap-2">
        <div role="tablist" aria-label="Copy format" className="flex gap-1.5">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`inspector-tab-${t.id}`}
              aria-selected={s.tab === t.id}
              onClick={() => s.setTab(t.id)}
              className={cn(
                "h-8 rounded-lg px-3 text-xs font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                s.tab === t.id
                  ? "bg-panel-border text-panel-foreground"
                  : "text-panel-muted hover:text-panel-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        {s.tab === "svg" && s.ready && (
          <span className="text-[11px] text-panel-muted">{s.svgSource.length.toLocaleString("en-US")} characters</span>
        )}
        {s.tab === "flutter" && (
          <label className="flex cursor-pointer items-center gap-1.5 text-xs text-panel-muted">
            <input
              type="checkbox"
              checked={s.withExtras}
              onChange={(e) => s.setWithExtras(e.target.checked)}
              className="accent-brand"
            />
            Size &amp; colour
          </label>
        )}
      </div>
      <pre
        role="tabpanel"
        aria-labelledby={`inspector-tab-${s.tab}`}
        className={cn(
          "h-[168px] overflow-auto rounded-xl bg-code p-4 font-mono text-[13px] leading-[1.6] text-code-foreground",
          s.tab === "svg" && "text-[11px] break-all whitespace-pre-wrap",
          s.tab === "name" && "break-all whitespace-pre-wrap",
        )}
      >
        {text || svgPlaceholder}
      </pre>
      <button
        type="button"
        disabled={s.tab === "svg" && !s.ready}
        onClick={() => s.copy(text, current.label === "Flutter" ? "Flutter code" : current.label === "Name" ? "icon name" : "SVG", s.tab)}
        className={primaryButton("h-12 rounded-xl")}
      >
        <CopyLabel copied={s.justCopied === s.tab} label={current.copyLabel} />
      </button>
    </div>
  );
}

function Downloads({ s }: { s: InspectorState }) {
  const formats = [
    { id: "svg", label: "SVG", run: s.download.svg },
    { id: "png", label: "PNG", run: s.download.png },
    { id: "jpg", label: "JPG", run: s.download.jpg },
    { id: "webp", label: "WebP", run: s.download.webp },
  ] as const;
  const button =
    "inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] border border-panel-border text-[13px] font-medium transition-colors hover:border-panel-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="flex flex-col gap-2.5">
      <SectionLabel>Download</SectionLabel>
      <div className="flex gap-2">
        {formats.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={f.run}
            disabled={!s.ready || s.downloading !== null}
            aria-label={f.id === "svg" ? "Download SVG" : `Download ${f.label} at ${s.rasterSize} pixels`}
            className={cn(button, "flex-1")}
          >
            {s.downloading === f.id && (
              <Icon icon="solar:refresh-linear" aria-hidden="true" className="h-3.5 w-3.5 motion-safe:animate-spin" />
            )}
            {f.label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <label className="flex flex-1 items-center gap-2 text-xs text-panel-muted">
          Raster size
          <select
            value={s.rasterSize}
            onChange={(e) => s.setRasterSize(Number(e.target.value))}
            className="h-9 flex-1 rounded-lg border border-panel-border bg-panel-raised px-2 text-[13px] text-panel-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {PNG_SIZES.map((px) => (
              <option key={px} value={px}>
                {px} px
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={s.download.zip}
          disabled={!s.ready || s.downloading !== null}
          title="SVG plus every PNG size in one archive"
          className={cn(button, "h-9 px-3 text-xs")}
        >
          {s.downloading === "zip" && (
            <Icon icon="solar:refresh-linear" aria-hidden="true" className="h-3.5 w-3.5 motion-safe:animate-spin" />
          )}
          All sizes .zip
        </button>
      </div>
    </div>
  );
}

/// The icon at UI sizes, in a menu row, a button and a toolbar, to judge it
/// at the size it will ship rather than blown up in the preview.
function InContext({ iconName }: { iconName: string }) {
  return (
    <div className="flex flex-col gap-2.5">
      <SectionLabel>In context</SectionLabel>
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex h-9 items-center gap-2 rounded-lg bg-panel-raised px-3 text-[13px]">
          <Icon icon={iconName} aria-hidden="true" className="h-[18px] w-[18px]" />
          Edit
        </span>
        <span className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-panel-foreground px-3 text-[13px] font-semibold text-panel">
          <Icon icon={iconName} aria-hidden="true" className="h-4 w-4" />
          Continue
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-lg border border-panel-border">
          <Icon icon={iconName} aria-hidden="true" className="h-5 w-5" />
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-brand-foreground">
          <Icon icon={iconName} aria-hidden="true" className="h-[18px] w-[18px]" />
        </span>
      </div>
    </div>
  );
}
