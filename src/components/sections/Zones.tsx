import Link from "next/link";
import type { Municipality } from "@/lib/types";
import { municipalityPath } from "@/lib/site";

/** Internal links to every municipality page (good for local SEO). */
export function Zones({ municipalities, current }: { municipalities: Municipality[]; current?: string }) {
  const items = municipalities.filter((m) => m.slug !== current);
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
        <ul className="mt-7 flex flex-wrap gap-2.5">
          {items.map((m) => (
            <li key={m.slug}>
              <Link
                href={municipalityPath(m.slug)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#444] px-4 py-2 no-underline hover:border-brand hover:text-brand"
              >
                {m.name}
                <span className={`text-xs ${m.inPerson ? "text-brand" : "text-soft"}`}>
                  {m.inPerson ? "presencial y en línea" : "en línea"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
