import { test, expect, type APIRequestContext, type BrowserContext } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { totpCode } from "../../src/lib/auth/totp";

const AXE = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function signup(request: APIRequestContext, email: string) {
  const r = await (await request.post("/api/v1/auth/magic-link", { data: { email, consents: ["terms", "privacy", "health-data"] } })).json();
  expect((await request.get(r.link, { maxRedirects: 0 })).status()).toBe(303);
}

/** Entra con l'account di servizio dimostrativo e supera la 2FA (setup al primo accesso, verifica dopo). */
async function loginRole(ctx: BrowserContext, role: "physician" | "admin") {
  const r = await (await ctx.request.post("/api/v1/auth/demo-ruolo", { data: { role } })).json();
  expect(r.ok).toBe(true);
  // Prima della 2FA le API riservate rispondono 403 mfa-required
  const blocked = await ctx.request.get(role === "physician" ? "/api/v1/medico/casi" : "/api/v1/admin/panoramica");
  expect(blocked.status()).toBe(403);
  expect((await blocked.json()).error).toBe("mfa-required");
  let secret: string;
  if (!r.mfaEnabled) {
    const s = await (await ctx.request.post("/api/v1/auth/mfa/setup", { data: {} })).json();
    secret = s.secret;
    expect((await ctx.request.post("/api/v1/auth/mfa/conferma", { data: { code: "000000" } })).status()).toBe(400);
    expect((await ctx.request.post("/api/v1/auth/mfa/conferma", { data: { code: totpCode(secret) } })).status()).toBe(200);
  } else {
    const s = await (await ctx.request.get("/api/v1/auth/mfa/verifica")).json();
    secret = s.secret;
    expect((await ctx.request.post("/api/v1/auth/mfa/verifica", { data: { code: totpCode(secret) } })).status()).toBe(200);
  }
}

