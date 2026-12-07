import Link from "next/link";
import {
  ATTRIBUTION,
  CC_BY_URL,
  CODE_LICENSE,
  ICON_COUNT_LABEL,
  ICON_LICENSE,
  LICENSE_SHORT,
  MIN_DART,
  MIN_FLUTTER,
  PACKAGE_VERSION,
  PUB_URL,
  REPO_URL,
  SOLAR_SOURCE_URL,
  STYLE_COUNT,
  SVG_COUNT,
} from "@/lib/site-stats";
import { A, Callout, Code, Example, MoreLink, Note, P, Section, Sub, Table } from "./primitives";
import { IconRow, SolarGlyph } from "./previews";
import { GITHUB_DOC } from "./nav-data";

const FEATURES = [
  {
    title: "Offline and bundled",
    body: "All SVGs ship with the package. No network at runtime.",
  },
  {
    title: "IconTheme aware",
    body: "Size and color resolve from the ambient theme.",
  },
  {
    title: "Semantics built in",
    body: "Decorative icons wrap in ExcludeSemantics automatically.",
  },
];

export function IntroductionSection() {
  return (
    <section id="introduction" className="flex scroll-mt-32 flex-col gap-4 lg:scroll-mt-24">
      <p className="text-[13px] font-semibold text-brand-text">
        v{PACKAGE_VERSION} · Flutter ≥ {MIN_FLUTTER} · {LICENSE_SHORT}
      </p>
      <h1 className="text-[34px] font-bold leading-[1.05] sm:text-[44px]">
        One widget. Six styles. Every Solar icon.
      </h1>
      <p className="text-[17px] leading-[1.55] text-muted-foreground">
        Solar Iconkit bundles the Solar icon set by 480 Design behind a single type-safe
        SolarIcon widget. It works offline, follows your IconTheme, and needs no setup beyond one
        dependency.
      </p>
      <div className="flex flex-wrap gap-2.5">
        <a
          href={PUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center rounded-xl bg-surface-active px-5 text-[15px] font-semibold text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Install from pub.dev
        </a>
        <Link
          href="/"
          className="inline-flex h-12 items-center rounded-xl border-[1.5px] border-foreground px-5 text-[15px] font-semibold transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Browse icons
        </Link>
      </div>
      <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {FEATURES.map((f) => (
          <div key={f.title} className="flex flex-col gap-1.5 rounded-[14px] border border-border bg-card p-4">
            <strong className="text-[15px] font-semibold leading-tight">{f.title}</strong>
            <span className="text-[13px] leading-[1.45] text-muted-foreground">{f.body}</span>
          </div>
        ))}
      </div>
      <P className="mt-2">
        The package ships {ICON_COUNT_LABEL} icons in {STYLE_COUNT} native styles (
        {SVG_COUNT.toLocaleString("en-US")} SVG files): linear, outline, broken, bold, line duotone
        and bold duotone. No <code>init()</code>, no font to load, no asset paths to declare.
        Preview every icon in the <A href="/">browser</A>, then copy its Flutter code.
      </P>

    </section>
  );
}

export function InstallationSection() {
  return (
    <Section
      id="installation"
      title="Installation"
      lead={
        <>
          Add the dependency, then import it. You don&apos;t need to declare assets or add{" "}
          <code>flutter_svg</code> yourself.
        </>
      }
    >
      <Code
        tabs={[
          { label: "pubspec.yaml", code: `dependencies:\n  solar_iconkit: ^${PACKAGE_VERSION}` },
          { label: "Terminal", code: "flutter pub add solar_iconkit" },
        ]}
      />
      <Code filename="Dart" code={`import 'package:solar_iconkit/solar_iconkit.dart';`} />
      <Note>
        Requires Flutter ≥ {MIN_FLUTTER} and Dart ^{MIN_DART}. Runs on Android, iOS, macOS,
        Windows, Linux and Web. The SVGs resolve through the <code>packages/</code> asset scheme
        and <code>flutter_svg</code> comes in transitively.
      </Note>

      <Sub id="other-dependencies" title="Other ways to depend">
        <P>
          Most apps should use pub.dev. For monorepos, forks and local development the package
          also works as a path or git dependency:
        </P>
        <Code
          tabs={[
            {
              label: "Path",
              code: `dependencies:\n  solar_iconkit:\n    path: ../solar_iconkit   # relative to this pubspec.yaml`,
            },
            {
              label: "Git",
              code: `dependencies:\n  solar_iconkit:\n    git:\n      url: ${REPO_URL}.git\n      ref: v${PACKAGE_VERSION}   # pin a tag, not a branch`,
            },
            {
              label: "pubspec_overrides.yaml",
              code: `# Next to pubspec.yaml, listed in .gitignore.\n# Local builds use your checkout; CI resolves pub.dev.\ndependency_overrides:\n  solar_iconkit:\n    path: ../solar_iconkit`,
            },
          ]}
        />
        <Note>
          Keep <code>dependency_overrides</code> out of the committed <code>pubspec.yaml</code>: an
          override there applies everywhere, including CI and release builds.
        </Note>
        <MoreLink href={GITHUB_DOC.migration}>Path, git and override dependencies in full</MoreLink>
      </Sub>

      <Sub id="upgrading" title="Upgrading and versioning">
        <P>
          The package follows Semantic Versioning. Upgrades within 2.x need no code changes: a
          renamed icon keeps its old constant (flagged by the analyzer), and raw strings are
          redirected.
        </P>
        <Table
          head={["Change", "Bump"]}
          rows={[
            ["Fixes with no catalog or API change", "Patch"],
            [
              "Upstream sync: new icons, redraws, renames kept as @Deprecated aliases",
              "Minor",
            ],
            ["Removed constants, changed widget API, changed default style", "Major"],
          ]}
          minWidth={420}
        />
        <P>
          Solar sometimes redraws an icon under the same name, and those redraws land in minor
          releases. Every one is listed in the <A href={GITHUB_DOC.changelog}>changelog</A>; pin
          an exact version if you need the artwork to stay fixed.
        </P>
        <Callout>
          <strong>Coming from 1.x?</strong> 2.0.0 made <code>SolarIcon.style</code> nullable so{" "}
          <code>SolarIconTheme</code> can supply a default. Constructing icons is unchanged; only
          code that <em>reads</em> the field needs <code>icon.style ?? SolarIconStyle.linear</code>.
        </Callout>
        <MoreLink href={GITHUB_DOC.migration}>Upgrading and versioning guide</MoreLink>
      </Sub>

      <Sub id="license" title="License and attribution">
        <P>
          The Solar icons are by <A href={SOLAR_SOURCE_URL}>480 Design</A>, licensed under{" "}
          <A href={CC_BY_URL}>{ICON_LICENSE}</A>: commercial use is allowed and attribution is
          required. The package code is {CODE_LICENSE}. When you ship an app that uses{" "}
          <code>solar_iconkit</code>, credit the icons somewhere users can see it, such as a
          licenses or about screen:
        </P>
        <blockquote className="rounded-[14px] border-l-4 border-brand bg-brand-soft px-4 py-3 text-[15px] font-medium">
          {ATTRIBUTION}
        </blockquote>
        <Note>
          Flutter&apos;s <code>showLicensePage()</code> collects every dependency&apos;s{" "}
          <code>LICENSE</code> file. From 2.2.0 the package&apos;s <code>LICENSE</code> carries the
          Solar notice, so the licenses page covers it with no extra work. Icon data on this site
          comes from <A href="https://iconify.design/">Iconify</A>.
        </Note>
      </Sub>
    </Section>
  );
}

export function QuickStartSection() {
  return (
    <Section id="quickstart" title="Quick start">
      <Example
        label="Rendered result: a bold heart at 32 px"
        code={`SolarIcon(\n  SolarIcons.heart,\n  style: SolarIconStyle.bold,\n  size: 32,\n)`}
        preview={<SolarGlyph icon="heart-bold" size={56} className="text-brand" />}
      />
      <Note>
        Each code sample sits beside what it renders, so you can see the result before you copy
        it.
      </Note>
      <P>The other two shapes you will write most:</P>
      <Example
        label="Rendered result: a linear home icon at the default 24 px"
        code={`SolarIcon(SolarIcons.home2)\n\n// Linear style; size and colour from\n// IconTheme, falling back to 24 px.`}
        preview={<SolarGlyph icon="home-2-linear" size={24} />}
      />
      <Example
        label="Rendered result: a bold-duotone rocket in the primary colour, labelled Launch"
        code={`SolarIcon(\n  SolarIcons.rocket,\n  style: SolarIconStyle.boldDuotone,\n  size: 48,\n  color: Theme.of(context).colorScheme.primary,\n  semanticLabel: 'Launch',\n)`}
        preview={<SolarGlyph icon="rocket-bold-duotone" size={48} className="text-brand" />}
      />

      <Sub id="house-style" title="Set a house style">
        <P>
          Set the style once for a subtree and every icon below follows it, the way{" "}
          <code>IconTheme</code> already does for size and colour. That is the whole API for most
          apps.
        </P>
        <Example
          label="Rendered result: home, heart and rocket, all bold duotone"
          code={`SolarIconTheme(\n  style: SolarIconStyle.boldDuotone,\n  child: Row(\n    children: [\n      SolarIcon(SolarIcons.home2),\n      SolarIcon(SolarIcons.heart),\n      SolarIcon(SolarIcons.rocket),\n    ],\n  ),\n)`}
          preview={
            <IconRow>
              <SolarGlyph icon="home-2-bold-duotone" size={28} />
              <SolarGlyph icon="heart-bold-duotone" size={28} />
              <SolarGlyph icon="rocket-bold-duotone" size={28} />
            </IconRow>
          }
        />
      </Sub>
    </Section>
  );
}
