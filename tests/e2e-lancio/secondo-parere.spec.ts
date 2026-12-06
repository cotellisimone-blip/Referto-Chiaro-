import { test, expect, type APIRequestContext, type BrowserContext } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { totpCode } from "../../src/lib/auth/totp";

/**
 * 6/12/2026: la piattaforma del secondo parere, nella configurazione di lancio, dall'inizio alla fine nel browser:
 * pagina pubblica → richiesta in cinque passi → lo specialista accetta → il paziente paga → parere firmato in cinque
 * parti → il paziente lo legge. Più i controlli d'accesso e di accessibilità.
 */
const AXE = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function signup(request: APIRequestContext, email: string) {
  const r = await (await request.post("/api/v1/auth/magic-link", { data: { email, consents: ["terms", "privacy", "health-data"] } })).json();
  expect((await request.get(r.link, { maxRedirects: 0 })).status()).toBe(303);
}

async function loginPhysician(ctx: BrowserContext) {
  const r = await (await ctx.request.post("/api/v1/auth/demo-ruolo", { data: { role: "physician" } })).json();
  expect(r.ok).toBe(true);
  if (!r.mfaEnabled) {
    const s = await (await ctx.request.post("/api/v1/auth/mfa/setup", { data: {} })).json();
    expect((await ctx.request.post("/api/v1/auth/mfa/conferma", { data: { code: totpCode(s.secret) } })).status()).toBe(200);
  } else {
    const s = await (await ctx.request.get("/api/v1/auth/mfa/verifica")).json();
    expect((await ctx.request.post("/api/v1/auth/mfa/verifica", { data: { code: totpCode(s.secret) } })).status()).toBe(200);
  }
}

