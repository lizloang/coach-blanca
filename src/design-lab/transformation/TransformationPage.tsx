import Image from "next/image";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { formatPrice } from "@/lib/format";
import { municipalityPath } from "@/lib/site";
import { HEALTH_NOTE, OBJECTIONS, PROCESS, type LabData } from "../content";
import { CUTOUT, PHOTO } from "../photos";
import { InView } from "../components/InView";
import { LabNote } from "../components/LabNote";
import { StickyCta } from "../components/StickyCta";
import { toLite } from "../components/types";
import { WaLink } from "../components/WaLink";
import { Composer, TransformationFinder } from "./TransformationClient";
import s from "./transformation.module.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  variable: "--c-display",
  display: "swap",
});
const sans = Figtree({ subsets: ["latin"], variable: "--c-sans", display: "swap" });

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

const CHAPTERS = [
  {
    title: "Tuve que frenar.",
    body: "Una enfermedad me obligó a parar. En el camino pasé por siete cirugías.",
  },
  {
    title: "Volví con miedo.",
    body: "Regresar no fue solo cuestión de ganas. Sé lo que es volver a empezar desde lo más básico, sin saber bien hasta dónde puedes.",
  },
  {
    title: "Hoy entreno desde ahí.",
    body: "Por eso trabajo con empatía real: conozco tu salud antes de entrenarte, avanzamos a tu ritmo y nadie te presiona.",
  },
];

const WHEN = ["Hoy", "Antes de entrenar", "Cuando tengo tu información", "Mientras entrenas"];

function Avatar() {
  return (
    <span className={s.avatar}>
      <Image src={PHOTO.url} alt="" fill sizes="48px" />
    </span>
  );
}

