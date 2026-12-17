import type { Plan } from "@/lib/types";

/** The part of a plan the client-side widgets need. */
export type PlanLite = Pick<Plan, "id" | "name" | "price" | "unit" | "altPrice" | "modality">;

export const toLite = (p: Plan): PlanLite => ({
  id: p.id,
  name: p.name,
  price: p.price,
  unit: p.unit,
  altPrice: p.altPrice,
  modality: p.modality,
});
