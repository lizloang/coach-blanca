import { describe, expect, it } from "vitest";
import { finderMessage, isComplete, QUESTIONS, recommend, type Answers } from "@/design-lab/plan-finder";

const all = (): Required<Answers>[] =>
  QUESTIONS[0].options.flatMap((w) =>
    QUESTIONS[1].options.flatMap((s) =>
      QUESTIONS[2].options.map((st) => ({ where: w.value, support: s.value, start: st.value })),
    ),
  );

describe("plan finder", () => {
  it("only completes with the three answers", () => {
    expect(isComplete({ where: "casa", support: "plan" })).toBe(false);
    expect(isComplete({ where: "casa", support: "plan", start: "nuevo" })).toBe(true);
  });

  it("recommends in-person only to people who can train in the metro area", () => {
    for (const a of all()) {
      if (recommend(a).plan === "presencial") expect(a.where).toBe("presencial");
    }
    expect(recommend({ where: "presencial", support: "a-mi-lado", start: "nuevo" }).plan).toBe("presencial");
    expect(recommend({ where: "casa", support: "a-mi-lado", start: "nuevo" }).plan).toBe("online");
  });

  it("never recommends a more expensive plan to someone who only wants the plan", () => {
    for (const a of all().filter((x) => x.support === "plan")) {
      expect(recommend(a).plan).toBe("pdf");
    }
  });

  it("never suggests the same plan as its own alternative", () => {
    for (const a of all()) {
      const r = recommend(a);
      if (r.alternative) expect(r.alternative.plan).not.toBe(r.plan);
    }
  });

  it("writes a WhatsApp message with the keyword and the answers", () => {
    const msg = finderMessage(
      { where: "gym", support: "seguimiento", start: "regreso" },
      "Asesoría online",
      "Ana",
    );
    expect(msg.startsWith("EMPEZAR - Hola Blanca, soy Ana.")).toBe(true);
    expect(msg).toContain("entrenar en mi gym");
    expect(msg).toContain("Me interesa: Asesoría online.");
  });
});
