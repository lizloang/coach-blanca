import type { Faq, Plan, SiteContent } from "@/lib/types";
import { getSiteContent } from "@/lib/content";
import { formatPrice } from "@/lib/format";

/*
 * Strategic copy shared by the four design-lab versions.
 *
 * Rules this file follows (and anyone editing it should keep):
 * - Only facts we can back up: Blanca's 7 surgeries, her real process
 *   (message → health questionnaire → plan in PDF by WhatsApp → progress
 *   control), her real plans and prices (those come from Sanity/defaults).
 * - No invented testimonials, certifications, numbers or guaranteed results.
 * - Health: training complements medical care, never replaces it.
 *
 * Each version writes its own headlines in its own voice; what lives here is
 * the material all of them need to answer the same questions.
 */

export type PlanId = "pdf" | "online" | "presencial";

/** Who each plan is for, in the visitor's words. Keyed by the plan id used in Sanity/defaults. */
export const PLAN_FIT: Record<PlanId, { forWho: string; situation: string; short: string }> = {
  pdf: {
    forWho: "Si ya te sientes cómoda entrenando por tu cuenta y lo que te falta es un plan claro.",
    situation: "Quiero hacerlo a mi ritmo",
    short: "Tu plan en PDF",
  },
  online: {
    forWho: "Si quieres un plan y a alguien que lo revise contigo: dudas, ajustes y control de tu progreso.",
    situation: "Quiero que alguien me dé seguimiento",
    short: "Plan + seguimiento",
  },
  presencial: {
    forWho: "Si quieres que esté a tu lado en cada sesión, corrigiendo tu técnica desde el primer día.",
    situation: "Quiero que estés conmigo",
    short: "1 a 1, en persona",
  },
};

/** Blanca's real process (confirmed on 15 Dec). Step 4 depends on the plan, so it says so. */
export const PROCESS = [
  {
    title: "Me escribes",
    body: "Platicamos por WhatsApp de tus metas, tu experiencia y el tiempo que tienes. Si hace falta, hacemos una llamada.",
  },
  {
    title: "Cuestionario de salud",
    body: "Antes de armar nada conozco tu salud: lesiones, cirugías y lo que te haya indicado tu médico.",
  },
  {
    title: "Recibes tu plan",
    body: "Armo tu plan a tu medida, según tus gustos, necesidades y objetivos, y te lo mando en PDF por WhatsApp.",
  },
  {
    title: "Entrenas y ajustamos",
    body: "En la asesoría y en presencial llevamos control de tu progreso y cambiamos el plan cuando haga falta.",
  },
] as const;

/**
 * What stops people from starting, in their words, and Blanca's answer.
 * Built from the FAQ, her story and the audience research in project memory.
 */
export const OBJECTIONS = [
  {
    thought: "Me da pena no saber usar las máquinas.",
    answer:
      "Empezamos por lo básico. Te explico cada ejercicio y cada aparato, sin prisa. Nadie nace sabiendo y no tienes que demostrarle nada a nadie.",
  },
  {
    thought: "Vengo de una cirugía o una lesión y me da miedo lastimarme.",
    answer:
      "Antes de empezar llenas un cuestionario de salud y avanzamos con el visto bueno de tu médico. Yo también volví después de 7 cirugías: sé lo que es ir con cuidado.",
  },
  {
    thought: "Ya lo intenté y lo dejé a las pocas semanas.",
    answer:
      "Un plan hecho para tu horario real es más fácil de sostener que la rutina de otra persona. Y si algo no te funciona, lo cambiamos.",
  },
  {
    thought: "Voy al gym, pero siento que no avanzo.",
    answer:
      "Muchas veces lo que falta es estructura: saber qué hacer cada día y medir cómo vas. Para eso es el plan y el control de tu progreso.",
  },
  {
    thought: "No vivo en Escobedo.",
    answer:
      "La asesoría en línea funciona desde cualquier parte de México: recibes tu plan, entrenas en tu gym o en casa y me escribes cuando tengas dudas.",
  },
] as const;

/** Extra answers the original FAQ doesn't cover yet. */
export const EXTRA_FAQS: Faq[] = [
  {
    question: "¿Necesito ir a un gimnasio?",
    answer:
      "No necesariamente. El plan en PDF y la asesoría en línea pueden armarse para entrenar en casa o en el gym que te quede cerca. Cuéntame con qué cuentas y lo adaptamos.",
  },
];

export const HEALTH_NOTE =
  "Los programas de entrenamiento no sustituyen la atención médica. Si vives con alguna condición o vienes de una cirugía, consulta a tu médico antes de empezar.";

export type LabData = {
  content: SiteContent;
  /** Plans in a fixed order (pdf, online, presencial) with their fit copy. */
  plans: (Plan & { fit: (typeof PLAN_FIT)[PlanId] })[];
  faqs: Faq[];
  /** "$600": the lowest monthly price, for "desde" lines. */
  fromPrice: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  instagram: string;
};

const ORDER: PlanId[] = ["pdf", "online", "presencial"];

function isPlanId(id: string): id is PlanId {
  return (ORDER as string[]).includes(id);
}

/**
 * Real content (Sanity, or the local defaults) shaped for the lab pages.
 * Plans Blanca adds in Sanity with other ids are kept, after the known three.
 */
export async function getLabData(): Promise<LabData> {
  const content = await getSiteContent();
  const known = ORDER.map((id) => content.plans.find((p) => p.id === id)).filter((p): p is Plan =>
    Boolean(p),
  );
  const others = content.plans.filter((p) => !isPlanId(p.id));
  const plans = [...known, ...others].map((p) => ({
    ...p,
    fit: isPlanId(p.id)
      ? PLAN_FIT[p.id]
      : { forWho: p.description ?? "", situation: p.name, short: p.modality },
  }));
  const monthly = content.plans.filter((p) => /mes/.test(p.unit)).map((p) => p.price);
  const fromPrice = formatPrice(
    monthly.length ? Math.min(...monthly) : Math.min(...content.plans.map((p) => p.price)),
  );
  return {
    content,
    plans,
    faqs: [...content.faqs, ...EXTRA_FAQS],
    fromPrice,
    whatsappNumber: content.settings.whatsappNumber,
    whatsappDisplay: content.settings.whatsappDisplay,
    instagram: content.settings.instagramHandle,
  };
}
