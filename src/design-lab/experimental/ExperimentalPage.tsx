import Image from "next/image";
import type { CSSProperties } from "react";
import { Geist, Geist_Mono, Unbounded } from "next/font/google";
import { municipalityPath } from "@/lib/site";
import { HEALTH_NOTE, PROCESS, type LabData } from "../content";
import { CUTOUT } from "../photos";
import { InView } from "../components/InView";
import { StickyCta } from "../components/StickyCta";
import { toLite } from "../components/types";
import { WaLink } from "../components/WaLink";
import { PlanBuilder, PlanDial, SurgeryCounter } from "./ExperimentalClient";
import s from "./experimental.module.css";

const display = Unbounded({ subsets: ["latin"], variable: "--d-display", display: "swap" });
const sans = Geist({ subsets: ["latin"], variable: "--d-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--d-mono", display: "swap" });

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

const RULES = [
  "Sin pena",
  "Sin prisa",
  "Sin rutinas de otra persona",
  "Con tu médico de tu lado",
  "Con un plan escrito para ti",
];
const WHEN = ["hoy", "antes de entrenar", "con tu información", "mientras entrenas"];

export function ExperimentalPage({ data }: { data: LabData }) {
  const { content, whatsappNumber: wa } = data;
  const dialPlans = data.plans.map((p) => ({ ...toLite(p), features: p.features, forWho: p.fit.forWho }));
  const featured = Math.max(
    0,
    data.plans.findIndex((p) => p.featured),
  );
  return (
    <div className={cx(s.page, display.variable, sans.variable, mono.variable)}>
      <header className={s.header}>
        <div className={cx(s.wrap, s.headerInner)}>
          <a href="#inicio" className={cx(s.display, s.logo)}>
            Blanca Mejía
          </a>
          <nav aria-label="Secciones" className={cx(s.nav, s.mono)}>
            <a href="#arma-tu-plan">Arma tu plan</a>
            <a href="#historia">Historia</a>
            <a href="#precios">Precios</a>
            <a href="#dudas">Dudas</a>
          </nav>
          <WaLink number={wa} context="header D" cta="whatsapp-header" className={cx(s.btn, s.btnSmall)}>
            WhatsApp
          </WaLink>
        </div>
      </header>

      <main>
        <section id="inicio" className={s.hero} aria-labelledby="d-title">
          <div className={s.wrap}>
            <div className={cx(s.docMeta, s.mono)}>
              <span>Coach Blanca Mejía</span>
              <span>Entrenadora personal · Escobedo, N.L. y en línea</span>
              <span>Plan Nº ——</span>
            </div>
            <div className={s.heroStage}>
              <h1 id="d-title" className={cx(s.display, s.h1)}>
                <span>Este plan</span> <span>todavía no</span> <span>existe.</span>
              </h1>
              <div className={s.heroFoot}>
                <p>
                  Lo escribe Blanca a partir de ti: tu salud, tu tiempo y lo que quieres lograr. Arma el
                  borrador aquí abajo y mándaselo por WhatsApp.
                </p>
                <div>
                  <a href="#arma-tu-plan" className={s.btn}>
                    Empezar mi plan ↓
                  </a>
                </div>
              </div>
              <div className={s.poster}>
                <Image
                  src={CUTOUT.url}
                  alt={CUTOUT.alt}
                  fill
                  priority
                  sizes="(min-width: 760px) 40vw, 78vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="arma-tu-plan" className={s.builder} aria-labelledby="d-builder">
          <div className={s.wrap}>
            <h2 id="d-builder" className={cx(s.display, s.h2)}>
              Arma tu plan
            </h2>
            <p className={s.intro}>
              Cuatro respuestas, y tu nombre si quieres. La hoja de la derecha se llena sola y te dice qué
              plan te conviene y cuánto cuesta. Nada se guarda ni se envía hasta que tú toques el botón.
            </p>
            <PlanBuilder plans={data.plans.map(toLite)} number={wa} />
          </div>
        </section>

        <div id="historia">
          <SurgeryCounter>
            <h2 id="d-count" className={s.display}>
              Siete cirugías.
            </h2>
            <p className={s.counterTail}>
              Y aquí sigo, entrenando. Volví a empezar con miedo y a mi ritmo. Eso que aprendí es lo que hoy
              uso contigo: paciencia, técnica y un plan que respeta tu cuerpo.
            </p>
          </SurgeryCounter>
        </div>

        <section id="precios" className={s.plans} aria-labelledby="d-plans">
          <div className={s.wrap}>
            <h2 id="d-plans" className={cx(s.display, s.h2)}>
              ¿Cuánta Blanca necesitas?
            </h2>
            <p className={s.intro} style={{ color: "#4b4944" }}>
              Mueve el selector: de un plan que sigues por tu cuenta a entrenar con ella en persona.
            </p>
            <PlanDial
              plans={dialPlans}
              number={wa}
              initial={featured}
              labels={[
                { title: "Por mi cuenta", hint: "Plan en PDF" },
                { title: "Con seguimiento", hint: "En línea" },
                { title: "En persona", hint: "1 a 1" },
              ]}
            />
          </div>
        </section>

        <div className={s.rules} aria-label="Cómo entrenas con Blanca">
          <div className={cx(s.display, s.rulesRow)}>
            {[...RULES, ...RULES].map((r, i) => (
              <span key={i} aria-hidden={i >= RULES.length || undefined}>
                {r} /
              </span>
            ))}
          </div>
          <div className={cx(s.display, s.rulesRow)} aria-hidden="true">
            {[...RULES, ...RULES].reverse().map((r, i) => (
              <span key={i}>{r} /</span>
            ))}
          </div>
        </div>

        <section className={s.log} aria-labelledby="d-log">
          <div className={s.wrap}>
            <h2 id="d-log" className={cx(s.display, s.h2)}>
              Qué pasa después
            </h2>
            <InView threshold={0.3}>
              <ol className={s.logList}>
                {PROCESS.map((p, i) => (
                  <li key={p.title} style={{ "--i": i } as CSSProperties}>
                    <b>0{i + 1}</b>
                    <div>
                      <h3>
                        {p.title}{" "}
                        <span className={s.mono} style={{ color: "#8d8a82" }}>
                          · {WHEN[i]}
                        </span>
                      </h3>
                      <p>{p.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </InView>
          </div>
        </section>

        <section id="dudas" className={s.faq} aria-labelledby="d-faq">
          <div className={s.wrap}>
            <h2 id="d-faq" className={cx(s.display, s.h2)}>
              Dudas
            </h2>
            <div className={s.faqGrid}>
              {data.faqs.map((f) => (
                <details key={f.question}>
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
            <p className={s.intro} style={{ marginTop: 32, fontSize: 13 }}>
              {HEALTH_NOTE}
            </p>
          </div>
        </section>
      </main>

      <footer id="contacto" className={s.footer}>
        <div className={s.wrap}>
          <p className={cx(s.display, s.wordmark)}>Blanca Mejía</p>
          <div className={s.footerRow}>
            <div>
              <WaLink number={wa} context="footer D" cta="whatsapp" className={s.btn}>
                WhatsApp {data.whatsappDisplay}
              </WaLink>
              <p style={{ margin: "16px 0 0" }}>
                <a
                  href={`https://www.instagram.com/${data.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="instagram"
                >
                  Instagram @{data.instagram}
                </a>{" "}
                · <a href="/aviso-de-privacidad">Aviso de privacidad</a>
              </p>
            </div>
            <div>
              <span className={s.mono}>Entrenadora personal en</span>
              <ul className={s.zones}>
                {content.municipalities.map((m) => (
                  <li key={m.slug}>
                    <a href={municipalityPath(m.slug)}>{m.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </footer>

      <StickyCta after="inicio" hideOn={["arma-tu-plan", "contacto"]} className={s.sticky}>
        <a href="#arma-tu-plan">Arma tu plan</a>
        <WaLink number={wa} context="barra móvil D" cta="whatsapp-sticky">
          WhatsApp
        </WaLink>
      </StickyCta>
    </div>
  );
}
