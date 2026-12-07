import { Icon } from "@iconify/react";

export interface ExampleResult {
  /** Icon base name, e.g. "user-cross". */
  name: string;
  category: string;
  meanings: string[];
  /** Dart constant in solar_iconkit, e.g. "userCross". */
  constant: string;
}

/**
 * "What it looks like": a short, real exchange with the MCP server. The
 * prompt, the find_icon call, its top result and the Flutter line the
 * assistant writes from it. The panel stays dark in both themes.
 */
export function ExamplePanel({
  prompt,
  query,
  result,
}: {
  prompt: string;
  query: string;
  result: ExampleResult;
}) {
  const call = `{ "query": ${JSON.stringify(query)} }`;
  const code = `SolarIcon(SolarIcons.${result.constant}, style: SolarIconStyle.linear)`;

  return (
    <figure className="rounded-3xl border border-panel-border bg-panel p-5 text-panel-foreground sm:p-6">
      <figcaption className="text-xs font-semibold uppercase tracking-[0.12em] text-panel-muted">
        What it looks like
      </figcaption>

      <div className="mt-4 space-y-4">
        <p className="ml-auto w-fit max-w-[92%] rounded-2xl rounded-br-md bg-brand px-4 py-3 text-[15px] leading-snug text-brand-foreground">
          {prompt}
        </p>

        <div className="rounded-xl bg-code px-4 py-3">
          <div className="text-xs text-panel-muted">Tool call · find_icon</div>
          <pre className="mt-1 overflow-x-auto font-mono text-[13px] text-code-foreground">
            <code>{call}</code>
          </pre>
        </div>

        <div className="flex items-center gap-4 rounded-xl bg-panel-raised p-4">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-text">
            <Icon
              icon={`solar:${result.name}-linear`}
              width={28}
              height={28}
              aria-hidden
            />
          </div>
          <div className="min-w-0">
            <div className="font-semibold">{result.name}</div>
            <div className="mt-0.5 text-sm text-panel-muted">
              {result.category} · means {result.meanings.join(", ")}
            </div>
          </div>
        </div>

        <pre className="overflow-x-auto rounded-xl bg-code px-4 py-3 font-mono text-[13px] text-code-foreground">
          <code>{code}</code>
        </pre>
      </div>
    </figure>
  );
}
