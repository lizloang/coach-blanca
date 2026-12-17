"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { formatPrice } from "@/lib/format";
import { finderMessage, QUESTIONS } from "../plan-finder";
import type { PlanLite } from "../components/types";
import { usePlanFinder } from "../components/usePlanFinder";
import { WaLink } from "../components/WaLink";
import s from "./experimental.module.css";

const GOALS = [
  "Ganar fuerza",
  "Sentirme con más energía",
  "Perder grasa",
  "Aprender a entrenar bien",
  "Volver después de una lesión o cirugía",
];

const LABEL: Record<string, string> = {
  where: "Dónde",
  support: "Acompañamiento",
  start: "Punto de partida",
};

/**
 * The visitor answers on the left; a printed plan sheet fills itself in on
 * the right, gets stamped when complete and goes to Blanca by WhatsApp.
 */
export function PlanBuilder({ plans, number }: { plans: PlanLite[]; number: string }) {
  const f = usePlanFinder();
  const [name, setName] = useState("");
  const [goal, setGoal] = useState<string>();
  const plan = f.result && plans.find((p) => p.id === f.result!.plan);
  const filled = f.answered + (goal ? 1 : 0);
  const total = f.total + 1;
  const ready = Boolean(plan && goal && f.complete);
  const message =
    ready && f.complete && plan
      ? `${finderMessage(f.complete, plan.name, name)} Mi meta: ${goal!.toLowerCase()}.`
      : "";
  const value = (key: keyof typeof LABEL) => {
    const q = QUESTIONS.find((x) => x.key === key)!;
    return q.options.find((o) => o.value === f.answers[q.key])?.label;
  };
  return (
    <div className={s.builderGrid}>
      <div>
        <div className={s.step}>
          <label htmlFor="d-name" className={s.stepLegend}>
            <span>00</span> ¿Cómo te llamas?{" "}
            <small style={{ fontWeight: 400, fontSize: 14 }}>(opcional)</small>
          </label>
          <input
            id="d-name"
            className={s.nameInput}
            value={name}
            onChange={(e) => setName(e.target.value.slice(0, 40))}
            autoComplete="given-name"
            placeholder="Tu nombre"
          />
        </div>
        <fieldset className={s.step}>
          <legend className={s.stepLegend}>
            <span>01</span> ¿Qué te gustaría lograr?
          </legend>
          <div className={s.choices}>
            {GOALS.map((g) => (
              <button
                key={g}
                type="button"
                className={s.choice}
                aria-pressed={goal === g}
                onClick={() => setGoal(g)}
              >
                {g}
              </button>
            ))}
          </div>
        </fieldset>
        {QUESTIONS.map((q, i) => (
          <fieldset key={q.key} className={s.step}>
            <legend className={s.stepLegend}>
              <span>0{i + 2}</span> {q.question}
            </legend>
            <div className={s.choices}>
              {q.options.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  className={s.choice}
                  aria-pressed={f.answers[q.key] === o.value}
                  onClick={() => f.choose(q.key, o.value as never)}
                >
                  {o.label}
                  {o.detail && <small>{o.detail}</small>}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className={s.sheetWrap}>
        <article className={s.sheet} aria-label="Borrador de tu plan" aria-live="polite">
          <header className={s.sheetHead}>
            <div>
              <span className={s.mono}>Hoja de plan · borrador</span>
              <h3 className={`${s.display} ${s.sheetTitle}`}>
                {name.trim() ? `Plan de ${name.trim()}` : "Tu plan"}
              </h3>
            </div>
            <span className={s.mono}>
              {filled}/{total}
            </span>
          </header>
          {ready && (
            <div className={s.stampSlot}>
              <span className={s.stamp}>
                Listo
                <br />
                para Blanca
              </span>
            </div>
          )}
          <dl className={s.fields}>
            <div className={s.field}>
              <dt className={s.mono}>Meta</dt>
              <dd key={goal} className={goal ? s.filled : s.empty}>
                {goal ?? "—"}
              </dd>
            </div>
            {(Object.keys(LABEL) as (keyof typeof LABEL)[]).map((k) => (
              <div key={k} className={s.field}>
                <dt className={s.mono}>{LABEL[k]}</dt>
                <dd key={value(k)} className={value(k) ? s.filled : s.empty}>
                  {value(k) ?? "—"}
                </dd>
              </div>
            ))}
            <div className={s.field}>
              <dt className={s.mono}>Salud</dt>
              <dd>Cuestionario médico antes de empezar</dd>
            </div>
          </dl>
          <div className={s.progress} aria-hidden="true">
            <span style={{ transform: `scaleX(${filled / total})` }} />
          </div>
          {plan && f.result ? (
            <>
              <div className={s.total}>
                <span className={s.mono}>Plan sugerido</span>
                <span key={plan.id} className={`${s.display} ${s.totalPrice} ${s.filled}`}>
                  {formatPrice(plan.price)} <small>{plan.unit}</small>
                </span>
              </div>
              <p className={s.why}>
                <b>{plan.name}.</b> {f.result.reason}
              </p>
            </>
          ) : (
            <p className={s.why}>
              Completa las preguntas y aquí aparece el plan que te conviene, con su precio.
            </p>
          )}
          <div className={s.sheetActions}>
            {ready ? (
              <WaLink number={number} message={message} cta="whatsapp-builder" className={s.btn}>
                Enviar mi hoja a Blanca →
              </WaLink>
            ) : (
              <span className={s.mono} style={{ color: "#6b6861" }}>
                Faltan {total - filled} respuestas
              </span>
            )}
            {filled > 0 && (
              <button
                type="button"
                className={s.reset}
                onClick={() => {
                  f.reset();
                  setGoal(undefined);
                }}
              >
                Borrar hoja
              </button>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}

/**
 * A tall section with a pinned stage: as you scroll through it the number
 * counts from 01 to 07. Native scrolling, nothing hijacked; with reduced
 * motion it simply shows 07.
 */
export function SurgeryCounter({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(7);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, travel * 0.7)));
      setN(Math.max(1, Math.round(1 + p * 6)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section ref={ref} className={s.counter} data-done={String(n === 7)} aria-labelledby="d-count">
      <div className={s.counterSticky}>
        <div className={`${s.wrap} ${s.counterGrid}`}>
          <p className={`${s.display} ${s.count}`} aria-hidden="true">
            {String(n).padStart(2, "0")}
          </p>
          <div className={s.counterText}>{children}</div>
        </div>
      </div>
    </section>
  );
}

/** Three plans on a physical-looking selector. A radio group: arrows move it. */
export function PlanDial({
  plans,
  number,
  labels,
  initial,
}: {
  plans: (PlanLite & { features: string[]; forWho: string })[];
  number: string;
  labels: { title: string; hint: string }[];
  initial: number;
}) {
  const [i, setI] = useState(initial);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = plans[i];
  const onKey = (e: KeyboardEvent) => {
    const d =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? -1
          : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + plans.length) % plans.length;
    setI(next);
    refs.current[next]?.focus();
  };
  return (
    <>
      <div
        className={s.dial}
        role="radiogroup"
        aria-label="¿Cuánto acompañamiento quieres?"
        style={{ "--n": plans.length, "--i": i } as React.CSSProperties}
        onKeyDown={onKey}
      >
        <span className={s.thumb} aria-hidden="true" />
        {plans.map((plan, idx) => (
          <button
            key={plan.id}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={idx === i}
            tabIndex={idx === i ? 0 : -1}
            className={s.dialOption}
            onClick={() => setI(idx)}
          >
            {labels[idx]?.title ?? plan.name}
            <small>{labels[idx]?.hint ?? plan.modality}</small>
          </button>
        ))}
      </div>
      <div key={p.id} className={`${s.dialPanel} ${s.swap}`} aria-live="polite">
        <p className={`${s.display} ${s.bigPrice}`}>
          {formatPrice(p.price)}
          <small>
            {p.unit}
            {p.altPrice ? ` · ${p.altPrice}` : ""}
          </small>
        </p>
        <div>
          <h3 className={`${s.display} ${s.planTitle}`}>{p.name}</h3>
          <span className={s.mono}>{p.modality}</span>
          <p style={{ margin: "14px 0 0" }}>{p.forWho}</p>
          <ul className={s.planList}>
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <WaLink
            number={number}
            context={`me interesa: ${p.name} (D)`}
            cta="whatsapp-plan"
            className={s.btn}
          >
            Lo quiero →
          </WaLink>
        </div>
      </div>
    </>
  );
}
