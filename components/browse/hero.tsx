import { ICON_COUNT_LABEL, STYLE_COUNT } from "@/lib/site-stats";
import { SearchField } from "./search-field";

const NUMBER_WORDS: Record<number, string> = { 5: "five", 6: "six", 7: "seven", 8: "eight" };

/**
 * Browse hero: headline, the meaning-search pitch, and the search field
 * (the style chips sit below it in a bar that stays pinned on scroll). Both examples in the subline ("save" → diskette, "settings"
 * → tuning) come straight from the alias table in lib/search.ts.
 */
export function BrowseHero() {
  const styles = NUMBER_WORDS[STYLE_COUNT] ?? String(STYLE_COUNT);
  return (
    <section className="page-container flex flex-col gap-3.5 pt-3 pb-1 sm:gap-5 sm:pt-12 sm:pb-2">
      <div className="flex flex-col gap-2.5">
        <h1 className="text-[28px] leading-[1.1] font-bold sm:text-[44px] sm:leading-[1.05]">
          Find the icon by what it means.
        </h1>
        <p className="hidden max-w-[620px] text-base leading-normal text-muted-foreground sm:block">
          {`${ICON_COUNT_LABEL} Flutter icons in ${styles} styles. `}
          Names describe the drawing, so search by purpose and we&apos;ll match it: save finds
          diskette, settings finds tuning.
        </p>
      </div>
      <SearchField />
    </section>
  );
}
