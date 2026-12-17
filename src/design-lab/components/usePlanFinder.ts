"use client";

import { useMemo, useState } from "react";
import { isComplete, QUESTIONS, recommend, type Answers } from "../plan-finder";

/** Shared state for every skin of the plan finder. */
export function usePlanFinder() {
  const [answers, setAnswers] = useState<Answers>({});
  const result = useMemo(() => (isComplete(answers) ? recommend(answers) : undefined), [answers]);
  const answered = QUESTIONS.filter((q) => answers[q.key]).length;
  return {
    answers,
    answered,
    total: QUESTIONS.length,
    result,
    complete: isComplete(answers) ? answers : undefined,
    choose: <K extends keyof Answers>(key: K, value: Answers[K]) =>
      setAnswers((a) => ({ ...a, [key]: value })),
    reset: () => setAnswers({}),
  };
}
