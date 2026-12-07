import { REPO_URL, SVG_COUNT } from "@/lib/site-stats";
import { A, Callout, Code, Example, FAQ, List, MoreLink, Note, P, Section, Sub, Table } from "./primitives";
import { RtlPreview } from "./previews";
import { GITHUB_DOC } from "./nav-data";

export function AccessibilitySection() {
  return (
    <Section
      id="accessibility"
      title="Accessibility"
      lead={
        <>
          Screen readers skip unlabeled decorative icons. Give a <code>semanticLabel</code> to any
          icon that carries meaning without visible text.
        </>
      }
    >
      <Code
        code={`IconButton(\n  onPressed: _delete,\n  icon: SolarIcon(\n    SolarIcons.trashBinTrash,\n    semanticLabel: 'Delete this item',\n  ),\n)`}
      />
      <P>
        Do <strong>not</strong> set <code>semanticLabel</code> on an icon next to visible text
        that already says the same thing: the label would be announced twice.
      </P>
      <P>
        When <code>semanticLabel</code> is null, <code>SolarIcon</code> wraps the SVG in{" "}
        <code>ExcludeSemantics</code>, so decorative icons produce no announcements. That is the
        right default for most icons in a UI.
      </P>
    </Section>
  );
}

export function RtlSection() {
  return (
    <Section
      id="rtl"
      title="RTL and text direction"
      lead={
        <>
          Directional icons (arrows, chevrons, back and forward) should mirror under right-to-left
          locales. Set <code>matchTextDirection: true</code>.
        </>
      }
    >
      <Example
        label="Rendered result: a right-pointing arrow in LTR and the same arrow mirrored in RTL"
        code={`SolarIcon(\n  SolarIcons.altArrowRight,\n  matchTextDirection: true,\n)`}
        preview={<RtlPreview />}
      />
      <P>
        The direction comes from <code>Directionality.of(context)</code>. Pass{" "}
        <code>textDirection</code> to override it for one icon:
      </P>
      <Code
        code={`SolarIcon(\n  SolarIcons.altArrowRight,\n  matchTextDirection: true,\n  textDirection: TextDirection.rtl, // mirrored regardless of context\n)`}
      />
      <Note>
        Non-directional icons (settings, heart, home) never need mirroring; leave{" "}
        <code>matchTextDirection</code> at its default <code>false</code>.
      </Note>
    </Section>
  );
}

