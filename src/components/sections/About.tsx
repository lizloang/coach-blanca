import type { SiteSettings } from "@/lib/types";
import { Photo } from "@/components/Photo";

export function About({ settings }: { settings: SiteSettings }) {
  const { about } = settings;
  // The last word of the title goes in brand yellow ("Hola, soy *Blanca*").
  const words = about.title.trim().split(/\s+/);
  const last = words.length > 1 ? words.pop() : undefined;
  return (
    <section id="sobre-mi" className="band">
      <div className="container-site grid items-center gap-[clamp(28px,5vw,72px)] md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative overflow-hidden rounded-[20px]">
          <Photo
            image={about.image}
            placeholder="Foto de Blanca con sus asesoradas en el gym"
            sizes="(min-width: 768px) 45vw, 100vw"
            className="aspect-16/11 w-full md:aspect-4/5"
          />
          <span
            aria-hidden="true"
            className="absolute right-[-10%] bottom-[16%] left-[-10%] h-8.5 -rotate-12 bg-brand"
          />
        </div>
        <div>
          <h2 className="h-section">
            {words.join(" ")} {last && <span className="text-brand">{last}</span>}
          </h2>
          <p className="mb-4.5 font-display text-[clamp(30px,3.4vw,44px)] leading-none uppercase">
            {about.quote} <span className="text-brand">{about.quoteHighlight}</span>
          </p>
          {about.paragraphs.map((p) => (
            <p key={p} className="mb-3 max-w-[62ch] text-soft">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
