import type { SiteSettings } from "@/lib/types";
import { Photo } from "@/components/Photo";

type Props = {
  settings: SiteSettings;
  /** Overrides for municipality pages. */
  title?: string;
  highlight?: string;
  lead?: string;
};

/**
 * Split hero from the Figma wireframe: photo on the left, title and text on
 * the right. WhatsApp lives in the header (desktop) and the floating button
 * (mobile), so the hero points to the plans instead of repeating it.
 */
export function Hero({ settings, title, highlight, lead }: Props) {
  const { hero } = settings;
  return (
    <section id="inicio" className="band">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[0.85fr_1fr] lg:gap-16">
        <Photo
          image={hero.image}
          placeholder="Foto grande de Blanca en el gym"
          sizes="(min-width: 1024px) 520px, 100vw"
          priority
          className="order-last aspect-4/5 max-h-[680px] w-full rounded-[20px] object-[center_30%] lg:order-first"
        />
        <div>
          <h1 className="text-[clamp(52px,7vw,92px)]">
            {title ?? hero.title} <span className="text-brand">{highlight ?? hero.highlight}</span>
          </h1>
          <p className="lead mt-6 mb-8 text-[#e5e5e5]">{lead ?? hero.lead}</p>
          <a href="#planes" className="btn btn-brand w-full sm:w-auto">
            Conoce los planes
          </a>
        </div>
      </div>
    </section>
  );
}
