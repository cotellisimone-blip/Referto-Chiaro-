import { describe, expect, it } from "vitest";
import { VALORI } from "@/content/valori";
import { ValoreSchema } from "@/content/valori/schema";
import { FORBIDDEN_PHRASES } from "@/content/guides/schema";
import { GUIDES } from "@/content/guides";
import { revisioneContenuti, revisioneDi, revisioneScaduta, revisoreMedico } from "@/content/revisione-medica";
import { guideIndexable, valoreIndexable } from "@/lib/seo";
import { buildAnteprima } from "@/domain/reporting/anteprima";
import { DEMO_DOCUMENT_ID, getSyntheticDocument } from "@/fixtures/synthetic";
import { fraseMetodi, metodiPagamento, stripePaymentMethodConfiguration } from "@/lib/payments/metodi";
import { farmaciaPartner, linkAffiliato, linkAwin } from "@/content/affiliazione";
import { statistiche } from "@/lib/statistiche";
import { TEMI, chiaveMese, temaDelMese } from "@/content/stagioni";
import { readFondatore, regioneDati } from "@/domain/titolare";
import { CRESCITA_EVENTS, isPublicEvent } from "@/domain/metrics/funnel";
import { whatsappHref } from "@/components/ui/condividi-whatsapp";
import { buildSearchIndex } from "@/lib/search-index";
import { searchSite } from "@/lib/search-core";
import { overrideFor } from "@/domain/famiglia/relazione-emails";
import { relazioneEmail } from "@/lib/email/templates";

/** 5/12/2026: i «20 punti per vendere e trattenere» (Simone: «puoi farli tutti»). */
const SLUGS = new Set(GUIDES.map((g) => g.slug));
const testo = (x: unknown) => JSON.stringify(x).toLowerCase();

describe("punto 3: pagine per valore", () => {
  it("26 pagine valide, slug unici, guide esistenti", () => {
    expect(VALORI.length).toBeGreaterThanOrEqual(26);
    expect(new Set(VALORI.map((v) => v.slug)).size).toBe(VALORI.length);
    for (const v of VALORI) {
      expect(ValoreSchema.safeParse(v).success, v.slug).toBe(true);
      expect(SLUGS.has(v.guida), v.slug).toBe(true);
      for (const i of v.insieme) expect(SLUGS.has(i.guida), `${v.slug} → ${i.guida}`).toBe(true);
    }
  });
  it("nessuna frase vietata (diagnosi, terapie, «normale»)", () => {
    for (const v of VALORI) for (const p of FORBIDDEN_PHRASES) expect(testo(v).includes(p), `${v.slug}: «${p}»`).toBe(false);
  });
  it("risposta breve da 35 a 75 parole; il 112 sempre presente", () => {
    for (const v of VALORI) {
      const n = v.risposta.split(/\s+/).filter(Boolean).length;
      expect(n, v.slug).toBeGreaterThanOrEqual(35);
      expect(n, v.slug).toBeLessThanOrEqual(75);
      expect(v.quandoNonAspettare.join(" ")).toContain("112");
    }
  });
  it("la ricerca porta «tsh alto» alla pagina del valore e «tsh» alla guida", () => {
    const idx = buildSearchIndex();
    expect(searchSite(idx, "tsh alto").items[0]?.href).toBe("/valori/tsh-alto");
    expect(searchSite(idx, "tsh").items[0]?.href).toBe("/guide/tsh");
  });
});

describe("punto 2: medico revisore", () => {
  const ENV = { REVISORE_MEDICO: "Dott.ssa Anna Prova|Medico di medicina generale|Ordine dei Medici di Brescia n. 1", REVISIONE_CONTENUTI: "2026-12-10", ENABLE_INDEXING: "true" };
  const oggi = new Date("2027-01-01T12:00:00Z");
  it("senza dati veri nessun revisore e nessuna pagina rivista", () => {
    expect(revisoreMedico({})).toBeNull();
    expect(revisioneContenuti({ REVISORE_MEDICO: ENV.REVISORE_MEDICO })).toBeNull();
    expect(valoreIndexable(VALORI[0], { ENABLE_INDEXING: "true" })).toBe(false);
  });
  it("una pagina cambiata dopo la revisione torna bozza; dopo un anno scade", () => {
    expect(revisioneDi("2026-12-05", ENV, oggi)?.revisore.nome).toBe("Dott.ssa Anna Prova");
    expect(revisioneDi("2026-12-20", ENV, oggi)).toBeNull();
    expect(revisioneDi("2026-12-05", ENV, new Date("2028-01-01T12:00:00Z"))).toBeNull();
    expect(revisioneDi("2026-12-05", { ...ENV, REVISIONE_CONTENUTI: "2030-01-01" }, oggi)).toBeNull();
  });
  it("la revisione rende indicizzabili guide e valori", () => {
    const g = GUIDES.find((x) => x.slug === "tsh")!;
    expect(guideIndexable(g, { ENABLE_INDEXING: "true" })).toBe(false);
    expect(guideIndexable({ ...g, lastUpdated: "2026-12-01" }, ENV)).toBe(true);
    expect(revisioneScaduta(ENV, new Date("2028-01-01T12:00:00Z"))).toBe(true);
    expect(revisioneScaduta(ENV, oggi)).toBe(false);
  });
});

