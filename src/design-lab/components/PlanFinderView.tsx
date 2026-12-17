"use client";

import type { ReactNode } from "react";
import { formatPrice } from "@/lib/format";
import { finderMessage, QUESTIONS } from "../plan-finder";
import type { PlanLite } from "./types";
import { usePlanFinder } from "./usePlanFinder";
import { WaLink } from "./WaLink";

/** Class names a version passes to skin the finder. Missing keys are simply unstyled. */
export type FinderClasses = Partial<
  Record<
    | "root"
    | "question"
    | "legend"
    | "legendNum"
    | "options"
    | "option"
    | "optionDetail"
    | "result"
    | "resultLabel"
    | "resultPlan"
    | "resultReason"
    | "resultAlt"
    | "actions"
    | "cta"
    | "reset"
    | "pending",
    string
  >
>;

/**
 * The plan finder's markup: three questions as toggle buttons, then the
 * recommendation and a WhatsApp link with the answers. Versions only skin it.
 */
export function PlanFinderView({
  plans,
  number,
  classes: c,
  ctaLabel = "Mandar mis respuestas a Blanca",
  arrow,
  numbered = true,
}: {
  plans: PlanLite[];
  number: string;
  classes: FinderClasses;
  ctaLabel?: string;
  arrow?: ReactNode;
  numbered?: boolean;
}) {
  const f = usePlanFinder();
  const plan = f.result && plans.find((p) => p.id === f.result!.plan);
  const alt = f.result?.alternative && plans.find((p) => p.id === f.result!.alternative!.plan);
  return (
    <div className={c.root}>
      {QUESTIONS.map((q, i) => (
        <fieldset key={q.key} className={c.question}>
          <legend className={c.legend}>
            {numbered && <span className={c.legendNum}>0{i + 1}</span>} {q.question}
          </legend>
          <div className={c.options}>
            {q.options.map((o) => (
              <button
                key={o.value}
                type="button"
                className={c.option}
                aria-pressed={f.answers[q.key] === o.value}
                onClick={() => f.choose(q.key, o.value as never)}
              >
                {o.label}
                {o.detail && <small className={c.optionDetail}>{o.detail}</small>}
              </button>
            ))}
          </div>
        </fieldset>
      ))}
      <div aria-live="polite">
        {f.result && plan && f.complete ? (
          <div className={c.result}>
            <p className={c.resultLabel}>Te recomiendo</p>
            <p className={c.resultPlan}>
              <span>{plan.name}</span>{" "}
              <span style={{ whiteSpace: "nowrap" }}>
                {formatPrice(plan.price)} <small>{plan.unit}</small>
              </span>
            </p>
            <p className={c.resultReason}>{f.result.reason}</p>
            {f.result.alternative && alt && (
              <p className={c.resultAlt}>
                <b>Otra opción:</b> {alt.name} ({formatPrice(alt.price)} {alt.unit}).{" "}
                {f.result.alternative.why}
              </p>
            )}
            <div className={c.actions}>
              <WaLink
                number={number}
                message={finderMessage(f.complete, plan.name)}
                cta="whatsapp-finder"
                className={c.cta}
              >
                {ctaLabel} {arrow}
              </WaLink>
              <button type="button" className={c.reset} onClick={f.reset}>
                Volver a empezar
              </button>
            </div>
          </div>
        ) : (
          <p className={c.pending}>
            {f.answered === 0
              ? "Elige una opción en cada pregunta y te digo qué plan te conviene."
              : `Llevas ${f.answered} de ${f.total}.`}
          </p>
        )}
      </div>
    </div>
  );
}
