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
  // I prezzi li mostra la farmacia. 5/12/2026: l'unico € ammesso è il costo al giorno («circa 0,65 € al giorno»), con
  // la data in cui è stato letto.
  for (const s of await page.locator("[data-testid^=market-sezione-]").all()) {
    expect((await s.innerText()).replace(/circa \d+,\d{2}\s€( al giorno)?/g, "")).not.toContain("€");
  }
  await expect(page.locator("main")).toContainText("5 dicembre 2026");
  // Il vecchio indirizzo porta al Market.
  await page.goto("/scaffale");
  await expect(page).toHaveURL(/\/market$/);
});

/** 3/12/2026: «Da dove parto?», i temi collegati alle categorie solo dalle frasi autorizzate dall'Unione europea. */
test("il Market, «Da dove parto?»: un tema mostra solo le sue categorie con la frase citata; «Mostra tutto» rimette tutto", async ({ page }) => {
  await page.goto("/market");
  const parto = page.getByTestId("market-parto");
  const tema = parto.locator("button[data-tema=immunitario]");
  await expect(tema).toHaveAttribute("aria-pressed", "false");
  const tutte = await page.locator("article[data-cat]").count();
  await tema.click();
  await expect(tema).toHaveAttribute("aria-pressed", "true");
  // Restano solo le tre categorie con la frase sul sistema immunitario, e le sezioni vuote spariscono.
  await expect(page.locator("article[data-cat]:visible")).toHaveCount(3);
  for (const id of ["vitamina-d", "vitamina-c", "zinco"]) await expect(page.locator(`article#${id}`)).toBeVisible();
  await expect(page.getByTestId("market-sezione-intestino")).toBeHidden();
  await expect(page.getByTestId("market-sezione-vitamine")).toBeVisible();
  const esito = page.locator("#da-immunitario");
  await expect(esito).toBeVisible();
  await expect(esito.locator("a[href='#zinco']")).toContainText("«Contribuisce alla normale funzione del sistema immunitario.»");
  await expect(esito).not.toContainText("€");
  await expect(page.getByTestId("market-filtro-fine")).toBeVisible();
  await expect(page.getByTestId("market-parto-stato")).toContainText("Sistema immunitario");
  // Un collegamento verso una sezione nascosta rimette tutto, invece di non fare niente.
  await page.locator(".mk-nav a[href='#intestino']").click();
  await expect(page.getByTestId("market-sezione-intestino")).toBeVisible();
  await expect(tema).toHaveAttribute("aria-pressed", "false");
  await tema.click();
  await esito.getByTestId("market-mostra-tutto").click();
  await expect(page.locator("article[data-cat]:visible")).toHaveCount(tutte);
  await expect(esito).toBeHidden();
  await expect(page.getByTestId("market-filtro-fine")).toBeHidden();
});

test("il Market senza JavaScript: i temi sono collegamenti che aprono il riquadro del tema, da cui si salta alla categoria", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/market");
  const link = page.locator("a[data-tema=stanchezza]");
  await expect(link).toHaveAttribute("href", "#da-stanchezza");
  await expect(page.locator("#da-stanchezza")).toBeHidden();
  await page.goto("/market#da-stanchezza");
  await expect(page.locator("#da-stanchezza")).toBeVisible();
  await expect(page.locator("#da-stanchezza a[href='#ferro']")).toContainText("stanchezza e dell'affaticamento");
  // Niente è nascosto: le categorie restano tutte.
  await expect(page.locator("article#probiotici")).toBeVisible();
  await ctx.close();
});

test("il Market: confronto dei tre prodotti, «Che cosa dice l'UE» nella scelta, categorie della sezione e «Torna su»; niente esce dallo schermo stretto", async ({ page }) => {
  await page.goto("/market");
  const cat = page.locator("article#vitamina-d");
  // La frase è la prima della categoria, per intero.
  await expect(cat.locator("[data-ruolo=scelta]").getByTestId("market-card-ue")).toContainText("«Contribuisce al normale assorbimento e utilizzo del calcio e del fosforo.»");
  await expect(cat.locator("[data-ruolo=alternativa]").getByTestId("market-card-ue")).toHaveCount(0);
  // Dove l'Unione europea non ha autorizzato frasi, la riga non c'è.
  await expect(page.locator("article#probiotici").getByTestId("market-card-ue")).toHaveCount(0);
  const cfr = cat.getByTestId("market-confronto");
  await cfr.locator("summary").click();
  await expect(cfr.getByRole("row")).toHaveCount(4);
  await expect(cfr.getByRole("row").nth(1)).toContainText("La scelta Cura Privata");
  expect((await cfr.innerText()).replace(/circa \d+,\d{2}\s€/g, "")).not.toContain("€");
  await expect(cfr.locator("a")).toHaveCount(0);
  await expect(page.getByTestId("market-sezione-vitamine").getByTestId("market-sub").locator("a[href='#vitamina-c']")).toBeVisible();
  await expect(page.getByTestId("market-torna-su")).toHaveCount(5);
  for (const w of [320, 360, 412]) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.getByTestId("market-parto").locator("button[data-tema=stanchezza]").click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `larghezza ${w}`).toBeLessThanOrEqual(0);
    const fuori = await page.evaluate(() =>
      [...document.querySelectorAll(".mk-parto *, .mk-cfr *, .mk-card-ue, .mk-sub p, .mk-sez-fine a")]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && !el.closest(".sr-only") && !el.closest("thead") && (r.right > window.innerWidth + 1 || r.left < -1) && !el.closest(".mk-trio");
        })
        .map((el) => el.className?.toString() || el.tagName),
    );
    expect(fuori, `larghezza ${w}`).toEqual([]);
    await page.getByTestId("market-mostra-tutto").locator("visible=true").click();
  }
});
