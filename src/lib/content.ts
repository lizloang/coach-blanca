import { cacheLife, cacheTag } from "next/cache";
import { defaultContent } from "@/content/defaults";
import { mergeContent, type RemoteContent } from "@/lib/merge";
import type { ImageRef, Municipality, SiteContent } from "@/lib/types";
import { client } from "@/sanity/client";
import { toImageRef } from "@/sanity/image";
import { siteContentQuery } from "@/sanity/queries";

export const CONTENT_TAG = "sanity";

type RawImage = Parameters<typeof toImageRef>[0];
type RawContent = Omit<RemoteContent, "settings" | "gallery" | "testimonials"> & {
  settings?:
    | (NonNullable<RemoteContent["settings"]> & {
        heroImage?: RawImage;
        aboutImage?: RawImage;
      })
    | null;
  testimonials?: (Omit<NonNullable<RemoteContent["testimonials"]>[number], "photo"> & { photo?: RawImage })[];
  gallery?: { image?: RawImage }[];
};

function normalize(raw: RawContent): RemoteContent {
  return {
    ...raw,
    settings: raw.settings && {
      ...raw.settings,
      heroImage: toImageRef(raw.settings.heroImage, "Coach Blanca Mejía entrenando"),
      aboutImage: toImageRef(raw.settings.aboutImage, "Coach Blanca Mejía"),
    },
    testimonials: raw.testimonials?.map((t) => ({
      ...t,
      photo: toImageRef(t.photo, t.name ?? ""),
    })),
    gallery: raw.gallery
      ?.map((g) => toImageRef(g.image, "Asesorada de Coach Blanca entrenando"))
      .filter((img): img is ImageRef => Boolean(img)),
  };
}

/**
 * All site content. Cached; a Sanity webhook hitting /api/revalidate
 * refreshes it as soon as Blanca publishes a change.
 */
export async function getSiteContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("hours");

  if (!client) return defaultContent;
  try {
    const raw = await client.fetch<RawContent>(siteContentQuery);
    return mergeContent(defaultContent, normalize(raw));
  } catch (error) {
    // Never take the site down because the CMS is unreachable.
    console.error("[content] Sanity fetch failed, using defaults", error);
    return defaultContent;
  }
}

export async function getMunicipality(slug: string): Promise<Municipality | undefined> {
  const { municipalities } = await getSiteContent();
  return municipalities.find((m) => m.slug === slug);
}
