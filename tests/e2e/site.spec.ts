import { expect, test } from "@playwright/test";

test.describe("home", () => {
  test("shows the main sections and a WhatsApp CTA", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Empieza en el gym");
    for (const id of ["como-funciona", "planes", "platiquemos", "sobre-mi", "preguntas"]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    const cta = page.locator('[data-cta="whatsapp"]').first();
    await expect(cta).toHaveAttribute("href", /^https:\/\/wa\.me\/\d+\?text=EMPEZAR/);
  });

  test("has exactly one featured plan with three plans total", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#planes article")).toHaveCount(3);
    await expect(page.locator("#planes article[data-featured]")).toHaveCount(1);
  });

  test("has no horizontal scroll", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
  });

  test("ships LocalBusiness and FAQ structured data", async ({ page }) => {
    await page.goto("/");
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.flatMap((b) => [JSON.parse(b)].flat().map((d) => JSON.stringify(d["@type"])));
    expect(types.join()).toContain("LocalBusiness");
    expect(types.join()).toContain("FAQPage");
  });
});

test.describe("municipality pages", () => {
  test("Apodaca has its own title, canonical and lead tracking", async ({ page }) => {
    await page.goto("/entrenadora-personal/apodaca");
    await expect(page).toHaveTitle(/Entrenadora personal en Apodaca/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /\/entrenadora-personal\/apodaca$/,
    );
    const cta = page.locator('main [data-cta="whatsapp"]').first();
    await expect(cta).toHaveAttribute("href", /Apodaca/);
  });

  test("online-only municipalities hide the in-person plan", async ({ page }) => {
    await page.goto("/entrenadora-personal/garcia");
    await expect(page.locator("#planes article")).toHaveCount(2);
  });

  // With Cache Components the static shell may already be streaming, so Next.js
  // signals "not found" with a noindex tag instead of a 404 status.
  test("unknown municipality shows not-found and is not indexed", async ({ page }) => {
    await page.goto("/entrenadora-personal/no-existe");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("no existe");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });
});

test("sitemap lists every municipality", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml.match(/\/entrenadora-personal\//g)).toHaveLength(8);
});
