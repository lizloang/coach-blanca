import type { PlanId } from "./content";
import { leadMessage } from "@/lib/whatsapp";

/*
 * "Which plan is for me?" in three questions. Pure logic, no UI: every
 * version renders it its own way. The answers also become the WhatsApp
 * message, so Blanca receives a lead that already says what the person wants.
 */

export type Where = "presencial" | "gym" | "casa";
export type Support = "plan" | "seguimiento" | "a-mi-lado";
export type Start = "nuevo" | "regreso" | "estancado";

export type Answers = { where?: Where; support?: Support; start?: Start };

type Option<T extends string> = { value: T; label: string; detail?: string; phrase: string };

export type Question<K extends keyof Answers = keyof Answers> = {
  key: K;
  question: string;
  options: Option<NonNullable<Answers[K]>>[];
};

export const QUESTIONS: [Question<"where">, Question<"support">, Question<"start">] = [
  {
    key: "where",
    question: "¿Dónde te gustaría entrenar?",
    options: [
      {
        value: "presencial",
        label: "En persona, con Blanca",
        detail: "Escobedo y zona metro de Monterrey",
        phrase: "entrenar en persona contigo",
      },
      { value: "gym", label: "En mi gym, por mi cuenta", phrase: "entrenar en mi gym" },
      { value: "casa", label: "En casa", phrase: "entrenar en casa" },
    ],
  },
  {
    key: "support",
    question: "¿Cuánto acompañamiento quieres?",
    options: [
      { value: "plan", label: "Solo el plan", detail: "Yo lo sigo a mi ritmo", phrase: "solo el plan" },
      {
        value: "seguimiento",
        label: "Plan y seguimiento",
        detail: "Que revises mi avance y me resuelvas dudas",
        phrase: "plan con seguimiento",
      },
      {
        value: "a-mi-lado",
        label: "Que estés a mi lado",
        detail: "En cada sesión, corrigiendo mi técnica",
        phrase: "que me acompañes en cada sesión",
      },
    ],
  },
  {
    key: "start",
    question: "¿Cómo llegas?",
    options: [
      { value: "nuevo", label: "Nunca he entrenado", phrase: "nunca he entrenado" },
      {
        value: "regreso",
        label: "Regreso después de una pausa",
        detail: "Por una lesión, cirugía o porque lo dejé",
        phrase: "vengo regresando después de una pausa",
      },
      { value: "estancado", label: "Ya entreno, pero no avanzo", phrase: "ya entreno pero no avanzo" },
    ],
  },
];

export type Recommendation = {
  plan: PlanId;
  /** Why, in one or two sentences, addressed to the visitor. */
  reason: string;
  /** A second option worth mentioning, never a hidden upsell. */
  alternative?: { plan: PlanId; why: string };
};

export function isComplete(a: Answers): a is Required<Answers> {
  return Boolean(a.where && a.support && a.start);
}

export function recommend(a: Required<Answers>): Recommendation {
  if (a.support === "a-mi-lado") {
    if (a.where === "presencial") {
      return {
        plan: "presencial",
        reason:
          "Quieres a alguien a tu lado y puedes entrenar en la zona metro: el entrenamiento 1 a 1 es justo eso.",
      };
    }
    return {
      plan: "online",
      reason:
        "El entrenamiento en persona es en Escobedo y la zona metro. Desde donde estés, lo más cercano es la asesoría en línea: te explico cada ejercicio y reviso tu avance.",
      alternative: {
        plan: "presencial",
        why: "Si puedes llegar a la zona metro, también podemos entrenar en persona.",
      },
    };
  }
  if (a.support === "seguimiento") {
    return {
      plan: "online",
      reason:
        "Quieres un plan y a alguien que lo revise contigo. Eso es la asesoría: control de tu progreso, cambios y dudas resueltas en línea.",
      ...(a.where === "presencial"
        ? {
            alternative: {
              plan: "presencial" as const,
              why: "Si prefieres que corrija tu técnica en persona, está el 1 a 1.",
            },
          }
        : {}),
    };
  }
  // support === "plan"
  if (a.start === "estancado") {
    return {
      plan: "pdf",
      reason:
        "Ya sabes moverte en el gym; lo que te falta es estructura. Tu plan en PDF te dice qué hacer cada día.",
    };
  }
  return {
    plan: "pdf",
    reason:
      "Quieres seguir tu plan a tu ritmo. El plan en PDF está hecho a tu medida y lo llevas a donde entrenes.",
    alternative: {
      plan: "online",
      why:
        a.start === "regreso"
          ? "Como vienes regresando, considera la asesoría: incluye ajustes al plan y atención en línea si algo te molesta."
          : "Como vas empezando, considera la asesoría: te explico los ejercicios en línea y ajustamos el plan si hace falta.",
    },
  };
}

function phrase<K extends keyof Answers>(key: K, value: Answers[K]): string {
  const q = QUESTIONS.find((x) => x.key === key) as Question<K> | undefined;
  return q?.options.find((o) => o.value === value)?.phrase ?? "";
}

/** WhatsApp text that tells Blanca everything the visitor answered. */
export function finderMessage(a: Required<Answers>, planName: string, name?: string): string {
  const hello = name?.trim() ? `Hola Blanca, soy ${name.trim()}.` : "Hola Blanca.";
  return leadMessage(
    `${hello} Me gustaría ${phrase("where", a.where)}, busco ${phrase("support", a.support)} y ${phrase(
      "start",
      a.start,
    )}. Me interesa: ${planName}.`,
  );
}
