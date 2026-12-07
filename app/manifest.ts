import type { MetadataRoute } from "next";
import { ICON_COUNT_LABEL, STYLE_COUNT } from "@/lib/site-stats";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "solar_iconkit",
    short_name: "solar_iconkit",
    description: `Browse ${ICON_COUNT_LABEL} Solar icons in ${STYLE_COUNT} styles and copy Flutter code for the solar_iconkit package.`,
    start_url: "/",
    display: "standalone",
    // Paper background and navy brand, as in app/globals.css.
    background_color: "#FBF8F3",
    theme_color: "#163494",
    orientation: "portrait-primary",
    categories: ["design", "developer", "productivity"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
