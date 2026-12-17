import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import { formatPrice } from "@/lib/format";
import { municipalityPath } from "@/lib/site";
import { HEALTH_NOTE, PROCESS, type LabData } from "../content";
import { CUTOUT, PHOTO } from "../photos";
import { StickyCta } from "../components/StickyCta";
import { toLite } from "../components/types";
import { WaLink } from "../components/WaLink";
import { PremiumFinder } from "./PremiumFinder";
import s from "./premium.module.css";

const serif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--b-serif",
  display: "swap",
});
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--b-sans", display: "swap" });

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

/** Headline words that rise one after another; `em` words are set in italic. */
function Headline({ parts }: { parts: { text: string; em?: boolean }[] }) {
  let i = 0;
  return (
    <>
      {parts.map((p, pi) => {
        const words = p.text.split(" ");
        const nodes = words.map((w, wi) => (
          <Fragment key={`${pi}-${wi}`}>
            <span className={s.word} style={{ "--i": i++ } as CSSProperties}>
              <span>{w}</span>
            </span>
            {wi < words.length - 1 ? " " : ""}
          </Fragment>
        ));
        return p.em ? <em key={pi}>{nodes} </em> : <span key={pi}>{nodes} </span>;
      })}
    </>
  );
}

const PRINCIPLES = [
  {
    title: "Primero te escucho",
    body: "Antes de entrenar conozco tu salud con un cuestionario: lesiones, cirugías y lo que te haya indicado tu médico.",
  },
  {
    title: "Un plan que es tuyo",
    body: "Lo armo según tus gustos, tus necesidades y tus objetivos. No reciclo rutinas ni copio la de alguien más.",
  },
  {
    title: "Ajustes sobre la marcha",
    body: "En la asesoría y en el entrenamiento presencial revisamos tu progreso y cambiamos lo que haga falta.",
  },
];

const ROMAN = ["i.", "ii.", "iii.", "iv."];

