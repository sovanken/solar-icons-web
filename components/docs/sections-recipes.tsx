import { Callout, Code, Example, MoreLink, Note, P, Section, Sub } from "./primitives";
import {
  AppBarPreview,
  ButtonsPreview,
  DialogPreview,
  LikeToggle,
  ListTilePreview,
  NavBarPreview,
  ShadowPreview,
  TabBarPreview,
  TextFieldPreview,
} from "./previews";
import { GITHUB_DOC } from "./nav-data";
import { EffectGallery } from "./effect-gallery";

export function ButtonsListsSection() {
  return (
    <Section
      id="buttons-lists"
      title="Buttons and lists"
      lead="Copy-paste patterns for Material widgets. SolarIcon drops in anywhere an Icon goes."
    >
      <Sub id="in-buttons" title="Buttons">
        <Example
          wide
          label="Rendered result: a trash icon button, a filled Download button and an outlined Share button"
          code={`IconButton(\n  onPressed: onDelete,\n  icon: SolarIcon(SolarIcons.trashBinTrash),\n  tooltip: 'Delete',\n)\n\nFilledButton.icon(\n  onPressed: onDownload,\n  icon: SolarIcon(\n    SolarIcons.download,\n    size: 18,\n    color: Colors.white,\n  ),\n  label: const Text('Download'),\n)\n\nOutlinedButton.icon(\n  onPressed: onShare,\n  icon: SolarIcon(SolarIcons.share, size: 18),\n  label: const Text('Share'),\n)`}
          preview={<ButtonsPreview />}
        />
        <P>Segmented button:</P>
        <Code
          code={`SegmentedButton<int>(\n  segments: [\n    ButtonSegment(\n      value: 0,\n      icon: SolarIcon(SolarIcons.listCheck, size: 16),\n      label: const Text('List'),\n    ),\n    ButtonSegment(\n      value: 1,\n      icon: SolarIcon(SolarIcons.widget5, size: 16),\n      label: const Text('Grid'),\n    ),\n  ],\n  selected: {selectedView},\n  onSelectionChanged: (s) => setState(() => selectedView = s.first),\n)`}
        />
      </Sub>

      <Sub id="in-lists" title="Lists and drawers">
        <Example
          wide
          label="Rendered result: a list tile with an amber folder, Documents, 12 files, and a chevron"
          code={`ListTile(\n  leading: SolarIcon(\n    SolarIcons.folder,\n    style: SolarIconStyle.boldDuotone,\n    color: Colors.amber,\n  ),\n  title: const Text('Documents'),\n  subtitle: const Text('12 files'),\n  trailing: SolarIcon(SolarIcons.altArrowRight, size: 18),\n  onTap: () {},\n)`}
          preview={<ListTilePreview />}
        />
        <P>
          In a <code>Drawer</code>, wrap it in an <code>IconTheme</code> to size every icon at once:
        </P>
        <Code
          code={`IconTheme(\n  data: const IconThemeData(size: 22),\n  child: Drawer(\n    child: ListView(\n      children: [\n        const DrawerHeader(child: Text('Menu')),\n        ListTile(\n          leading: SolarIcon(SolarIcons.home2),\n          title: const Text('Home'),\n          onTap: () {},\n        ),\n        ListTile(\n          leading: SolarIcon(SolarIcons.settings),\n          title: const Text('Settings'),\n          onTap: () {},\n        ),\n        ListTile(\n          leading: SolarIcon(SolarIcons.logout),\n          title: const Text('Sign out'),\n          onTap: () {},\n        ),\n      ],\n    ),\n  ),\n)`}
        />
      </Sub>

      <Sub id="in-cards" title="Cards and dialogs">
        <Example
          wide
          label="Rendered result: a dialog with an orange warning triangle, Delete this item?, and Cancel and Delete actions"
          code={`AlertDialog(\n  icon: SolarIcon(\n    SolarIcons.dangerTriangle,\n    style: SolarIconStyle.boldDuotone,\n    size: 40,\n    color: Colors.orange,\n  ),\n  title: const Text('Delete this item?'),\n  content: const Text('This action cannot be undone.'),\n  actions: [\n    TextButton(\n      onPressed: () {},\n      child: const Text('Cancel'),\n    ),\n    FilledButton(\n      onPressed: () {},\n      child: const Text('Delete'),\n    ),\n  ],\n)`}
          preview={<DialogPreview />}
        />
        <Code
          code={`Card(\n  child: Padding(\n    padding: const EdgeInsets.all(16),\n    child: Row(\n      children: [\n        SolarIcon(\n          SolarIcons.rocket,\n          style: SolarIconStyle.boldDuotone,\n          size: 40,\n          color: Theme.of(context).colorScheme.primary,\n        ),\n        const SizedBox(width: 16),\n        const Expanded(child: Text('Deploy to production')),\n      ],\n    ),\n  ),\n)`}
        />
        <MoreLink href={GITHUB_DOC.recipes}>All recipes</MoreLink>
      </Sub>
    </Section>
  );
}

