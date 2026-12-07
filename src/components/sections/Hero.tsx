import Image from "next/image";
import type { SiteSettings } from "@/lib/types";
import { WhatsAppButton } from "@/components/WhatsAppButton";

type Props = {
  settings: SiteSettings;
  /** Overrides for municipality pages. */
  title?: string;
  highlight?: string;
  lead?: string;
  context?: string;
};

export function Hero({ settings, title, highlight, lead, context }: Props) {
  const { hero } = settings;
  return (
    <section
      id="inicio"
      className="relative grid overflow-hidden bg-[#0b0b0b] md:min-h-[min(88svh,820px)] md:items-end"
    >
      <div aria-hidden={!hero.image} className="relative h-[340px] md:absolute md:inset-0 md:h-auto">
        {hero.image ? (
          <Image
            src={hero.image.url}
            alt={hero.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[70%_center] grayscale"
          />
        ) : (
          <div className="absolute inset-0 bg-linear-115 from-[#1a1a1a] via-[#2e2e2e] to-[#3a3a3a]">
            <div className="absolute inset-4 grid place-items-center rounded-[20px] border-2 border-dashed border-[#555] p-6 text-center text-[15px] text-[#999] md:inset-auto md:top-[12%] md:right-[6%] md:aspect-4/5 md:w-[min(42%,480px)]">
              Foto grande de Blanca en el gym (blanco y negro)
            </div>
          </div>
        )}
      </div>
      <svg
        className="pointer-events-none absolute inset-0 hidden size-full md:block"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <polygon points="52,100 100,58 100,70 60,100" fill="#FFC800" />
      </svg>
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-linear-90 from-[#0b0b0beb] via-[#0b0b0b99] via-45% to-transparent to-70% md:block"
      />
      <div className="relative w-full px-[max(5vw,16px)] py-[clamp(48px,8vw,110px)]">
        <div className="container-site">
          <div className="max-w-[680px]">
            <h1 className="text-[clamp(54px,8.5vw,108px)]">
              {title ?? hero.title} <span className="text-brand">{highlight ?? hero.highlight}</span>
            </h1>
            <p className="lead mt-5.5 mb-7 text-[#e5e5e5]">{lead ?? hero.lead}</p>
            <div className="flex flex-wrap gap-3">
              <WhatsAppButton number={settings.whatsappNumber} context={context} />
              <a href="#planes" className="btn btn-ghost">
                Ver planes
              </a>
            </div>
            <ul className="mt-6.5 flex flex-wrap gap-2">
              {hero.chips.map((chip) => (
                <li key={chip} className="rounded-full border border-[#444] bg-ink/60 px-3.5 py-1.5 text-sm">
                  {chip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
