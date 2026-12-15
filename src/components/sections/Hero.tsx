import type { SiteSettings } from "@/lib/types";
import { Photo } from "@/components/Photo";
import { WhatsAppButton } from "@/components/WhatsAppButton";

type Props = {
  settings: SiteSettings;
  /** Overrides for municipality pages. */
  title?: string;
  highlight?: string;
  lead?: string;
  context?: string;
  /** Small line above the title; set to null to hide it. */
  eyebrow?: string | null;
};

/**
 * Split hero from the Figma wireframe: photo on the left, title, text and
 * a single call to action on the right. Stacks text-first on mobile.
 */
export function Hero({ settings, title, highlight, lead, context, eyebrow }: Props) {
  const { hero } = settings;
  const kicker =
    eyebrow === undefined ? `Entrenadora personal en ${settings.city}, ${settings.region}` : eyebrow;
  return (
    <section id="inicio" className="band relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 size-[420px] rounded-full bg-brand/10 blur-3xl"
      />
      <div className="container-site relative grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="relative order-last lg:order-first">
          <div
            aria-hidden="true"
            className="absolute -top-3 -left-3 hidden h-24 w-24 rounded-tl-[24px] border-t-4 border-l-4 border-brand md:block"
          />
          <Photo
            image={hero.image}
            placeholder="Foto grande de Blanca en el gym"
            sizes="(min-width: 1024px) 640px, 100vw"
            priority
            className="aspect-3/2 w-full rounded-[20px]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-3 -bottom-3 hidden h-24 w-24 rounded-br-[24px] border-r-4 border-b-4 border-pink md:block"
          />
        </div>
        <div>
          {kicker && (
            <p className="mb-4 text-sm font-semibold tracking-[0.08em] text-brand uppercase">{kicker}</p>
          )}
          <h1 className="text-[clamp(52px,7vw,92px)]">
            {title ?? hero.title} <span className="text-brand">{highlight ?? hero.highlight}</span>
          </h1>
          <p className="lead mt-6 mb-8 text-[#e5e5e5]">{lead ?? hero.lead}</p>
          <WhatsAppButton number={settings.whatsappNumber} context={context} className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
