"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Code } from "./primitives";
import {
  GlassPreview,
  GlowPreview,
  GradientPreview,
  NeonPreview,
  OutlineGlowPreview,
  TilePreview,
} from "./previews";

interface Effect {
  id: string;
  title: string;
  description: string;
  /** Accessible description of the preview. */
  label: string;
  preview: React.ReactNode;
  code: string;
}

const EFFECTS: Effect[] = [
  {
    id: "fx-gradient",
    title: "Gradient sheen",
    description: "Paint the icon with a gradient through ShaderMask. The gradient replaces the colour but keeps alpha, so the duotone accent survives.",
    label: "Rendered result: a bold-duotone heart filled with an orange-to-pink gradient",
    preview: <GradientPreview />,
    code: `ShaderMask(\n  shaderCallback: (bounds) => const LinearGradient(\n    begin: Alignment.topLeft,\n    end: Alignment.bottomRight,\n    colors: [Color(0xFFFDBA74), Color(0xFFEC4899)],\n  ).createShader(bounds),\n  blendMode: BlendMode.srcIn,\n  child: const SolarIcon(\n    SolarIcons.heart,\n    style: SolarIconStyle.boldDuotone,\n    size: 56,\n    color: Colors.white, // ShaderMask srcIn needs an opaque source\n  ),\n)`,
  },
  {
    id: "fx-tile",
    title: "App-icon tile",
    description: "A rounded, vivid tile with a glow in the same colour: the native app-icon look, good for feature cards.",
    label: "Rendered result: a white rocket on an orange rounded tile with a matching glow",
    preview: <TilePreview />,
    code: `Container(\n  width: 72,\n  height: 72,\n  decoration: BoxDecoration(\n    borderRadius: BorderRadius.circular(22),\n    gradient: const LinearGradient(\n      begin: Alignment.topLeft,\n      end: Alignment.bottomRight,\n      colors: [Color(0xFFF97316), Color(0xFFEA580C)],\n    ),\n    boxShadow: [\n      BoxShadow(\n        color: const Color(0xFFF97316).withValues(alpha: 0.5),\n        blurRadius: 32,\n        spreadRadius: 2,\n        offset: const Offset(0, 14),\n      ),\n    ],\n  ),\n  child: const Center(\n    child: SolarIcon(\n      SolarIcons.rocket,\n      style: SolarIconStyle.boldDuotone,\n      size: 36,\n      color: Colors.white,\n    ),\n  ),\n)`,
  },
  {
    id: "fx-glow",
    title: "Colored glow",
    description: "One soft shadow in the icon's own colour makes it feel lit from within. Pairs well with bold duotone.",
    label: "Rendered result: a yellow bold-duotone star with a soft yellow glow",
    preview: <GlowPreview />,
    code: `const SolarIcon(\n  SolarIcons.star,\n  style: SolarIconStyle.boldDuotone,\n  size: 56,\n  color: Color(0xFFFACC15),\n  shadows: [\n    Shadow(\n      color: Color(0x80FACC15),\n      blurRadius: 24,\n      offset: Offset(0, 6),\n    ),\n  ],\n)`,
  },
  {
    id: "fx-neon",
    title: "Neon",
    description: "Stacked shadows of growing blur make a neon halo. Best on a dark background.",
    label: "Rendered result: a white star with a cyan neon halo on a dark tile",
    preview: <NeonPreview />,
    code: `const SolarIcon(\n  SolarIcons.star,\n  style: SolarIconStyle.bold,\n  size: 56,\n  color: Colors.white,\n  shadows: [\n    Shadow(color: Color(0xFF22D3EE), blurRadius: 6),\n    Shadow(color: Color(0xFF22D3EE), blurRadius: 16),\n    Shadow(color: Color(0xFF22D3EE), blurRadius: 32),\n  ],\n)`,
  },
  {
    id: "fx-glass",
    title: "Frosted glass",
    description: "A translucent white icon on a blurred gradient with a hairline border, the frosted-glass look.",
    label: "Rendered result: a translucent white magic wand on a frosted indigo-to-pink tile",
    preview: <GlassPreview />,
    code: `import 'dart:ui' show ImageFilter;\n\nContainer(\n  width: 72,\n  height: 72,\n  decoration: BoxDecoration(\n    borderRadius: BorderRadius.circular(22),\n    gradient: const LinearGradient(\n      begin: Alignment.topLeft,\n      end: Alignment.bottomRight,\n      colors: [Color(0xFF6366F1), Color(0xFF8B5CF6), Color(0xFFEC4899)],\n    ),\n  ),\n  child: ClipRRect(\n    borderRadius: BorderRadius.circular(22),\n    child: BackdropFilter(\n      filter: ImageFilter.blur(sigmaX: 10, sigmaY: 10),\n      child: Container(\n        decoration: BoxDecoration(\n          color: Colors.white.withValues(alpha: 0.15),\n          border: Border.all(color: Colors.white.withValues(alpha: 0.3)),\n          borderRadius: BorderRadius.circular(22),\n        ),\n        child: const Center(\n          child: SolarIcon(\n            SolarIcons.magicWand3,\n            style: SolarIconStyle.boldDuotone,\n            size: 36,\n            color: Colors.white,\n          ),\n        ),\n      ),\n    ),\n  ),\n)`,
  },
  {
    id: "fx-outline-glow",
    title: "Outline glow",
    description: "A larger, faint bold icon behind a bold-duotone one fakes a soft outer stroke.",
    label: "Rendered result: a rose bold-duotone heart over a larger faint heart",
    preview: <OutlineGlowPreview />,
    code: `Stack(\n  alignment: Alignment.center,\n  children: [\n    // Faux outline: a larger, low-alpha bold icon behind.\n    SolarIcon(\n      SolarIcons.heart,\n      style: SolarIconStyle.bold,\n      size: 60,\n      color: const Color(0xFFFB7185).withValues(alpha: 0.25),\n    ),\n    const SolarIcon(\n      SolarIcons.heart,\n      style: SolarIconStyle.boldDuotone,\n      size: 48,\n      color: Color(0xFFFB7185),\n    ),\n  ],\n)`,
  },
];

/// Live previews first, code one click away: pick a card to show its
/// Flutter code underneath.
export function EffectGallery() {
  const [active, setActive] = useState(EFFECTS[0].id);
  const current = EFFECTS.find((e) => e.id === active) ?? EFFECTS[0];

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {EFFECTS.map((e) => {
          const selected = e.id === active;
          return (
            <button
              key={e.id}
              type="button"
              onClick={() => setActive(e.id)}
              aria-pressed={selected}
              aria-controls="effect-code"
              className={cn(
                "overflow-hidden rounded-[14px] border bg-card text-left transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                selected ? "border-brand ring-1 ring-brand" : "border-border hover:border-foreground/30",
              )}
            >
              <span role="img" aria-label={e.label} className="flex h-[120px] items-center justify-center bg-background">
                {e.preview}
              </span>
              <span className="flex flex-col gap-1 border-t border-border px-3.5 py-3">
                <strong className="text-sm font-semibold leading-tight">{e.title}</strong>
                <span className={cn("text-[13px] font-medium", selected ? "text-foreground" : "text-brand-text")}>
                  {selected ? "Showing code" : "View code"}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <div id="effect-code" className="flex flex-col gap-3" aria-live="polite">
        <p className="text-[15px] leading-relaxed text-foreground/90">
          <strong className="font-semibold">{current.title}.</strong> {current.description}
        </p>
        <Code key={current.id} filename={`${current.title} (Dart)`} code={current.code} />
      </div>
    </div>
  );
}
