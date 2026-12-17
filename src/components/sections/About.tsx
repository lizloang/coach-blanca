import type { SiteSettings } from "@/lib/types";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";

export function About({ settings }: { settings: SiteSettings }) {
  const { about } = settings;
  // The last word of the title goes in brand yellow ("Hola, soy *Blanca*").
  const words = about.title.trim().split(/\s+/);
  const last = words.length > 1 ? words.pop() : undefined;
  return (
    <section id="sobre-mi" data-bg="ink" className="band">
      <Reveal className="container-site grid items-center gap-[clamp(28px,5vw,72px)] md:grid-cols-[0.9fr_1.1fr]">
        <div className="reveal-photo overflow-hidden rounded-[20px]">
          <Photo
            image={about.image}
            placeholder="Foto de Blanca con sus asesoradas en el gym"
            sizes="(min-width: 768px) 45vw, 100vw"
            className="aspect-16/11 w-full md:aspect-4/5"
          />
        </div>
        <div className="reveal-text">
          <h2 className="h-section">
            {words.join(" ")} {last && <span className="text-brand">{last}</span>}
          </h2>
          <p className="mb-5 text-[clamp(22px,2.4vw,30px)] leading-[1.2] font-bold tracking-[-0.015em]">
            {about.quote} <span className="text-brand">{about.quoteHighlight}</span>
          </p>
          {about.paragraphs.map((p) => (
            <p key={p} className="mb-3 max-w-[62ch] text-soft">
              {p}
            </p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
