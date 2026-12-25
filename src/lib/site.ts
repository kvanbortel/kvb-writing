/**
 * Site-wide constants.
 *
 * The site is served from GitHub Pages at https://kvanbortel.github.io/kvb-writing,
 * so every URL lives under BASE_PATH. If the site ever moves to a custom domain,
 * change SITE_ORIGIN and BASE_PATH here (next.config.ts reads BASE_PATH too).
 */
export const SITE_ORIGIN = "https://kvanbortel.github.io";
export const BASE_PATH = "/kvb-writing";
export const SITE_NAME = "Kayla Writes";

/**
 * Prefixes a file in /public with the base path.
 *
 * next/image does not add basePath to `src` when images are unoptimized
 * (required for static export), so public files need the prefix by hand.
 */
export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}
