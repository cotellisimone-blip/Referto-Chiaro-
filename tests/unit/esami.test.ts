import { describe, expect, it } from "vitest";
import { ESAMI_PAGINE, ESAMI_PROBLEMI, ESAMI_SPIEGAZIONI, SCHEDE_ESAMI, getEsamiPagina, testoEsami } from "@/content/esami";
import { ESAMI_EXTRA_FORBIDDEN, ESAMI_SOURCE_DOMAINS_EXTRA, EsamiPaginaSchema, SchedaEsameSchema } from "@/content/esami/schema";
import { SONNO_SOURCE_DOMAINS_EXTRA } from "@/content/sonno/schema";
import { GENITORE_SOURCE_DOMAINS_EXTRA } from "@/content/genitore/schema";
import { MALATTIE_EXTRA_FORBIDDEN, MALATTIE_SOURCE_DOMAINS } from "@/content/malattie/schema";
import { getGenitorePagina } from "@/content/genitore";
import { FORBIDDEN_PHRASES } from "@/content/guides/schema";
import { contaParole } from "@/content/malattie";
import { TITLE_MAX, TITLE_SUFFIX, malattiaIndexable } from "@/lib/seo";
import { PROFILO_VUOTO, buildEsamiIcs, buildPrelievoIcs, mesiDa, notePiano, pianoEsami, preparazione, quandoTesto } from "@/domain/esami/strumenti";

/** Sezione «Esami di base» (14/12/2026, sesta «sezione più debole», 20 punti). */

const DOMINI = [...MALATTIE_SOURCE_DOMAINS, ...SONNO_SOURCE_DOMAINS_EXTRA, ...GENITORE_SOURCE_DOMAINS_EXTRA, ...ESAMI_SOURCE_DOMAINS_EXTRA];
const ok = (url: string) => {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return DOMINI.some((d) => host === d || host.endsWith(`.${d}`));
};
const REGOLE = [...MALATTIE_EXTRA_FORBIDDEN, ...ESAMI_EXTRA_FORBIDDEN];
const OGGI = new Date("2026-12-14T10:00:00");

