import { CATEGORY_ICONS } from "@/lib/categories";
import { A, Callout, Code, Example, MoreLink, Note, P, Section, Sub, Table } from "./primitives";
import { IconRow, SizeLadder, SolarGlyph } from "./previews";
import { GITHUB_DOC } from "./nav-data";

const CATEGORY_COUNT = Object.keys(CATEGORY_ICONS).length;

/* Widget API ----------------------------------------------------------- */

const PARAMS: [string, string, string, React.ReactNode][] = [
  [
    "name",
    "String",
    "required",
    <>
      Positional base name, e.g. <code>&apos;home-2&apos;</code>. Use <code>SolarIcons</code>{" "}
      constants for autocomplete. Retired names are redirected.
    </>,
  ],
  ["style", "SolarIconStyle?", "null", "Nearest SolarIconTheme, then linear."],
  ["size", "double?", "null", "Width and height in logical pixels. IconTheme size, then 24."],
  ["color", "Color?", "null", "IconTheme color, then Color(0xDD000000)."],
  ["opacity", "double", "1.0", "Multiplied with IconTheme.opacity. Must be 0.0 to 1.0."],
  [
    "semanticLabel",
    "String?",
    "null",
    "Read by screen readers. When null the icon is wrapped in ExcludeSemantics.",
  ],
  ["textDirection", "TextDirection?", "null", "Overrides Directionality.of(context)."],
  ["matchTextDirection", "bool", "false", "Mirror horizontally under RTL. Use for arrows."],
  ["fit", "BoxFit", "BoxFit.contain", "How the SVG is inscribed in its size box."],
  ["alignment", "AlignmentGeometry", "Alignment.center", "Alignment within the size box."],
  [
    "blendMode",
    "BlendMode",
    "BlendMode.srcIn",
    "How color is composited. srcIn recolours and keeps alpha; dst keeps the SVG's own colours.",
  ],
  [
    "shadows",
    "List<Shadow>?",
    "null",
    "Blurred, offset copies painted under the icon, like Icon.shadows.",
  ],
  ["key", "Key?", "null", "Standard widget key."],
];

