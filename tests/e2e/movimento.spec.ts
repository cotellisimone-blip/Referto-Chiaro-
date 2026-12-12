import { test, expect, type BrowserContext } from "@playwright/test";
import { expectAccessible } from "./_lib/a11y";

/**
 * Sezione movimento (12/12/2026, «sezione più debole», 20 punti): porte per situazione, «Movimento con…», settimana con
 * «che cosa conta» e passi, test del parlare, ore seduto, esercizi disegnati, autovalutazioni che propongono il livello,
 * percorso di otto settimane con le spunte, foglio «prima di cominciare», diario del movimento, Vicino a te, referti.
 */

async function entra(ctx: BrowserContext, tag: string) {
  const email = `movimento-${tag}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}@test.invalid`;
  const r = await (await ctx.request.post("/api/v1/auth/magic-link", { data: { email, consents: ["terms", "privacy", "health-data"] } })).json();
  expect((await ctx.request.get(r.link, { maxRedirects: 0 })).status()).toBe(303);
}

const senzaScorrimentoLaterale = async (page: import("@playwright/test").Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

const TUTTE = [
  "parto-da-zero",
  "ho-poco-tempo",
  "lavoro-seduto",
  "ho-piu-di-65-anni",
  "riprendo-dopo-una-pausa",
  "non-esco-di-casa",
  "percorso-otto-settimane",
  "con-la-pressione-alta",
  "con-il-diabete",
  "con-il-mal-di-schiena",
  "con-l-artrosi-del-ginocchio",
  "dopo-un-problema-al-cuore",
  "con-l-osteoporosi",
  "in-gravidanza",
  "perche-funziona",
  "quanto-e-intenso",
  "quanti-passi-al-giorno",
  "esercizi-di-forza-a-casa",
  "equilibrio-e-cadute",
  "prima-di-cominciare",
  "autovalutazione-da-dove-parti",
  "autovalutazione-equilibrio",
];

test("la pagina Movimento: porte, «Movimento con…», la settimana, il test del parlare, gli esercizi", async ({ page }) => {
  await page.goto("/prenditi-cura-di-te/movimento");
  await expect(page.locator(".ht-crumb").first()).toContainText("Prenditi cura di te");
  await expect(page.getByTestId("movimento-comincia")).toHaveAttribute("href", "/prenditi-cura-di-te/movimento/autovalutazione-da-dove-parti");
  await expect(page.locator("#movimento-porte [data-testid^=porta-]")).toHaveCount(7);
  await expect(page.locator("[data-testid^=con-]")).toHaveCount(7);
  await expect(page.getByTestId("esercizio-sedia")).toBeVisible();
  await expect(page.getByTestId("esercizio-un-piede")).toBeVisible();
  await expect(page.locator("#domande details")).toHaveCount(8);

  // La settimana: un'attività intensa conta doppio, i passi si salvano.
  await page.getByTestId("settimana-movimento").getByRole("button", { name: "Sport" }).click();
  await page.getByTestId("att-corsa").click();
  await page.getByTestId("minuti").fill("20");
  await page.getByTestId("aggiungi-attivita").click();
  await expect(page.getByTestId("minuti-settimana")).toHaveText("40");
  await page.getByTestId("passi").fill("6500");
  await page.getByTestId("salva-passi").click();
  await expect(page.getByTestId("settimana-movimento")).toContainText("6500 passi");
  await expect(page.getByTestId("riepilogo-settimana")).toContainText("ne mancano 110");

  // Test del parlare: si sceglie e dice l'intensità.
  await expect(page.getByTestId("test-parlare")).toBeVisible();

  // Ore seduto: il totale si aggiorna.
  await expect(page.getByTestId("seduto-totale")).toBeVisible();

  // Promemoria: un file di calendario, senza account.
  const dl = page.waitForEvent("download");
  await page.getByTestId("promemoria-movimento-via").click();
  expect((await dl).suggestedFilename()).toMatch(/\.ics$/);

  await senzaScorrimentoLaterale(page);
  await expectAccessible(page);
});

test("tutte le pagine della sezione si aprono, in bozza, con il 112 a portata", async ({ page }) => {
  for (const s of TUTTE) {
    const r = await page.goto(`/prenditi-cura-di-te/movimento/${s}`);
    expect(r?.status(), s).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator(".ht-crumb").first()).toContainText("Movimento");
    await expect(page.locator("[data-bozza=medico]").first()).toBeVisible();
    expect(await page.locator('meta[name="robots"]').first().getAttribute("content"), s).toContain("noindex");
  }
  await page.goto("/prenditi-cura-di-te/movimento/non-esiste");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Questa pagina non esiste.");
});

