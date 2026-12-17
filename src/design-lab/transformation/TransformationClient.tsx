"use client";

import { useMemo, useState } from "react";
import { leadMessage, whatsappLink } from "@/lib/whatsapp";
import type { PlanLite } from "../components/types";
import { PlanFinderView } from "../components/PlanFinderView";
import s from "./transformation.module.css";

export function TransformationFinder({ plans, number }: { plans: PlanLite[]; number: string }) {
  return (
    <PlanFinderView
      plans={plans}
      number={number}
      ctaLabel="Mandarle esto a Blanca"
      classes={{
        question: s.question,
        legend: s.legend,
        legendNum: s.legendNum,
        options: s.options,
        option: s.option,
        result: s.result,
        resultLabel: s.resultLabel,
        resultPlan: s.resultPlan,
        resultReason: s.resultReason,
        resultAlt: s.resultAlt,
        actions: s.actions,
        cta: s.btn,
        reset: s.reset,
        pending: s.pending,
      }}
    />
  );
}

const CONTEXT = [
  { id: "nuevo", label: "Voy empezando", text: "Voy empezando y no sé por dónde arrancar." },
  { id: "regreso", label: "Vengo de una pausa", text: "Vengo regresando después de una pausa." },
  { id: "salud", label: "Tengo una lesión o cirugía", text: "Tengo una lesión o vengo de una cirugía." },
  { id: "presencial", label: "Quiero entrenar en persona", text: "Me gustaría entrenar en persona contigo." },
  { id: "online", label: "Prefiero en línea", text: "Prefiero la asesoría en línea." },
];

/**
 * The contact section as a message the visitor writes. Chips add context,
 * the text stays editable, and the button opens WhatsApp with exactly that.
 */
export function Composer({ number }: { number: string }) {
  const [picked, setPicked] = useState<string[]>([]);
  const [extra, setExtra] = useState<string | null>(null);
  const base = useMemo(() => {
    const lines = CONTEXT.filter((c) => picked.includes(c.id)).map((c) => c.text);
    return ["Hola Blanca, vi tu página.", ...lines, "¿Me cuentas cómo funcionaría para mí?"].join(" ");
  }, [picked]);
  const text = extra ?? base;
  const toggle = (id: string) => {
    setExtra(null);
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };
  return (
    <div className={s.chat}>
      <div className={s.chatHead}>
        <span>
          Mensaje para Blanca
          <small>Toca lo que te describe o escribe con tus palabras</small>
        </span>
      </div>
      <div className={s.chips} role="group" aria-label="Lo que te describe">
        {CONTEXT.map((c) => (
          <button
            key={c.id}
            type="button"
            className={s.chip}
            aria-pressed={picked.includes(c.id)}
            onClick={() => toggle(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <label htmlFor="c-message" className="sr-only">
        Tu mensaje
      </label>
      <textarea
        id="c-message"
        className={s.outgoing}
        value={text}
        onChange={(e) => setExtra(e.target.value)}
        maxLength={600}
      />
      <div className={s.sendRow}>
        <span>Se abre WhatsApp con este texto. Tú decides si lo envías.</span>
        <a
          href={whatsappLink(number, leadMessage(text))}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="whatsapp-composer"
          className={s.btn}
        >
          Abrir WhatsApp
        </a>
      </div>
    </div>
  );
}
