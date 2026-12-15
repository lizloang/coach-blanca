import Link from "next/link";
import type { Municipality } from "@/lib/types";
import { municipalityPath } from "@/lib/site";

/** Internal links to every municipality page (good for local SEO), grouped by modality. */
export function Zones({ municipalities, current }: { municipalities: Municipality[]; current?: string }) {
  const items = municipalities.filter((m) => m.slug !== current);
  const groups = [
    { title: "En persona y en línea", items: items.filter((m) => m.inPerson) },
    { title: "En línea", items: items.filter((m) => !m.inPerson) },
  ].filter((g) => g.items.length > 0);
  return (
    <section id="zonas" className="band bg-graphite">
      <div className="container-site">
        <h2 className="h-section">
          {current ? "También atiendo en" : "Zonas que"}{" "}
          <span className="text-brand">{current ? "otros municipios" : "atiendo"}</span>
        </h2>
        <p className="lead">
          Entrenamiento presencial en Escobedo y área metropolitana de Monterrey. En línea en todo México.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="mb-3 text-[17px] font-bold text-brand">{g.title}</h3>
              <ul className="grid gap-x-6 sm:grid-cols-2">
                {g.items.map((m) => (
                  <li key={m.slug}>
                    <Link
                      href={municipalityPath(m.slug)}
                      className="inline-flex min-h-11 items-center underline decoration-[#555] underline-offset-4 hover:text-brand hover:decoration-brand"
                    >
                      {m.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