export function WidgetApiSection() {
  return (
    <Section
      id="widget-api"
      title="Widget API"
      lead={
        <>
          <code>SolarIcon</code> is a <code>const</code>, immutable <code>StatelessWidget</code>.
          Everything except the positional <code>name</code> is optional.
        </>
      }
    >
      <Sub id="parameters" title="Parameters">
        <Table
          head={["Parameter", "Type", "Default", "Notes"]}
          mono={[0, 1, 2]}
          minWidth={720}
          rows={PARAMS.map(([n, t, d, notes]) => [n, t, d, notes])}
        />
        <MoreLink href={`${GITHUB_DOC.api}#solaricon-widget`}>Full API reference</MoreLink>
      </Sub>

      <Sub id="resolution" title="How values resolve">
        <P>Resolution matches Flutter&apos;s own <code>Icon</code> widget:</P>
        <ol className="ml-5 flex list-decimal flex-col gap-1.5 text-[15px] leading-relaxed text-foreground/90 marker:text-muted-foreground">
          <li>A value passed on the widget always wins.</li>
          <li>
            Otherwise the nearest theme supplies it: <code>IconTheme.of(context)</code> for size,
            colour and opacity, <code>SolarIconTheme.of(context)</code> for style.
          </li>
          <li>
            Otherwise the defaults apply: 24 px, <code>Color(0xDD000000)</code>,{" "}
            <code>SolarIconStyle.linear</code>.
          </li>
        </ol>
        <P>
          Opacity is <em>multiplied</em> across both sources: <code>opacity: 0.5</code> on the
          widget under <code>IconThemeData(opacity: 0.8)</code> renders at 0.4.
        </P>
        <P>
          The constructor is <code>const</code>, so icons in const contexts are reused across
          rebuilds instead of being reallocated:
        </P>
        <Code
          code={`class HomeButton extends StatelessWidget {\n  const HomeButton({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return const SolarIcon(SolarIcons.home2);\n  }\n}`}
        />
      </Sub>

      <Sub id="default-style" title="Default style: SolarIconTheme">
        <P>
          <code>SolarIconTheme</code> supplies the style for a subtree. An explicit{" "}
          <code>style:</code> always wins, and the nearest theme applies when they nest:
        </P>
        <Example
          label="Rendered result: home icon in linear, bold, then broken"
          code={`SolarIconTheme(\n  style: SolarIconStyle.linear,\n  child: Column(\n    children: [\n      // linear, from the theme\n      SolarIcon(SolarIcons.home2),\n      // bold, explicit wins\n      SolarIcon(SolarIcons.home2, style: SolarIconStyle.bold),\n      // broken, nearest theme wins\n      SolarIconTheme(\n        style: SolarIconStyle.broken,\n        child: SolarIcon(SolarIcons.home2),\n      ),\n    ],\n  ),\n)`}
          preview={
            <div className="flex flex-col items-center gap-3">
              <SolarGlyph icon="home-2-linear" size={28} />
              <SolarGlyph icon="home-2-bold" size={28} />
              <SolarGlyph icon="home-2-broken" size={28} />
            </div>
          }
        />
        <Table
          head={["Member", "Returns", "Meaning"]}
          mono={[0, 1]}
          minWidth={560}
          rows={[
            ["SolarIconTheme.of(context)", "SolarIconStyle", "Nearest theme's style, or linear if there is none."],
            ["SolarIconTheme.maybeOf(context)", "SolarIconStyle?", "Nearest theme's style, or null if there is none."],
          ]}
        />
        <P>
          For a project-wide primitive that also fixes size and colour, wrap it once and leave{" "}
          <code>style</code> unset so <code>SolarIconTheme</code> still governs it:
        </P>
        <Code
          code={`class AppIcon extends StatelessWidget {\n  const AppIcon(this.name, {super.key});\n\n  final String name;\n\n  @override\n  Widget build(BuildContext context) => SolarIcon(\n        name,\n        size: 24,\n        color: Theme.of(context).colorScheme.onSurface,\n      );\n}`}
        />
      </Sub>

      <Sub id="coloring" title="Coloring and IconTheme">
        <P>Four progressively more integrated approaches:</P>
        <Example
          wide
          label="Rendered result: red heart, blue star, settings in the primary colour, and a purple bold-duotone rocket"
          code={`// 1. Explicit\nSolarIcon(SolarIcons.heart, color: Colors.red)\n\n// 2. Inherited from an ambient IconTheme\nIconTheme(\n  data: const IconThemeData(color: Colors.blueAccent),\n  child: SolarIcon(SolarIcons.star),\n)\n\n// 3. Theme-driven: recolours with the theme\nSolarIcon(\n  SolarIcons.settings,\n  color: Theme.of(context).colorScheme.primary,\n)\n\n// 4. Duotone keeps its 50% accent under any colour\nSolarIcon(\n  SolarIcons.rocket,\n  style: SolarIconStyle.boldDuotone,\n  color: Colors.deepPurple,\n)`}
          preview={
            <IconRow>
              <SolarGlyph icon="heart-linear" size={32} className="text-red-500" />
              <SolarGlyph icon="star-linear" size={32} className="text-blue-500" />
              <SolarGlyph icon="settings-linear" size={32} className="text-brand" />
              <SolarGlyph icon="rocket-bold-duotone" size={32} className="text-violet-700" />
            </IconRow>
          }
        />
        <P>
          Under <code>MaterialApp</code>, <code>IconTheme.of(context)</code> returns{" "}
          <code>Theme.of(context).iconTheme</code>, so one <code>iconTheme</code> on{" "}
          <code>ThemeData</code> themes every <code>SolarIcon</code> in the app:
        </P>
        <Code
          code={`MaterialApp(\n  theme: ThemeData(\n    iconTheme: const IconThemeData(\n      color: Colors.black87,\n      size: 24,\n      opacity: 0.9,\n    ),\n  ),\n  home: const MyApp(),\n)`}
        />
        <Note>
          Internally the widget applies <code>ColorFilter.mode(color, blendMode)</code>. With the
          default <code>BlendMode.srcIn</code> the source alpha is kept, which is why the duotone
          accent path (<code>opacity=&quot;0.5&quot;</code>) stays two-tone in any colour.
        </Note>
      </Sub>

      <Sub id="sizing" title="Sizing">
        <P>
          <code>size</code> sets width and height. Every Solar icon has a 24 × 24 viewBox and scales
          uniformly, so any positive size stays crisp.
        </P>
        <Example
          wide
          label="Rendered result: the home icon at 16, 20, 24, 32 and 48 px"
          code={`SolarIcon(SolarIcons.home2, size: 16)  // dense UI, tables\nSolarIcon(SolarIcons.home2, size: 20)  // buttons\nSolarIcon(SolarIcons.home2, size: 24)  // default\nSolarIcon(SolarIcons.home2, size: 32)  // toolbars\nSolarIcon(SolarIcons.home2, size: 48)  // section headers`}
          preview={<SizeLadder />}
        />
        <P>To follow the user&apos;s text scale, drive <code>size</code> from <code>MediaQuery</code>:</P>
        <Code
          code={`Builder(builder: (context) {\n  final scale = MediaQuery.textScalerOf(context).scale(1);\n  return SolarIcon(SolarIcons.home2, size: 24 * scale);\n})`}
        />
      </Sub>

      <Sub id="static-helpers" title="Static helpers">
        <Table
          head={["Member", "Purpose"]}
          mono={[0]}
          minWidth={560}
          rows={[
            ["SolarIcon.assetPath(name, style)", "Asset path for an icon, with retired names resolved. For precaching or custom widgets."],
            ["SolarIcon.resolveName(name)", "Maps a retired name to the current one; returns current names unchanged."],
            ["SolarIcon.packageName", "The string 'solar_iconkit'."],
            ["SolarIcon.assetBasePath", "Folder the SVGs load from. Default 'assets/icons'. Change it for a subset."],
            ["SolarIcon.assetPackage", "Package the SVGs load from, or null for your app's own bundle."],
            ["SolarIcon.useBundledAssets()", "Restores the two settings above to the package defaults."],
          ]}
        />
        <Note>
          Set <code>assetBasePath</code> and <code>assetPackage</code> once before{" "}
          <code>runApp</code>, not per frame. See{" "}
          <A href="#bundle-size">Shipping only what you use</A>.
        </Note>
      </Sub>

      <Sub id="unknown-names" title="Unknown names">
        <P>
          In debug builds an unknown name throws a <code>FlutterError</code> that points at the
          call site. Release builds strip the check, so a bad name renders as empty space.
        </P>
        <Code
          code={`// Debug: FlutterError, "SolarIcon received an unknown icon name".\n// Release: an empty box of the requested size.\nSolarIcon('totally-typoed-name')`}
        />
        <P>
          Prefer <code>SolarIcons.xxx</code> constants: the analyzer catches typos before the app
          runs. Retired names are fine, they are redirected.
        </P>
      </Sub>
    </Section>
  );
}