describe("sezione Esami di base: le pagine", () => {
  it("undici pagine, cinque porte e sei per capire, rispettano lo schema", () => {
    expect(ESAMI_PROBLEMI).toHaveLength(5);
    expect(ESAMI_SPIEGAZIONI).toHaveLength(6);
    expect(new Set(ESAMI_PAGINE.map((p) => p.slug)).size).toBe(11);
    for (const p of ESAMI_PAGINE) {
      const r = EsamiPaginaSchema.safeParse(p);
      expect(r.success, `${p.slug}: ${r.success ? "" : JSON.stringify(r.error.issues)}`).toBe(true);
    }
  });

  it("le schede degli esami: tutte con la stessa forma, prezzo indicativo, guida esistente", () => {
    expect(SCHEDE_ESAMI.length).toBe(11);
    for (const s of SCHEDE_ESAMI) {
      const r = SchedaEsameSchema.safeParse(s);
      expect(r.success, `${s.id}: ${r.success ? "" : JSON.stringify(r.error.issues)}`).toBe(true);
    }
  });

  it("strumenti e disegni dopo una sezione che esiste", () => {
    for (const p of ESAMI_PAGINE) {
      if (p.strumento?.dopo) expect(p.sezioni.map((s) => s.id), p.slug).toContain(p.strumento.dopo);
      if (p.disegno) expect(p.sezioni.map((s) => s.id), p.slug).toContain(p.disegno.dopo);
    }
    expect(getEsamiPagina("il-giorno-del-prelievo")!.strumento?.id).toBe("prelievo");
  });

  it("niente «devi», valori normali, esami imposti, farmaci da cambiare, prezzi certi", () => {
    const testi = [...ESAMI_PAGINE.map((p) => [p.slug, testoEsami(p)] as const), ...SCHEDE_ESAMI.map((s) => [s.id, JSON.stringify(s)] as const)];
    for (const [slug, t] of testi) {
      expect(FORBIDDEN_PHRASES.filter((f) => t.toLowerCase().includes(f)), slug).toEqual([]);
      for (const { regola, re } of REGOLE) expect(re.test(t), `${slug}: ${regola} → ${t.match(re)?.[0]}`).toBe(false);
    }
  });

  it("le regole bloccano davvero", () => {
    const re = (s: string) => ESAMI_EXTRA_FORBIDDEN.some((r) => r.re.test(s));
    expect(re("Il tuo colesterolo è nella norma")).toBe(true);
    expect(re("Fai subito questi esami")).toBe(true);
    expect(re("Salta la pastiglia la mattina")).toBe(true);
    expect(re("L'emocromo costa esattamente 5 euro")).toBe(true);
    expect(re("Quali esami fare lo decide il medico")).toBe(false);
  });

  it("almeno 500 parole proprie per pagina", () => {
    for (const p of ESAMI_PAGINE) expect(contaParole(testoEsami(p)), p.slug).toBeGreaterThanOrEqual(500);
  });

  it("i collegamenti interni portano a pagine che esistono", () => {
    const esiste = (href: string) => {
      const path = href.split(/[?#]/)[0];
      if (path.startsWith("/prevenzione/esami-di-base/")) return Boolean(getEsamiPagina(path.slice("/prevenzione/esami-di-base/".length)));
      if (path.startsWith("/famiglia/segui-un-genitore/")) return Boolean(getGenitorePagina(path.slice("/famiglia/segui-un-genitore/".length)));
      return ["/vicino-a-te", "/prevenzione/esami-di-base", "/prevenzione/calendario", "/lettura-referti", "/prenditi-cura-di-te/movimento", "/prenditi-cura-di-te/sonno", "/prenditi-cura-di-te/stress", "/prevenzione/alimentazione", "/prevenzione/screening/numeri-onesti", "/area-personale/nel-tempo"].includes(path);
    };
    for (const p of ESAMI_PAGINE) {
      for (const s of p.sezioni) for (const b of s.blocchi) if ("vai" in b) expect(esiste(b.vai.href), `${p.slug} → ${b.vai.href}`).toBe(true);
      for (const c of p.correlate) expect(getEsamiPagina(c), `${p.slug} → ${c}`).not.toBeNull();
      expect(p.correlate).not.toContain(p.slug);
    }
  });

  it("fonti solo da enti ammessi", () => {
    for (const p of ESAMI_PAGINE) for (const f of p.fonti) expect(ok(f.url), `${p.slug}: ${f.url}`).toBe(true);
  });

  it("titoli entro 65 caratteri con il nome del sito, tutti diversi", () => {
    for (const p of ESAMI_PAGINE) expect((p.seoTitle + TITLE_SUFFIX).length, p.seoTitle).toBeLessThanOrEqual(TITLE_MAX);
    expect(new Set(ESAMI_PAGINE.map((p) => p.seoTitle.toLowerCase())).size).toBe(ESAMI_PAGINE.length);
  });

  it("restano bozze fuori da Google finché un medico non rivede il sito", () => {
    for (const p of ESAMI_PAGINE) {
      expect(p.revisione.stato).toBe("bozza");
      expect(malattiaIndexable(p, { ENABLE_INDEXING: "true" })).toBe(false);
    }
  });

  it("i numeri dei falsi allarmi tornano: 1 − 0,95ⁿ", () => {
    const t = testoEsami(getEsamiPagina("troppi-esami-falsi-allarmi")!);
    for (const [n, v] of [[5, 23], [10, 40], [20, 64], [40, 87]]) {
      expect(Math.round((1 - 0.95 ** n) * 100)).toBe(v);
      expect(t).toContain(`circa ${v} su 100`);
    }
  });
});

describe("gli strumenti degli esami", () => {
  const p = (x: Partial<ReturnType<typeof PROFILO_VUOTO>>) => ({ ...PROFILO_VUOTO(), ...x });
  const ids = (x: ReturnType<typeof pianoEsami>) => x.map((v) => `${v.gruppo}:${v.id}`);

  it("niente elenco senza anno valido o sotto i 18 anni, con una nota per i ragazzi", () => {
    expect(pianoEsami(p({ anno: "" }), OGGI)).toEqual([]);
    expect(pianoEsami(p({ anno: "2015" }), OGGI)).toEqual([]);
    expect(notePiano(p({ anno: "2015" }), OGGI).join(" ")).toMatch(/pediatra/);
  });

  it("un adulto di 30 anni senza risposte: i sei di base e la vitamina D tra i «non per tutti»", () => {
    const v = ids(pianoEsami(p({ anno: "1996", sesso: "donna" }), OGGI));
    expect(v.filter((x) => x.startsWith("solito:"))).toHaveLength(6);
    expect(v).not.toContain("per-te:glicata");
    expect(v).toContain("non-per-tutti:vitamina-d");
    expect(v.some((x) => x.endsWith(":psa"))).toBe(false);
  });

  it("le risposte aggiungono gli esami di cui parlare, con il perché", () => {
    const v = ids(pianoEsami(p({ anno: "1990", famiglia: true, stanco: true, farmaci: true }), OGGI));
    expect(v).toEqual(expect.arrayContaining(["per-te:glicata", "per-te:tsh", "per-te:ferritina", "per-te:controllo-farmaci"]));
  });

  it("uomo di 55 anni: rischio cardiovascolare e PSA da discutere; a 75 il PSA esce dai 50–69", () => {
    expect(ids(pianoEsami(p({ anno: "1971", sesso: "uomo" }), OGGI))).toEqual(expect.arrayContaining(["per-te:rischio-cv", "per-te:psa", "per-te:glicata"]));
    const vecchio = ids(pianoEsami(p({ anno: "1951", sesso: "uomo" }), OGGI));
    expect(vecchio).toContain("non-per-tutti:psa");
    expect(vecchio).not.toContain("per-te:rischio-cv");
    expect(notePiano(p({ anno: "1951" }), OGGI).join(" ")).toMatch(/più anni/);
  });

  it("nessuna voce del piano dice «fai» o «devi»", () => {
    const tutto = pianoEsami(p({ anno: "1966", sesso: "uomo", famiglia: true, peso: true, pressione: true, stanco: true, farmaci: true, ultimo: "mai" }), OGGI);
    for (const v of tutto) expect(/\b(fai|devi|dovresti)\b/i.test(v.perche), v.id).toBe(false);
  });

  it("storico: mesi passati e testo", () => {
    expect(mesiDa("2025-10", OGGI)).toBe(14);
    expect(mesiDa("2027-01", OGGI)).toBeNull();
    expect(mesiDa("boh", OGGI)).toBeNull();
    expect(quandoTesto(0)).toBe("questo mese");
    expect(quandoTesto(14)).toBe("14 mesi fa");
    expect(quandoTesto(30)).toBe("2 anni fa");
  });

  it("prima del prelievo: digiuno solo quando serve, la tiroide e le urine quando ci sono", () => {
    const glic = preparazione(["glicemia", "emocromo"]).map((x) => x.id);
    expect(glic[0]).toBe("digiuno");
    expect(preparazione(["emocromo"]).map((x) => x.id)[0]).toBe("niente-digiuno");
    expect(preparazione(["tsh"]).map((x) => x.id)).toEqual(expect.arrayContaining(["tiroide", "biotina", "medicine"]));
    expect(preparazione(["urine"]).map((x) => x.id)).toContain("urine");
    expect(preparazione([])).toEqual([]);
  });

  it("promemoria discreti: niente nome dell'esame nel calendario", () => {
    const a = buildEsamiIcs("2027-03", OGGI);
    expect(a).toContain("DTSTART;VALUE=DATE:20270301");
    expect(a).toContain("SUMMARY:Promemoria: sentire il medico");
    const b = buildPrelievoIcs("2026-12-20", OGGI);
    expect(b).toContain("DTSTART:20261219T200000");
    expect(b).not.toMatch(/SUMMARY:.*(glicemia|colesterolo|PSA)/i);
    expect(buildPrelievoIcs("boh")).toBe("");
  });
});