describe("punto 7: anteprima gratuita prima di pagare", () => {
  it("conta dentro e fuori dall'intervallo, mostra due voci, prima quelle fuori", () => {
    const doc = getSyntheticDocument(DEMO_DOCUMENT_ID)!;
    const ids = doc.observations.map((o) => o.id);
    const a = buildAnteprima(doc, ids);
    expect(a.voci.length).toBeLessThanOrEqual(2);
    expect(a.dentro + a.fuori + a.nonConfrontabili).toBe(a.confermati);
    if (a.fuori > 0) expect(["above-range", "below-range"]).toContain(a.voci[0].posizione);
    expect(testo(a)).not.toContain("normale");
  });
  it("solo i valori confermati", () => {
    const doc = getSyntheticDocument(DEMO_DOCUMENT_ID)!;
    expect(buildAnteprima(doc, [doc.observations[0].id]).confermati).toBeLessThanOrEqual(1);
  });
});

describe("punto 8: metodi di pagamento", () => {
  it("senza configurazione il sito non promette metodi", () => {
    expect(fraseMetodi({})).toBeNull();
    expect(stripePaymentMethodConfiguration({ STRIPE_PAYMENT_METHOD_CONFIGURATION: "xyz" })).toBeNull();
  });
  it("elenca solo metodi conosciuti, senza doppioni", () => {
    expect(metodiPagamento({ METODI_PAGAMENTO: "carta, PayPal, satispay, paypal, bitcoin" })).toEqual(["carta", "PayPal", "Satispay"]);
    expect(fraseMetodi({ METODI_PAGAMENTO: "carta,paypal,google-pay" })).toBe("Puoi pagare con carta, PayPal o Google Pay.");
  });
});

describe("punto 12: Awin", () => {
  it("con i due numeri di Awin, Redcare diventa la farmacia partner", () => {
    expect(linkAwin({ AWIN_MERCHANT_ID: "abc", AWIN_PUBLISHER_ID: "1" })).toBeNull();
    const env = { AWIN_MERCHANT_ID: "12345", AWIN_PUBLISHER_ID: "678" };
    const p = farmaciaPartner(env)!;
    expect(p.dominio).toBe("www.redcare.it");
    const l = linkAffiliato("https://www.redcare.it/integratori/x.htm", p)!;
    expect(l).toContain("awinmid=12345");
    expect(l).toContain("awinaffid=678");
    expect(l).toContain(encodeURIComponent("https://www.redcare.it/integratori/x.htm"));
    expect(linkAffiliato("https://www.altro.it/x", p)).toBeNull();
  });
});

describe("punti 9, 15, 17, 18, 20", () => {
  it("fondatore solo con dati veri; regione dei dati in Europa", () => {
    expect(readFondatore({})).toBeNull();
    expect(readFondatore({ PUBLIC_FONDATORE: "Mario Rossi|Fondatore|Ho creato Cura Privata per mio padre." })?.nome).toBe("Mario Rossi");
    expect(readFondatore({ PUBLIC_FONDATORE: "Mario Rossi|Fondatore|Frase lunga a sufficienza qui.", PUBLIC_FONDATORE_FOTO: "javascript:alert(1)" })?.foto).toBeUndefined();
    expect(regioneDati({})).toContain("Unione europea");
  });
  it("WhatsApp: testo codificato e utm_source=wa", () => {
    const h = whatsappHref("TSH alto: spiegato", "https://x.invalid/valori/tsh-alto");
    expect(h.startsWith("https://wa.me/?text=")).toBe(true);
    expect(decodeURIComponent(h)).toContain("utm_source=wa");
  });
  it("temi del mese: tutti i mesi coperti, nessuna frase vietata", () => {
    for (let m = 0; m < 12; m++) expect(temaDelMese(new Date(2026, m, 15)).titolo.length).toBeGreaterThan(5);
    for (const t of TEMI) for (const p of FORBIDDEN_PHRASES) expect(testo(t).includes(p), p).toBe(false);
    expect(chiaveMese(new Date("2026-12-03T10:00:00Z"))).toBe("2026-12");
  });
  it("statistiche senza cookie solo con dominio valido e https", () => {
    expect(statistiche({})).toBeNull();
    expect(statistiche({ PLAUSIBLE_DOMAIN: "curaprivata.it", PLAUSIBLE_SRC: "http://x.it/s.js" })).toBeNull();
    expect(statistiche({ PLAUSIBLE_DOMAIN: "curaprivata.it" })?.origin).toBe("https://plausible.io");
  });
  it("gli eventi nuovi sono accettati dal contatore", () => {
    for (const e of CRESCITA_EVENTS) expect(isPublicEvent(e)).toBe(true);
  });
});

describe("punti 11, 16, 17: email senza dati sanitari", () => {
  it("a metà: porta al referto; stagione: titolo del mese", () => {
    const id = "11111111-2222-3333-4444-555555555555";
    expect(overrideFor("a-meta", id).path).toBe(`/area-personale/documenti/${id}`);
    expect(overrideFor("a-meta", "../x")).toEqual({});
    const s = relazioneEmail("a@b.invalid", "stagione", (p) => `https://x.invalid${p}`, overrideFor("stagione", "2026-12", new Date("2026-12-02T10:00:00Z")));
    expect(s.subject).toContain("Inverno");
    for (const k of ["a-meta", "recensione"] as const) {
      const m = relazioneEmail("a@b.invalid", k, (p) => `https://x.invalid${p}`);
      expect(m.text).toContain("Non vuoi più queste email");
      expect(m.text.toLowerCase()).not.toMatch(/tsh|glicemia|colesterolo|valore alto/);
    }
  });
});
