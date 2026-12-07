"use client";

/**
 * Placeholders shown while the Solar collection loads from Iconify. Shapes
 * mirror the real sidebar, grid and inspector so nothing shifts when the
 * data arrives.
 */
export function SkeletonGrid({ count = 20 }: { count?: number }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3 sm:gap-4" aria-busy="true" aria-label="Loading icons">
      <div className="flex items-center justify-between">
        <div className="skeleton h-3.5 w-48 rounded" />
        <div className="skeleton hidden h-3.5 w-64 rounded md:block" />
      </div>
      <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(120px,1fr))] sm:gap-3">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="flex h-16 flex-col items-center justify-center gap-3 rounded-[14px] border border-border bg-card sm:h-28"
          >
            <div className="skeleton h-7 w-7 rounded-lg" />
            <div className="skeleton hidden h-2.5 w-14 rounded sm:block" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SidebarSkeleton() {
  return (
    <div className="hidden w-[180px] shrink-0 flex-col gap-0.5 md:flex xl:w-[200px]" aria-hidden="true">
      <div className="skeleton mb-3 ml-3 h-3 w-24 rounded" />
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="flex h-10 items-center px-3">
          <div className="skeleton h-3 rounded" style={{ width: `${50 + ((i * 37) % 45)}%` }} />
        </div>
      ))}
    </div>
  );
}

export function InspectorSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="hidden w-[320px] shrink-0 flex-col gap-5 rounded-[20px] bg-panel p-6 lg:flex xl:w-[360px]"
    >
      <div className="h-44 rounded-[14px] bg-panel-raised" />
      <div className="h-6 w-32 rounded bg-panel-raised" />
      <div className="h-3 w-48 rounded bg-panel-raised" />
      <div className="h-28 rounded-xl bg-panel-raised" />
      <div className="h-12 rounded-xl bg-panel-raised" />
    </div>
  );
}
