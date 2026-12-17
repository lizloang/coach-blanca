import type { CSSProperties } from "react";
import type { SiteSettings } from "@/lib/types";
import { Photo } from "@/components/Photo";

type Props = {
  settings: SiteSettings;
  /** Overrides for municipality pages. */
  title?: string;
  highlight?: string;
  lead?: string;
};

/*
 * Edges of the photo dissolve into the page's black so it reads as part of
 * the hero, not a card. Mobile fades only at the bottom (text sits below);
 * desktop also fades towards the text on the right.
 */
const maskMobile = "linear-gradient(to bottom, #000 0%, #000 55%, transparent 100%)";
const maskDesktop =
  "linear-gradient(to right, #000 0%, #000 68%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 12%, #000 72%, transparent 100%)";

/** Cinematic grade: a little more contrast, muted colour, slightly lower exposure. */
const grade: CSSProperties = { filter: "contrast(1.08) saturate(0.78) brightness(0.94)" };

/**
 * Editorial split hero: the photo bleeds off the left edge and fades into the
 * background; title and text sit on the right. On mobile the photo leads and
 * the title overlaps its faded bottom.
 */
export function Hero({ settings, title, highlight, lead }: Props) {
  const { hero } = settings;
  return (
    <section
      id="inicio"
      data-bg="ink"
      data-bg-solid=""
      className="relative overflow-hidden lg:min-h-[min(calc(100svh-65px),860px)]"
    >
      <div
        className="hero-photo relative h-[min(72svh,560px)] w-full lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[56%]"
        style={{ "--mask-mobile": maskMobile, "--mask-desktop": maskDesktop } as CSSProperties}
      >
        <Photo
          image={hero.image}
          placeholder="Foto grande de Blanca en el gym"
          sizes="(min-width: 1024px) 56vw, 100vw"
          priority
          fill
          style={grade}
          className="size-full object-cover object-[50%_22%] lg:object-[40%_25%]"
        />
        {/* Softens the gym around Blanca while keeping her face and body as shot. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_70%_at_50%_42%,transparent_45%,rgba(17,17,17,.55)_100%)] lg:bg-[radial-gradient(ellipse_60%_68%_at_45%_45%,transparent_42%,rgba(17,17,17,.6)_100%)]"
        />
      </div>
      <div className="relative px-[max(5vw,16px)] pb-[clamp(48px,7vw,104px)] lg:flex lg:min-h-[inherit] lg:items-center lg:py-[clamp(48px,7vw,104px)]">
        <div className="container-site lg:grid lg:grid-cols-[0.85fr_1fr] lg:gap-16">
          <div className="-mt-20 lg:col-start-2 lg:mt-0">
            <h1>
              <span className="block text-[clamp(38px,4.6vw,60px)] text-white">{title ?? hero.title}</span>{" "}
              <span className="mt-3 block text-[clamp(22px,2.5vw,32px)] leading-[1.2] font-bold tracking-[-0.015em] text-brand">
                {highlight ?? hero.highlight}
              </span>
            </h1>
            <p className="lead mt-7 mb-10 text-[#e5e5e5]">{lead ?? hero.lead}</p>
            <a href="#planes" className="btn btn-brand w-full sm:w-auto">
              Conoce los planes
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
