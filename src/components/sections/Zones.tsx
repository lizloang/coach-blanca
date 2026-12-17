import Link from "next/link";
import type { Municipality, SectionText } from "@/lib/types";
import { municipalityPath } from "@/lib/site";

/** Internal links to every municipality page (good for local SEO), grouped by modality. */
export function Zones({
  municipalities,
  section,
  current,
}: {
  municipalities: Municipality[];
  section: SectionText;
  current?: string;
}) {
  const items = municipalities.filter((m) => m.slug !== current);
  const inPerson = items.filter((m) => m.inPerson);
  const onlineOnly = items.filter((m) => !m.inPerson);
  const link = "underline decoration-[#555] underline-offset-4 hover:text-brand hover:decoration-brand";
  return (
    <section id="zonas" data-bg="graphite" className="band bg-graphite">
      <div className="container-site">
        <h2 className="h-section">
          {current ? "También atiendo en" : section.title}{" "}
          <span className="text-brand">{current ? "otros municipios" : section.highlight}</span>
        </h2>
        {section.intro && <p className="lead">{section.intro}</p>}
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {inPerson.length > 0 && (
            <div>
              <h3 className="mb-3 text-[17px] font-bold text-brand">Presencial</h3>
              <ul className="grid gap-x-6 sm:grid-cols-2">
                {inPerson.map((m) => (
                  <li key={m.slug}>
                    <Link
                      href={municipalityPath(m.slug)}
                      className={`inline-flex min-h-11 items-center ${link}`}
                    >
                      {m.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h3 className="mb-3 text-[17px] font-bold text-brand">En línea</h3>
            <p className="text-[19px] font-bold">Desde cualquier parte de México.</p>
            {onlineOnly.length > 0 && (
              <p className="mt-3 leading-8 text-soft">
                Si vives en{" "}
                {onlineOnly.map((m, i) => (
                  <span key={m.slug}>
                    <Link href={municipalityPath(m.slug)} className={link}>
                      {m.shortName}
                    </Link>
                    {i < onlineOnly.length - 2 ? ", " : i === onlineOnly.length - 2 ? " o " : ""}
                  </span>
                ))}
                , entrenamos en línea.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
