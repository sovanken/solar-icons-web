import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Providers } from "@/components/providers";
import { StructuredData } from "@/components/structured-data";
import { ICON_COUNT_LABEL, LICENSE_SHORT, STYLE_COUNT } from "@/lib/site-stats";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://solar-icons-web.vercel.app";

const TITLE = `solar_iconkit — ${ICON_COUNT_LABEL} Flutter icons in ${STYLE_COUNT} native styles`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF8F3" },
    { media: "(prefers-color-scheme: dark)", color: "#11100E" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · solar_iconkit",
  },
  description: `Browse the Solar icon set: ${ICON_COUNT_LABEL} icons in ${STYLE_COUNT} native styles (linear, outline, broken, bold, line-duotone, bold-duotone). Preview any icon, copy Flutter widget code, or download SVG, PNG, JPG or WebP. Companion to the solar_iconkit Flutter package on pub.dev. ${LICENSE_SHORT}.`,
  keywords: [
    "solar iconkit",
    "solar_iconkit",
    "solar icons",
    "flutter icons",
    "flutter icon package",
    "flutter svg icons",
    "flutter icon library",
    "dart icons",
    "svg icons",
    "iconography",
    "iconify",
    "duotone icons",
    "material icons alternative",
    "480 design",
    "open source icons",
    "free icons",
  ],
  authors: [{ name: "sovanken", url: "https://pub.dev/publishers" }],
  creator: "sovanken",
  publisher: "sovanken",
  applicationName: "solar_iconkit",
  category: "developer tools",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "solar_iconkit",
    title: TITLE,
    description: `${ICON_COUNT_LABEL} Solar icons in ${STYLE_COUNT} native styles. Copy Flutter widget code, or download SVG, PNG, JPG or WebP. ${LICENSE_SHORT}.`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "solar_iconkit — Solar icons for Flutter",
    description: `${ICON_COUNT_LABEL} icons in ${STYLE_COUNT} native styles, behind one type-safe SolarIcon widget. On pub.dev now.`,
    creator: "@sovanken",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  other: {
    // Signals to sharing tools this is a software product page
    "og:type": "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <StructuredData />
        <Providers>{children}</Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
