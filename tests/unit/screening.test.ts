import { describe, expect, it } from "vitest";
import { NUMERI_TUTTI, SCREENING_PAGINE, SCREENING_PROBLEMI, SCREENING_PROGRAMMI, SCREENING_SPIEGAZIONI, getScreeningPagina, testoScreening } from "@/content/screening";
import { NumeriSchema, SCREENING_EXTRA_FORBIDDEN, SCREENING_SOURCE_DOMAINS_EXTRA, ScreeningPaginaSchema } from "@/content/screening/schema";
import { SONNO_SOURCE_DOMAINS_EXTRA } from "@/content/sonno/schema";
import { MALATTIE_EXTRA_FORBIDDEN, MALATTIE_SOURCE_DOMAINS, MALATTIA_SLUGS } from "@/content/malattie/schema";
import { getStressPagina } from "@/content/stress";
import { getMovimentoPagina } from "@/content/movimento";
import { FORBIDDEN_PHRASES } from "@/content/guides/schema";
import { getGuide } from "@/content/guides";
import { contaParole } from "@/content/malattie";
import { TITLE_MAX, TITLE_SUFFIX, malattiaIndexable } from "@/lib/seo";
import { PROFILO_VUOTO, buildScreeningIcs, cheCosaMiSpetta, type ProfiloScreening } from "@/domain/screening/spetta";

const DOMINI = [...MALATTIE_SOURCE_DOMAINS, ...SONNO_SOURCE_DOMAINS_EXTRA, ...SCREENING_SOURCE_DOMAINS_EXTRA];
const ok = (url: string) => {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return DOMINI.some((d) => host === d || host.endsWith(`.${d}`));
};
const REGOLE = [...MALATTIE_EXTRA_FORBIDDEN, ...SCREENING_EXTRA_FORBIDDEN];

