// The Twitter card is the same picture as the Open Graph image; render it
// from one generator so the two never drift apart.
import OpenGraphImage from "./opengraph-image";
import { ICON_COUNT_LABEL, STYLE_COUNT } from "@/lib/site-stats";

export const runtime = "edge";
export const alt = `solar_iconkit — ${ICON_COUNT_LABEL} Solar icons for Flutter in ${STYLE_COUNT} styles`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TwitterImage() {
  return OpenGraphImage();
}