export function TransformationPage({ data }: { data: LabData }) {
  const { content, whatsappNumber: wa } = data;
  const faqs = data.faqs.filter((f) => !/pena|cirug/i.test(f.question));
  return (
    <div className={cx(s.page, display.variable, sans.variable)}>
      <header className={s.header}>
        <div className={cx(s.wrap, s.headerInner)}>
          <a href="#inicio" className={cx(s.display, s.logo)}>
            Blanca Mejía <span>coach</span>
          </a>
          <nav aria-label="Secciones" className={s.nav}>
            <a href="#te-suena">¿Te suena?</a>
            <a href="#historia">Mi historia</a>
            <a href="#planes">Planes</a>
            <a href="#escribeme">Escríbeme</a>
          </nav>
          <a href="#escribeme" className={cx(s.btn, s.btnSmall, s.headerCta)}>
            Cuéntame tu caso
          </a>
        </div>
      </header>

      <main>
        <section id="inicio" className={s.hero} aria-labelledby="c-title">
          <div className={cx(s.wrap, s.heroGrid)}>
            <div>
              <h1 id="c-title" className={cx(s.display, s.h1)}>
                Volver a empezar <mark className={cx(s.mark, s.markAnim)}>también cuenta.</mark>
              </h1>
              <p className={s.lead}>
                Soy Blanca, entrenadora personal en Escobedo. Pasé por siete cirugías y tuve que aprender a
                entrenar otra vez, a mi ritmo. Hoy acompaño a personas que están empezando o regresando, sin
                juicios y sin prisas.
              </p>
              <div className={s.ctas}>
                <WaLink number={wa} context="hero C" cta="whatsapp-hero" className={s.btn}>
                  Cuéntame tu caso
                </WaLink>
                <a href="#te-suena" className={cx(s.btn, s.btnLight)}>
                  ¿Por dónde empiezo?
                </a>
              </div>
            </div>
            <figure className={s.photoWrap}>
              <div className={s.photo}>
                <Image src={PHOTO.url} alt={PHOTO.alt} fill priority sizes="(min-width: 980px) 42vw, 92vw" />
              </div>
              <figcaption className={s.bubble}>
                <Avatar />
                <span className={s.bubbleText}>
                  <b>Blanca</b>
                  Hola, ¿qué te gustaría lograr? Cuéntame y vemos por dónde empezar.
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="te-suena" className={s.section} aria-labelledby="c-thoughts" style={{ paddingTop: 0 }}>
          <div className={s.wrap}>
            <InView>
              <h2 id="c-thoughts" className={cx(s.display, s.h2)}>
                ¿Te suena <mark className={s.mark}>alguna?</mark>
              </h2>
            </InView>
            <p className={s.intro}>Son las cosas que más me escriben antes de empezar. Toca la tuya.</p>
            <div className={s.thoughts}>
              {OBJECTIONS.map((o) => (
                <details key={o.thought} className={s.thought} name="c-thoughts">
                  <summary>
                    <span className={cx(s.display, s.thoughtText)}>“{o.thought}”</span>
                    <span className={s.metoo} aria-hidden="true" />
                  </summary>
                  <div className={s.reply}>
                    <Avatar />
                    <p className={s.replyText}>{o.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="historia" className={cx(s.section, s.story)} aria-labelledby="c-story">
          <div className={cx(s.wrap, s.storyGrid)}>
            <div className={s.storyVisual}>
              <div className={s.storyFrame}>
                <Image src={CUTOUT.url} alt={CUTOUT.alt} fill sizes="(min-width: 980px) 40vw, 90vw" />
              </div>
            </div>
            <div>
              <h2 id="c-story" className="sr-only">
                Mi historia
              </h2>
              <div className={s.chapters}>
                {CHAPTERS.map((c, i) => (
                  <article key={c.title} className={s.chapter}>
                    <span className={s.chapterNum}>Capítulo {i + 1}</span>
                    <h3 className={s.display}>{c.title}</h3>
                    <p>{c.body}</p>
                  </article>
                ))}
              </div>
              <LabNote>
                Esta historia usa solo lo que Blanca ya contó en público. Antes de publicarla, que ella la lea
                y la ajuste con sus propias palabras.
              </LabNote>
            </div>
          </div>
        </section>

        <section className={s.section} aria-labelledby="c-weeks">
          <div className={cx(s.wrap, s.weeksGrid)}>
            <div>
              <InView>
                <h2 id="c-weeks" className={cx(s.display, s.h2)}>
                  No necesitas tenerlo <mark className={s.mark}>todo resuelto.</mark>
                </h2>
              </InView>
              <p className={s.intro}>
                Esto es lo que pasa desde que me escribes. Sin fechas inventadas: cada quien avanza a su
                ritmo.
              </p>
            </div>
            <ol className={s.journey}>
              {PROCESS.map((p, i) => (
                <li key={p.title}>
                  <span className={s.when}>{WHEN[i]}</span>
                  <h3 className={s.display}>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="planes" className={s.section} aria-labelledby="c-plans" style={{ paddingTop: 0 }}>
          <div className={s.wrap}>
            <h2 id="c-plans" className={cx(s.display, s.h2)}>
              ¿Cómo quieres que te acompañe?
            </h2>
            <p className={s.intro}>
              Tres formas, con precio a la vista. Empieza por la frase que más se parezca a ti.
            </p>
            <div className={s.plans}>
              {data.plans.map((p) => (
                <article key={p.id} className={s.planRow} data-featured={p.featured || undefined}>
                  <p className={cx(s.display, s.situation)}>“{p.fit.situation}”</p>
                  <div>
                    <h3 className={s.planName}>
                      {p.name} <span>· {p.modality}</span>
                    </h3>
                    <p className={s.planFor}>{p.fit.forWho}</p>
                    <details className={s.includes}>
                      <summary>Qué incluye</summary>
                      <ul>
                        {p.features.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </details>
                  </div>
                  <div className={s.planBuy}>
                    <span className={cx(s.display, s.price)}>
                      {formatPrice(p.price)}
                      <small>{p.unit}</small>
                    </span>
                    {p.altPrice && <p className={s.alt}>{p.altPrice}</p>}
                    <WaLink
                      number={wa}
                      context={`me interesa: ${p.name} (C)`}
                      cta="whatsapp-plan"
                      className={cx(s.btn, s.btnSmall)}
                      aria-label={`Quiero ${p.name}`}
                    >
                      Quiero este
                    </WaLink>
                  </div>
                </article>
              ))}
            </div>

            <div className={s.finder}>
              <div>
                <h3 className={cx(s.display, s.h2)} style={{ fontSize: "clamp(32px,3.4vw,48px)" }}>
                  ¿Todavía no sabes? Te ayudo a elegir.
                </h3>
                <p className={s.intro}>
                  Tres preguntas rápidas. Al final puedes mandarle tus respuestas a Blanca.
                </p>
              </div>
              <TransformationFinder plans={data.plans.map(toLite)} number={wa} />
            </div>
          </div>
        </section>

        <section className={s.stories} aria-label="Historias de asesoradas">
          <div className={s.wrap}>
            <LabNote>
              Aquí va «Historias de asesoradas» en cuanto haya testimonios reales con permiso por escrito:
              foto o video corto, municipio, plan que tomó y una frase en sus palabras. Mientras no existan,
              la sección no se muestra.
            </LabNote>
          </div>
        </section>

        <section id="escribeme" className={cx(s.section, s.contact)} aria-labelledby="c-contact">
          <div className={cx(s.wrap, s.contactGrid)}>
            <div>
              <h2 id="c-contact" className={cx(s.display, s.h2)}>
                Cuéntame tu caso. Yo te respondo.
              </h2>
              <p className={s.intro} style={{ color: "#4a433c" }}>
                Escríbeme por WhatsApp al <b>{data.whatsappDisplay}</b> o en Instagram como{" "}
                <a
                  href={`https://www.instagram.com/${data.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="instagram"
                  style={{ color: "inherit", fontWeight: 700 }}
                >
                  @{data.instagram}
                </a>
                . No necesitas tener todo claro: para eso es la primera plática.
              </p>
              <div className={s.faq}>
                {faqs.map((f) => (
                  <details key={f.question}>
                    <summary>{f.question}</summary>
                    <p>{f.answer}</p>
                  </details>
                ))}
              </div>
            </div>
            <Composer number={wa} />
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
          Entrenadora personal en:
          <ul className={s.zones}>
            {content.municipalities.map((m) => (
              <li key={m.slug}>
                <a href={municipalityPath(m.slug)}>{m.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </footer>

      <StickyCta after="inicio" hideOn={["escribeme"]} className={s.sticky}>
        <span>Desde {data.fromPrice} al mes</span>
        <a href="#escribeme" className={cx(s.btn, s.btnSmall)}>
          Cuéntame tu caso
        </a>
      </StickyCta>
    </div>
  );
}
