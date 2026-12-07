import { SearchField } from "./search-field";
import { StyleChips } from "./style-chips";

/**
 * Browse toolbar: search and the style chips in one row, pinned under the
 * header so both stay in reach anywhere in the grid. On phones the chips
 * drop to a second row that scrolls sideways.
 */
export function StyleBar() {
  return (
    <div className="sticky top-[65px] z-20 border-b border-border bg-background max-md:-mx-4 max-md:px-4 sm:max-md:-mx-8 sm:max-md:px-8">
      <div className="flex flex-col gap-2 py-2 sm:flex-row sm:items-center sm:gap-4 md:pl-5">
        <SearchField />
        <div aria-hidden="true" className="hidden h-6 w-px shrink-0 bg-border sm:block" />
        <div className="min-w-0 sm:shrink-0">
          <StyleChips />
        </div>
      </div>
    </div>
  );
}