export function PerformanceSection() {
  return (
    <Section id="performance" title="Performance and bundle size">
      <Sub id="performance-notes" title="Performance notes">
        <List>
          <li>
            <strong>Startup cost is effectively zero.</strong> An SVG is read only when its first{" "}
            <code>SolarIcon</code> mounts; bundled assets are not decoded eagerly.
          </li>
          <li>
            <strong>Per-icon decode cost.</strong> <code>flutter_svg</code> parses the SVG (a few
            hundred bytes) the first time an icon renders, typically well under 1 ms. Later
            instances of the same icon reuse the cached picture.
          </li>
          <li>
            <strong>Rebuilds are cheap.</strong> The constructor is <code>const</code> and the
            widget layer never re-decodes an SVG.
          </li>
          <li>
            <strong>Strict layout box.</strong> The icon always occupies exactly{" "}
            <code>size</code> × <code>size</code>, so it never overflows or shrinks its parent.
          </li>
          <li>
            <strong>Don&apos;t animate size every frame</strong> from a raw controller value; that
            forces layout. Use <code>TweenAnimationBuilder</code> or <code>Transform.scale</code>.
          </li>
        </List>
      </Sub>

      <Sub id="precaching" title="Precaching">
        <P>
          In a long list each unique icon decodes once as it first scrolls into view, which can
          cost a frame. Warm the cache for icons you know will appear:
        </P>
        <Code
          code={`import 'package:flutter_svg/flutter_svg.dart';\n\nFuture<void> precacheSolarIcons(\n  BuildContext context,\n  List<String> names,\n  SolarIconStyle style,\n) {\n  return Future.wait([\n    for (final name in names)\n      SvgAssetLoader(\n        SolarIcon.assetPath(name, style),\n        packageName: SolarIcon.assetPackage,\n      ).loadBytes(context), // stores the bytes in flutter_svg's cache\n  ]);\n}`}
        />
        <Note>
          Using <code>assetPath</code> and <code>assetPackage</code> keeps this working with a{" "}
          <A href="#bundle-size">subset</A>. This is the one place you import{" "}
          <code>flutter_svg</code> directly, so add it to your own dependencies (
          <code>flutter pub add flutter_svg</code>) to satisfy the{" "}
          <code>depend_on_referenced_packages</code> lint. Call it from <code>initState</code> or a
          route-enter callback.
        </Note>
      </Sub>

      <Sub id="bundle-size" title="Shipping only what you use">
        <P>
          The package bundles all {`${SVG_COUNT.toLocaleString("en-US")} SVGs`}, several megabytes
          in total. Flutter&apos;s tree-shaker cannot remove any of them because{" "}
          <code>SolarIcon</code> resolves asset paths at runtime, so by default the whole set ships
          whether you use 20 icons or 1,200. The subset tool fixes that:
        </P>
        <Code filename="Terminal" code="dart run solar_iconkit:subset --styles linear,bold" />
        <P>
          It scans your Dart sources for <code>SolarIcons.&lt;name&gt;</code> and{" "}
          <code>SolarIcon(&apos;&lt;name&gt;&apos;)</code>, copies just those SVGs into your app,
          and prints the setup to add:
        </P>
        <Code
          filename="main.dart"
          code={`void main() {\n  SolarIcon.assetBasePath = 'assets/solar';\n  SolarIcon.assetPackage = null;   // load from the app, not the package\n  runApp(const MyApp());\n}`}
        />
        <Note>An app using 20 icons in two styles ships roughly 40 KB of icons.</Note>
        <Table
          head={["Flag", "Meaning"]}
          mono={[0]}
          minWidth={440}
          rows={[
            ["--styles <list>", "Styles to include. Default: all six."],
            ["--scan <dirs>", "Directories to scan. Default: lib"],
            ["--out <dir>", "Where to write. Default: assets/solar"],
            ["--all", "Skip scanning and include every icon (still drops unused styles)."],
          ]}
        />
        <Callout tone="warn">
          <strong>It refuses to run if your app builds icon names at runtime.</strong> Code that
          reads <code>SolarIcons.all</code>, <code>SolarIcons.categories</code> or{" "}
          <code>SolarIcons.legacyAliases</code> needs the whole set, and no source scan can tell
          which icons that is. Use <code>--all</code> there: it still removes the styles you do not
          use.
        </Callout>
        <P>
          Re-run it whenever you add icons. Each run rewrites the style folders it manages and
          removes styles you no longer select, so dropped icons do not linger. Retired names (
          <code>SolarIcon(&apos;magnifer&apos;)</code>) are picked up too, and a mistyped flag is an
          error rather than a silent fallback.
        </P>
        <MoreLink href={`${GITHUB_DOC.readme}#reducing-bundle-size`}>Reducing bundle size</MoreLink>
      </Sub>
    </Section>
  );
}

