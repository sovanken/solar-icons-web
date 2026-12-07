"use client";

/**
 * Placeholders shown while the Solar collection loads from Iconify. Shapes
 * mirror the real sidebar, grid and inspector so nothing shifts when the
 * data arrives.
 */
export function SkeletonGrid({ count = 20 }: { count?: number }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3 md:gap-0" aria-busy="true" aria-label="Loading icons">
      <div className="flex items-center justify-between md:hidden">
        <div className="skeleton h-3.5 w-48 rounded" />
        <div className="skeleton hidden h-3.5 w-64 rounded md:block" />
      </div>
      <div className="grid grid-cols-4 border-t border-border sm:grid-cols-[repeat(auto-fill,minmax(112px,1fr))] md:border-t-0 max-md:-mx-4 sm:max-md:-mx-8 max-sm:[&>*:nth-child(4n)]:border-r-0">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="grid aspect-square place-items-center border-r border-b border-border"
          >
            <div className="skeleton h-8 w-8 rounded-lg sm:h-9 sm:w-9" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SidebarSkeleton() {
  return (
    <div className="sticky top-[65px] hidden h-[calc(100vh-65px)] w-[220px] shrink-0 flex-col gap-0.5 border-r border-border py-5 pr-4 md:flex xl:w-[240px]" aria-hidden="true">
      <div className="skeleton mb-3 ml-3 h-3 w-24 rounded" />
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="flex h-10 items-center px-3">
          <div className="skeleton h-3 rounded" style={{ width: `${50 + ((i * 37) % 45)}%` }} />
        </div>
      ))}
    </div>
  );
}

