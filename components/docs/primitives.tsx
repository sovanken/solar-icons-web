import { Icon } from "@iconify/react";
import { CodeBlock, type CodeTab } from "@/components/code-block";
import { cn } from "@/lib/utils";

/* Building blocks shared by every docs section. Server components; the
   interactive pieces (CodeBlock, the frame, previews with state) are client
   components imported where needed. */

export function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-32 flex-col gap-4 lg:scroll-mt-24">
      <h2 className="text-[28px] font-semibold leading-[1.1]">
        <a href={`#${id}`} className="group inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {title}
          <span aria-hidden className="text-xl text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
            #
          </span>
        </a>
      </h2>
      {lead && <p className="text-base leading-[1.55] text-muted-foreground">{lead}</p>}
      {children}
    </section>
  );
}

export function Sub({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="mt-4 flex scroll-mt-32 flex-col gap-3 lg:scroll-mt-24">
      <h3 className="text-lg font-semibold">
        <a href={`#${id}`} className="group inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {title}
          <span aria-hidden className="text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
            #
          </span>
        </a>
      </h3>
      {children}
    </div>
  );
}

/** Body copy. */
export function P({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-[15px] leading-relaxed text-foreground/90", className)}>{children}</p>;
}

/** Secondary caption under a sample. */
export function Note({ children }: { children: React.ReactNode }) {
  return <p className="text-sm leading-normal text-muted-foreground">{children}</p>;
}

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="font-medium text-brand-text underline decoration-brand-text/30 underline-offset-2 hover:decoration-brand-text"
    >
      {children}
    </a>
  );
}

/** "Full reference" pointer to the package's own docs on GitHub. */
export function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-brand-text hover:underline"
    >
      {children}
      <Icon icon="solar:arrow-right-up-linear" width={14} height={14} aria-hidden />
    </a>
  );
}

export function Code({
  code,
  filename,
  tabs,
  className,
}: {
  code?: string;
  filename?: string;
  tabs?: CodeTab[];
  className?: string;
}) {
  // Headerless panels float the Copy button over the first lines; pad the
  // code so it never runs underneath (below it on phones, beside it above). Ligatures off: "--flag" must not
  // render as a dash.
  const headerless = !filename && !(tabs && tabs.length > 1);
  return (
    <CodeBlock
      code={code}
      filename={filename}
      tabs={tabs}
      className={cn(
        "rounded-[14px] [&_pre]:[font-variant-ligatures:none]",
        headerless && "[&_pre]:pt-14 [&_pre]:pr-24 sm:[&_pre]:pt-4",
        className,
      )}
    />
  );
}

/** Light card that shows what a sample renders. */
export function Preview({
  children,
  label,
  className,
}: {
  children: React.ReactNode;
  /** Accessible description of the rendered result. */
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex min-h-[132px] items-center justify-center rounded-[14px] border border-border bg-card p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * A code sample beside what it renders. Side by side from `sm` up (preview
 * column on the right), stacked on phones with the preview underneath.
 */
export function Example({
  code,
  filename,
  preview,
  label,
  wide,
}: {
  code: string;
  filename?: string;
  preview: React.ReactNode;
  label: string;
  /** Give the preview more room (bars, fields, buttons). */
  wide?: boolean;
}) {
  return (
    <div className={cn("grid grid-cols-1 gap-3 sm:gap-5", wide ? "sm:grid-cols-[minmax(0,1fr)_240px]" : "sm:grid-cols-[minmax(0,1fr)_160px]")}>
      <Code code={code} filename={filename} className="min-w-0" />
      <Preview label={label} className="sm:self-start">
        {preview}
      </Preview>
    </div>
  );
}

export function Callout({
  tone = "info",
  children,
}: {
  tone?: "info" | "warn";
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-[14px] border p-4 text-sm leading-relaxed",
        tone === "info" && "border-brand/25 bg-brand-soft text-foreground",
        tone === "warn" && "border-destructive/30 bg-destructive/5 text-foreground",
      )}
    >
      <Icon
        icon={tone === "warn" ? "solar:danger-triangle-bold-duotone" : "solar:info-circle-bold-duotone"}
        width={18}
        height={18}
        aria-hidden
        className={cn("mt-0.5 shrink-0", tone === "warn" ? "text-destructive" : "text-brand-text")}
      />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

/** Bordered table in the mock's style; scrolls sideways on narrow screens. */
export function Table({
  head,
  rows,
  mono = [],
  minWidth = 480,
}: {
  head: string[];
  rows: React.ReactNode[][];
  /** Column indexes rendered in monospace. */
  mono?: number[];
  minWidth?: number;
}) {
  return (
    <div className="overflow-x-auto rounded-[14px] border border-border bg-card">
      <table className="w-full border-collapse" style={{ minWidth }}>
        <thead>
          <tr>
            {head.map((h) => (
              <th
                key={h}
                scope="col"
                className="border-b border-border px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-border/70 last:border-b-0">
              {r.map((cell, j) => (
                <td
                  key={j}
                  className={cn(
                    "px-4 py-3 align-top text-sm leading-snug",
                    mono.includes(j)
                      ? "whitespace-nowrap font-mono text-[13px] text-foreground [font-variant-ligatures:none]"
                      : "text-foreground/90",
                    j > 0 && !mono.includes(j) && "text-muted-foreground",
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FAQ({ q, children }: { q: React.ReactNode; children: React.ReactNode }) {
  return (
    <details className="group rounded-[14px] border border-border bg-card">
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-[14px] px-4 py-3.5 hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        <Icon
          icon="solar:alt-arrow-right-linear"
          width={14}
          height={14}
          aria-hidden
          className="shrink-0 transition-transform group-open:rotate-90"
        />
        <span className="flex-1 text-sm font-semibold">{q}</span>
      </summary>
      <div className="flex flex-col gap-3 px-4 pb-4 pl-11 text-sm leading-relaxed text-foreground/85">
        {children}
      </div>
    </details>
  );
}

/** Small bulleted list. */
export function List({ children }: { children: React.ReactNode }) {
  return (
    <ul className="ml-5 flex list-disc flex-col gap-2 text-[15px] leading-relaxed text-foreground/90 marker:text-muted-foreground">
      {children}
    </ul>
  );
}
