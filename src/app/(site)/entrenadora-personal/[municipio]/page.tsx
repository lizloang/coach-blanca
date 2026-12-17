import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Plans } from "@/components/sections/Plans";
import { Steps } from "@/components/sections/Steps";
import { Zones } from "@/components/sections/Zones";
import { getMunicipality, getSiteContent } from "@/lib/content";
import { breadcrumbSchema, municipalityServiceSchema } from "@/lib/schema";
import { municipalityPath } from "@/lib/site";
import type { Municipality } from "@/lib/types";

export async function generateStaticParams() {
  const { municipalities } = await getSiteContent();
  return municipalities.map((m) => ({ municipio: m.slug }));
}

const describe = (m: Municipality) =>
  m.seoDescription ??
  (m.inPerson
    ? `Entrenadora personal en ${m.name}, N.L. Entrenamiento 1 a 1 presencial y asesoría en línea para principiantes. Escríbeme EMPEZAR por WhatsApp.`
    : `Entrenadora personal en línea para ${m.name}, N.L. Plan personalizado y seguimiento de tu progreso, ideal si vas empezando. Escríbeme EMPEZAR por WhatsApp.`);

export async function generateMetadata({
  params,
}: PageProps<"/entrenadora-personal/[municipio]">): Promise<Metadata> {
  const { municipio } = await params;
  const m = await getMunicipality(municipio);
  if (!m) return {};
  const title = `Entrenadora personal en ${m.name}, N.L.`;
  return {
    title,
    description: describe(m),
    alternates: { canonical: municipalityPath(m.slug) },
    openGraph: {
      title,
      description: describe(m),
      url: municipalityPath(m.slug),
    },
  };
}

export default async function MunicipalityPage({ params }: PageProps<"/entrenadora-personal/[municipio]">) {
  // Awaited outside <Suspense> so each municipality is fully prerendered and
  // unknown slugs return a real 404.
  const { municipio } = await params;
  const [content, m] = await Promise.all([getSiteContent(), getMunicipality(municipio)]);
  if (!m) notFound();

  const { settings } = content;
  const context = `vi tu página (${m.shortName})`;
  const modality = m.inPerson ? "presencial o en línea" : "en línea";

  return (
    <>
      <JsonLd
        data={[
          municipalityServiceSchema(m, settings.region),
          breadcrumbSchema([
            { name: "Inicio", path: "/" },
            {
              name: `Entrenadora personal en ${m.shortName}`,
              path: municipalityPath(m.slug),
            },
          ]),
        ]}
      />
      <nav
        aria-label="Migas de pan"
        className="border-b border-line px-[max(5vw,16px)] py-2.5 text-sm text-soft"
      >
        <ol className="container-site flex gap-2">
          <li>
            <Link href="/" className="hover:text-brand">
              Inicio
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{m.name}</li>
        </ol>
      </nav>
      <Hero
        settings={settings}
        title={`Entrenadora personal en ${m.shortName}.`}
        highlight={m.inPerson ? "Presencial y en línea." : "En línea, desde donde estés."}
        lead={m.intro}
      />
      <Plans
        section={settings.sections.plans}
        plans={m.inPerson ? content.plans : content.plans.filter((p) => !p.inPerson)}
        whatsappNumber={settings.whatsappNumber}
        context={m.shortName}
        heading={`Planes en ${m.shortName}`}
        lead={`Entrenamiento personalizado ${modality} para ${m.name}.`}
      />
      <Steps settings={settings} />
      <Faq faqs={content.faqs} section={settings.sections.faq} />
      <Contact settings={settings} context={context} />
      <Zones municipalities={content.municipalities} section={settings.sections.zones} current={m.slug} />
    </>
  );
}
