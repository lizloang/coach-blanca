import Link from "next/link";
import type { Metadata } from "next";
import { LabBar, VERSIONS } from "@/design-lab/components/LabBar";

export const metadata: Metadata = { title: "Versiones" };

const DETAILS: Record<string, { idea: string; bg: string; fg: string; accent: string; font: string }> = {
  athletic: {
    idea: "Campaña deportiva: tipografía condensada a escala de cartel, Blanca recortada delante del titular, planes como un line-up.",
    bg: "#0a0a0a",
    fg: "#f2f0ea",
    accent: "#ffc800",
    font: "Archivo condensada",
  },
  premium: {
    idea: "Estudio privado: papel cálido, serif de alto contraste, precios como lista de sastre y mucho aire.",
    bg: "#f3efe8",
    fg: "#171614",
    accent: "#8a6d1e",
    font: "Instrument Serif + Sans",
  },
  transformation: {
    idea: "Conversación: «¿Te suena?» con respuestas de Blanca, su historia en capítulos y un mensaje que escribes tú.",
    bg: "#fbf5ec",
    fg: "#1e1b18",
    accent: "#e8799b",
    font: "Bricolage Grotesque + Figtree",
  },
  experimental: {
    idea: "«Este plan todavía no existe»: armas el borrador de tu plan, la hoja se llena sola y se la mandas a Blanca.",
    bg: "#ffc800",
    fg: "#0d0d0d",
    accent: "#d9466f",
    font: "Unbounded + Geist Mono",
  },
};

export default function LabIndex() {
  return (
    <>
      <LabBar />
      <main className="min-h-svh bg-[#f4f3f8] px-[max(5vw,18px)] py-12 font-sans text-[#1d1b2e]">
        <div className="mx-auto max-w-[1200px]">
          <h1 className="text-[clamp(36px,5vw,64px)] leading-none font-extrabold tracking-tight">
            Cuatro direcciones para la web de Blanca
          </h1>
          <p className="mt-4 max-w-[62ch] text-lg text-[#55526a]">
            Páginas completas y funcionales con el contenido y los precios reales. La web actual sigue intacta
            en la portada. Estas páginas no se indexan en Google.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {VERSIONS.map((v) => {
              const d = DETAILS[v.slug];
              return (
                <li key={v.slug}>
                  <Link
                    href={`/design-lab/${v.slug}`}
                    className="group block h-full overflow-hidden rounded-lg no-underline ring-1 ring-black/10 transition hover:-translate-y-1 hover:shadow-xl"
                    style={{ background: d.bg, color: d.fg }}
                  >
                    <div className="p-7">
                      <span className="text-[64px] leading-none font-black" style={{ color: d.accent }}>
                        {v.letter}
                      </span>
                      <h2 className="mt-3 text-2xl font-bold">{v.name}</h2>
                      <p className="mt-2 max-w-[48ch] opacity-80">{d.idea}</p>
                      <p className="mt-6 text-sm opacity-60">{d.font}</p>
                      <span className="mt-4 inline-block font-bold underline underline-offset-4">
                        Abrir versión →
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </main>
    </>
  );
}
