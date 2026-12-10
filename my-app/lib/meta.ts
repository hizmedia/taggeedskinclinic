import type { Metadata } from "next";

// Where this pitch is published. Used for absolute og:url and og:image links,
// which LinkedIn, WhatsApp, iMessage and Slack need for link previews.
export const SITE_URL = "https://taggedskinclinic.hizmedia.com";
export const SITE_NAME = "Tagged Skin Clinic × Hizmedia";

/**
 * Full link-preview metadata for one page. Next merges metadata shallowly, so each page
 * sets its own complete openGraph and twitter objects; the preview image itself comes
 * from the opengraph-image.tsx file in the same route folder.
 */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_GB",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
