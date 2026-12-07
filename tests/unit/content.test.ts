import { describe, expect, it } from "vitest";
import { defaultContent } from "@/content/defaults";
import { formatPrice } from "@/lib/format";

describe("default content", () => {
  it("has unique, URL-safe municipality slugs", () => {
    const slugs = defaultContent.municipalities.map((m) => m.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("has a different intro for every municipality (no duplicate content)", () => {
    const intros = defaultContent.municipalities.map((m) => m.intro);
    expect(new Set(intros).size).toBe(intros.length);
  });

  it("features exactly one plan", () => {
    expect(defaultContent.plans.filter((p) => p.featured)).toHaveLength(1);
  });
});

describe("formatPrice", () => {
  it("formats pesos without decimals", () => {
    expect(formatPrice(600)).toBe("$600");
    expect(formatPrice(6500)).toBe("$6,500");
  });
});