export function AppBarsSection() {
  return (
    <Section id="app-bars" title="App bars and nav bars">
      <Sub id="nav-bar" title="Navigation bar">
        <P>
          Swap <code>linear</code> (idle) for <code>bold</code> (selected): a weight-based
          selection cue that reads well in Material 3 bars.
        </P>
        <Example
          wide
          label="Rendered result: a navigation bar with Home selected in bold, Search and Profile in linear"
          code={`NavigationBar(\n  selectedIndex: _index,\n  onDestinationSelected: (i) =>\n      setState(() => _index = i),\n  destinations: const [\n    NavigationDestination(\n      icon: SolarIcon(SolarIcons.home2),\n      selectedIcon: SolarIcon(\n        SolarIcons.home2,\n        style: SolarIconStyle.bold,\n      ),\n      label: 'Home',\n    ),\n    NavigationDestination(\n      icon: SolarIcon(SolarIcons.magnifier),\n      selectedIcon: SolarIcon(\n        SolarIcons.magnifier,\n        style: SolarIconStyle.bold,\n      ),\n      label: 'Search',\n    ),\n    NavigationDestination(\n      icon: SolarIcon(SolarIcons.user),\n      selectedIcon: SolarIcon(\n        SolarIcons.user,\n        style: SolarIconStyle.bold,\n      ),\n      label: 'Profile',\n    ),\n  ],\n)`}
          preview={<NavBarPreview />}
        />
        <Note>
          <code>NavigationRail</code> follows the same pattern with <code>icon</code> and{" "}
          <code>selectedIcon</code>.
        </Note>
      </Sub>

      <Sub id="app-bar" title="App bar">
        <Example
          wide
          label="Rendered result: an app bar with a menu icon, the title Solar, and bell and settings actions"
          code={`AppBar(\n  leading: IconButton(\n    icon: const SolarIcon(SolarIcons.hamburgerMenu),\n    onPressed: () =>\n        Scaffold.of(context).openDrawer(),\n  ),\n  title: const Text('Solar'),\n  actions: [\n    IconButton(\n      icon: const SolarIcon(SolarIcons.bell),\n      onPressed: () {},\n    ),\n    IconButton(\n      icon: const SolarIcon(SolarIcons.settings),\n      onPressed: () {},\n    ),\n  ],\n)`}
          preview={<AppBarPreview />}
        />
      </Sub>

      <Sub id="tab-bar" title="Tab bar">
        <Example
          wide
          label="Rendered result: a tab bar with gallery, video library and music library tabs"
          code={`TabBar(\n  tabs: const [\n    Tab(icon: SolarIcon(SolarIcons.gallery)),\n    Tab(icon: SolarIcon(SolarIcons.videoLibrary)),\n    Tab(icon: SolarIcon(SolarIcons.musicLibrary2)),\n  ],\n)`}
          preview={<TabBarPreview />}
        />
      </Sub>
    </Section>
  );
}

