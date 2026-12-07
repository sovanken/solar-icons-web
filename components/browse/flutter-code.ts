import { STYLE_ID_TO_DART_ENUM, toDartIdentifier } from "@/lib/converters";

/// `SolarIcons.heart` — the Dart constant for an icon base name.
export function dartConstant(base: string): string {
  return `SolarIcons.${toDartIdentifier(base)}`;
}

/// The SolarIcon widget for an icon, one argument per line. Size and colour
/// are optional so the short form (what shift-click copies) and the full
/// form (what the inspector builds) come from one place.
export function flutterSnippet(
  base: string,
  styleId: string,
  opts: { size?: number; colorHex?: string } = {},
): string {
  const dartStyle = STYLE_ID_TO_DART_ENUM[styleId] ?? styleId;
  const lines = [`  ${dartConstant(base)},`, `  style: SolarIconStyle.${dartStyle},`];
  if (opts.size !== undefined) lines.push(`  size: ${opts.size},`);
  if (opts.colorHex) {
    const hex = opts.colorHex.replace("#", "").toUpperCase();
    lines.push(`  color: const Color(0xFF${hex}),`);
  }
  return `SolarIcon(\n${lines.join("\n")}\n)`;
}