export function PremiumPage({ data }: { data: LabData }) {
  const { content, whatsappNumber: wa } = data;
  // Premium leads with the most personal service.
  const plans = [...data.plans].reverse();
  const about = content.settings.about;
  return (
    <div className={cx(s.page, serif.variable, sans.variable)}>
      <header className={s.header}>
        <div className={cx(s.wrap, s.headerInner)}>
          <a href="#inicio" className={cx(s.serif, s.logo)}>
            Blanca Mejía
          </a>
          <nav aria-label="Secciones" className={s.nav}>
            <a href="#servicios">Servicios</a>
            <a href="#forma">Mi forma de trabajar</a>
            <a href="#blanca">Sobre mí</a>
            <a href="#preguntas">Preguntas</a>
          </nav>
          <WaLink number={wa} context="header B" cta="whatsapp-header" className={cx(s.pill, s.pillSmall)}>
            Agenda una plática
          </WaLink>
        </div>
      </header>

      <main>
        <section id="inicio" className={s.hero} aria-labelledby="b-title">
          <div className={cx(s.wrap, s.heroGrid)}>
            <div>
              <h1 id="b-title" className={cx(s.serif, s.h1)}>
                <Headline
                  parts={[{ text: "Entrenamiento personal" }, { text: "con nombre y apellido.", em: true }]}
                />
              </h1>
              <p className={s.lead}>
                <strong>Soy Blanca Mejía, entrenadora personal.</strong> Diseño cada plan a partir de tu
                salud, tu experiencia y tu horario, y te acompaño en persona en Escobedo y la zona metro de
                Monterrey, o en línea desde cualquier parte de México.
              </p>
              <div className={s.ctaRow}>
                <WaLink number={wa} context="hero B" cta="whatsapp-hero" className={s.pill}>
                  Agenda una plática por WhatsApp
                </WaLink>
                <a href="#servicios" className={s.textLink}>
                  Servicios y precios <span className={s.arrow}>↓</span>
                </a>
              </div>
            </div>
            <figure className={s.portrait}>
              <div className={s.panel}>
                <div className={s.figure}>
                  <Image
                    src={CUTOUT.url}
                    alt={CUTOUT.alt}
                    fill
                    priority
                    sizes="(min-width: 960px) 38vw, 90vw"
                  />
                </div>
              </div>
              <figcaption className={s.caption}>
                <span className={s.italic}>Blanca Mejía</span>
                <span>General Escobedo, N.L.</span>
              </figcaption>
            </figure>
          </div>
          <div className={cx(s.wrap, s.facts)}>
            <p className={s.fact}>
              <b>Presencial 1 a 1</b>
              <span>Escobedo y zona metro de Monterrey</span>
            </p>
            <p className={s.fact}>
              <b>En línea</b>
              <span>Desde cualquier parte de México</span>
            </p>
            <p className={s.fact}>
              <b>Desde {data.fromPrice}</b>
              <span>al mes, con precios publicados</span>
            </p>
          </div>
        </section>

        <section id="forma" className={s.section} aria-labelledby="b-approach">
          <div className={s.wrap}>
            <h2 id="b-approach" className={cx(s.serif, s.statement)}>
              No trabajo con rutinas genéricas. Cada plan empieza con una <em>conversación</em> y se ajusta
              conforme avanzas.
            </h2>
            <ol className={s.principles}>
              {PRINCIPLES.map((p, i) => (
                <li key={p.title}>
                  <span className={s.numeral}>{ROMAN[i]}</span>
                  <h3 className={s.serif}>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="servicios" className={cx(s.section, s.services)} aria-labelledby="b-services">
          <div className={s.wrap}>
            <h2 id="b-services" className={cx(s.serif, s.h2)}>
              Servicios
            </h2>
            <p className={s.intro}>
              Tres formas de trabajar conmigo. Los precios están a la vista: me escribes, resolvemos tus dudas
              y después decides.
            </p>
            <div className={s.menu}>
              {plans.map((p) => (
                <article key={p.id} className={s.service}>
                  <div className={s.serviceHead}>
                    <div>
                      <h3 className={cx(s.serif, s.serviceName)}>{p.name}</h3>
                      <span className={s.serviceModality}>{p.modality}</span>
                    </div>
                    <span className={s.leader} aria-hidden="true" />
                    <p className={s.servicePrice}>
                      {formatPrice(p.price)}
                      <small>
                        {p.unit}
                        {p.altPrice ? ` · ${p.altPrice}` : ""}
                      </small>
                    </p>
                  </div>
                  <div className={s.serviceBody}>
                    <p>{p.fit.forWho}</p>
                    <div className={s.serviceActions}>
                      <WaLink
                        number={wa}
                        context={`me interesa: ${p.name} (B)`}
                        cta="whatsapp-plan"
                        className={s.textLink}
                        aria-label={`Reservar ${p.name} por WhatsApp`}
                      >
                        Reservar <span className={s.arrow}>→</span>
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

            <div className={s.finderBox}>
              <div>
                <h3 className={cx(s.serif, s.finderTitle)}>
                  ¿No sabes cuál <em>elegir?</em>
                </h3>
                <p className={s.intro}>Contesta tres preguntas y te digo cuál te conviene, sin compromiso.</p>
              </div>
              <PremiumFinder plans={data.plans.map(toLite)} number={wa} />
            </div>
          </div>
        </section>

        <section id="blanca" className={cx(s.section, s.about)} aria-labelledby="b-about">
          <div className={cx(s.wrap, s.aboutGrid)}>
            <div className={s.aboutPhoto}>
              <Image src={PHOTO.url} alt={PHOTO.alt} fill sizes="(min-width: 960px) 40vw, 90vw" />
            </div>
            <div>
              <h2 id="b-about" className={cx(s.serif, s.quote)}>
                “Sobreviví a siete cirugías. <em>Sé lo que es volver a empezar.</em>”
              </h2>
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className={s.signature}>Blanca</p>
            </div>
          </div>
        </section>

        <section className={s.section} aria-labelledby="b-process">
          <div className={s.wrap}>
            <h2 id="b-process" className={cx(s.serif, s.h2)}>
              Cómo <em>empezamos</em>
            </h2>
            <ol className={s.process}>
              {PROCESS.map((p, i) => (
                <li key={p.title}>
                  <span className={s.numeral}>{ROMAN[i]}</span>
                  <h3 className={s.serif}>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="preguntas" className={s.section} aria-labelledby="b-faq" style={{ paddingTop: 0 }}>
          <div className={cx(s.wrap, s.faqGrid)}>
            <div className={s.faqAside}>
              <h2 id="b-faq" className={cx(s.serif, s.h2)}>
                Preguntas
              </h2>
              <WaLink number={wa} context="preguntas B" cta="whatsapp-faq" className={s.textLink}>
                ¿Otra duda? Escríbeme <span className={s.arrow}>→</span>
              </WaLink>
            </div>
            <div className={s.faqList}>
              {data.faqs.map((f) => (
                <details key={f.question} name="faq-b">
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className={cx(s.section, s.contact)} aria-labelledby="b-contact">
          <div className={cx(s.wrap, s.contactGrid)}>
            <h2 id="b-contact" className={cx(s.serif, s.hablemos)}>
              Hablemos.
            </h2>
            <div>
              <WaLink number={wa} context="contacto B" cta="whatsapp" className={s.phone}>
                {data.whatsappDisplay}
              </WaLink>
              <p style={{ margin: "0 0 20px", color: "var(--mute)" }}>
                WhatsApp es la forma más rápida. También me encuentras en Instagram como{" "}
                <a
                  href={`https://www.instagram.com/${data.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="instagram"
                  style={{ color: "var(--ink)" }}
                >
                  @{data.instagram}
                </a>
                .
              </p>
              <WaLink number={wa} context="contacto B" cta="whatsapp" className={s.pill}>
                Agenda una plática <span className={s.arrow}>→</span>
              </WaLink>
            </div>
          </div>
          <div className={s.wrap}>
            <p className={s.small}>
              {HEALTH_NOTE} <a href="/aviso-de-privacidad">Aviso de privacidad</a>.
            </p>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.wrap}>
          <span className={s.serif} style={{ fontSize: 22, color: "var(--ink)" }}>
            Blanca Mejía
          </span>{" "}
          · Entrenadora personal en:
          <ul className={s.zones}>
            {content.municipalities.map((m) => (
              <li key={m.slug}>
                <a href={municipalityPath(m.slug)}>{m.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </footer>

      <StickyCta after="inicio" hideOn={["contacto"]} className={s.sticky}>
        <WaLink number={wa} context="barra móvil B" cta="whatsapp-sticky" className={s.pill}>
          Agenda una plática
        </WaLink>
      </StickyCta>
    </div>
  );
}
