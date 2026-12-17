import Image from "next/image";
import { Archivo } from "next/font/google";
import { formatPrice } from "@/lib/format";
import { municipalityPath } from "@/lib/site";
import { HEALTH_NOTE, OBJECTIONS, PROCESS, type LabData } from "../content";
import { CUTOUT } from "../photos";
import { StickyCta } from "../components/StickyCta";
import { toLite } from "../components/types";
import { WaLink } from "../components/WaLink";
import { Words } from "../components/Words";
import { AthleticFinder } from "./AthleticFinder";
import s from "./athletic.module.css";

/* Archivo with its width axis: 62% for display, 100% for reading. */
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--a-font", display: "swap" });

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export function AthleticPage({ data }: { data: LabData }) {
  const { plans, whatsappNumber: wa, content } = data;
  const lite = plans.map(toLite);
  const morePlans = data.faqs.filter((f) => !/pena|cirug/i.test(f.question));
  return (
    <div className={cx(s.page, archivo.variable)}>
      <header className={s.header}>
        <div className={cx(s.wrap, s.headerInner)}>
          <a href="#inicio" className={cx(s.display, s.logo)}>
            Blanca Mejía <span>Coach</span>
          </a>
          <nav aria-label="Secciones" className={s.nav}>
            <a href="#planes">Planes</a>
            <a href="#empieza">Cómo empiezo</a>
            <a href="#historia">Mi historia</a>
            <a href="#dudas">Dudas</a>
          </nav>
          <WaLink
            number={wa}
            context="header A"
            cta="whatsapp-header"
            className={cx(s.btn, s.btnYellow, s.btnSmall)}
          >
            WhatsApp
          </WaLink>
        </div>
      </header>

      <main>
        <section id="inicio" className={s.hero} aria-labelledby="a-title">
          <div className={s.stage}>
            <h1 id="a-title" className={cx(s.display, s.headline)}>
              <span className={s.row}>
                <span className={s.line}>
                  <span>Sin</span>
                </span>{" "}
                <span className={s.line}>
                  <span>miedo</span>
                </span>
              </span>{" "}
              <span className={cx(s.line, s.lineOutline)}>
                <span>al gym.</span>
              </span>
            </h1>
            <div className={s.figure}>
              <Image src={CUTOUT.url} alt={CUTOUT.alt} fill priority sizes="(min-width: 900px) 46vw, 80vw" />
            </div>
          </div>
          <div className={cx(s.wrap, s.heroFoot)}>
            <p className={s.heroLead}>
              <strong>Soy Blanca, entrenadora personal en Escobedo.</strong> Te armo un plan a tu medida y te
              enseño a usarlo: en persona en la zona metro de Monterrey o en línea desde cualquier parte de
              México.
            </p>
            <div className={s.heroCtas}>
              <a href="#planes" className={cx(s.btn, s.btnYellow)}>
                Ver planes desde {data.fromPrice} <span className={s.arrow}>→</span>
              </a>
              <a href="#elige" className={cx(s.btn, s.btnGhost)}>
                ¿Cuál es para mí?
              </a>
            </div>
          </div>
        </section>

        <div className={s.marquee} aria-hidden="true">
          <div className={cx(s.display, s.marqueeTrack)}>
            {Array.from({ length: 3 }).flatMap((_, i) => [
              <span key={`a${i}`}>Presencial en Escobedo y zona metro</span>,
              <span key={`b${i}`}>En línea en todo México</span>,
              <span key={`c${i}`}>Plan hecho para ti</span>,
              <span key={`d${i}`}>Cuestionario de salud antes de empezar</span>,
            ])}
          </div>
        </div>

        <section id="historia" className={s.story} aria-labelledby="a-story">
          <div className={cx(s.wrap, s.storyGrid)}>
            <div className={s.storyNumberWrap}>
              <p className={cx(s.display, s.storyNumber)} aria-hidden="true">
                07
              </p>
              <h2 id="a-story" className={cx(s.display, s.storyNumberCaption)}>
                Siete cirugías antes de ser tu coach
              </h2>
            </div>
            <div className={s.storyText}>
              <p className={s.statement}>
                <Words
                  className={s.word}
                  text="Tuve que frenar por enfermedad. Pasé por siete cirugías y volví al gym con miedo, a mi ritmo."
                />
              </p>
              <p className={s.statement}>
                <Words className={s.word} text="Por eso no te voy a dar la rutina de alguien más." />
              </p>
              <p className={s.statement}>
                <Words
                  className={s.word}
                  text="Primero conozco tu salud. Después armamos un plan para tu cuerpo y tu horario. Y avanzamos sin presiones."
                />
              </p>
              <p className={s.sign}>— Blanca Mejía, entrenadora personal en {content.settings.city}, N.L.</p>
            </div>
          </div>
        </section>

        <section id="planes" className={s.section} aria-labelledby="a-plans">
          <div className={s.wrap}>
            <h2 id="a-plans" className={cx(s.display, s.sectionTitle)}>
              Elige cómo <em>entrenamos.</em>
            </h2>
            <div className={s.plans}>
              {plans.map((p, i) => (
                <article
                  key={p.id}
                  className={cx(s.plan, p.featured && s.featured)}
                  data-featured={p.featured || undefined}
                >
                  <div className={s.planRow}>
                    <span className={s.planIndex} aria-hidden="true">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className={cx(s.display, s.planName)}>{p.name}</h3>
                      <span className={s.planModality}>{p.modality}</span>
                      <p className={s.planFor}>{p.fit.forWho}</p>
                    </div>
                    <p className={cx(s.display, s.planPrice)}>
                      {formatPrice(p.price)}
                      <small>{p.unit}</small>
                      {p.altPrice && <span className={s.planAlt}>{p.altPrice}</span>}
                    </p>
                    <div className={s.planCta}>
                      <WaLink
                        number={wa}
                        context={`me interesa: ${p.name} (A)`}
                        cta="whatsapp-plan"
                        className={cx(s.btn, s.btnYellow)}
                        aria-label={`Lo quiero: ${p.name}`}
                      >
                        Lo quiero <span className={s.arrow}>→</span>
                      </WaLink>
                    </div>
                    <details className={s.includes}>
                      <summary>Qué incluye</summary>
                      <ul>
                        {p.features.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </details>
                  </div>
                </article>
              ))}
            </div>
            <p className={s.priceNote}>
              Precios en pesos mexicanos. Me escribes, resolvemos tus dudas y después decides.
            </p>
          </div>
        </section>

        <section id="elige" className={s.finder} aria-labelledby="a-finder">
          <div className={cx(s.wrap, s.finderGrid)}>
            <div>
              <h2 id="a-finder" className={cx(s.display, s.finderTitle)}>
                ¿Cuál es para ti?
              </h2>
              <p className={s.finderIntro}>
                Tres preguntas. Te digo qué plan te conviene y, si quieres, le mandas tus respuestas a Blanca
                por WhatsApp para que ya sepa de qué platicar.
              </p>
            </div>
            <AthleticFinder plans={lite} number={wa} />
          </div>
        </section>

        <section id="empieza" className={s.section} aria-labelledby="a-steps">
          <div className={s.wrap}>
            <h2 id="a-steps" className={cx(s.display, s.sectionTitle)}>
              Así <em>empiezas.</em>
            </h2>
            <ol className={s.steps}>
              {PROCESS.map((step, i) => (
                <li key={step.title}>
                  <span className={cx(s.display, s.stepNum)} aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className={s.stepTitle}>{step.title}</h3>
                  <p className={s.stepBody}>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="dudas" className={s.section} aria-labelledby="a-objections" style={{ paddingTop: 0 }}>
          <div className={s.wrap}>
            <h2 id="a-objections" className={cx(s.display, s.sectionTitle)}>
              Lo que te <em>frena.</em>
            </h2>
            <div className={s.objections}>
              {OBJECTIONS.map((o) => (
                <div key={o.thought} className={s.objection}>
                  <h3 className={cx(s.display, s.objectionThought)}>“{o.thought}”</h3>
                  <p className={s.objectionAnswer}>{o.answer}</p>
                </div>
              ))}
            </div>
            <div className={s.faq}>
              <h3>Más preguntas</h3>
              {morePlans.map((f) => (
                <details key={f.question}>
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className={s.final} aria-labelledby="a-final">
          <div className={s.wrap}>
            <h2 id="a-final" className={cx(s.display, s.finalTitle)}>
              Tu primer paso es un mensaje.
            </h2>
            <div className={s.finalRow}>
              <WaLink number={wa} context="cierre A" cta="whatsapp" className={cx(s.btn, s.btnDark)}>
                Escríbeme por WhatsApp <span className={s.arrow}>→</span>
              </WaLink>
              <span className={s.finalNumber}>{data.whatsappDisplay}</span>
              <a
                href={`https://www.instagram.com/${data.instagram}/`}
                target="_blank"
                rel="noopener noreferrer"
                className={s.finalNumber}
                data-cta="instagram"
              >
                @{data.instagram}
              </a>
            </div>
            <p className={s.finalSmall}>
              {HEALTH_NOTE} <a href="/aviso-de-privacidad">Aviso de privacidad</a>.
            </p>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={cx(s.wrap, s.footerGrid)}>
          <p className={cx(s.display, s.logo)}>
            Blanca Mejía <span>Coach</span>
          </p>
          <div>
            Entrenadora personal en:
            <ul className={s.zones}>
              {content.municipalities.map((m) => (
                <li key={m.slug}>
                  <a href={municipalityPath(m.slug)}>{m.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>

      <StickyCta after="inicio" hideOn={["contacto"]} className={s.sticky}>
        <span className={s.stickyText}>
          <b>Planes desde {data.fromPrice}</b>al mes, en persona o en línea
        </span>
        <WaLink
          number={wa}
          context="barra móvil A"
          cta="whatsapp-sticky"
          className={cx(s.btn, s.btnYellow, s.btnSmall)}
        >
          WhatsApp
        </WaLink>
      </StickyCta>
    </div>
  );
}
