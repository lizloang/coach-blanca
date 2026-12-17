import type { Testimonial } from "@/lib/types";
import { Photo } from "@/components/Photo";

/** Renders nothing until there are real testimonials with consent. */
export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;
  return (
    <section data-bg="graphite" className="band bg-graphite">
      <div className="container-site">
        <h2 className="h-section">
          Lo que dicen mis <span className="text-brand">asesoradas</span>
        </h2>
        <div className="mt-7 grid gap-4.5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name + t.quote}
              className="flex flex-col gap-4 rounded-[18px] border border-line bg-ink p-6.5"
            >
              {t.photo && (
                <Photo image={t.photo} placeholder="" sizes="96px" className="size-16 rounded-full" />
              )}
              <blockquote className="flex-1 text-[15px] text-soft italic">“{t.quote}”</blockquote>
              <figcaption className="font-semibold">
                {t.name}
                {t.municipality && <span className="font-normal text-[#aaa]">, {t.municipality}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
