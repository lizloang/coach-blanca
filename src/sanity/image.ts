import { createImageUrlBuilder } from "@sanity/image-url";
import type { ImageRef } from "@/lib/types";
import { dataset, projectId } from "./env";

const builder = createImageUrlBuilder({ projectId, dataset });

type SanityImage = {
  asset?: {
    _ref?: string;
    metadata?: { dimensions?: { width: number; height: number } };
  };
  alt?: string;
};

/** Turns a Sanity image (with dereferenced asset metadata) into an ImageRef. */
export function toImageRef(image: SanityImage | null | undefined, fallbackAlt: string): ImageRef | undefined {
  const dims = image?.asset?.metadata?.dimensions;
  if (!image?.asset || !dims) return undefined;
  return {
    url: builder.image(image).auto("format").url(),
    alt: image.alt || fallbackAlt,
    width: dims.width,
    height: dims.height,
  };
}
