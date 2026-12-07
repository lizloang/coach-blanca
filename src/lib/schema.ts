import type { Faq, Municipality, SiteContent } from "@/lib/types";
import { absoluteUrl, municipalityPath, SITE_URL } from "@/lib/site";

type JsonLd = Record<string, unknown>;

const BUSINESS_ID = `${SITE_URL}/#negocio`;

/** LocalBusiness for the whole site, referenced from every page. */
export function localBusinessSchema(content: SiteContent): JsonLd {
  const { settings, plans, municipalities } = content;
  return {
    "@context": "https://schema.org",
    "@type": ["HealthAndBeautyBusiness", "LocalBusiness"],
    "@id": BUSINESS_ID,
    name: settings.name,
    description: `Entrenadora personal para principiantes en ${settings.city}, ${settings.region}. Planes personalizados presenciales y en línea.`,
    url: absoluteUrl("/"),
    ...(settings.placeholderContact ? {} : { telephone: `+${settings.whatsappNumber}` }),
    ...(settings.hero.image ? { image: settings.hero.image.url } : {}),
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: settings.city,
      addressRegion: settings.region,
      addressCountry: "MX",
    },
    areaServed: municipalities.map((m) => ({
      "@type": "City",
      name: `${m.name}, ${settings.region}`,
    })),
    sameAs: [`https://www.instagram.com/${settings.instagramHandle}/`],
    makesOffer: plans.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: String(p.price),
      priceCurrency: "MXN",
    })),
  };
}

export function faqSchema(faqs: Faq[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** Service offered in one municipality, linked to the business. */
export function municipalityServiceSchema(m: Municipality, region: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Entrenadora personal en ${m.name}`,
    serviceType: "Entrenamiento personal",
    url: absoluteUrl(municipalityPath(m.slug)),
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "City", name: `${m.name}, ${region}` },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Safe for a <script type="application/ld+json"> tag. */
export const serializeJsonLd = (data: JsonLd | JsonLd[]): string =>
  JSON.stringify(data).replace(/</g, "\\u003c");
