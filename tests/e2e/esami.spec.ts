import { test, expect } from "@playwright/test";
import { expectAccessible } from "./_lib/a11y";

/**
 * Sezione «Esami di base» (14/12/2026, sesta «sezione più debole», 20 punti): il passo 2 del percorso. Hub con il
 * piano per la tua età, cinque porte (più quella per un genitore), le schede degli esami; undici pagine; strumenti
 * che restano sul telefono.
 */

const TUTTE = ["non-faccio-esami-da-anni", "dopo-i-40-anni", "diabete-o-colesterolo-in-famiglia", "sempre-stanco", "prendo-farmaci-ogni-giorno", "il-giorno-del-prelievo", "come-si-prenota", "quanto-costano", "dopo-il-prelievo", "esami-che-non-servono-a-tutti", "troppi-esami-falsi-allarmi"];

const senzaScorrimentoLaterale = async (page: import("@playwright/test").Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

test("l'hub: il piano per la tua età, le porte, le schede, le fonti", async ({ page }) => {
  await page.goto("/prevenzione/esami-di-base");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("L’elenco degli");
  await expect(page.locator("#porte [data-testid^=porta-]")).toHaveCount(6);
  await expect(page.locator("[data-testid^=scheda-]")).toHaveCount(11);
  await expect(page.locator("[data-testid^=capire-]")).toHaveCount(6);
  await expect(page.getByTestId("esami-prenota")).toContainText("Presto");
  await expect(page.locator("#fonti")).toBeVisible();

  const st = page.getByTestId("strumento-piano");
  await expect(st).toHaveAttribute("data-pronto", "1");
  await page.getByTestId("piano-anno").fill("1971");
  await page.getByTestId("piano-sesso-uomo").click();
  await expect(page.getByTestId("voce-emocromo")).toBeVisible();
  await expect(page.getByTestId("voce-psa")).toBeVisible();
  await expect(page.getByTestId("voce-rischio-cv")).toBeVisible();
  await page.getByTestId("ultima-emocromo").fill("2025-10");
  await expect(page.getByTestId("fa-emocromo")).toContainText("fa");
  await page.reload();
  await expect(page.getByTestId("voce-psa")).toBeVisible();
  await senzaScorrimentoLaterale(page);
  await expectAccessible(page);
});

test("tutte le pagine si aprono, in bozza, con le fonti", async ({ page }) => {
  for (const s of TUTTE) {
    const r = await page.goto(`/prevenzione/esami-di-base/${s}`);
    expect(r?.status(), s).toBe(200);
    await expect(page.locator("h1"), s).toHaveCount(1);
    await expect(page.locator(".ht-stato").first(), s).toHaveText("Bozza");
    await expect(page.locator("#fonti"), s).toBeVisible();
  }
});

test("prima del prelievo: la lista cambia con gli esami, il promemoria è un file", async ({ page }) => {
  await page.goto("/prevenzione/esami-di-base/il-giorno-del-prelievo");
  await expect(page.getByTestId("strumento-prelievo")).toHaveAttribute("data-pronto", "1");
  await page.getByTestId("prelievo-glicemia").click();
  await expect(page.getByTestId("prep-digiuno")).toBeVisible();
  await page.getByTestId("prelievo-tsh").click();
  await expect(page.getByTestId("prep-tiroide")).toBeVisible();
  await page.getByTestId("prelievo-data").fill("2099-03-15");
  const dl = page.waitForEvent("download");
  await page.getByTestId("prelievo-promemoria").click();
  expect((await dl).suggestedFilename()).toMatch(/\.ics$/);
  await senzaScorrimentoLaterale(page);
  await expectAccessible(page);
});
