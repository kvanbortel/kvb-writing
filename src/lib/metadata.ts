import type { Metadata } from "next";
import { BASE_PATH, SITE_NAME, asset } from "./site";

export const DEFAULT_TITLE = `${SITE_NAME} | Writer & Storyteller`;
export const DEFAULT_DESCRIPTION =
  "Kayla Van Bortel's writing portfolio and blog. Exploring storytelling through fantasy novels, short fiction, and interactive narratives.";

const OG_IMAGE = {
  url: asset("/Kayla2023.jpg"),
  width: 600,
  height: 900,
  alt: "Kayla Van Bortel",
};

interface PageMetadataOptions {
  /** Page title; omit for the home page to use the site's default title. */
  title?: string;
  description: string;
  /** Route path without the base path, e.g. "/about". Use "/" for home. */
  path: string;
}

/**
 * Builds a page's metadata: title, description, canonical URL, and
 * Open Graph / Twitter tags.
 *
 * Next.js replaces a parent's `openGraph` object instead of merging it, so
 * every page needs the full set (including the preview image), not just a
 * title and description.
 */
export function pageMetadata({ title, description, path }: PageMetadataOptions): Metadata {
  const url = `${BASE_PATH}${path}`;
  const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
