import { test, expect } from "@playwright/test";
import { expectAccessible } from "./_lib/a11y";

/**
 * Sezione «Segui un genitore» (12/12/2026, quinta «sezione più debole», 20 punti): hub con sette porte, sette passi,
 * sei strumenti; dodici pagine; strumenti che restano sul telefono.
 */

const TUTTE = ["vive-da-solo", "abita-lontano", "dopo-un-ricovero", "prende-molte-medicine", "comincia-a-dimenticare", "non-vuole-farsi-aiutare", "sono-stanco-io", "le-carte-e-i-diritti", "la-legge-sul-caregiver", "assistenza-a-casa", "cadute-in-casa", "busta-per-il-pronto-soccorso"];

const senzaScorrimentoLaterale = async (page: import("@playwright/test").Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

test("l'hub: sette porte, sette passi, sei strumenti, il piano spiegato", async ({ page }) => {
  await page.goto("/famiglia/segui-un-genitore");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Segui la salute di un genitore,\s*anche da lontano\./);
  await expect(page.locator("#porte [data-testid^=porta-]")).toHaveCount(7);
  await expect(page.getByTestId("genitore-passi").locator("li")).toHaveCount(7);
  await expect(page.getByRole("heading", { name: "Sette passi, in quest’ordine" })).toBeVisible();
  await expect(page.locator("[data-testid^=strumento-link-]")).toHaveCount(6);
  await expect(page.locator("[data-testid^=capire-]")).toHaveCount(5);
  await expect(page.getByTestId("genitore-piano")).toContainText("dati inventati");
  await expect(page.getByTestId("genitore-112")).toContainText("112");
  await senzaScorrimentoLaterale(page);
  await expectAccessible(page);
});

test("tutte le pagine si aprono, in bozza, con le fonti", async ({ page }) => {
  for (const s of TUTTE) {
    const r = await page.goto(`/famiglia/segui-un-genitore/${s}`);
    expect(r?.status(), s).toBe(200);
    await expect(page.locator("h1"), s).toHaveCount(1);
    await expect(page.locator(".ht-stato").first(), s).toHaveText("Bozza");
    await expect(page.locator("#fonti"), s).toBeVisible();
  }
});

test("il foglio delle medicine e la busta: si compilano, restano, si parlano", async ({ page }) => {
  await page.goto("/famiglia/segui-un-genitore/prende-molte-medicine");
  const st = page.getByTestId("strumento-medicine");
  await expect(st).toHaveAttribute("data-pronto", "1");
  await page.getByTestId("medicine-per-chi").fill("Mamma");
  await page.getByTestId("medicina-nome").fill("Ramipril");
  await page.getByTestId("momento-mattina").click();
  await page.getByTestId("medicina-salva").click();
  await expect(page.getByTestId("medicina")).toHaveCount(1);
  await page.reload();
  await expect(page.getByTestId("medicina")).toContainText("Ramipril");
  await senzaScorrimentoLaterale(page);
  await expectAccessible(page);

  // La busta prende le medicine dal foglio e dice che cosa manca.
  await page.goto("/famiglia/segui-un-genitore/busta-per-il-pronto-soccorso");
  await expect(page.getByTestId("strumento-busta")).toHaveAttribute("data-pronto", "1");
  await expect(page.getByTestId("strumento-busta")).toContainText("1 medicina dal foglio delle medicine di Mamma");
  await expect(page.getByTestId("busta-manca")).toContainText("il nome");
  await page.getByTestId("busta-nome").fill("Rita Rossi");
  await page.getByTestId("busta-medico").fill("Dott. Bianchi");
  await page.getByTestId("busta-allergie").fill("nessuna nota");
  await page.getByTestId("busta-tel-0").fill("333 1234567");
  await expect(page.getByTestId("busta-ok")).toBeVisible();
  await expectAccessible(page);
});

test("il calendario, la casa sicura e «come stai tu?»", async ({ page }) => {
  await page.goto("/famiglia/segui-un-genitore/abita-lontano");
  await expect(page.getByTestId("strumento-calendario")).toHaveAttribute("data-pronto", "1");
  await page.getByTestId("app-cosa").fill("Visita cardiologica");
  await page.getByTestId("app-data").fill("2099-03-15");
  await page.getByTestId("app-aggiungi").click();
  await expect(page.getByTestId("appuntamento")).toContainText("Visita cardiologica");
  const dl = page.waitForEvent("download");
  await page.getByTestId("calendario-esporta").click();
  expect((await dl).suggestedFilename()).toMatch(/\.ics$/);

  await page.goto("/famiglia/segui-un-genitore/cadute-in-casa");
  await expect(page.getByTestId("strumento-casa")).toHaveAttribute("data-pronto", "1");
  await page.getByTestId("spunta-corrimano").check();
  await expect(page.getByTestId("strumento-casa-conto")).toHaveText("1 di 16");
  await page.reload();
  await expect(page.getByTestId("strumento-casa-conto")).toHaveText("1 di 16");
  await expectAccessible(page);

  await page.goto("/famiglia/segui-un-genitore/sono-stanco-io");
  for (let i = 0; i < 7; i++) await page.getByTestId(`stanchezza-${i}-1`).click();
  await expect(page.getByTestId("stanchezza-esito")).toHaveAttribute("data-fascia", "media");
  await senzaScorrimentoLaterale(page);
  await expectAccessible(page);
});

test("la home porta a Segui un genitore: dalla prima schermata e dalla tessera grande", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("home-genitore-hero")).toHaveAttribute("href", "/famiglia/segui-un-genitore");
  const tessera = page.getByTestId("home-genitore");
  await expect(tessera.getByRole("heading", { name: "Segui un genitore" })).toBeVisible();
  await expect(tessera.locator("a[href^='/famiglia/segui-un-genitore/']")).toHaveCount(3);
  await tessera.getByRole("link", { name: /Comincia da qui/ }).click();
  await expect(page).toHaveURL(/\/famiglia\/segui-un-genitore$/);
});