/* Styles --------------------------------------------------------------- */

const STYLES = [
  { id: "linear", label: "Linear", dart: "linear", use: "1.5 px stroke, no fill. The default; UI chrome, tab bars, dense screens." },
  { id: "outline", label: "Outline", dart: "outline", use: "Linear's silhouette as a filled outline. A slightly heavier line." },
  { id: "broken", label: "Broken", dart: "broken", use: "Stroke with deliberate gaps. Friendly UIs and empty states." },
  { id: "bold", label: "Bold", dart: "bold", use: "Solid fill. Selected and active states, primary actions." },
  { id: "line-duotone", label: "Line Duotone", dart: "lineDuotone", use: "Stroke plus a 50% accent. Depth without going solid." },
  { id: "bold-duotone", label: "Bold Duotone", dart: "boldDuotone", use: "Fill plus a 50% accent. Feature highlights, onboarding, heroes." },
];

export function StylesSection() {
  return (
    <Section
      id="styles"
      title="Styles"
      lead="Use linear for chrome, promote to bold for selected states, and keep bold duotone for hero moments."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        {STYLES.map((s) => (
          <div key={s.id} className="flex flex-col gap-2.5 rounded-[14px] border border-border bg-card p-4">
            <SolarGlyph icon={`heart-${s.id}`} size={32} />
            <strong className="text-[15px] font-semibold leading-none">{s.label}</strong>
            <span className="text-[13px] leading-[1.45] text-muted-foreground">{s.use}</span>
            <span className="mt-auto font-mono text-[13px] text-muted-foreground">
              SolarIconStyle.{s.dart}
            </span>
          </div>
        ))}
      </div>

      <Sub id="style-enum" title="SolarIconStyle">
        <P>
          Each enum value maps to an asset folder through <code>folderName</code>. The widget uses
          it internally; you rarely need it outside precaching or tooling.
        </P>
        <Code
          code={`SolarIconStyle.linear.folderName       // 'linear'\nSolarIconStyle.lineDuotone.folderName  // 'line_duotone'\n\nfor (final style in SolarIconStyle.values) {\n  print('\${style.name} -> \${style.folderName}');\n}`}
        />
        <MoreLink href={`${GITHUB_DOC.api}#style-guide`}>Style guide in the API reference</MoreLink>
      </Sub>
    </Section>
  );
}

/* Naming --------------------------------------------------------------- */

