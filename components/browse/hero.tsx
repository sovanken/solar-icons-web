import { ICON_COUNT_LABEL, STYLE_COUNT } from "@/lib/site-stats";
import { SearchField } from "./search-field";
import { StyleChips } from "./style-chips";

const NUMBER_WORDS: Record<number, string> = { 5: "five", 6: "six", 7: "seven", 8: "eight" };

/**
 * Browse hero: headline, the meaning-search pitch, the search field and the
 * style chips. Both examples in the subline ("save" → diskette, "settings"
 * → tuning) come straight from the alias table in lib/search.ts.
 */
export function BrowseHero() {
  const styles = NUMBER_WORDS[STYLE_COUNT] ?? String(STYLE_COUNT);
  return (
    <section className="mx-auto flex w-full max-w-[1376px] flex-col gap-3.5 px-4 pt-3 pb-1 sm:gap-5 sm:px-8 sm:pt-12 sm:pb-7">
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
      <StyleChips />
    </section>
  );
}
