import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Plans } from "@/components/sections/Plans";
import { Steps } from "@/components/sections/Steps";
import { Testimonials } from "@/components/sections/Testimonials";
import { Zones } from "@/components/sections/Zones";
import { getSiteContent } from "@/lib/content";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const content = await getSiteContent();
  const { settings } = content;
  return (
    <>
      <JsonLd data={faqSchema(content.faqs)} />
      <Hero settings={settings} />
      <Plans
        plans={content.plans}
        section={settings.sections.plans}
        whatsappNumber={settings.whatsappNumber}
      />
      <Steps settings={settings} />
      <Testimonials testimonials={content.testimonials} />
      <About settings={settings} />
      <Gallery images={content.gallery} />
      <Faq faqs={content.faqs} section={settings.sections.faq} />
      <Contact settings={settings} />
      <Zones municipalities={content.municipalities} section={settings.sections.zones} />
    </>
  );
}
