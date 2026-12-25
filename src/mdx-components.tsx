import type { MDXComponents } from "mdx/types";

/**
 * Required by @next/mdx. Styles for Markdown text come from the page that
 * displays it, so nothing is overridden here.
 */
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
