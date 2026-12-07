/// Every number and licence line the site prints about the package, in one
/// place. A catalog sync (see the "Sync the catalog with solar_iconkit x.y.z"
/// commits) updates this file instead of hunting through page copy.
///
/// ICON_COUNT is the icons a visitor can browse: the package's catalog minus
/// names Iconify hides from its categories (the package keeps those so old
/// code compiles, but they have no tile here).

export const PACKAGE_VERSION = "2.2.0";
export const ICON_COUNT = 1692;
export const STYLE_COUNT = 6;
export const SVG_COUNT = 10326;
export const MIN_FLUTTER = "3.27";
export const MIN_DART = "3.6";

export const ICON_COUNT_LABEL = ICON_COUNT.toLocaleString("en-US");

/// The Solar icons are CC BY 4.0 (480 Design); the package code is MIT.
export const ICON_LICENSE = "CC BY 4.0";
export const CODE_LICENSE = "MIT";
export const LICENSE_SHORT = `Icons ${ICON_LICENSE} · Code ${CODE_LICENSE}`;
export const ATTRIBUTION =
  "Icons: Solar by 480 Design, licensed under CC BY 4.0.";
export const SOLAR_SOURCE_URL =
  "https://www.figma.com/community/file/1166831539721848736";
export const CC_BY_URL = "https://creativecommons.org/licenses/by/4.0/";

export const PUB_URL = "https://pub.dev/packages/solar_iconkit";
export const REPO_URL = "https://github.com/sovanken/solar_iconkit";
export const SITE_REPO_URL = "https://github.com/sovanken/solar-icons-web";