export function NamingSection() {
  return (
    <Section
      id="naming"
      title="Icon naming"
      lead={
        <>
          Solar names are kebab-case (<code>alt-arrow-down</code>, <code>home-2</code>). The
          package exposes each one as a camelCase <code>static const String</code> on{" "}
          <code>SolarIcons</code>, with a doc comment naming the source icon.
        </>
      }
    >
      <Sub id="naming-rules" title="Naming rules">
        <Table
          head={["Solar name", "Dart identifier", "Rule"]}
          mono={[0, 1]}
          rows={[
            ["home", "home", "Plain identifier"],
            ["home-2", "home2", "kebab-case to camelCase"],
            ["alt-arrow-down", "altArrowDown", "Multi-word camelCase"],
            ["case", "caseIcon", "Dart reserved word gets an Icon suffix"],
            ["duplicate", "duplicate2", "Collision resolved with a numeric suffix"],
            ["4k", "i4k", "Leading digit prefixed with i (now a deprecated alias of fourK)"],
          ]}
        />
        <P>
          On the web (and in this browser) the same icons use Iconify ids of the form{" "}
          <code>solar:&lt;name&gt;-&lt;style&gt;</code>:
        </P>
        <Code
          code={`solar:home-2-linear\nsolar:home-2-outline\nsolar:home-2-broken\nsolar:home-2-bold\nsolar:home-2-line-duotone\nsolar:home-2-bold-duotone`}
        />
      </Sub>

      <Sub id="retired-names" title="Retired names">
        <P>
          Solar renames icons upstream from time to time. Old names keep working: each one stays
          as a <code>@Deprecated</code> constant whose value is the <em>new</em> name, and raw
          strings are redirected through <code>SolarIcons.legacyAliases</code>. Nothing is ever
          removed from that map, so a name that worked in any past release still works.
        </P>
        <Code
          code={`SolarIcons.magnifer;   // deprecated, == 'magnifier'\nSolarIcons.magnifier;  // current\n\nSolarIcon('magnifer')                       // renders magnifier\nSolarIcons.legacyAliases['sidebar'];       // 'panel-text-right'\nSolarIcon.resolveName('chat-dots');        // 'chat-square-dots'`}
        />
      </Sub>

      <Sub id="categories" title="Categories">
        <P>
          Solar groups its icons into {CATEGORY_COUNT} categories, and the package ships that
          grouping as a const map, so a sectioned picker needs no network call.
        </P>
        <Code
          code={`SolarIcons.categories.keys;            // 'Arrows', 'Weather', 'UI', ...\nSolarIcons.categories['Arrows']!;      // every icon in that category\n\nSolarIcons.categoryOf('home-2');       // 'UI'\nSolarIcons.categoryOf('magnifier');    // 'Search'\nSolarIcons.categoryOf('magnifer');     // 'Search' (retired names resolve too)\nSolarIcons.categoryOf('not-an-icon');  // null`}
        />
        <Note>
          Every name in <code>categories</code> is also in <code>SolarIcons.all</code>. One icon
          kept for backwards compatibility after upstream hid it (<code>trellis</code>) belongs to
          no category.
        </Note>
        <Callout tone="warn">
          Code that reads <code>SolarIcons.all</code>, <code>categories</code> or{" "}
          <code>legacyAliases</code> builds icon names at runtime, which the{" "}
          <A href="#bundle-size">subset tool</A> cannot trace. It refuses to run rather than ship
          blank squares; use <code>--all</code> there.
        </Callout>
      </Sub>

      <Sub id="icon-picker" title="Building an icon picker">
        <P>The core loop of a searchable picker:</P>
        <Code
          code={`class IconPicker extends StatefulWidget {\n  const IconPicker({super.key, required this.onPicked});\n  final ValueChanged<String> onPicked;\n\n  @override\n  State<IconPicker> createState() => _IconPickerState();\n}\n\nclass _IconPickerState extends State<IconPicker> {\n  String _query = '';\n  SolarIconStyle _style = SolarIconStyle.linear;\n\n  List<String> get _matches {\n    final all = List<String>.from(SolarIcons.all);\n    if (_query.isEmpty) return all;\n    final q = _query.toLowerCase();\n    return <String>[\n      for (final n in all) if (n.contains(q)) n,\n    ];\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    return Column(\n      children: [\n        TextField(onChanged: (v) => setState(() => _query = v)),\n        Expanded(\n          child: GridView.builder(\n            gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(\n              maxCrossAxisExtent: 96,\n            ),\n            itemCount: _matches.length,\n            itemBuilder: (context, i) {\n              final name = _matches[i];\n              return InkWell(\n                onTap: () => widget.onPicked(name),\n                child: SolarIcon(name, style: _style, size: 36),\n              );\n            },\n          ),\n        ),\n      ],\n    );\n  }\n}`}
        />
        <MoreLink href={`${GITHUB_DOC.advanced}#building-an-icon-picker`}>
          Picker notes in the advanced guide
        </MoreLink>
      </Sub>
    </Section>
  );
}
