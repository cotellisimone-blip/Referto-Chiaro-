import { test, expect } from "@playwright/test";
import { expectAccessible } from "./_lib/a11y";

/**
 * Sezione screening (12/12/2026, quarta «sezione più debole», 20 punti): «che cosa mi spetta» con registro, prossimo
 * invito, familiari e promemoria; porte per situazione; sei programmi con l'esame disegnato e i numeri a pallini.
 */

const TUTTE = [
  "mi-e-arrivata-la-lettera",
  "l-invito-non-arriva",
  "mi-hanno-richiamato",
  "un-familiare-ha-avuto-un-tumore",
  "ho-piu-di-70-anni",
  "seno-mammografia",
  "collo-dell-utero-test-hpv",
  "colon-retto-sangue-occulto",
  "prostata-psa",
  "polmone-tac",
  "epatite-c",
  "numeri-onesti",
  "vaccino-hpv",
  "miti-e-paure",
  "situazioni-particolari",
  "quando-non-aspettare",
  "esami-da-decidere-col-medico",
];

const senzaScorrimentoLaterale = async (page: import("@playwright/test").Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

test("la pagina Screening: che cosa mi spetta, registro, familiare, promemoria", async ({ page }) => {
  await page.goto("/prevenzione/screening");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Gli screening gratuiti,\s*per chi e quando\./);
  await expect(page.getByTestId("screening-comincia")).toHaveAttribute("href", "#che-cosa-mi-spetta");
  await expect(page.locator("#screening-porte [data-testid^=porta-]")).toHaveCount(5);
  await expect(page.locator("[data-testid^=programma-]")).toHaveCount(6);
  await expect(page.getByTestId("pallini-richiamo-seno")).toBeVisible();

  // Donna lombarda nata nel 1966: mammografia e colon da fare; segnata la mammografia, il prossimo invito è fra due anni.
  await page.getByTestId("spetta-anno").fill("1966");
  await page.getByTestId("spetta-sesso-donna").click();
  const voci = page.getByTestId("spetta-voci");
  await expect(voci.locator('[data-programma="mammografia"]')).toHaveAttribute("data-stato", "ora");
  await expect(voci.locator('[data-programma="colon"]')).toHaveAttribute("data-stato", "ora");
  await page.getByTestId("segna-mammografia").click();
  await page.getByTestId("segna-mese-mammografia").fill("2025-10");
  await page.getByTestId("segna-salva-mammografia").click();
  await expect(page.getByTestId("prossimo-mammografia")).toHaveText("verso ottobre 2027");
  await expect(page.getByTestId("registro-esami")).toContainText("ottobre 2025");

  // Il promemoria: un file di calendario, senza account.
  const dl = page.waitForEvent("download");
  await page.getByTestId("spetta-calendario").click();
  expect((await dl).suggestedFilename()).toMatch(/\.ics$/);

  // Resta sul telefono dopo il ricaricamento.
  await page.reload();
  await expect(page.getByTestId("prossimo-mammografia")).toHaveText("verso ottobre 2027");

  // Un familiare: il papà nato nel 1958 in Lombardia ha il PSA nel programma.
  await page.getByTestId("profilo-nuovo-nome").fill("Papà");
  await page.getByTestId("profilo-nuovo-via").click();
  await page.getByTestId("spetta-anno").fill("1958");
  await page.getByTestId("spetta-sesso-uomo").click();
  await expect(page.getByTestId("spetta-voci").locator('[data-programma="psa"]')).toBeVisible();
  await expect(page.getByTestId("spetta-voci").locator('[data-programma="mammografia"]')).toHaveCount(0);

  await senzaScorrimentoLaterale(page);
  await expectAccessible(page);
});

test("tutte le pagine della sezione si aprono, in bozza, con l'invito allo strumento", async ({ page }) => {
  for (const s of TUTTE) {
    const r = await page.goto(`/prevenzione/screening/${s}`);
    expect(r?.status(), s).toBe(200);
    await expect(page.locator("h1"), s).toHaveCount(1);
    await expect(page.locator(".ht-stato").first(), s).toHaveText("Bozza");
    await expect(page.locator("#fonti"), s).toBeVisible();
  }
});

test("un programma: l'esame disegnato, i numeri a pallini, accessibile", async ({ page }) => {
  await page.goto("/prevenzione/screening/colon-retto-sangue-occulto");
  await expect(page.getByTestId("esame-fit")).toBeVisible();
  await expect(page.getByTestId("pallini-colon-fit")).toHaveAttribute("data-su", "100");
  await expect(page.getByTestId("pallini-colonscopia-dopo-fit")).toBeVisible();
  await expect(page.getByTestId("invito-spetta")).toHaveAttribute("href", "/prevenzione/screening#che-cosa-mi-spetta");
  await senzaScorrimentoLaterale(page);
  await expectAccessible(page);
});

test("le pagine dei numeri e del richiamo sono accessibili", async ({ page }) => {
  for (const s of ["numeri-onesti", "mi-hanno-richiamato", "seno-mammografia"]) {
    await page.goto(`/prevenzione/screening/${s}`);
    await senzaScorrimentoLaterale(page);
    await expectAccessible(page);
  }
});
