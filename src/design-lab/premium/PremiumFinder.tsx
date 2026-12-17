"use client";

import type { PlanLite } from "../components/types";
import { PlanFinderView } from "../components/PlanFinderView";
import s from "./premium.module.css";

export function PremiumFinder({ plans, number }: { plans: PlanLite[]; number: string }) {
  return (
    <PlanFinderView
      plans={plans}
      number={number}
      numbered
      ctaLabel="Enviar mis respuestas por WhatsApp"
      arrow={<span className={s.arrow}>→</span>}
      classes={{
        question: s.question,
        legend: s.legend,
        legendNum: s.legendNum,
        options: s.options,
        option: s.option,
        optionDetail: s.optionDetail,
        result: s.result,
        resultLabel: s.resultLabel,
        resultPlan: s.resultPlan,
        resultReason: s.resultReason,
        resultAlt: s.resultAlt,
        actions: s.actions,
        cta: `${s.pill} ${s.pillDark}`,
        reset: s.reset,
        pending: s.pending,
      }}
    />
  );
}
