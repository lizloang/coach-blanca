/** Public URL of the site, used for canonical links, sitemap and JSON-LD. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://coachblancamejia.com").replace(
  /\/+$/,
  "",
);

export const absoluteUrl = (path = "/"): string => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const municipalityPath = (slug: string): string => `/entrenadora-personal/${slug}`;