export function TestingSection() {
  return (
    <Section id="testing" title="Testing">
      <Code
        filename="test/icon_test.dart"
        code={`import 'package:flutter/material.dart';\nimport 'package:flutter_test/flutter_test.dart';\nimport 'package:solar_iconkit/solar_iconkit.dart';\n\nvoid main() {\n  testWidgets('SolarIcon renders with expected props', (tester) async {\n    await tester.pumpWidget(const MaterialApp(\n      home: Scaffold(\n        body: SolarIcon(\n          SolarIcons.heart,\n          style: SolarIconStyle.bold,\n          size: 48,\n        ),\n      ),\n    ));\n\n    final widget = tester.widget<SolarIcon>(find.byType(SolarIcon));\n    expect(widget.name, 'heart');\n    expect(widget.style, SolarIconStyle.bold);\n    expect(widget.size, 48);\n  });\n}`}
      />

      <Sub id="golden-tests" title="Golden tests">
        <P>
          Output is deterministic for any name, style, size and colour, so golden tests work out of
          the box:
        </P>
        <Code
          code={`testWidgets('boldDuotone home-2 golden', (tester) async {\n  await tester.pumpWidget(const MaterialApp(\n    home: Center(\n      child: SolarIcon(\n        SolarIcons.home2,\n        style: SolarIconStyle.boldDuotone,\n        size: 96,\n      ),\n    ),\n  ));\n  await tester.pumpAndSettle();\n  await expectLater(\n    find.byType(SolarIcon),\n    matchesGoldenFile('goldens/home-2-boldDuotone.png'),\n  );\n});`}
        />
        <Note>
          Regenerate with <code>flutter test --update-goldens</code>, and generate goldens on one
          platform (usually Linux): SVG rasterisation can differ slightly between operating systems.
        </Note>
      </Sub>

      <Sub id="testing-upgrade" title="Upgrading tests from 1.x">
        <P>
          <code>style</code> is nullable since 2.0.0, so it reads back as <code>null</code> when
          the call site did not pass one, where 1.x reported <code>SolarIconStyle.linear</code>.
          Assert on the style that actually renders:
        </P>
        <Code
          code={`// 1.x: now fails, style is null when unset.\nexpect(widget.style, SolarIconStyle.linear);\n\n// 2.x: resolve it the way the widget does.\nfinal context = tester.element(find.byType(SolarIcon));\nexpect(widget.style ?? SolarIconTheme.of(context), SolarIconStyle.linear);`}
        />
        <P>
          If a test points the package at a <A href="#bundle-size">subset</A>, restore the defaults
          afterwards so the override cannot leak into the next test:
        </P>
        <Code code="tearDown(SolarIcon.useBundledAssets);" />
      </Sub>
    </Section>
  );
}

export function TroubleshootingSection() {
  return (
    <Section id="troubleshooting" title="Troubleshooting">
      <div className="flex flex-col gap-2.5">
        <FAQ
          q={
            <>
              &ldquo;SolarIcon received an unknown icon name&rdquo; (debug), or empty space
              (release)
            </>
          }
        >
          <p>
            The name is not in the catalog. Debug builds throw a <code>FlutterError</code> at the
            call site; release builds strip the check, so the icon renders as empty space. Prefer{" "}
            <code>SolarIcons.&lt;name&gt;</code> constants, which the analyzer checks. Retired names
            are fine. Validate names that arrive at runtime (from a server, say):
          </p>
          <Code code={`if (!SolarIcons.all.contains(name)) {\n  throw ArgumentError('Unknown icon: $name');\n}`} />
        </FAQ>
        <FAQ q={<>&ldquo;Unable to load asset: assets/icons/linear/xxx.svg&rdquo; at runtime</>}>
          <p>
            The base name exists in one style but not another (very rare upstream). Check the files
            under <code>packages/solar_iconkit/assets/icons/&#123;style&#125;/</code>. If you use a{" "}
            <A href="#bundle-size">subset</A>, re-run the tool after adding icons or styles. If the
            file is genuinely missing from the package, please{" "}
            <A href={`${REPO_URL}/issues`}>open an issue</A>.
          </p>
        </FAQ>
        <FAQ q="Icons look pixelated">
          <p>
            SVGs do not pixelate. Look for a parent applying a non-integer{" "}
            <code>Transform.scale</code> or <code>FilterQuality.none</code>.
          </p>
        </FAQ>
        <FAQ q="Icon colour does not update on theme change">
          <p>
            Pass a colour from <code>Theme.of(context)</code> (a rebuild-tracked source), not a
            captured constant. <code>SolarIcon</code> rebuilds when its <code>color</code> changes;
            the surrounding widget must also rebuild when the theme does.
          </p>
        </FAQ>
        <FAQ q="flutter_svg version conflict with another package">
          <p>
            <code>solar_iconkit</code> depends on <code>flutter_svg: ^2.0.10</code>. If a peer
            package pins a lower version, run <code>flutter pub upgrade flutter_svg</code>. If two
            packages pin incompatible ranges, use <code>dependency_overrides</code> to force one
            version.
          </p>
        </FAQ>
      </div>
      <MoreLink href={`${GITHUB_DOC.advanced}#troubleshooting`}>Advanced guide</MoreLink>
    </Section>
  );
}