test("una pagina «Movimento con…»: quando fermarsi, esercizi disegnati, domande e fonti", async ({ page }) => {
  await page.goto("/prenditi-cura-di-te/movimento/con-il-mal-di-schiena");
  await expect(page.locator("#quando-chiamare")).toContainText("112");
  await expect(page.locator("#esercizi-disegnati [data-testid^=esercizio-]").first()).toBeVisible();
  await expect(page.locator("#fonti li").first()).toBeVisible();
  await senzaScorrimentoLaterale(page);
  await expectAccessible(page);
});

test("autovalutazione «Da dove parti»: propone il livello, i sintomi mostrano subito il medico e il 112", async ({ page }) => {
  await page.goto("/prenditi-cura-di-te/movimento/autovalutazione-da-dove-parti");
  await page.locator("#sn-q-giorni").getByText("3 o 4").click();
  await page.locator("#sn-q-minuti").getByText("20–40").click();
  await page.locator("#sn-q-forza").getByText("Una", { exact: true }).click();
  await page.locator("#sn-q-scale").getByText("Un po' affannato").click();
  await page.locator("#sn-q-seduto").getByText("4–7").click();
  await page.locator("#sn-q-malattie").getByText("No", { exact: true }).click();
  await page.locator("#sn-q-sintomi").getByText("Sì", { exact: true }).click();
  await page.getByTestId("vedi-risultato").click();
  await expect(page.getByTestId("esito")).toContainText("Crescere");
  await expect(page.getByTestId("esito")).toContainText("112");
  // Il risultato porta al percorso, che parte dal livello proposto.
  await expect(page.getByTestId("esito-diario")).toHaveAttribute("href", "/prenditi-cura-di-te/movimento/percorso-otto-settimane#passo-2");
  await page.getByTestId("salva-esito").click();

  // Il percorso lo ritrova e lo propone.
  await page.goto("/prenditi-cura-di-te/movimento/percorso-otto-settimane");
  await expect(page.getByTestId("livello-crescere")).toContainText("consigliato");
  await page.getByTestId("livello-crescere").click();
  await expect(page.getByTestId("percorso-otto")).toHaveAttribute("data-livello", "crescere");
  await page.getByTestId("seduta-0").click();
  await page.getByTestId("seduta-1").click();
  await page.getByTestId("settimana-avanti").click();
  await expect(page.getByTestId("percorso-otto")).toHaveAttribute("data-settimana", "2");
  await senzaScorrimentoLaterale(page);
  await expectAccessible(page);
});

test("il foglio «prima di cominciare» si compila e si stampa", async ({ page }) => {
  await page.goto("/prenditi-cura-di-te/movimento/prima-di-cominciare");
  await expect(page.getByTestId("foglio-prima")).toBeVisible();
  await expect(page.getByTestId("foglio-stampa")).toBeVisible();
  await senzaScorrimentoLaterale(page);
});

test("Vicino a te: gruppi di cammino e AFA", async ({ page }) => {
  await page.goto("/vicino-a-te#muoversi");
  await expect(page.locator("#muoversi")).toContainText("Gruppi di cammino");
  await expect(page.locator("#muoversi")).toContainText("AFA");
});

test("diario del movimento: un'attività in pochi tocchi, le settimane e il foglio per il medico", async ({ page, context }) => {
  await entra(context, "d");
  await page.goto("/area-personale/diari/movimento");
  await expect(page.getByTestId("riepilogo")).toBeVisible();
  await page.getByTestId("salva-voce").click();
  await expect(page.getByTestId("nuova-voce").getByRole("alert")).toBeVisible();
  await page.getByTestId("mov-cammino-svelto").click();
  await page.getByTestId("nuova-voce").getByTestId("minuti").fill("30");
  await page.getByTestId("fatica-5").click();
  await page.getByTestId("dopo-meglio").click();
  await page.getByTestId("salva-voce").click();
  await expect(page.getByTestId("voce-salvata")).toContainText("30 minuti");
  await expect(page.getByTestId("grafico-settimane")).toBeVisible();
  const dl = page.waitForEvent("download");
  await page.getByTestId("foglio-medico").click();
  expect((await dl).suggestedFilename()).toMatch(/^foglio-per-il-medico-movimento-/);
  await senzaScorrimentoLaterale(page);
  await expectAccessible(page);
});
