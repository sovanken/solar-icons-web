// JSON-LD structured data for search engines. Renders inside <head>.
// Uses the schema.org SoftwareApplication + WebSite vocabularies so
// Google, Bing, and social crawlers can display richer results.
import {
  ICON_COUNT_LABEL,
  LICENSE_SHORT,
  PACKAGE_VERSION,
  PUB_URL,
  STYLE_COUNT,
} from "@/lib/site-stats";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://solar-icons-web.vercel.app";

export function StructuredData() {
  const softwareApplication = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "solar_iconkit",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Android, iOS, macOS, Windows, Linux, Web",
    description: `A Flutter package that bundles the Solar icon set: ${ICON_COUNT_LABEL} icons in ${STYLE_COUNT} native styles behind one type-safe SolarIcon widget. Works offline. ${LICENSE_SHORT}.`,
    url: SITE_URL,
    downloadUrl: PUB_URL,
    softwareVersion: PACKAGE_VERSION,
    author: {
      "@type": "Person",
      name: "sovanken",
      url: "https://pub.dev/publishers",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    // The package code. The icons themselves are CC BY 4.0 (480 Design).
    license: "https://opensource.org/licenses/MIT",
    keywords:
      "flutter, dart, icons, svg, iconography, solar icons, flutter package",
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "solar_iconkit — Icon Browser",
    url: SITE_URL,
    description: `Browse the Solar icon set. Search ${ICON_COUNT_LABEL} icons in ${STYLE_COUNT} native styles and copy Flutter widget code.`,
    publisher: {
      "@type": "Person",
      name: "sovanken",
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // JSON-LD is safe to inject via dangerouslySetInnerHTML — it's not
        // executed as script, just parsed as data by crawlers.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareApplication),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(website),
        }}
      />
    </>
  );
}
