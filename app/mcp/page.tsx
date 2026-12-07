import type { Metadata } from "next";
import { TopNav } from "@/components/top-nav";
import { CopyButton } from "@/components/mcp/copy-button";
import { SetupTabs, type SetupOption } from "@/components/mcp/setup-tabs";
import { ExamplePanel } from "@/components/mcp/example-panel";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://solar-icons-web.vercel.app";
const ENDPOINT = `${SITE_URL}/api/mcp`;

export const metadata: Metadata = {
  title: "MCP — use Solar icons with AI",
  description:
    "Connect Claude, Cursor, VS Code and other AI coding tools to the Solar icon finder, so they pick real, fitting icons and write SolarIcon code that compiles.",
};

const SETUP: SetupOption[] = [
  {
    id: "claude-code",
    label: "Claude Code",
    note: "Run this once in a terminal:",
    code: `claude mcp add --transport http solar-icons ${ENDPOINT}`,
    wrap: true,
  },
  {
    id: "claude",
    label: "Claude",
    note: (
      <>
        In Claude desktop or claude.ai, open{" "}
        <strong className="font-semibold text-foreground">
          Settings → Connectors → Add custom connector
        </strong>
        , then paste the server URL above.
      </>
    ),
  },
  {
    id: "cursor",
    label: "Cursor",
    note: (
      <>
        Add the server to <Mono>.cursor/mcp.json</Mono>:
      </>
    ),
    filename: ".cursor/mcp.json",
    code: `{
  "mcpServers": {
    "solar-icons": {
      "url": "${ENDPOINT}"
    }
  }
}`,
  },
  {
    id: "vscode",
    label: "VS Code",
    note: (
      <>
        For GitHub Copilot, add the server to <Mono>.vscode/mcp.json</Mono>:
      </>
    ),
    filename: ".vscode/mcp.json",
    code: `{
  "servers": {
    "solar-icons": {
      "type": "http",
      "url": "${ENDPOINT}"
    }
  }
}`,
  },
  {
    id: "stdio",
    label: "stdio",
    note: (
      <>
        Tools that only support stdio can bridge to the remote server with{" "}
        <Mono>mcp-remote</Mono>:
      </>
    ),
    filename: "MCP config",
    code: `{
  "mcpServers": {
    "solar-icons": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "${ENDPOINT}"]
    }
  }
}`,
  },
];

const TOOLS: { name: string; body: React.ReactNode }[] = [
  {
    name: "find_icon",
    body: (
      <>
        The best icons for a purpose, such as &ldquo;delete account&rdquo;,
        &ldquo;more options menu&rdquo; or &ldquo;dark mode&rdquo;. Each result
        has its meaning, Flutter code, available styles, similar variants and an
        SVG link.
      </>
    ),
  },
  {
    name: "get_icon",
    body: (
      <>
        Checks a name in any form: <Mono>home-2</Mono>, <Mono>solar:home-2-bold</Mono>{" "}
        or the Dart constant <Mono>home2</Mono>. Renamed icons point to their new
        name, and unknown names get the closest real ones.
      </>
    ),
  },
  {
    name: "list_icons",
    body: <>Solar&apos;s categories, or every icon in one category.</>,
  },
];

function Mono({ children }: { children: React.ReactNode }) {
  return <code className="font-mono text-[0.92em] text-foreground">{children}</code>;
}

function Label({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground"
    >
      {children}
    </h2>
  );
}

export default function McpPage() {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className="mx-auto max-w-[1440px] px-4 pb-20 pt-10 sm:px-8 sm:pt-14 lg:px-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <section className="min-w-0 space-y-8">
            <div className="space-y-5">
              <p className="text-sm font-semibold text-brand-text">Model Context Protocol</p>
              <h1 className="text-[2.5rem] font-bold leading-[1.05] tracking-tight sm:text-[3.25rem]">
                Let your AI pick the right Solar icon.
              </h1>
              <p className="max-w-[38rem] text-[17px] leading-relaxed text-muted-foreground">
                Solar names describe drawings, not purposes: search is{" "}
                <Mono>magnifier</Mono>, save is <Mono>diskette</Mono>, settings
                sliders are <Mono>tuning</Mono>. Connect your coding tool and it
                looks icons up by meaning, then writes <Mono>SolarIcon</Mono> code
                checked against the latest <Mono>solar_iconkit</Mono> release on
                pub.dev.
              </p>
              <p className="text-[15px] text-foreground">
                Free, read-only, no account or API key. It only reads the public
                Solar catalog; nothing you send is stored.
              </p>
            </div>

            <div className="space-y-3">
              <Label id="server-url">Server URL</Label>
              <div className="flex items-center gap-3 rounded-2xl border border-foreground/80 bg-card py-2 pl-4 pr-2">
                <code
                  aria-labelledby="server-url"
                  className="min-w-0 flex-1 break-all font-mono text-sm"
                >
                  {ENDPOINT}
                </code>
                <CopyButton text={ENDPOINT} variant="solid" label="Copy server URL" />
              </div>
              <p className="text-sm text-muted-foreground">
                Streamable HTTP transport. Add it to your tool as a remote MCP
                server.
              </p>
            </div>

            <div className="space-y-3">
              <Label>Set up in</Label>
              <SetupTabs options={SETUP} />
            </div>
          </section>

          <aside aria-label="Example" className="min-w-0 space-y-3">
            {/* The real top result of find_icon for this query (package 2.1.0). */}
            <ExamplePanel
              prompt="Add a delete-account button to the settings screen using Solar icons."
              query="delete account"
              result={{
                name: "user-cross-rounded",
                category: "Users",
                meanings: ["delete account", "remove user", "block user"],
                constant: "userCrossRounded",
              }}
            />
            <p className="px-1 text-sm leading-relaxed text-muted-foreground">
              Icons Solar has published but <Mono>solar_iconkit</Mono> does not
              ship yet are marked as such, so the assistant does not write code
              that fails to compile.
            </p>
          </aside>
        </div>

        <section aria-labelledby="tools" className="mt-16 sm:mt-20">
          <h2 id="tools" className="text-3xl font-bold tracking-tight">
            Three tools
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {TOOLS.map((t) => (
              <li key={t.name} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <h3 className="font-mono text-base font-semibold text-brand-text">{t.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{t.body}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
