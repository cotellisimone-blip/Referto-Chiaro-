import { beforeAll, describe, expect, it } from "vitest";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { resetDatabaseForTests, withSystem } from "@/db/client";
import { createOrder, createProductOrder, createServiceOrder, getEntitlements, getOrder, markOrderPaid, quoteCapisci, requestFirstRefund } from "@/domain/orders/repository";
import { CONFRONTO, DOMANDE_REFERTO, GARANZIA_MEDICO, LINGUE, findPartnerCode, pacchettoDisplay, partnerCodes, rimborsoAncoraPossibile } from "@/domain/convenienza";
import { calendarioPerEta } from "@/content/calendario-prevenzione";
import { createRequest, requestPriceCents } from "@/domain/prestazioni/engine";

/**
 * «Battere i concorrenti con prezzo e servizi» (2/12/2026): le 15 proposte approvate da Simone.
 * P1 pacchetto, P2 piano Famiglia, P5 rimborso, P7 codici partner, S2 15 minuti, S5 calendario; più le frasi.
 */
describe("prezzi e garanzie (puro)", () => {
  it("P1: 3 referti a 17,90 €, 5,97 € l'uno, risparmio 5,80 €", () => {
    const p = pacchettoDisplay({});
    expect(p.amount).toMatch(/^17,90\s?€$/);
    expect(p.each).toMatch(/^5,97\s?€$/);
    expect(p.saving).toMatch(/^5,80\s?€$/);
  });

  it("P7: i codici di esempio valgono solo in dimostrazione; i veri arrivano da PARTNER_CODES", () => {
    expect(findPartnerCode(" farmacia-prova ", {})?.kind).toBe("farmacia");
    expect(findPartnerCode("FARMACIA-PROVA", { DEMO_MODE: "false" })).toBeNull();
    const real = partnerCodes({ DEMO_MODE: "false", PARTNER_CODES: "FARM-BS-01:farmacia, x:medico ,AZ-ACME:azienda" });
    expect(real.map((c) => c.code)).toEqual(["FARM-BS-01", "AZ-ACME"]);
    expect(real.every((c) => !c.esempio)).toBe(true);
  });

  it("P5: il rimborso del primo referto vale 14 giorni", () => {
    const now = new Date("2026-12-20T10:00:00Z");
    expect(rimborsoAncoraPossibile("2026-12-07T10:00:00Z", now)).toBe(true);
    expect(rimborsoAncoraPossibile("2026-12-05T09:00:00Z", now)).toBe(false);
    expect(rimborsoAncoraPossibile(null, now)).toBe(false);
  });

  it("S5: il calendario dice gli screening gratuiti per età, mai «fai questo esame»", () => {
    const d52 = calendarioPerEta(52, "donna").map((v) => [v.programma.id, v.stato]);
    expect(d52).toEqual(expect.arrayContaining([["hpv", "ora"], ["mammografia", "ora"], ["colon", "ora"]]));
    const u40 = calendarioPerEta(40, "uomo");
    expect(u40).toHaveLength(1);
    expect(u40[0]).toMatchObject({ stato: "piu-avanti", traAnni: 10 });
    expect(calendarioPerEta(47, "donna").find((v) => v.programma.id === "mammografia")?.stato).toBe("forse-ora");
    expect(calendarioPerEta(17, "donna")).toEqual([]);
  });

  it("S2: il videoconsulto «breve» costa 39 €, quello standard il listino", () => {
    expect(requestPriceCents({ kind: "video", formato: "breve" })).toBe(3900);
    expect(requestPriceCents({ kind: "video" })).toBe(6900);
    expect(requestPriceCents({ kind: "parere", formato: "breve" })).toBe(14900);
    expect(typeof createRequest).toBe("function");
  });

  it("le frasi nuove non promettono diagnosi e non usano parole vietate", () => {
    const testi = [GARANZIA_MEDICO, DOMANDE_REFERTO.oneLiner, ...DOMANDE_REFERTO.includes, CONFRONTO.video.mercato, CONFRONTO.parere.mercato, CONFRONTO.referto.mercato, ...LINGUE.map((l) => l.hello)];
    const files = [
      "src/domain/convenienza.ts",
      "src/components/offerta/convenienza.tsx",
      "src/app/referto-nella-tua-lingua/page.tsx",
      "src/app/prevenzione/calendario/page.tsx",
      "src/app/prevenzione/prenota-esami/page.tsx",
      "src/app/per-le-aziende/page.tsx",
      "src/app/farmacie-amiche/page.tsx",
      "src/app/per-i-partner/page.tsx",
      "src/content/calendario-prevenzione.ts",
      "src/components/convenienza/calendario.tsx",
    ].map((f) => readFileSync(f, "utf8"));
    const vietate = [/nella norma/i, /conform[ei] (al )?GDPR/i, /diagnosi certa/i, /\bguarir/i, /\bcura (la|il) /i, /medici qualificati/i, /sicuro al 100/i, /devi fare/i, /fai (questo|questi) esam/i];
    for (const t of [...testi, ...files]) for (const re of vietate) expect(re.test(t), `${re} in «${t.slice(0, 60)}»`).toBe(false);
    // Nessun nome di concorrente nel confronto (pubblicità comparativa: prima l'avvocato).
    for (const t of Object.values(CONFRONTO).map((c) => c.mercato)) expect(/miodottore|idoctors|ieo|monzino|kantesti|telepass|tim /i.test(t)).toBe(false);
  });
});