describe("sezione screening: le pagine (12/12/2026)", () => {
  it("diciassette pagine, rispettano lo schema", () => {
    expect(SCREENING_PROBLEMI).toHaveLength(5);
    expect(SCREENING_PROGRAMMI).toHaveLength(6);
    expect(SCREENING_SPIEGAZIONI).toHaveLength(6);
    expect(new Set(SCREENING_PAGINE.map((p) => p.slug)).size).toBe(17);
    for (const p of SCREENING_PAGINE) {
      const r = ScreeningPaginaSchema.safeParse(p);
      expect(r.success, `${p.slug}: ${r.success ? "" : JSON.stringify(r.error.issues)}`).toBe(true);
    }
  });

  it("ogni programma ha il disegno dell'esame", () => {
    for (const p of SCREENING_PROGRAMMI) expect(p.esame, p.slug).toBeTruthy();
  });

  it("figure a pallini: la somma è sempre 100 o 1.000, con una fonte ammessa", () => {
    for (const n of NUMERI_TUTTI) {
      expect(NumeriSchema.safeParse(n).success, n.id).toBe(true);
      expect(n.gruppi.reduce((s, g) => s + g.n, 0), n.id).toBe(n.su);
      expect(ok(n.fonte.url), n.fonte.url).toBe(true);
    }
    for (const p of SCREENING_PAGINE) for (const n of p.numeri ?? []) expect(n.gruppi.reduce((s, g) => s + g.n, 0), `${p.slug}/${n.id}`).toBe(n.su);
  });

  it("nessuna frase diagnostica, rassicurante per forza o allarmante", () => {
    for (const p of SCREENING_PAGINE) {
      const t = testoScreening(p);
      expect(FORBIDDEN_PHRASES.filter((f) => t.toLowerCase().includes(f)), p.slug).toEqual([]);
      for (const { regola, re } of REGOLE) expect(re.test(t), `${p.slug}: ${regola} → ${t.match(re)?.[0]}`).toBe(false);
    }
  });

  it("le regole bloccano davvero rischio personale, rassicurazioni e allarmi", () => {
    const re = (s: string) => SCREENING_EXTRA_FORBIDDEN.some((r) => r.re.test(s));
    expect(re("Il tuo rischio è del 12%")).toBe(true);
    expect(re("Con un test negativo sei sana")).toBe(true);
    expect(re("Il richiamo significa che hai qualcosa")).toBe(true);
    expect(re("Il nodulo è un tumore")).toBe(true);
    expect(re("Alla tua età puoi saltare la mammografia")).toBe(true);
    expect(re("Positivo non vuol dire che c'è un tumore")).toBe(false);
    expect(re("Il richiamo non è una diagnosi")).toBe(false);
  });

  it("almeno 500 parole proprie per pagina", () => {
    for (const p of SCREENING_PAGINE) expect(contaParole(testoScreening(p)), p.slug).toBeGreaterThanOrEqual(500);
  });

  it("i collegamenti interni portano a pagine che esistono", () => {
    const malattie = new Set<string>(MALATTIA_SLUGS);
    const esiste = (href: string) => {
      const path = href.split(/[?#]/)[0];
      if (path === "/prevenzione/screening") return true;
      if (path.startsWith("/prevenzione/screening/")) return Boolean(getScreeningPagina(path.slice("/prevenzione/screening/".length)));
      if (path.startsWith("/prenditi-cura-di-te/stress/")) return Boolean(getStressPagina(path.slice("/prenditi-cura-di-te/stress/".length)));
      if (path.startsWith("/prenditi-cura-di-te/movimento/")) return Boolean(getMovimentoPagina(path.slice("/prenditi-cura-di-te/movimento/".length)));
      if (path.startsWith("/guide/")) return Boolean(getGuide(path.slice(7)));
      if (path.startsWith("/malattie/")) return malattie.has(path.slice(10));
      return ["/vicino-a-te", "/lettura-referti", "/famiglia/segui-un-genitore", "/prenditi-cura-di-te/movimento", "/prenditi-cura-di-te/stress"].includes(path);
    };
    for (const p of SCREENING_PAGINE) {
      for (const s of p.sezioni) for (const b of s.blocchi) if ("vai" in b) expect(esiste(b.vai.href), `${p.slug} → ${b.vai.href}`).toBe(true);
      for (const c of p.correlate) expect(getScreeningPagina(c), `${p.slug} → ${c}`).not.toBeNull();
      expect(p.correlate).not.toContain(p.slug);
    }
  });

  it("fonti solo da istituzioni ammesse", () => {
    for (const p of SCREENING_PAGINE) for (const f of p.fonti) expect(ok(f.url), `${p.slug}: ${f.url}`).toBe(true);
  });

  it("titoli entro 65 caratteri con il nome del sito, tutti diversi", () => {
    for (const p of SCREENING_PAGINE) expect((p.seoTitle + TITLE_SUFFIX).length, p.seoTitle).toBeLessThanOrEqual(TITLE_MAX);
    expect(new Set(SCREENING_PAGINE.map((p) => p.seoTitle.toLowerCase())).size).toBe(SCREENING_PAGINE.length);
  });

  it("restano bozze fuori da Google finché un medico non rivede il sito", () => {
    for (const p of SCREENING_PAGINE) {
      expect(p.revisione.stato).toBe("bozza");
      expect(malattiaIndexable(p, { ENABLE_INDEXING: "true" })).toBe(false);
    }
  });
});

const P = (x: Partial<ProfiloScreening>): ProfiloScreening => ({ ...PROFILO_VUOTO(), ...x });
const ids = (v: ReturnType<typeof cheCosaMiSpetta>) => v.map((x) => `${x.programma}:${x.stato}`);

describe("«Che cosa mi spetta» (12/12/2026)", () => {
  it("donna lombarda di 47 anni: mammografia ogni anno, test HPV, colon tra 3 anni, epatite C", () => {
    const v = cheCosaMiSpetta(P({ nascita: 1979, sesso: "donna" }), "2026-12");
    expect(ids(v)).toEqual(expect.arrayContaining(["mammografia:ora", "hpv:ora", "hcv:ora", "colon:piu-avanti"]));
    expect(v.find((x) => x.programma === "mammografia")?.ogni).toMatch(/ogni anno/);
  });

  it("stessa donna fuori dalla Lombardia: la mammografia è «da chiedere»", () => {
    const v = cheCosaMiSpetta(P({ nascita: 1979, sesso: "donna", regione: "altra" }), "2026-12");
    expect(ids(v)).toContain("mammografia:chiedi");
  });

  it("l'ultimo esame segnato sposta il prossimo invito; un richiamo esce dal calendario", () => {
    const v = cheCosaMiSpetta(P({ nascita: 1966, sesso: "donna", esami: [{ programma: "mammografia", data: "2025-10", esito: "regolare" }, { programma: "colon", data: "2023-03", esito: "regolare" }] }), "2026-12");
    const m = v.find((x) => x.programma === "mammografia");
    expect(m?.stato).toBe("in-regola");
    expect(m?.prossimo).toBe("2027-10");
    expect(v.find((x) => x.programma === "colon")?.stato).toBe("ora");
    const r = cheCosaMiSpetta(P({ nascita: 1966, sesso: "donna", esami: [{ programma: "mammografia", data: "2026-11", esito: "richiamo" }] }), "2026-12");
    expect(r[0].programma).toBe("mammografia");
    expect(r[0].stato).toBe("richiamo");
    expect(r[0].prossimo).toBeUndefined();
  });

  it("Pap test o HPV: in Lombardia la vaccinata entro i 15 anni comincia a 30", () => {
    expect(ids(cheCosaMiSpetta(P({ nascita: 1999, sesso: "donna" }), "2026-12"))).toContain("pap:ora");
    expect(ids(cheCosaMiSpetta(P({ nascita: 1999, sesso: "donna", vaccinoHpv15: "si" }), "2026-12"))).toContain("hpv:piu-avanti");
  });

  it("PSA: programma in Lombardia con l'intervallo dal valore, «da decidere» altrove", () => {
    const u = cheCosaMiSpetta(P({ nascita: 1970, sesso: "uomo", esami: [{ programma: "psa", data: "2025-06", esito: "psa-sotto-1" }] }), "2026-12");
    expect(u.find((x) => x.programma === "psa")?.prossimo).toBe("2030-06");
    const f = cheCosaMiSpetta(P({ nascita: 1970, sesso: "uomo", familiari: ["prostata"], esami: [{ programma: "psa", data: "2025-06", esito: "psa-sotto-1" }] }), "2026-12");
    expect(f.find((x) => x.programma === "psa")?.prossimo).toBe("2027-06");
    expect(ids(cheCosaMiSpetta(P({ nascita: 1970, sesso: "uomo", regione: "altra" }), "2026-12"))).toContain("psa:chiedi");
    expect(ids(cheCosaMiSpetta(P({ nascita: 1970, sesso: "donna" }), "2026-12")).some((x) => x.startsWith("psa"))).toBe(false);
  });

  it("polmone solo per i forti fumatori, epatite C solo per i nati 1969–1989", () => {
    expect(ids(cheCosaMiSpetta(P({ nascita: 1960, sesso: "uomo", fumoForte: true }), "2026-12"))).toContain("polmone:chiedi");
    expect(ids(cheCosaMiSpetta(P({ nascita: 1960, sesso: "uomo" }), "2026-12")).some((x) => x.startsWith("polmone") || x.startsWith("hcv"))).toBe(false);
  });

  it("senza anno di nascita o con un'età impossibile non dice niente", () => {
    expect(cheCosaMiSpetta(P({}), "2026-12")).toEqual([]);
    expect(cheCosaMiSpetta(P({ nascita: 2020 }), "2026-12")).toEqual([]);
  });

  it("promemoria discreto: il titolo non nomina l'esame", () => {
    const ics = buildScreeningIcs([{ nome: "Io", programma: "mammografia", prossimo: "2027-10" }, { nome: "Mamma", programma: "colon", prossimo: "2027-03" }, { nome: "Io", programma: "hcv" }], true, new Date("2026-12-12T10:00:00Z"));
    expect(ics.match(/BEGIN:VEVENT/g)?.length).toBe(2);
    expect(ics).toContain("DTSTART;VALUE=DATE:20271001");
    expect(ics).toContain("Controllo da prenotare (Mamma)");
    expect(ics).not.toMatch(/mammografia|sangue occulto|tumore/i);
    expect(buildScreeningIcs([{ nome: "Io", programma: "mammografia", prossimo: "2027-10" }], false)).toMatch(/Mammografia/);
  });
});

describe("ponte dai referti (12/12/2026, punto 17)", () => {
  it("un PSA nel referto porta anche alla pagina del programma, senza leggere l'esito", async () => {
    const { buildGuidaPersonale } = await import("@/domain/reporting/guida-personale");
    const it0 = { sourceObservationId: "1", nameExact: "PSA totale", originalValueExact: "0,8", originalUnitExact: "ng/mL", originalReferenceExact: "< 4", plainLanguageDefinition: "x", printedRangeNote: "", sourceCitation: { page: 1, line: 1, excerpt: "" }, interpretationType: "general-term-definition", limits: "" } as never;
    const g = buildGuidaPersonale({ items: [it0] });
    const righe = g.gruppi.find((x) => x.tema === "esami")!.righe;
    const r = righe.find((x) => x.href === "/prevenzione/screening/prostata-psa");
    expect(r).toBeTruthy();
    expect(r!.fuori).toBe(false);
  });
});
