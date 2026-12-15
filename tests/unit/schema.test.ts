import { describe, expect, it } from "vitest";
import { defaultContent } from "@/content/defaults";
import { faqSchema, localBusinessSchema, serializeJsonLd } from "@/lib/schema";

describe("JSON-LD", () => {
  it("describes the business with every plan as an offer", () => {
    const schema = localBusinessSchema(defaultContent);
    expect(schema["@type"]).toContain("LocalBusiness");
    expect(schema.makesOffer).toHaveLength(defaultContent.plans.length);
    expect(schema.areaServed).toHaveLength(defaultContent.municipalities.length);
  });

  it("includes the real phone and omits a placeholder one", () => {
    expect(localBusinessSchema(defaultContent)).toHaveProperty("telephone", "+528117515056");
    const placeholder = {
      ...defaultContent,
      settings: { ...defaultContent.settings, placeholderContact: true },
    };
    expect(localBusinessSchema(placeholder)).not.toHaveProperty("telephone");
  });

  it("lists every FAQ", () => {
    expect(faqSchema(defaultContent.faqs).mainEntity).toHaveLength(defaultContent.faqs.length);
  });

  it("escapes < so content cannot close the script tag", () => {
    expect(serializeJsonLd({ name: "</script><script>" })).not.toContain("<");
  });
});