describe("pacchetto, piano Famiglia, codici e rimborso (database)", () => {
  const u = { pack: randomUUID(), fam: randomUUID(), partner: randomUUID(), refund: randomUUID() };
  const doc: Record<string, string> = {};

  beforeAll(async () => {
    await resetDatabaseForTests();
    await withSystem(async (tx) => {
      for (const [k, id] of Object.entries(u)) {
        await tx.query("INSERT INTO users(id, email) VALUES ($1, $2)", [id, `${k}@convenienza.invalid`]);
        const d = randomUUID();
        await tx.query("INSERT INTO documents(id, user_id, title, source_kind, source_ref, status) VALUES ($1, $2, 'Referto', 'synthetic', 'demo-referto-lab-001', 'verified')", [d, id]);
        doc[k] = d;
      }
    });
  });

  it("P1: il pacchetto pagato dà 3 referti a 0 €, poi si torna al prezzo normale", async () => {
    const p = await createProductOrder(u.pack, { product: "pacchetto3", provider: "simulated" });
    expect(p).toMatchObject({ service: "pacchetto3", amountCents: 1790, documentId: null });
    await markOrderPaid(p.id);
    expect((await getEntitlements(u.pack)).credits).toBe(3);
    for (let i = 0; i < 3; i++) {
      const q = await quoteCapisci(u.pack);
      expect(q).toMatchObject({ via: "pacchetto", amountCents: 0 });
      const o = await createOrder(u.pack, { service: "essenziale", documentId: doc.pack, provider: "simulated" });
      expect(o).toMatchObject({ amountCents: 0, promo: "pacchetto" });
      await markOrderPaid(o.id);
    }
    expect((await getEntitlements(u.pack)).credits).toBe(0);
    // Finiti i referti del pacchetto si paga il prezzo standard (chi ha già usato il servizio non è più «primo referto»).
    expect(await quoteCapisci(u.pack)).toMatchObject({ via: "standard", amountCents: 790 });
  });

  it("P2: il piano Famiglia (anno) include 24 referti; il mese ne aggiunge 2; sconto di 10 € sul video", async () => {
    await markOrderPaid((await createProductOrder(u.fam, { product: "famiglia-anno", provider: "simulated" })).id);
    let e = await getEntitlements(u.fam);
    expect(e.famiglia).toMatchObject({ limit: 24, used: 0, rimasti: 24 });
    const o = await createOrder(u.fam, { service: "essenziale", documentId: doc.fam, provider: "simulated" });
    expect(o).toMatchObject({ amountCents: 0, promo: "famiglia" });
    await markOrderPaid(o.id);
    await markOrderPaid((await createProductOrder(u.fam, { product: "famiglia-mese", provider: "simulated" })).id);
    e = await getEntitlements(u.fam);
    expect(e.famiglia).toMatchObject({ limit: 26, used: 1, rimasti: 25 });
    const days = (new Date(e.famiglia!.activeUntil).getTime() - Date.now()) / 86_400_000;
    expect(days).toBeGreaterThan(394);
    expect(days).toBeLessThan(396);
    const prev = process.env.ENABLE_MEDICI;
    process.env.ENABLE_MEDICI = "true";
    try {
      const v = await createServiceOrder(u.fam, { service: "videoconsulto", refId: randomUUID(), documentIds: [], provider: "simulated" });
      expect(v.amountCents).toBe(5900);
    } finally {
      if (prev === undefined) delete process.env.ENABLE_MEDICI;
      else process.env.ENABLE_MEDICI = prev;
    }
  });

  it("P7: un codice partner regala il primo referto, una volta sola; un codice sbagliato si segnala", async () => {
    expect(await quoteCapisci(u.partner, { partnerCode: "NON-ESISTE" })).toMatchObject({ via: "primo", partnerError: "non-valido" });
    const q = await quoteCapisci(u.partner, { partnerCode: "farmacia-prova" });
    expect(q).toMatchObject({ via: "partner", amountCents: 0, partnerLabel: "la tua farmacia" });
    const o = await createOrder(u.partner, { service: "essenziale", documentId: doc.partner, provider: "simulated", partnerCode: "FARMACIA-PROVA" });
    expect(o).toMatchObject({ amountCents: 0, promo: "partner:FARMACIA-PROVA" });
    await markOrderPaid(o.id);
    expect(await quoteCapisci(u.partner, { partnerCode: "FARMACIA-PROVA" })).toMatchObject({ via: "standard", amountCents: 790, partnerError: "gia-usato" });
  });

  it("P5: il primo referto pagato si rimborsa con un tocco, una volta sola", async () => {
    const o = await createOrder(u.refund, { service: "essenziale", documentId: doc.refund, provider: "simulated" });
    expect(o.refundable).toBe(false);
    await markOrderPaid(o.id);
    const paid = await getOrder(u.refund, o.id);
    expect(paid).toMatchObject({ status: "paid", refundable: true });
    const r = await requestFirstRefund(u.refund, o.id);
    expect(r.ok && r.order).toMatchObject({ status: "refunded", refundable: false });
    expect(await requestFirstRefund(u.refund, o.id)).toMatchObject({ ok: false, error: "not-refundable" });
    expect(await requestFirstRefund(u.pack, o.id)).toMatchObject({ ok: false, error: "not-found" });
    // Il rimborso non ridà la promozione: il prossimo referto costa il prezzo standard.
    expect((await quoteCapisci(u.refund)).amountCents).toBe(790);
  });
});
