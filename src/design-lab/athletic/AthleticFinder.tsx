"use client";

import type { PlanLite } from "../components/types";
import { PlanFinderView } from "../components/PlanFinderView";
import s from "./athletic.module.css";

export function AthleticFinder({ plans, number }: { plans: PlanLite[]; number: string }) {
  return (
    <PlanFinderView
      plans={plans}
      number={number}
      arrow={<span className={s.arrow}>→</span>}
      classes={{
        question: s.question,
        options: s.options,
        option: s.option,
        result: s.result,
        resultLabel: s.resultLabel,
        resultPlan: `${s.display} ${s.resultPlan}`,
        resultReason: s.resultReason,
        resultAlt: s.resultAlt,
        actions: s.resultActions,
        cta: `${s.btn} ${s.btnDark}`,
        reset: s.linkButton,
        pending: s.pending,
      }}
    />
  );
}
