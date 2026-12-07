import { ImageResponse } from "next/og";
import {
  ICON_COUNT_LABEL,
  LICENSE_SHORT,
  PACKAGE_VERSION,
  STYLE_COUNT,
} from "@/lib/site-stats";

export const runtime = "edge";

export const alt = `solar_iconkit — ${ICON_COUNT_LABEL} Solar icons for Flutter in ${STYLE_COUNT} styles`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// next/og renders outside the page's CSS, so the brand colours are literal
// here: navy on the paper background, as in app/globals.css (light theme).
const PAPER = "#FBF8F3";
const NAVY = "#163494";
const INK = "#1B1A17";
const MUTED = "#6B645A";
const LINE = "#E7E0D4";

const SHOWCASE_ICONS = [
  "home-2",
  "heart",
  "user-rounded",
  "settings",
  "chart-2",
  "rocket-2",
  "camera",
  "bell",
  "magnifier",
];

/** The sun mark from public/brand/mark.svg, drawn inline. */
function SunMark({ px }: { px: number }) {
  return (
    <svg width={px} height={px} viewBox="0 0 24 24" fill="none">
      <rect
        x="7.87"
        y="7.87"
        width="8.26"
        height="8.26"
        rx="2.83"
        transform="rotate(45 12 12)"
        fill={NAVY}
      />
      <g stroke={NAVY} strokeWidth="3.04" strokeLinecap="round">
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

/// Space Grotesk, the site's heading face. Google serves TTF to clients that
/// send no browser user agent, which is what next/og can read. If the font
/// cannot be fetched the card still renders in the default face.
async function loadFont(weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@${weight}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

const WORDMARK = "solar_iconkit";
const HEADLINE = ["Solar icons for Flutter.", "One widget, every style."];

export default async function OpenGraphImage() {
  const [medium, bold] = await Promise.all([loadFont(500), loadFont(700)]);
  const fonts =
    medium && bold
      ? [
          { name: "Space Grotesk", data: medium, weight: 500 as const, style: "normal" as const },
          { name: "Space Grotesk", data: bold, weight: 700 as const, style: "normal" as const },
        ]
      : undefined;
  const family = fonts ? "Space Grotesk" : "sans-serif";

  // Icons are fetched as SVG and embedded as data URLs; a failed fetch just
  // leaves an empty tile rather than failing the whole card.
  const icons = await Promise.all(
    SHOWCASE_ICONS.map(async (name) => {
      try {
        const res = await fetch(
          `https://api.iconify.design/solar/${name}-linear.svg?color=%23163494`,
        );
        if (!res.ok) return null;
        const svg = await res.text();
        return `data:image/svg+xml;base64,${btoa(svg)}`;
      } catch {
        return null;
      }
    }),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: PAPER,
          padding: "64px 80px",
          fontFamily: family,
          fontWeight: 500,
          color: INK,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <SunMark px={56} />
          <div
            style={{
              display: "flex",
                            fontSize: 40,
              fontWeight: 700,
              color: NAVY,
              letterSpacing: -1,
            }}
          >
            {WORDMARK}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 48,
                        fontSize: 68,
            fontWeight: 700,
            letterSpacing: -2.5,
            lineHeight: 1.04,
          }}
        >
          <div style={{ display: "flex" }}>{HEADLINE[0]}</div>
          <div style={{ display: "flex", color: NAVY }}>{HEADLINE[1]}</div>
        </div>

        <div style={{ display: "flex", marginTop: 28, fontSize: 28, color: MUTED }}>
          {`${ICON_COUNT_LABEL} icons · ${STYLE_COUNT} styles · v${PACKAGE_VERSION}`}
        </div>

        <div style={{ display: "flex", gap: 14, marginTop: 40 }}>
          {icons.map((src, i) => (
            <div
              key={i}
              style={{
                width: 76,
                height: 76,
                borderRadius: 18,
                background: "#FFFFFF",
                border: `1px solid ${LINE}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} width={40} height={40} alt="" />
              ) : null}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "auto",
            fontSize: 22,
            color: MUTED,
          }}
        >
          <div style={{ display: "flex" }}>{LICENSE_SHORT}</div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 999,
              background: NAVY,
              color: "#FFFFFF",
              fontWeight: 700,
              fontSize: 20,
            }}
          >
            pub.dev/packages/solar_iconkit
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts,
    },
  );
}
