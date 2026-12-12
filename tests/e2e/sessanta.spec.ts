import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/** 5/12/2026: i «60 miglioramenti» delle tre sezioni della home (Prevenzione gratis, Market, Vicino a te). */
const AXE = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
// Come in _lib/a11y.ts: prima si aspettano le animazioni d'ingresso, altrimenti axe misura i colori a metà dissolvenza.
const axe = async (page: import("@playwright/test").Page) => {
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) =>
          Number.isFinite(a.effect?.getComputedTiming().endTime ?? Infinity),
        )
        .filter((a) => (a as CSSAnimation).animationName !== "luce-richiamo")
        .map((a) => a.finished.catch(() => undefined)),
    ),
  );
  return (
    await new AxeBuilder({ page }).withTags(AXE).analyze()
  ).violations.map(
    (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
  );
};

test.describe("sessanta miglioramenti", () => {
  test("home: «che cosa vuoi migliorare», Movimento e Stress, grafico da toccare", async ({
    page,
  }) => {
    await page.goto("/");
    const main = page.locator("main");
    await expect(
      main.getByRole("link", { name: "Muovermi di più" }),
    ).toHaveAttribute("href", "/prenditi-cura-di-te/movimento/autovalutazione-da-dove-parti");
    await expect(
      main.locator('a[href="/prenditi-cura-di-te/stress"]').first(),
    ).toBeVisible();
    const and = page.getByTestId("mini-andamento");
    await and.getByRole("button", { name: /Gen 2025/ }).click();
    await expect(and).toContainText("212 mg/dL");
    await expect(and).toContainText("esempio");
  });

  test("integratori: cerca quello che prendi e sommali", async ({ page }) => {
    await page.goto("/integratori");
    const cerca = page.getByTestId("cerca-integratore");
    await cerca.getByRole("searchbox").fill("melatonina");
    await expect(cerca).toContainText("L'Unione europea ha autorizzato frasi");
    await expect(
      cerca.getByRole("link", { name: /Leggi la scheda/ }),
    ).toHaveAttribute("href", "/integratori/melatonina");
    await page.goto("/integratori/melatonina");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.goto("/integratori#sommali");
    await expect(page.getByTestId("sommali")).toBeVisible();
    expect(await axe(page)).toEqual([]);
  });

  // 12/12/2026: il contatore è diventato la settimana del movimento (sezione movimento, punto 14).
  test("movimento: la settimana conta i minuti e resta sul telefono", async ({
    page,
  }) => {
    await page.goto("/prenditi-cura-di-te/movimento");
    const c = page.getByTestId("settimana-movimento");
    await c.getByTestId("minuti").fill("30");
    await c.getByTestId("aggiungi-attivita").click();
    await expect(c.getByTestId("minuti-settimana")).toHaveText("30");
    await page.reload();
    await expect(page.getByTestId("minuti-settimana")).toHaveText("30");
    expect(await axe(page)).toEqual([]);
  });

  test("stress: respiro guidato e «quando chiedere aiuto» con il 112", async ({
    page,
  }) => {
    await page.goto("/prenditi-cura-di-te/stress");
    await expect(page.getByTestId("respiro")).toBeVisible();
    await expect(page.locator("#aiuto")).toContainText("112");
    expect(await axe(page)).toEqual([]);
  });

  test("Vicino a te: la Regione scelta mostra il CUP online e resta ricordata", async ({
    page,
  }) => {
    await page.goto("/vicino-a-te");
    await page.locator("#vt-reg-sel").selectOption("lombardia");
    const box = page.getByTestId("regione-lombardia");
    await expect(
      box.getByRole("link", { name: /Il CUP online in Lombardia/ }),
    ).toHaveAttribute("href", /prenotasalute\.regione\.lombardia\.it/);
    await expect(box).toContainText("Attivo in tutta la Regione");
    await page.reload();
    await expect(page.getByTestId("regione-lombardia")).toBeVisible();
    for (const id of [
      "mappa",
      "tempi",
      "esenzioni",
      "fascicolo",
      "pronto-soccorso",
      "vaccini",
    ])
      await expect(page.locator(`#${id}`)).toBeVisible();
    await expect(page.getByTestId("mappa-farmacia")).toHaveAttribute(
      "href",
      /google\.com\/maps\/search/,
    );
    expect(await axe(page)).toEqual([]);
    await page.goto("/vicino-a-te/lazio");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "nel Lazio",
    );
    expect((await page.goto("/vicino-a-te/atlantide"))?.status()).toBe(404);
  });

  test("La mia scheda: si compila, si legge pronta, resta sul telefono", async ({
    page,
  }) => {
    await page.goto("/la-mia-scheda");
    await page.getByLabel("Allergie").fill("Penicillina");
    await page.getByLabel("Farmaci che prendi: nome").first().fill("Ramipril");
    await expect(page.getByTestId("scheda-testo")).toContainText(
      "Allergie: Penicillina",
    );
    await expect(page.getByTestId("scheda-testo")).toContainText("- Ramipril");
    await page.reload();
    await expect(page.getByTestId("scheda-testo")).toContainText("Penicillina");
    expect(await axe(page)).toEqual([]);
  });

  test("Market: pagina «Come scegliere» con il confronto aperto e il costo al giorno datato", async ({
    page,
  }) => {
    await page.goto("/market/vitamina-d");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Come scegliere",
    );
    await expect(page.locator("main")).toContainText("al giorno");
    await expect(page.locator("main")).toContainText("5 dicembre 2026");
    expect((await page.goto("/market/non-esiste"))?.status()).toBe(404);
  });

  test("diario dell'intestino: la pagina pubblica con la scala di Bristol", async ({
    page,
  }) => {
    await page.goto("/diari/intestino");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "intestino",
    );
    await expect(page.locator("main")).toContainText("Bristol");
    expect(await axe(page)).toEqual([]);
  });
});
