import { REPO_URL } from "@/lib/site-stats";

/// The docs page outline: left-nav groups, their sections (h2) and each
/// section's sub-headings (h3). The scroll-spy, the left nav, the mobile
/// section picker and the "On this page" rail all read from this one list,
/// so a heading added to the page must also be added here (in page order).

export interface DocAnchor {
  id: string;
  label: string;
}

export interface DocSection extends DocAnchor {
  subs?: DocAnchor[];
}

export interface DocGroup {
  label: string;
  sections: DocSection[];
}

export const DOC_GROUPS: DocGroup[] = [
  {
    label: "Start",
    sections: [
      {
        id: "introduction",
        label: "Introduction",
      },
      {
        id: "installation",
        label: "Installation",
        subs: [
          { id: "other-dependencies", label: "Other ways to depend" },
          { id: "upgrading", label: "Upgrading and versioning" },
          { id: "license", label: "License and attribution" },
        ],
      },
      {
        id: "quickstart",
        label: "Quick start",
        subs: [{ id: "house-style", label: "Set a house style" }],
      },
    ],
  },
  {
    label: "Reference",
    sections: [
      {
        id: "widget-api",
        label: "Widget API",
        subs: [
          { id: "parameters", label: "Parameters" },
          { id: "resolution", label: "How values resolve" },
          { id: "default-style", label: "Default style" },
          { id: "coloring", label: "Coloring and IconTheme" },
          { id: "sizing", label: "Sizing" },
          { id: "static-helpers", label: "Static helpers" },
          { id: "unknown-names", label: "Unknown names" },
        ],
      },
      {
        id: "styles",
        label: "Styles",
        subs: [{ id: "style-enum", label: "SolarIconStyle" }],
      },
      {
        id: "naming",
        label: "Icon naming",
        subs: [
          { id: "naming-rules", label: "Naming rules" },
          { id: "retired-names", label: "Retired names" },
          { id: "categories", label: "Categories" },
          { id: "icon-picker", label: "Building an icon picker" },
        ],
      },
    ],
  },
  {
    label: "Recipes",
    sections: [
      {
        id: "buttons-lists",
        label: "Buttons and lists",
        subs: [
          { id: "in-buttons", label: "Buttons" },
          { id: "in-lists", label: "Lists and drawers" },
          { id: "in-cards", label: "Cards and dialogs" },
        ],
      },
      {
        id: "app-bars",
        label: "App bars and nav bars",
        subs: [
          { id: "nav-bar", label: "Navigation bar" },
          { id: "app-bar", label: "App bar" },
          { id: "tab-bar", label: "Tab bar" },
        ],
      },
      { id: "text-fields", label: "Text fields" },
      {
        id: "custom-effects",
        label: "Custom effects",
        subs: [
          { id: "effect-gallery", label: "Effect gallery" },
          { id: "shadows", label: "Drop shadows" },
          { id: "blend-modes", label: "Blend modes" },
          { id: "animation", label: "Animated transitions" },
        ],
      },
    ],
  },
  {
    label: "Guides",
    sections: [
      { id: "accessibility", label: "Accessibility" },
      { id: "rtl", label: "RTL" },
      {
        id: "performance",
        label: "Performance and bundle size",
        subs: [
          { id: "performance-notes", label: "Performance notes" },
          { id: "precaching", label: "Precaching" },
          { id: "bundle-size", label: "Shipping only what you use" },
        ],
      },
      {
        id: "testing",
        label: "Testing",
        subs: [
          { id: "golden-tests", label: "Golden tests" },
          { id: "testing-upgrade", label: "Upgrading tests from 1.x" },
        ],
      },
      { id: "troubleshooting", label: "Troubleshooting" },
    ],
  },
];

/// Every anchor in page order: section, then its subs.
export const DOC_ANCHOR_IDS: string[] = DOC_GROUPS.flatMap((g) =>
  g.sections.flatMap((s) => [s.id, ...(s.subs ?? []).map((x) => x.id)]),
);

/// Anchor id -> the section (h2) that contains it.
export const SECTION_OF: Record<string, string> = Object.fromEntries(
  DOC_GROUPS.flatMap((g) =>
    g.sections.flatMap((s) => [
      [s.id, s.id] as const,
      ...(s.subs ?? []).map((x) => [x.id, s.id] as const),
    ]),
  ),
);

const REPO_BLOB = `${REPO_URL}/blob/main`;

export const GITHUB_DOC = {
  readme: `${REPO_BLOB}/README.md`,
  api: `${REPO_BLOB}/doc/api.md`,
  recipes: `${REPO_BLOB}/doc/recipes.md`,
  advanced: `${REPO_BLOB}/doc/advanced.md`,
  migration: `${REPO_BLOB}/doc/migration.md`,
  changelog: `${REPO_BLOB}/CHANGELOG.md`,
} as const;
