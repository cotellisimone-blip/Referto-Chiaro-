import { test, expect } from "@playwright/test";

/** 2/12/2026: dalla selezione Cura Privata alla farmacia, passando da /vai (clic contato, nessuna provenienza). */
test("/vai porta alla farmacia senza dire la pagina di provenienza; un prodotto sconosciuto risponde 404", async ({ request }) => {
  const r = await request.get("/vai/vitabenditre-d3-gocce", { maxRedirects: 0 });
  expect(r.status()).toBe(302);
  expect(r.headers()["location"]).toMatch(/^https:\/\/www\.redcare\.it\//);
  expect(r.headers()["referrer-policy"]).toBe("no-referrer");
  expect((await request.get("/vai/non-esiste", { maxRedirects: 0 })).status()).toBe(404);
});

/** 3/12/2026, Simone: un prodotto scelto da Cura Privata e due alternative per scheda; mai dopo i referti. */
test("scheda integratore: tre prodotti, il primo è la scelta Cura Privata; arrivando dal report, nessun prodotto", async ({ page }) => {
  await page.goto("/integratori/vitamina-d");
  const box = page.getByTestId("scheda-prodotti");
  await expect(box.locator("[data-prodotto]")).toHaveCount(3);
  await expect(box.locator("[data-prodotto]").first()).toHaveAttribute("data-ruolo", "scelta");
  await expect(box.locator("a[href^='/vai/']").first()).toHaveAttribute("rel", /sponsored/);
  await page.goto("/integratori/vitamina-d?da=referto");
  await expect(page.getByTestId("scheda-selezione")).toBeVisible();
  await expect(page.locator("main a[href^='/vai/']")).toHaveCount(0);
});

test("il Market: cinque sezioni, le quattro fasi dell'intestino, una scelta per categoria, nessun prezzo", async ({ page }) => {
  await page.goto("/market");
  for (const s of ["intestino", "vitamine", "minerali", "specifici", "novita"]) await expect(page.getByTestId(`market-sezione-${s}`)).toBeVisible();
  await expect(page.getByTestId("market-fasi").locator("li")).toHaveCount(4);
  const scelte = await page.locator("main [data-ruolo=scelta]").count();
  const tutte = await page.locator("main [data-prodotto]").count();
  expect(tutte).toBe(scelte * 3);
  await expect(page.getByTestId("scaffale-firma").first()).toContainText("in attesa della firma di un farmacista");
  // I prezzi dei prodotti li mostra la farmacia: nelle sezioni nessun €.
  for (const s of await page.locator("[data-testid^=market-sezione-]").all()) await expect(s).not.toContainText("€");
  // Il vecchio indirizzo porta al Market.
  await page.goto("/scaffale");
  await expect(page).toHaveURL(/\/market$/);
});
