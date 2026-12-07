import { describe, expect, it } from "vitest";
import { leadMessage, whatsappLink } from "@/lib/whatsapp";

describe("whatsappLink", () => {
  it("builds a wa.me link with the encoded message", () => {
    expect(whatsappLink("5218112345678", "EMPEZAR - vi tu página (Apodaca)")).toBe(
      "https://wa.me/5218112345678?text=EMPEZAR%20-%20vi%20tu%20p%C3%A1gina%20(Apodaca)",
    );
  });

  it("strips anything that is not a digit", () => {
    expect(whatsappLink("+52 1 81 1234 5678")).toBe("https://wa.me/5218112345678?text=EMPEZAR");
  });

  it("throws on an empty number", () => {
    expect(() => whatsappLink("  ")).toThrow();
  });
});

describe("leadMessage", () => {
  it("always starts with the keyword", () => {
    expect(leadMessage()).toBe("EMPEZAR");
    expect(leadMessage("me interesa: Asesoría online")).toBe("EMPEZAR - me interesa: Asesoría online");
  });
});
