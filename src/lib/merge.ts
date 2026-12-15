import type { ImageRef, SectionText, SiteContent } from "@/lib/types";

/** Shape returned by `siteContentQuery`, after images become ImageRefs. */
export type RemoteContent = {
  settings?: {
    name?: string;
    whatsappNumber?: string;
    whatsappDisplay?: string;
    instagramHandle?: string;
    heroTitle?: string;
    heroHighlight?: string;
    heroLead?: string;
    heroChips?: string[];
    heroImage?: ImageRef;
    stepsLead?: string;
    steps?: { title?: string; body?: string }[];
    aboutTitle?: string;
    aboutQuote?: string;
    aboutQuoteHighlight?: string;
    aboutParagraphs?: string[];
    aboutImage?: ImageRef;
    disclaimer?: string;
    stepsSection?: Partial<SectionText>;
    plansSection?: Partial<SectionText>;
    faqSection?: Partial<SectionText>;
    contactSection?: Partial<SectionText> & { whatsappText?: string; instagramText?: string };
    zonesSection?: Partial<SectionText>;
    seoTitle?: string;
    seoDescription?: string;
  } | null;
  plans?: Partial<SiteContent["plans"][number]>[];
  faqs?: Partial<SiteContent["faqs"][number]>[];
  testimonials?: Partial<SiteContent["testimonials"][number]>[];
  municipalities?: Partial<SiteContent["municipalities"][number]>[];
  gallery?: ImageRef[];
};

const text = (value: string | null | undefined, fallback: string): string =>
  value && value.trim() ? value : fallback;

/** A section heading counts as edited only when its title is filled in. */
const section = (value: Partial<SectionText> | null | undefined, fallback: SectionText): SectionText =>
  value?.title && value.title.trim()
    ? {
        eyebrow: value.eyebrow || fallback.eyebrow,
        title: value.title,
        highlight: value.highlight || undefined,
        intro: value.intro || undefined,
      }
    : fallback;

const list = <T>(value: T[] | null | undefined, fallback: T[]): T[] =>
  value && value.length > 0 ? value : fallback;

/**
 * Layers what Blanca edited in Sanity over the local defaults.
 * Empty fields and empty lists fall back to the defaults, so a half-filled
 * Studio never leaves holes on the page.
 */
export function mergeContent(defaults: SiteContent, remote: RemoteContent | null): SiteContent {
  if (!remote) return defaults;
  const s = remote.settings ?? {};
  const d = defaults.settings;
  const whatsappNumber = text(s.whatsappNumber, d.whatsappNumber);

  const plans = (remote.plans ?? [])
    .filter((p) => p.name && typeof p.price === "number")
    .map((p, i) => ({
      id: p.id ?? `plan-${i}`,
      name: p.name!,
      modality: p.modality ?? "",
      price: p.price!,
      unit: p.unit ?? "",
      altPrice: p.altPrice || undefined,
      description: p.description || undefined,
      icon: p.icon || undefined,
      features: p.features ?? [],
      featured: Boolean(p.featured),
      inPerson: Boolean(p.inPerson),
    }));

  const faqs = (remote.faqs ?? []).filter((f): f is SiteContent["faqs"][number] =>
    Boolean(f.question && f.answer),
  );

  const testimonials = (remote.testimonials ?? [])
    .filter((t) => t.name && t.quote)
    .map((t) => ({
      name: t.name!,
      municipality: t.municipality ?? "",
      quote: t.quote!,
      photo: t.photo,
    }));

  const municipalities = (remote.municipalities ?? [])
    .filter((m) => m.slug && m.name)
    .map((m) => ({
      slug: m.slug!,
      name: m.name!,
      shortName: m.shortName || m.name!,
      inPerson: Boolean(m.inPerson),
      intro: m.intro ?? "",
      seoDescription: m.seoDescription || undefined,
    }));

  const steps = (s.steps ?? [])
    .filter((st) => st.title && st.body)
    .map((st) => ({ title: st.title!, body: st.body! }));

  return {
    settings: {
      ...d,
      name: text(s.name, d.name),
      whatsappNumber,
      whatsappDisplay: text(s.whatsappDisplay, d.whatsappDisplay),
      instagramHandle: text(s.instagramHandle, d.instagramHandle),
      hero: {
        title: text(s.heroTitle, d.hero.title),
        highlight: text(s.heroHighlight, d.hero.highlight),
        lead: text(s.heroLead, d.hero.lead),
        chips: list(s.heroChips, d.hero.chips),
        image: s.heroImage ?? d.hero.image,
      },
      stepsLead: text(s.stepsLead, d.stepsLead),
      steps: list(steps, d.steps),
      about: {
        title: text(s.aboutTitle, d.about.title),
        quote: text(s.aboutQuote, d.about.quote),
        quoteHighlight: text(s.aboutQuoteHighlight, d.about.quoteHighlight),
        paragraphs: list(s.aboutParagraphs, d.about.paragraphs),
        image: s.aboutImage ?? d.about.image,
      },
      disclaimer: text(s.disclaimer, d.disclaimer),
      sections: {
        steps: section(s.stepsSection, d.sections.steps),
        plans: section(s.plansSection, d.sections.plans),
        faq: section(s.faqSection, d.sections.faq),
        contact: {
          ...section(s.contactSection, d.sections.contact),
          whatsappText: text(s.contactSection?.whatsappText, d.sections.contact.whatsappText),
          instagramText: text(s.contactSection?.instagramText, d.sections.contact.instagramText),
        },
        zones: section(s.zonesSection, d.sections.zones),
      },
      seo: {
        title: text(s.seoTitle, d.seo.title),
        description: text(s.seoDescription, d.seo.description),
      },
      placeholderContact: whatsappNumber === d.whatsappNumber && d.placeholderContact,
    },
    plans: list(plans, defaults.plans),
    faqs: list(faqs, defaults.faqs),
    testimonials: list(testimonials, defaults.testimonials),
    municipalities: list(municipalities, defaults.municipalities),
    gallery: list(remote.gallery, defaults.gallery),
  };
}
