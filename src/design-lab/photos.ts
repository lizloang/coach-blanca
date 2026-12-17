import type { ImageRef } from "@/lib/types";

/*
 * The only photo of Blanca we have today, plus a cut-out made from it
 * (background removed with an open-source model, BiRefNet portrait).
 * Every version is designed so a real photo shoot can replace these one by one.
 */
export const PHOTO: ImageRef = {
  url: "/images/blanca-portada.jpg",
  alt: "Blanca Mejía mostrando sus bíceps en el gimnasio",
  width: 1200,
  height: 1295,
};

/** Transparent WebP, trimmed to her silhouette. */
export const CUTOUT: ImageRef = {
  url: "/images/lab/blanca-recorte.webp",
  alt: "Blanca Mejía mostrando sus bíceps",
  width: 834,
  height: 1140,
};