test.describe("secondo parere: la piattaforma degli specialisti", () => {
  test("la pagina pubblica: prezzo da 99 €, sei passi, cinque specialità, profili d'esempio dichiarati, parere d'esempio", async ({ page }) => {
    await page.goto("/secondo-parere");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Un altro specialista");
    await expect(page.locator(".sp-price")).toContainText("99");
    await expect(page.getByTestId("sp-passi").locator("li")).toHaveCount(6);
    await expect(page.getByTestId("sp-specialita").locator("a")).toHaveCount(5);
    await expect(page.getByTestId("sp-specialista").first()).toBeVisible();
    await expect(page.getByTestId("sp-esempio").first()).toContainText("non è un medico reale");
    await expect(page.getByTestId("sp-lettera")).toContainText("I limiti di questo parere");
    const text = await page.locator("main").innerText();
    for (const banned of ["videoconsulto", "in video", "nella norma", "medici qualificati", "conforme GDPR"]) expect(text.toLowerCase(), banned).not.toContain(banned.toLowerCase());
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
    const axe = await new AxeBuilder({ page }).withTags(AXE).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} ${n.failureSummary ?? ""}`).join(", ")}`)).toEqual([]);
  });

  test("specialità, specialisti, profilo, domande e risposte, per i medici", async ({ page }) => {
    await page.goto("/secondo-parere/endocrinologia");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("endocrinologia");
    await page.getByTestId("sp-specialista").first().getByRole("link", { name: "Profilo e curriculum" }).click();
    await expect(page.getByTestId("sp-cv")).toBeVisible();
    await expect(page.getByTestId("sp-profilo-scheda")).toContainText("onorario dello specialista");
    await page.goto("/secondo-parere/domande-e-risposte?specialita=endocrinologia");
    await page.locator(".sp-qa-card").first().click();
    await expect(page.getByTestId("sp-domanda")).toContainText("La risposta");
    await page.goto("/per-i-medici");
    await expect(page.getByTestId("candidatura")).toBeVisible();
    const axe = await new AxeBuilder({ page }).withTags(AXE).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} ${n.failureSummary ?? ""}`).join(", ")}`)).toEqual([]);
    expect((await page.request.get("/secondo-parere/neurochirurgia")).status()).toBe(404);
  });

  test("dall'inizio alla fine: richiesta → accettazione → pagamento → parere firmato", async ({ browser }, info) => {
    test.setTimeout(120_000);
    const patient = await browser.newContext({ viewport: info.project.use.viewport ?? undefined });
    await signup(patient.request, `parere-${info.project.name}-${Date.now()}@test.invalid`);
    const page = await patient.newPage();

    // Modulo in cinque passi.
    await page.goto("/secondo-parere/richiedi?specialita=cardiologia");
    await expect(page.getByTestId("richiesta-parere")).toBeVisible({ timeout: 15_000 });
    await expect(page.getByRole("radio", { name: /Cardiologia/ })).toHaveAttribute("aria-checked", "true");
    await page.getByTestId("richiesta-avanti").click();
    await page.getByLabel(/Che cosa ti hanno detto/).fill("Ho una fibrillazione atriale da due anni, gli episodi sono più frequenti.");
    await page.getByLabel(/Che cosa ti hanno proposto/).fill("Un'ablazione.");
    await page.getByLabel("Domanda 1").fill("L'ablazione è la strada giusta per me?");
    await page.getByTestId("richiesta-avanti").click();
    await page.getByRole("checkbox", { name: /Ecocardiogramma/ }).check();
    await page.getByRole("checkbox", { name: /Holter/ }).check();
    await page.getByTestId("richiesta-avanti").click();
    await page.getByRole("radio", { name: /Giulia Ferri/ }).click();
    await page.getByTestId("richiesta-avanti").click();
    await expect(page.getByTestId("richiesta-passo-5")).toContainText("Giulia Ferri");
    await page.getByTestId("richiesta-consenso").check();
    await page.getByTestId("richiesta-simulazione").check();
    // La testata fissa copre la prima riga se la pagina è scorsa in fondo: axe misura la posizione di quel momento.
    await page.getByTestId("richiesta-passo-5").evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 160));
    const axe1 = await new AxeBuilder({ page }).withTags(AXE).analyze();
    expect(axe1.violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} ${n.failureSummary ?? ""}`).join(", ")}`)).toEqual([]);
    await page.getByTestId("richiesta-invia").click();
    await expect(page.getByTestId("caso-dettaglio")).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText("In lettura").first()).toBeVisible();
    const caseId = page.url().split("/").pop()!;
    // Prima del sì dello specialista non si paga.
    expect((await patient.request.post(`/api/v1/area/casi/${caseId}/pagamento`, { data: {} })).status()).toBeGreaterThanOrEqual(400);

    // Un altro utente non vede il caso.
    const other = await browser.newContext();
    await signup(other.request, `altro-${info.project.name}-${Date.now()}@test.invalid`);
    expect((await other.request.get(`/api/v1/area/casi/${caseId}`)).status()).toBe(404);

    // Lo specialista accetta indicando i giorni.
    const doctor = await browser.newContext({ viewport: info.project.use.viewport ?? undefined });
    await loginPhysician(doctor);
    const dp = await doctor.newPage();
    await dp.goto(`/medico/casi/${caseId}`);
    await expect(dp.getByTestId("medico-decidi")).toBeVisible({ timeout: 15_000 });
    await expect(dp.getByText("Ecocardiogramma (esempio inventato)").first()).toBeVisible();
    await dp.getByRole("button", { name: "2", exact: true }).click();
    await dp.getByTestId("medico-accetta").click();
    await expect(dp.getByText(/Potrai firmare il parere appena il pagamento/)).toBeVisible({ timeout: 15_000 });

    // Il paziente vede onorario, quota e totale, e paga (simulato).
    await page.reload();
    await expect(page.getByTestId("caso-accettata")).toContainText("Quota di servizio");
    await page.getByTestId("caso-accettata").getByRole("button", { name: /Paga/ }).click();
    await page.getByRole("button", { name: "Conferma il pagamento di prova" }).click();
    await page.getByRole("link", { name: "Vai alla richiesta" }).click();
    await expect(page.getByText(/sta scrivendo il parere/)).toBeVisible({ timeout: 15_000 });

    // Lo specialista scrive il parere in cinque parti e lo firma.
    await dp.reload();
    await expect(dp.getByTestId("medico-scrivi")).toBeVisible({ timeout: 15_000 });
    await dp.locator("#m-domanda").fill("Mi chiede se l'ablazione è la strada giusta per la sua fibrillazione atriale.");
    await dp.locator("#m-documenti").fill("Ecocardiogramma e Holter delle 24 ore, entrambi di esempio.");
    await dp.locator("#m-valutazione").fill("Dai documenti gli episodi sono più frequenti nonostante il farmaco. In una situazione così l'ablazione è un'opzione ragionevole, ma si può discutere anche un cambio di farmaco con il suo cardiologo.");
    await dp.locator("#m-perIlTuoMedico").fill("Chieda quante probabilità ci sono che l'ablazione basti da sola e che cosa cambia per la terapia anticoagulante.");
    await dp.getByRole("checkbox", { name: /Confermo che questo parere/ }).check();
    await dp.getByTestId("medico-firma").click();
    await expect(dp.getByRole("heading", { name: "Parere firmato" })).toBeVisible({ timeout: 15_000 });

    // Il paziente legge il parere, fa una domanda di chiarimento e dà il voto.
    await page.reload();
    await expect(page.getByTestId("caso-parere")).toContainText("Che cosa ne penso", { timeout: 15_000 });
    await expect(page.getByTestId("caso-parere")).toContainText("Giulia Ferri");
    await page.getByLabel("La tua domanda di chiarimento").fill("Quanto posso aspettare prima di decidere?");
    await page.getByRole("button", { name: "Invia la domanda" }).click();
    await expect(page.getByTestId("caso-chiarimento")).toContainText("In attesa della risposta");
    await page.getByRole("button", { name: "5 su 5" }).click();
    // 6/12/2026: il paziente vede chi ha aperto i suoi documenti.
    await page.getByText("Il tuo racconto e i documenti").click();
    await expect(page.getByTestId("caso-accessi")).toContainText("Giulia Ferri");
    await expect(page.getByTestId("caso-accessi")).toContainText("specialista");
    // Il portale dello specialista: riepilogo e onorario maturato; le condizioni si accettano nel profilo.
    await dp.goto("/medico");
    await expect(dp.getByTestId("medico-riepilogo")).toContainText("Onorari del mese");
    await expect(dp.getByTestId("medico-onorari")).toContainText("In arrivo");
    await dp.goto("/medico/profilo");
    const cond = dp.getByTestId("medico-condizioni");
    await expect(cond).toContainText("Le condizioni per gli specialisti");
    if (await dp.getByTestId("medico-accetta-condizioni").isVisible()) {
      await cond.getByLabel("Ho letto e accetto queste condizioni.").check();
      await dp.getByTestId("medico-accetta-condizioni").click();
    }
    await expect(cond).toContainText("Accettate il");
    const axe2 = await new AxeBuilder({ page }).withTags(AXE).analyze();
    expect(axe2.violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} ${n.failureSummary ?? ""}`).join(", ")}`)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
    await Promise.all([patient.close(), other.close(), doctor.close()]);
  });
});
