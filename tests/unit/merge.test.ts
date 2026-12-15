import { describe, expect, it } from "vitest";
import { defaultContent } from "@/content/defaults";
import { mergeContent } from "@/lib/merge";

describe("mergeContent", () => {
  it("returns the defaults when Sanity has nothing", () => {
    expect(mergeContent(defaultContent, null)).toEqual(defaultContent);
    expect(mergeContent(defaultContent, {})).toEqual(defaultContent);
  });

  it("uses edited fields and keeps defaults for empty ones", () => {
    const merged = mergeContent(defaultContent, {
      settings: { heroTitle: "Nuevo título", heroLead: "   ", whatsappNumber: "5218112345678" },
    });
    expect(merged.settings.hero.title).toBe("Nuevo título");
    expect(merged.settings.hero.lead).toBe(defaultContent.settings.hero.lead);
    expect(merged.settings.whatsappNumber).toBe("5218112345678");
    expect(merged.settings.placeholderContact).toBe(false);
  });

  it("drops incomplete plans and falls back when none are left", () => {
    const merged = mergeContent(defaultContent, { plans: [{ name: "Sin precio" }] });
    expect(merged.plans).toEqual(defaultContent.plans);
  });

  it("maps complete plans from Sanity", () => {
    const merged = mergeContent(defaultContent, {
      plans: [{ id: "x", name: "Plan Enero", price: 500, featured: true }],
    });
    expect(merged.plans).toEqual([
      {
        id: "x",
        name: "Plan Enero",
        modality: "",
        price: 500,
        unit: "",
        altPrice: undefined,
        features: [],
        featured: true,
        inPerson: false,
      },
    ]);
  });

  it("uses the full name when a municipality has no short name", () => {
    const merged = mergeContent(defaultContent, {
      municipalities: [{ slug: "juarez", name: "Juárez" }],
    });
    expect(merged.municipalities[0]).toMatchObject({ slug: "juarez", shortName: "Juárez", inPerson: false });
  });

  it("uses edited section texts only when their title is filled in", () => {
    const merged = mergeContent(defaultContent, {
      settings: {
        plansSection: { title: "Elige tu plan", intro: "" },
        faqSection: { title: " ", intro: "x" },
        contactSection: { whatsappText: "Escríbeme" },
        seoTitle: "Coach en Escobedo",
      },
    });
    expect(merged.settings.sections.plans).toEqual({
      title: "Elige tu plan",
      highlight: undefined,
      intro: undefined,
    });
    expect(merged.settings.sections.faq).toEqual(defaultContent.settings.sections.faq);
    expect(merged.settings.sections.contact.title).toBe(defaultContent.settings.sections.contact.title);
    expect(merged.settings.sections.contact.whatsappText).toBe("Escríbeme");
    expect(merged.settings.seo.title).toBe("Coach en Escobedo");
    expect(merged.settings.seo.description).toBe(defaultContent.settings.seo.description);
  });
});
