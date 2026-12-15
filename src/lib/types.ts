/**
 * Content model shared by the site and Sanity.
 * Every field has a local default (see `src/content/defaults.ts`), so the site
 * builds and works even before Sanity is connected.
 */

export type ImageRef = {
  /** Absolute URL ready for <Image>. */
  url: string;
  alt: string;
  width: number;
  height: number;
};

export type PlanIcon = "pdf" | "online" | "presencial";

export type Plan = {
  id: string;
  name: string;
  modality: string;
  price: number;
  unit: string;
  altPrice?: string;
  /** Short pitch shown under the price. */
  description?: string;
  icon?: PlanIcon;
  features: string[];
  featured: boolean;
  /** Requires meeting in person (hidden on online-only municipality pages). */
  inPerson: boolean;
};

export type Faq = {
  question: string;
  answer: string;
};

export type Testimonial = {
  name: string;
  municipality: string;
  quote: string;
  photo?: ImageRef;
};

export type Municipality = {
  slug: string;
  name: string;
  /** Short name used in copy, e.g. "San Nicolás". */
  shortName: string;
  inPerson: boolean;
  intro: string;
  /** Text Google shows under the page title; generated when empty. */
  seoDescription?: string;
};

/** Editable heading for a page section: small label + "title" + "highlight" (in yellow) + intro. */
export type SectionText = {
  eyebrow?: string;
  title: string;
  highlight?: string;
  intro?: string;
};

export type Step = {
  title: string;
  body: string;
};

export type SiteSettings = {
  name: string;
  /** International format without "+" or spaces, e.g. 528117515056. */
  whatsappNumber: string;
  whatsappDisplay: string;
  instagramHandle: string;
  city: string;
  region: string;
  hero: {
    title: string;
    highlight: string;
    lead: string;
    chips: string[];
    image?: ImageRef;
  };
  stepsLead: string;
  steps: Step[];
  about: {
    title: string;
    quote: string;
    quoteHighlight: string;
    paragraphs: string[];
    image?: ImageRef;
  };
  disclaimer: string;
  sections: {
    steps: SectionText;
    plans: SectionText;
    faq: SectionText;
    contact: SectionText & { whatsappText: string; instagramText: string };
    zones: SectionText;
  };
  seo: {
    title: string;
    description: string;
  };
  /** True while the WhatsApp number is still the example one. */
  placeholderContact: boolean;
};

export type SiteContent = {
  settings: SiteSettings;
  plans: Plan[];
  faqs: Faq[];
  testimonials: Testimonial[];
  municipalities: Municipality[];
  gallery: ImageRef[];
};
