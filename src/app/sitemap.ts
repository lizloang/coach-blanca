import type { MetadataRoute } from "next";
import { getSiteContent } from "@/lib/content";
import { absoluteUrl, municipalityPath } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { municipalities } = await getSiteContent();
  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    ...municipalities.map((m) => ({
      url: absoluteUrl(municipalityPath(m.slug)),
      changeFrequency: "monthly" as const,
      priority: m.inPerson ? 0.8 : 0.6,
    })),
    {
      url: absoluteUrl("/aviso-de-privacidad"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
