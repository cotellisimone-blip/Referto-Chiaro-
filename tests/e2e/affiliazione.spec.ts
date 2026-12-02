import { test, expect } from "@playwright/test";

/** 2/12/2026: dalla selezione Cura Privata alla farmacia, passando da /vai (clic contato, nessuna provenienza). */
test("/vai porta alla farmacia senza dire la pagina di provenienza; un prodotto sconosciuto risponde 404", async ({ request }) => {
  const r = await request.get("/vai/solgar-natural-vita-d3-1000", { maxRedirects: 0 });
  expect(r.status()).toBe(302);
  expect(r.headers()["location"]).toMatch(/^https:\/\/www\.topfarmacia\.it\//);
  expect(r.headers()["referrer-policy"]).toBe("no-referrer");
  expect((await request.get("/vai/non-esiste", { maxRedirects: 0 })).status()).toBe(404);
});

test("scheda integratore: in fondo un solo collegamento alla selezione, nessun prodotto", async ({ page }) => {
  await page.goto("/integratori/vitamina-d");
  await expect(page.getByTestId("scheda-selezione")).toContainText("selezione Cura Privata");
  await expect(page.locator("main a[href^='/vai/']")).toHaveCount(0);
  await page.goto("/scaffale");
  await expect(page.getByTestId("scaffale-firma").first()).toContainText("in attesa della firma di un farmacista");
  await expect(page.locator("main a[href^='/vai/']").first()).toHaveAttribute("rel", /sponsored/);
});
