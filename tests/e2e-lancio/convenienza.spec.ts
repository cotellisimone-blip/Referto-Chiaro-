import { test, expect, type APIRequestContext } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/**
 * 2/12/2026 «Battere i concorrenti con prezzo e servizi» (sì di Simone a tutte le 15 proposte), nello stato di lancio.
 * Pagina Prezzi, pacchetto da 3 referti, codice partner, rimborso del primo referto, 15 minuti sul referto, nuove pagine.
 */
const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function signup(request: APIRequestContext, email: string) {
  const r = await request.post("/api/v1/auth/magic-link", { data: { email, consents: ["terms", "privacy", "health-data"] } });
  expect(r.status()).toBe(200);
  const v = await request.get((await r.json()).link, { maxRedirects: 0 });
  expect(v.status()).toBe(303);
}

async function verifiedDocument(request: APIRequestContext) {
  const c = await request.post("/api/v1/area/documents", { data: { sampleId: "demo-referto-lab-001" } });
  expect(c.status()).toBe(201);
  const { id } = await c.json();
  const d = await (await request.get(`/api/v1/area/documents/${id}`)).json();
  const ids = d.document.extracted.observations.filter((o: { valueRaw: string | null }) => o.valueRaw !== null).map((o: { id: string }) => o.id);
  expect((await request.post(`/api/v1/area/documents/${id}/verification`, { data: { confirmedObservationIds: ids } })).status()).toBe(200);
  return id as string;
}

test("Prezzi: modi per pagare meno, garanzie e confronto senza nomi", async ({ page }) => {
  await page.goto("/prezzi");
  const c = page.getByTestId("convenienza");
  await expect(c.getByRole("heading", { name: "Per pagare ancora meno." })).toBeVisible();
  await expect(c.locator("[data-modo=pacchetto]")).toContainText("17,90");
  // 3/12/2026 (Simone): al lancio niente medico in video; il secondo parere scritto è acceso.
  await expect(c.locator("[data-modo=domande]")).toHaveCount(0);
  await expect(page.locator("[data-garanzia=medico]")).toHaveCount(0);
  await expect(page.locator("[data-garanzia=parere]")).toHaveCount(1);
  await expect(page.getByTestId("confronto-mercato").locator("li")).toHaveCount(2);
  await expect(c).not.toContainText(/videoconsult/i);
  const axe = await new AxeBuilder({ page }).include("[data-testid=convenienza]").withTags(AXE_TAGS).analyze();
  expect(axe.violations.map((v) => v.id)).toEqual([]);
});

test("pacchetto: comprato, poi il referto costa 0 € e si riceve subito", async ({ browser }) => {
  const ctx = await browser.newContext();
  await signup(ctx.request, `pack-${Date.now()}@test.invalid`);
  const buy = await ctx.request.post("/api/v1/area/acquisti", { data: { prodotto: "pacchetto3" } });
  expect(buy.status()).toBe(201);
  const { id: packId } = await buy.json();
  const page = await ctx.newPage();
  await page.goto(`/area-personale/ordini/${packId}`);
  await page.getByRole("button", { name: "Conferma il pagamento di prova" }).click();
  await expect(page.getByText("Pagamento registrato")).toBeVisible({ timeout: 15_000 });
  await page.goto("/area-personale/acquisti");
  await expect(page.getByTestId("crediti")).toContainText("3");
  const doc = await verifiedDocument(ctx.request);
  const q = await (await ctx.request.get("/api/v1/area/orders/preventivo")).json();
  expect(q).toMatchObject({ via: "pacchetto", amountCents: 0 });
  const o = await ctx.request.post("/api/v1/area/orders", { data: { service: "essenziale", documentId: doc } });
  expect(o.status()).toBe(201);
  const body = await o.json();
  expect(body.included).toBe(true);
  expect((await (await ctx.request.get("/api/v1/area/acquisti")).json()).credits).toBe(2);
  await ctx.close();
});

test("codice partner di prova: primo referto gratis, una volta sola", async ({ browser }) => {
  const ctx = await browser.newContext();
  await signup(ctx.request, `codice-${Date.now()}@test.invalid`);
  expect((await (await ctx.request.get("/api/v1/area/orders/preventivo?codice=sbagliato")).json()).partnerError).toBe("non-valido");
  const q = await (await ctx.request.get("/api/v1/area/orders/preventivo?codice=farmacia-prova")).json();
  expect(q).toMatchObject({ via: "partner", amountCents: 0 });
  const doc = await verifiedDocument(ctx.request);
  const o = await (await ctx.request.post("/api/v1/area/orders", { data: { service: "essenziale", documentId: doc, codice: "farmacia-prova" } })).json();
  expect(o.included).toBe(true);
  await ctx.close();
});

test("rimborso del primo referto con un tocco", async ({ browser }) => {
  const ctx = await browser.newContext();
  await signup(ctx.request, `rimb-${Date.now()}@test.invalid`);
  const doc = await verifiedDocument(ctx.request);
  const o = await (await ctx.request.post("/api/v1/area/orders", { data: { service: "essenziale", documentId: doc } })).json();
  const page = await ctx.newPage();
  await page.goto(`/area-personale/ordini/${o.id}`);
  await page.getByRole("button", { name: "Conferma il pagamento di prova" }).click();
  await page.waitForURL((u) => !u.pathname.endsWith(o.id) || u.search.length > 0, { timeout: 15_000 }).catch(() => undefined);
  await page.goto(`/area-personale/ordini/${o.id}`);
  await expect(page.getByTestId("rimborso-primo")).toBeVisible({ timeout: 15_000 });
  const r = await ctx.request.post(`/api/v1/area/orders/${o.id}/rimborso`);
  expect(r.status()).toBe(200);
  expect((await ctx.request.post(`/api/v1/area/orders/${o.id}/rimborso`)).status()).toBeGreaterThanOrEqual(400);
  await ctx.close();
});

test("niente videoconsulto al lancio: i suoi indirizzi portano al secondo parere", async ({ request, page }) => {
  for (const p of ["/servizi/parla-con-un-medico", "/richiedi/videoconsulto", "/area-personale/appuntamenti"]) {
    const res = await request.get(p, { maxRedirects: 0 });
    expect(res.status(), p).toBe(307);
    expect(res.headers()["location"], p).toMatch(/^\/secondo-parere(\/richiedi)?$/);
  }
  for (const p of ["/", "/secondo-parere", "/prezzi"]) {
    await page.goto(p);
    const actions = (await page.locator("main a, main button").allInnerTexts()).join(" | ");
    expect(actions, p).not.toMatch(/videoconsulto|in video/i);
  }
});

for (const path of ["/referto-nella-tua-lingua", "/prevenzione/calendario", "/prevenzione/prenota-esami", "/per-le-aziende", "/farmacie-amiche", "/per-i-partner"]) {
  test(`pagina nuova ${path}: un titolo e 0 violazioni axe`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    const axe = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
  });
}
