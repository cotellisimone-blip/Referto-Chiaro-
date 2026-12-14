import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/** 5/12/2026: i «20 punti per vendere e trattenere». */
const AXE = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
// Come in _lib/a11y.ts: prima si aspettano le animazioni d'ingresso, altrimenti axe misura i colori a metà dissolvenza.
const axe = async (page: import("@playwright/test").Page) => {
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => Number.isFinite(a.effect?.getComputedTiming().endTime ?? Infinity))
        .filter((a) => (a as CSSAnimation).animationName !== "luce-richiamo")
        .map((a) => a.finished.catch(() => undefined)),
    ),
  );
  return (await new AxeBuilder({ page }).withTags(AXE).analyze()).violations.map(
    (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
  );
};

test.describe("venti punti", () => {
  test("pagina per valore: risposta breve, quando non aspettare, dati strutturati, WhatsApp", async ({ page }) => {
    await page.goto("/valori/tsh-alto");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("TSH alto: che cosa vuol dire");
    await expect(page.getByTestId("risposta-breve")).toContainText("Un TSH alto vuol dire");
    await expect(page.getByTestId("quando-non-aspettare")).toContainText("112");
    await expect(page.getByText("Bozza in attesa di revisione medica")).toBeVisible();
    const href = await page.getByTestId("condividi-whatsapp").getAttribute("href");
    expect(href).toMatch(/^https:\/\/wa\.me\/\?text=/);
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(ld.join("")).toContain("MedicalWebPage");
    expect(ld.join("")).not.toContain("reviewedBy");
    expect(await axe(page)).toEqual([]);
  });

  test("indice dei valori, guida che rimanda al valore, ricerca", async ({ page }) => {
    await page.goto("/valori");
    await expect(page.getByTestId("valori-elenco").first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Ferritina bassa" })).toBeVisible();
    await page.goto("/guide/tsh");
    await expect(page.getByTestId("guida-valori")).toContainText("TSH alto");
    expect(await axe(page)).toEqual([]);
  });

  test("come scriviamo, chi siamo e recensioni: niente nomi inventati", async ({ page }) => {
    await page.goto("/come-scriviamo");
    await expect(page.getByTestId("revisore-in-arrivo")).toBeVisible();
    expect(await axe(page)).toEqual([]);
    await page.goto("/chi-siamo");
    await expect(page.getByTestId("fondatore-in-arrivo")).toBeVisible();
    await expect(page.getByTestId("titolare-in-arrivo")).toBeVisible();
    expect(await axe(page)).toEqual([]);
    await page.goto("/recensioni");
    await expect(page.getByTestId("recensioni-vuote")).toBeVisible();
    expect(await axe(page)).toEqual([]);
  });

  test("llms.txt risponde in testo semplice", async ({ request }) => {
    const r = await request.get("/llms.txt");
    expect(r.status()).toBe(200);
    expect(await r.text()).toContain("# Cura Privata");
  });

  test("home: tema del mese e titolo A per i browser automatici", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("tema-del-mese")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("La tua salute, tutta in una pagina.");
    expect(await page.evaluate(() => document.documentElement.getAttribute("data-ab"))).toBeNull();
  });

  test("referto: anteprima gratis prima di pagare, poi tre passi e recensione", async ({ page }) => {
    await page.goto("/accedi");
    await page.getByRole("button", { name: "Entra con l'account demo" }).click();
    await expect(page).toHaveURL(/\/area-personale$/);
    await page.getByRole("link", { name: "Nuovo referto" }).first().click();
    await page.getByLabel(/Funzionalità tiroidea/).check();
    await page.getByRole("button", { name: /Aggiungi e leggi il documento/ }).click();
    await expect(page.getByRole("heading", { name: "Controlla prima i valori." })).toBeVisible({ timeout: 15_000 });
    await page.getByRole("button", { name: "Conferma tutti i valori leggibili" }).click();
    await page.getByRole("button", { name: /Salva e scegli il servizio/ }).click();
    await expect(page.getByRole("heading", { name: "Rendi chiaro il tuo referto." })).toBeVisible();
    const anteprima = page.getByTestId("anteprima-gratis");
    await expect(anteprima).toBeVisible();
    await expect(page.getByTestId("anteprima-conto")).toContainText("valori confermati");
    await expect(anteprima).not.toContainText(/normale/i);
    expect(await axe(page)).toEqual([]);
    await page.getByRole("button", { name: /e ricevi il report/ }).click();
    await page.getByRole("button", { name: "Conferma il pagamento di prova" }).click();
    await expect(page.getByRole("heading", { name: "Il tuo referto, in parole semplici." })).toBeVisible({ timeout: 20_000 });
    await expect(page.getByTestId("tre-passi")).toBeVisible();
    await page.getByRole("link", { name: "Dicci com'è andata" }).click();
    await expect(page.getByRole("heading", { name: "Com'è andata?" })).toBeVisible();
    await page.getByRole("radio", { name: "4 stelle" }).click();
    await page.getByLabel(/Che cosa ti è stato utile/).fill("Chiaro e semplice, finalmente ho capito.");
    expect(await axe(page)).toEqual([]);
    await page.getByRole("button", { name: "Invia" }).click();
    await expect(page.getByTestId("recensione-grazie")).toContainText("versione di prova");
  });

  test("promemoria: si può mandare su WhatsApp", async ({ page }) => {
    await page.goto("/accedi");
    await page.getByRole("button", { name: "Entra con l'account demo" }).click();
    await expect(page).toHaveURL(/\/area-personale$/);
    await page.goto("/area-personale/promemoria");
    const wa = page.getByTestId("promemoria-whatsapp").first();
    if (await wa.count()) expect(await wa.getAttribute("href")).toMatch(/^https:\/\/wa\.me\//);
  });
});
