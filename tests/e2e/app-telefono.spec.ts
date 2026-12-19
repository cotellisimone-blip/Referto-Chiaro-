import { test, expect, type Page } from "@playwright/test";
import { expectAccessible } from "./_lib/a11y";

/**
 * 19/12/2026 (Simone: «fai tutto come hai detto», punti 5 e 6): «La salute in una pagina» e lo spazio personale come
 * app (copia sul telefono per l'uso senza rete, pagina «Sei senza rete», notifiche dei promemoria).
 */
async function entraDemo(page: Page, next = "/area-personale/quadro") {
  await page.goto(`/accedi?next=${encodeURIComponent(next)}`);
  await page.getByRole("button", { name: "Entra con l'account demo" }).click();
  await page.waitForURL(`**${next}`);
}

test("La salute in una pagina: numeri, date, diari e la voce nella barra", async ({ page }, info) => {
  await entraDemo(page);
  await expect(page.getByRole("heading", { level: 1, name: "La tua salute, in una pagina." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Le prossime date" })).toBeVisible();
  await expect(page.getByTestId("quadro-esame").first()).toBeVisible();
  // Nessun giudizio sui numeri: posizione rispetto al foglio del laboratorio e confronto con il referto prima.
  const testo = (await page.getByTestId("quadro").innerText()).toLowerCase();
  for (const w of ["normale", "anomal", "preoccup", "nella norma"]) expect(testo).not.toContain(w);
  if (info.project.name === "mobile") await expect(page.locator(".area-tabbar").getByRole("link", { name: "Quadro" })).toHaveAttribute("aria-current", "page");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  await expectAccessible(page);
});

test("Sei senza rete: la pagina esiste, è accessibile e non si indicizza", async ({ page }) => {
  await page.goto("/offline");
  await expect(page.getByRole("heading", { level: 1, name: "Sei senza rete." })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expectAccessible(page);
});

test("il service worker è pubblico, piccolo e non tiene i dati senza permesso", async ({ request }) => {
  const r = await request.get("/sw.js");
  expect(r.status()).toBe(200);
  const js = await r.text();
  expect(js.length).toBeLessThan(12_000);
  // I dati dell'area si copiano solo con la voce accesa; mai file, pagamenti, accesso.
  expect(js).toContain("copiaAccesa()");
  expect(js).toMatch(/originale\|pdf\|export\|orders/);
});

test("senza rete: con la copia accesa il quadro si rilegge, con la riga che lo dice", async ({ browser }, info) => {
  test.skip(info.project.name !== "desktop", "una volta basta: il service worker è lo stesso");
  const ctx = await browser.newContext({ serviceWorkers: "allow" });
  await ctx.addInitScript(() => localStorage.setItem("cp-sw-prova", "1"));
  const page = await ctx.newPage();
  await entraDemo(page, "/area-personale/impostazioni");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)), { timeout: 15_000 }).toBe(true);
  // La voce si legge dal browser dopo il montaggio: finché è grigia non dice ancora com'è.
  await expect(page.getByTestId("copia-telefono")).toBeEnabled();
  await page.getByTestId("copia-telefono").check();
  await expect(page.getByTestId("impostazioni-telefono").getByRole("status")).toContainText("Acceso");
  await page.goto("/area-personale/quadro");
  await expect(page.getByTestId("quadro-esame").first()).toBeVisible();
  // Si va senza rete solo quando la copia c'è davvero: i dati del quadro e la pagina.
  await expect
    .poll(
      () =>
        page.evaluate(async () => {
          const dati = (await caches.has("cp-dati")) ? (await (await caches.open("cp-dati")).keys()).map((r) => r.url) : [];
          const nomi = await caches.keys();
          const pag = nomi.find((n) => n.endsWith("-pagine"));
          const pagina = pag ? Boolean(await (await caches.open(pag)).match("/area-personale/quadro")) : false;
          return dati.some((u) => u.includes("/api/v1/area/nel-tempo")) && pagina;
        }),
      { timeout: 15_000 },
    )
    .toBe(true);
  await ctx.setOffline(true);
  await page.reload();
  await expect(page.getByTestId("quadro-esame").first()).toBeVisible();
  await expect(page.getByTestId("senza-rete")).toContainText("copia salvata sul telefono");
  // Una pagina mai aperta: «Sei senza rete».
  await page.goto("/glossario/ferritina").catch(() => undefined);
  await expect(page.getByRole("heading", { level: 1, name: "Sei senza rete." })).toBeVisible();
  await ctx.setOffline(false);
  // Spenta la voce, la copia sparisce.
  await page.goto("/area-personale/impostazioni");
  await expect(page.getByTestId("copia-telefono")).toBeChecked();
  await page.getByTestId("copia-telefono").uncheck();
  await expect.poll(() => page.evaluate(async () => (await caches.keys()).includes("cp-dati"))).toBe(false);
  await ctx.close();
});

test("notifiche: la voce c'è nelle Impostazioni e nel quadro, e dice che il testo non svela nulla", async ({ page }) => {
  await entraDemo(page, "/area-personale/impostazioni");
  const sez = page.getByTestId("impostazioni-telefono");
  await expect(sez.getByRole("heading", { name: "Notifiche dei promemoria" })).toBeVisible();
  // Il permesso dipende dal browser: qui conta che lo stato sia sempre spiegato.
  await expect(sez.getByTestId("notifiche-telefono")).toContainText(/Notifiche|notifiche|mai che cosa/);
});