test.describe("secondo parere e portali riservati", () => {
  // 6/12/2026: la piattaforma degli specialisti. Il giro completo nel browser è in tests/e2e-lancio/secondo-parere.spec.ts;
  // qui le regole delle API con tutti i servizi accesi.
  test("richiesta → lo specialista accetta → si paga → firma in cinque parti; un altro utente non vede nulla", async ({ browser }) => {
    const patient = await browser.newContext();
    await signup(patient.request, `paziente-${Date.now()}@test.invalid`);
    const doctor = await browser.newContext();
    await loginRole(doctor, "physician");
    const { physicians } = await (await patient.request.get("/api/v1/area/medici")).json();
    const ferri = physicians.find((p: { fullName: string }) => p.fullName === "Giulia Ferri");
    expect(ferri.isExample).toBe(true);
    const story = { detto: "Ho una fibrillazione atriale da due anni.", proposto: "Un'ablazione.", farmaci: "", domande: ["L'ablazione è la strada giusta?"] };
    const body = { specialtySlug: "cardiologia", story, physicianId: ferri.id, documentIds: [], exampleKeys: ["eco"], acknowledgeSimulation: true, consentToShare: true };
    // Senza conferma della simulazione: rifiuto. Senza documenti: rifiuto.
    expect((await patient.request.post("/api/v1/area/casi", { data: { ...body, acknowledgeSimulation: false } })).status()).toBe(400);
    expect((await patient.request.post("/api/v1/area/casi", { data: { ...body, exampleKeys: [] } })).status()).toBe(409);
    const created = await (await patient.request.post("/api/v1/area/casi", { data: body })).json();
    const caseId = created.id as string;
    expect(created.status).toBe("submitted");

    const other = await browser.newContext();
    await signup(other.request, `altro-${Date.now()}@test.invalid`);
    expect((await other.request.get(`/api/v1/area/casi/${caseId}`)).status()).toBe(404);

    expect((await patient.request.post(`/api/v1/area/casi/${caseId}/pagamento`, { data: {} })).status()).toBe(409);
    expect((await doctor.request.post(`/api/v1/medico/casi/${caseId}`, { data: { kind: "accept", responseDays: 3 } })).status()).toBe(200);
    const pay = await (await patient.request.post(`/api/v1/area/casi/${caseId}/pagamento`, { data: {} })).json();
    expect(pay.checkoutUrl).toBeTruthy();
    const opinion = { domanda: "Mi chiede se l'ablazione è la strada giusta.", documenti: "Ecocardiogramma di esempio.", valutazione: "x".repeat(10), perIlTuoMedico: "Chieda delle alternative.", limiti: "Parere sui soli documenti." };
    expect((await doctor.request.post(`/api/v1/medico/casi/${caseId}`, { data: { kind: "answer", opinion, confirmResponsibility: true } })).status()).toBe(400);
    await patient.close();
    await doctor.close();
    await other.close();
  });

  test("portale medico: senza sessione chiede l'accesso; utente normale rifiutato; 2FA via interfaccia", async ({ browser }) => {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    await page.goto("/medico");
    await expect(page.getByRole("heading", { name: "Accesso riservato." })).toBeVisible();
    const axe = await new AxeBuilder({ page }).withTags(AXE).analyze();
    expect(axe.violations.map((v) => v.id)).toEqual([]);
    // Utente normale
    await signup(ctx.request, `normale-${Date.now()}@test.invalid`);
    await page.goto("/medico");
    await expect(page.getByRole("alert").filter({ hasText: "non ha il ruolo" })).toBeVisible();
    expect((await ctx.request.get("/api/v1/medico/casi")).status()).toBe(403);
    await ctx.request.post("/api/v1/auth/logout", { data: {} });
    // Medico dimostrativo dall'interfaccia: il codice valido è mostrato a schermo solo in demo
    await page.goto("/medico");
    await page.getByRole("button", { name: /Entra come medico dimostrativo/ }).click();
    await expect(page.getByRole("heading", { name: /seconda verifica/i })).toBeVisible({ timeout: 15_000 });
    const code = (await page.getByRole("note").filter({ hasText: "codice valido adesso" }).locator("strong").textContent())!.trim();
    await page.getByLabel("Codice a 6 cifre").fill(code);
    await page.getByRole("button", { name: /Attiva e continua|Verifica/ }).click();
    await expect(page.getByText("Sessione verificata con 2FA")).toBeVisible({ timeout: 15_000 });
    await ctx.close();
  });

  test("admin: 2FA obbligatoria, panoramica, lista d'attesa con CSV, verifica medici, registro; non-admin 403", async ({ browser }) => {
    const ctx = await browser.newContext();
    await ctx.request.post("/api/v1/waitlist", { data: { email: `attesa-${Date.now()}@test.invalid`, interest: "strutture", organization: "Laboratorio di prova", consent: true } });
    await loginRole(ctx, "admin");
    const over = await (await ctx.request.get("/api/v1/admin/panoramica")).json();
    expect(over.overview.users).toBeGreaterThan(0);
    const csv = await ctx.request.get("/api/v1/admin/lista-attesa?formato=csv");
    expect(csv.headers()["content-type"]).toContain("text/csv");
    // 27/11/2026 (fase 1): in demo chiunque entra come admin, quindi email mascherate e note e organizzazioni tolte.
    const testo = await csv.text();
    expect(testo).not.toContain("Laboratorio di prova");
    expect(testo).toContain("•••");
    const page = await ctx.newPage();
    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: "Panoramica" })).toBeVisible({ timeout: 15_000 });
    const axe = await new AxeBuilder({ page }).withTags(AXE).analyze();
    expect(axe.violations.map((v) => v.id)).toEqual([]);
    await page.locator("main").getByRole("link", { name: "Specialisti", exact: true }).click();
    await expect(page.getByTestId("admin-medico").first()).toBeVisible({ timeout: 15_000 });
    await page.getByRole("link", { name: "Registro" }).click();
    await expect(page.getByRole("table", { name: "Registro" })).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText("overview-viewed").first()).toBeVisible();
    await page.getByRole("link", { name: "Configurazione" }).click();
    await expect(page.getByText("simulato")).toBeVisible({ timeout: 15_000 });
    // Un medico non è admin
    const doc = await browser.newContext();
    await loginRole(doc, "physician");
    expect((await doc.request.get("/api/v1/admin/panoramica")).status()).toBe(403);
    expect((await doc.request.get("/api/v1/admin/registro")).status()).toBe(403);
    await ctx.close();
    await doc.close();
  });

});
