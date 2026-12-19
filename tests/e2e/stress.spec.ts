import { test, expect, type BrowserContext } from "@playwright/test";
import { expectAccessible } from "./_lib/a11y";

/**
 * Sezione stress (11/12/2026, «sezione più debole», 20 punti): aiuto in cima, porte per problema, strumenti (respiro,
 * rilassamento, pausa, promemoria), autovalutazioni sul dispositivo, percorso con le spunte, diario dello stress.
 */

async function entra(ctx: BrowserContext, tag: string) {
  const email = `stress-${tag}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}@test.invalid`;
  const r = await (await ctx.request.post("/api/v1/auth/magic-link", { data: { email, consents: ["terms", "privacy", "health-data"] } })).json();
  expect((await ctx.request.get(r.link, { maxRedirects: 0 })).status()).toBe(303);
}

const senzaScorrimentoLaterale = async (page: import("@playwright/test").Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

const TUTTE = [
  "non-riesco-a-staccare",
  "penso-troppo-la-sera",
  "aspettare-un-referto",
  "mi-occupo-di-un-familiare",
  "tensione-nel-corpo",
  "sempre-stanco-e-svuotato",
  "percorso-due-settimane",
  "stress-ansia-burnout",
  "cosa-succede-nel-corpo",
  "integratori-contro-lo-stress",
  "quando-chiedere-aiuto",
  "autovalutazione-stress",
  "autovalutazione-lavoro",
];

test("la pagina Stress: aiuto in cima, sei porte, il percorso, gli strumenti e chi chiamare", async ({ page }) => {
  await page.goto("/prenditi-cura-di-te/stress");
  await expect(page.locator(".ht-crumb").first()).toContainText("Prenditi cura di te");
  await expect(page.getByTestId("aiuto-adesso")).toHaveAttribute("href", "#aiuto");
  await expect(page.locator("#stress-porte .sn-porta")).toHaveCount(6);
  await expect(page.getByTestId("stress-comincia")).toHaveAttribute("href", "/prenditi-cura-di-te/stress/percorso-due-settimane");
  await expect(page.locator("#aiuto")).toContainText("112");
  await expect(page.locator("#aiuto")).toContainText("Bonus psicologo");
  await expect(page.locator("#domande details")).toHaveCount(8);

  // Respiro: si sceglie il ritmo, parte, si ferma.
  await page.getByTestId("ritmo-quadrato").click();
  await expect(page.getByTestId("respiro")).toHaveAttribute("data-ritmo", "quadrato");
  await page.getByTestId("respiro-via").click();
  await expect(page.getByTestId("respiro")).toContainText(/Inspira/);
  await page.getByTestId("respiro-via").click();

  // Rilassamento: parte e mostra il primo passo.
  await page.getByTestId("guida-rilassamento").getByRole("button", { name: "Comincia" }).click();
  await expect(page.getByTestId("guida-rilassamento-via")).toBeVisible();

  // Promemoria della pausa: un file di calendario, senza account.
  const dl = page.waitForEvent("download");
  await page.getByTestId("promemoria-pausa-via").click();
  expect((await dl).suggestedFilename()).toMatch(/\.ics$/);

  await senzaScorrimentoLaterale(page);
  // Dopo i clic la pagina resta scorsa a metà e la barra fissa del telefono può coprire per un istante un pulsante
  // tondo: axe lo conta come bersaglio piccolo. Si misura dall'inizio della pagina, come la vede chi arriva.
  await page.evaluate(() => window.scrollTo(0, 0));
  await expectAccessible(page);
});

test("tutte le pagine della sezione si aprono, in bozza, con il 112 a portata", async ({ page }) => {
  for (const s of TUTTE) {
    const r = await page.goto(`/prenditi-cura-di-te/stress/${s}`);
    expect(r?.status(), s).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator(".ht-crumb").first()).toContainText("Stress");
    await expect(page.getByTestId("aiuto-adesso")).toBeVisible();
    await expect(page.locator("[data-bozza=medico]").first()).toBeVisible();
  }
  // Con lo streaming la pagina sbagliata può rispondere 200 (come nel sonno): conta che dica «non esiste» e resti fuori da Google.
  await page.goto("/prenditi-cura-di-te/stress/non-esiste");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Questa pagina non esiste.");
  expect(await page.locator('meta[name="robots"]').first().getAttribute("content")).toContain("noindex");
});

test("una porta: indice, quando chiamare, domande, fonti", async ({ page }) => {
  await page.goto("/prenditi-cura-di-te/stress/aspettare-un-referto");
  await expect(page.locator("#quando-chiamare")).toContainText("112");
  await expect(page.locator("#domande li").first()).toBeVisible();
  await expect(page.locator("#fonti li").first()).toBeVisible();
  await senzaScorrimentoLaterale(page);
  await expectAccessible(page);
});

test("autovalutazione: i pensieri di farsi del male mostrano subito l'aiuto, non entrano nel punteggio", async ({ page }) => {
  await page.goto("/prenditi-cura-di-te/stress/autovalutazione-stress");
  for (const id of ["tensione", "troppo", "staccare", "sonno", "corpo", "irritabile", "piacere"]) await page.locator(`#sn-q-${id}`).getByText("Spesso").click();
  await page.locator("#sn-q-pensieri").getByText("Qualche volta").click();
  await page.getByTestId("vedi-risultato").click();
  await expect(page.getByTestId("esito")).toContainText(/uno stress che pesa molto/i);
  await expect(page.getByTestId("esito")).toContainText("Parlane oggi con qualcuno");
  await expect(page.getByTestId("esito-diario")).toHaveAttribute("href", "/area-personale/diari/stress");
  await page.getByTestId("salva-esito").click();
  const salvati = await page.evaluate(() => JSON.parse(localStorage.getItem("cp-stress-autovalutazioni") ?? "{}"));
  expect(Object.keys(salvati)).toEqual(["autovalutazione-stress"]);
  await expectAccessible(page);
});

test("percorso: si comincia oggi e si spunta il primo gesto", async ({ page }) => {
  await page.goto("/prenditi-cura-di-te/stress/percorso-due-settimane");
  await page.getByTestId("percorso-comincia").click();
  await expect(page.getByTestId("percorso-gesti")).toHaveAttribute("data-giorno", "1");
  await page.getByTestId("gesto-fatto").click();
  const p = await page.evaluate(() => JSON.parse(localStorage.getItem("cp-stress-percorso") ?? "{}"));
  expect(p.fatti).toEqual([1]);
  await senzaScorrimentoLaterale(page);
  await expectAccessible(page);
});

test("diario dello stress: una sera in pochi tocchi, il riepilogo e il foglio per il medico", async ({ page, context }) => {
  await entra(context, "d");
  await page.goto("/area-personale/diari/stress");
  await expect(page.getByTestId("riepilogo")).toBeVisible();
  await page.getByTestId("salva-voce").click();
  await expect(page.getByTestId("nuova-voce").getByRole("alert")).toBeVisible();
  await page.getByTestId("livello-7").click();
  await page.getByTestId("causa-lavoro").click();
  await page.getByTestId("corpo-collo").click();
  await page.getByTestId("salva-voce").click();
  await expect(page.getByTestId("voce-salvata")).toContainText("7 su 10");
  await expect(page.getByTestId("riepilogo")).toContainText("7");
  const dl = page.waitForEvent("download");
  await page.getByTestId("foglio-medico").click();
  expect((await dl).suggestedFilename()).toMatch(/^foglio-per-il-medico-stress-/);
  await senzaScorrimentoLaterale(page);
  await expectAccessible(page);
});