export function TextFieldsSection() {
  return (
    <Section id="text-fields" title="Text fields">
      <Example
        wide
        label="Rendered result: an outlined search field with a magnifier prefix and a clear button"
        code={`TextField(\n  decoration: InputDecoration(\n    prefixIcon: Padding(\n      padding: const EdgeInsets.all(12),\n      child: SolarIcon(SolarIcons.magnifier, size: 18),\n    ),\n    suffixIcon: IconButton(\n      icon: const SolarIcon(SolarIcons.closeCircle, size: 18),\n      onPressed: _clear,\n    ),\n    hintText: 'Search...',\n    border: const OutlineInputBorder(),\n  ),\n)`}
        preview={<TextFieldPreview />}
      />
      <Note>
        <code>prefixIcon</code> and <code>suffixIcon</code> get a fixed box by default. Wrap the
        icon in <code>Padding</code> or set <code>prefixIconConstraints</code> for custom sizing.
      </Note>
    </Section>
  );
}

export function CustomEffectsSection() {
  return (
    <Section
      id="custom-effects"
      title="Custom effects"
      lead={
        <>
          <code>SolarIcon</code> composes with Flutter&apos;s paint pipeline: its own{" "}
          <code>shadows</code> and <code>blendMode</code>, plus <code>ShaderMask</code>,{" "}
          <code>BoxDecoration</code> and <code>BackdropFilter</code>. No extra packages.
        </>
      }
    >
      <Sub id="effect-gallery" title="Effect gallery">
        <EffectGallery />
      </Sub>

      <Sub id="shadows" title="Drop shadows">
        <Example
          label="Rendered result: a red bold heart with a soft drop shadow"
          code={`SolarIcon(\n  SolarIcons.heart,\n  style: SolarIconStyle.bold,\n  color: Colors.red,\n  shadows: const [\n    Shadow(\n      color: Colors.black26,\n      blurRadius: 6,\n      offset: Offset(0, 2),\n    ),\n  ],\n)`}
          preview={<ShadowPreview />}
        />
        <Note>
          Cheap for one or two shadows. Each shadow is a separate filtered pass, so keep the list
          short in scrolling lists.
        </Note>
      </Sub>

      <Sub id="blend-modes" title="Blend modes">
        <Code
          code={`// Default: flat colour replacement (BlendMode.srcIn).\nSolarIcon(SolarIcons.rocket, color: Colors.blue)\n\n// Multiply: blends with what is behind it. Good over textures and gradients.\nSolarIcon(\n  SolarIcons.rocket,\n  color: Colors.blue,\n  blendMode: BlendMode.multiply,\n)\n\n// Dst: keep the SVG's own colours and ignore color.\nSolarIcon(SolarIcons.rocket, blendMode: BlendMode.dst)`}
        />
      </Sub>

      <Sub id="animation" title="Animated transitions">
        <Example
          label="Interactive preview: a heart that switches between linear and red bold when tapped"
          code={`AnimatedSwitcher(\n  duration: const Duration(milliseconds: 200),\n  child: SolarIcon(\n    SolarIcons.heart,\n    key: ValueKey(_liked ? 'bold' : 'linear'),\n    style: _liked ? SolarIconStyle.bold : SolarIconStyle.linear,\n    color: _liked ? Colors.red : null,\n  ),\n)`}
          preview={<LikeToggle />}
        />
        <P>Animate size with a tween rather than a raw per-frame controller value:</P>
        <Code
          code={`TweenAnimationBuilder<double>(\n  tween: Tween(begin: 24, end: _big ? 48 : 24),\n  duration: const Duration(milliseconds: 250),\n  curve: Curves.easeOutCubic,\n  builder: (context, size, _) => SolarIcon(SolarIcons.home2, size: size),\n)`}
        />
      </Sub>

      <Callout>
        Wrapper widgets (<code>ShaderMask</code>, <code>Container</code>, <code>Stack</code>) are
        not const, but the <code>SolarIcon</code> inside can stay <code>const</code> when its
        arguments are compile-time constants, so Flutter still skips needless rebuilds.
      </Callout>
    </Section>
  );
}
