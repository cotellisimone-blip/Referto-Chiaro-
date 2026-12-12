import { describe, expect, it } from "vitest";
import { GENITORE_PAGINE, GENITORE_PROBLEMI, GENITORE_SPIEGAZIONI, getGenitorePagina, testoGenitore } from "@/content/genitore";
import { GENITORE_EXTRA_FORBIDDEN, GENITORE_SOURCE_DOMAINS_EXTRA, GenitorePaginaSchema } from "@/content/genitore/schema";
import { SONNO_SOURCE_DOMAINS_EXTRA } from "@/content/sonno/schema";
import { MALATTIE_EXTRA_FORBIDDEN, MALATTIE_SOURCE_DOMAINS } from "@/content/malattie/schema";
import { getMovimentoAutovalutazione, getMovimentoPagina } from "@/content/movimento";
import { getStressPagina } from "@/content/stress";
import { FORBIDDEN_PHRASES } from "@/content/guides/schema";
import { contaParole } from "@/content/malattie";
import { TITLE_MAX, TITLE_SUFFIX, malattiaIndexable } from "@/lib/seo";
import {
  CASA_STANZE,
  CASA_VOCI,
  DIMISSIONE_VOCI,
  STANCHEZZA_DOMANDE,
  avanzamento,
  buildGenitoreIcs,
  bustaMancanze,
  BUSTA_VUOTA,
  fasciaStanchezza,
  giorniA,
  medicinaValida,
  ordina,
  perMomento,
  quandoTesto,
  type Appuntamento,
} from "@/domain/genitore/strumenti";
import { buildGuidaPersonale } from "@/domain/reporting/guida-personale";

const DOMINI = [...MALATTIE_SOURCE_DOMAINS, ...SONNO_SOURCE_DOMAINS_EXTRA, ...GENITORE_SOURCE_DOMAINS_EXTRA];
const ok = (url: string) => {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return DOMINI.some((d) => host === d || host.endsWith(`.${d}`));
};
const REGOLE = [...MALATTIE_EXTRA_FORBIDDEN, ...GENITORE_EXTRA_FORBIDDEN];

describe("sezione Segui un genitore: le pagine (12/12/2026)", () => {
  it("dodici pagine, sette porte e cinque per capire, rispettano lo schema", () => {
    expect(GENITORE_PROBLEMI).toHaveLength(7);
    expect(GENITORE_SPIEGAZIONI).toHaveLength(5);
    expect(new Set(GENITORE_PAGINE.map((p) => p.slug)).size).toBe(12);
    for (const p of GENITORE_PAGINE) {
      const r = GenitorePaginaSchema.safeParse(p);
      expect(r.success, `${p.slug}: ${r.success ? "" : JSON.stringify(r.error.issues)}`).toBe(true);
    }
  });

  it("ogni strumento sta in una pagina, dopo una sezione che esiste", () => {
    const strumenti = GENITORE_PAGINE.filter((p) => p.strumento).map((p) => p.strumento!.id);
    expect(new Set(strumenti)).toEqual(new Set(["medicine", "busta", "dimissione", "calendario", "casa", "stanchezza"]));
    for (const p of GENITORE_PAGINE) {
      if (p.strumento?.dopo) expect(p.sezioni.map((s) => s.id), p.slug).toContain(p.strumento.dopo);
      if (p.disegno) expect(p.sezioni.map((s) => s.id), p.slug).toContain(p.disegno.dopo);
    }
  });

  it("nessuna diagnosi sul genitore, nessun farmaco da cambiare, nessun diritto promesso", () => {
    for (const p of GENITORE_PAGINE) {
      const t = testoGenitore(p);
      expect(FORBIDDEN_PHRASES.filter((f) => t.toLowerCase().includes(f)), p.slug).toEqual([]);
      for (const { regola, re } of REGOLE) expect(re.test(t), `${p.slug}: ${regola} → ${t.match(re)?.[0]}`).toBe(false);
    }
  });

  it("le regole bloccano davvero diagnosi, farmaci fai da te e promesse", () => {
    const re = (s: string) => GENITORE_EXTRA_FORBIDDEN.some((r) => r.re.test(s));
    expect(re("Probabilmente ha la demenza")).toBe(true);
    expect(re("Se sono troppe, togli quella della sera")).toBe(true);
    expect(re("L'accompagnamento ti spetta di sicuro")).toBe(true);
    expect(re("Il contributo della legge va chiesto all'INPS")).toBe(false);
    expect(re("400 euro al mese ti spetta")).toBe(true);
    expect(re("Solo il medico può decidere di cambiare una medicina")).toBe(false);
  });

  it("almeno 500 parole proprie per pagina", () => {
    for (const p of GENITORE_PAGINE) expect(contaParole(testoGenitore(p)), p.slug).toBeGreaterThanOrEqual(500);
  });

  it("i collegamenti interni portano a pagine che esistono", () => {
    const esiste = (href: string) => {
      const path = href.split(/[?#]/)[0];
      if (path.startsWith("/famiglia/segui-un-genitore/")) return Boolean(getGenitorePagina(path.slice("/famiglia/segui-un-genitore/".length)));
      if (path.startsWith("/prenditi-cura-di-te/movimento/")) { const x = path.slice("/prenditi-cura-di-te/movimento/".length); return Boolean(getMovimentoPagina(x) ?? getMovimentoAutovalutazione(x)); }
      if (path.startsWith("/prenditi-cura-di-te/stress/")) return Boolean(getStressPagina(path.slice("/prenditi-cura-di-te/stress/".length)));
      return ["/vicino-a-te", "/strumenti/preparati-alla-visita", "/prenditi-cura-di-te/stress", "/prenditi-cura-di-te/sonno", "/famiglia/segui-un-genitore"].includes(path);
    };
    for (const p of GENITORE_PAGINE) {
      for (const s of p.sezioni) for (const b of s.blocchi) if ("vai" in b) expect(esiste(b.vai.href), `${p.slug} → ${b.vai.href}`).toBe(true);
      for (const c of p.correlate) expect(getGenitorePagina(c), `${p.slug} → ${c}`).not.toBeNull();
      expect(p.correlate).not.toContain(p.slug);
    }
  });

  it("fonti solo da enti ammessi", () => {
    for (const p of GENITORE_PAGINE) for (const f of p.fonti) expect(ok(f.url), `${p.slug}: ${f.url}`).toBe(true);
  });

  it("titoli entro 65 caratteri con il nome del sito, tutti diversi", () => {
    for (const p of GENITORE_PAGINE) expect((p.seoTitle + TITLE_SUFFIX).length, p.seoTitle).toBeLessThanOrEqual(TITLE_MAX);
    expect(new Set(GENITORE_PAGINE.map((p) => p.seoTitle.toLowerCase())).size).toBe(GENITORE_PAGINE.length);
  });

  it("restano bozze fuori da Google finché un medico non rivede il sito", () => {
    for (const p of GENITORE_PAGINE) {
      expect(p.revisione.stato).toBe("bozza");
      expect(malattiaIndexable(p, { ENABLE_INDEXING: "true" })).toBe(false);
    }
  });

  it("la legge sul caregiver è datata e non promette il contributo", () => {
    const t = testoGenitore(getGenitorePagina("la-legge-sul-caregiver")!);
    expect(t).toMatch(/22 e 23 dicembre 2026/);
    expect(t).toMatch(/12 dicembre 2026/);
    expect(t).not.toMatch(/\b(spetta a tutti|lo ricevi|arriva da gennaio)\b/i);
  });
});

describe("gli strumenti (12/12/2026)", () => {
  it("foglio delle medicine: valida, scrive il quando, raggruppa per il portapillole", () => {
    expect(medicinaValida({ nome: "A", momenti: ["mattina"], quando: "" })).toBe(false);
    expect(medicinaValida({ nome: "Ramipril", momenti: [], quando: "" })).toBe(false);
    expect(medicinaValida({ nome: "Ramipril", momenti: [], quando: "al bisogno" })).toBe(true);
    expect(quandoTesto({ momenti: ["sera", "mattina"], quando: "" })).toBe("mattina, sera");
    expect(quandoTesto({ momenti: [], quando: "" })).toMatch(/medico/);
    const g = perMomento([
      { id: "1", nome: "A", aCheServe: "", momenti: ["mattina", "sera"], quando: "", chi: "" },
      { id: "2", nome: "B", aCheServe: "", momenti: ["sera"], quando: "", chi: "" },
    ]);
    expect(g.map((x) => `${x.momento}:${x.nomi.join("+")}`)).toEqual(["mattina:A", "sera:A+B"]);
  });

  it("busta: dice che cosa manca di importante", () => {
    const b = BUSTA_VUOTA();
    expect(bustaMancanze(b, 0)).toHaveLength(5);
    const piena = { ...b, nome: "Rita Rossi", medico: "Dott. Bianchi", allergie: "nessuna nota", contatti: [{ nome: "Laura", tel: "333 123 4567" }] };
    expect(bustaMancanze(piena, 2)).toEqual([]);
  });

  it("liste: avanzamento senza doppioni né voci sconosciute; la casa ha i numeri del disegno", () => {
    expect(avanzamento(DIMISSIONE_VOCI, ["lettera-letta", "lettera-letta", "boh"])).toEqual({ fatte: 1, tot: DIMISSIONE_VOCI.length });
    expect(CASA_STANZE.filter((s) => s.n).map((s) => s.n)).toEqual([1, 2, 3, 4]);
    for (const s of CASA_STANZE) expect(CASA_VOCI.some((v) => v.gruppo === s.id), s.id).toBe(true);
  });

  it("calendario: ordina, separa i passati, conta i giorni", () => {
    const a = (id: string, data: string, ora = ""): Appuntamento => ({ id, data, ora, tipo: "visita", cosa: "Cardiologo", chi: "" });
    const { prossimi, passati } = ordina([a("c", "2026-12-20"), a("a", "2026-12-14", "09:30"), a("b", "2026-12-10"), a("x", "2026-11-01"), a("y", "non valida")], "2026-12-12");
    expect(prossimi.map((x) => x.id)).toEqual(["a", "c"]);
    expect(passati.map((x) => x.id)).toEqual(["b"]);
    expect(giorniA("2026-12-14", "2026-12-12")).toBe(2);
  });

  it("calendario: il file è discreto per difetto, con l'avviso una settimana prima per le ricette", () => {
    const app: Appuntamento[] = [
      { id: "1", data: "2026-12-20", ora: "09:30", tipo: "visita", cosa: "Visita cardiologica", chi: "" },
      { id: "2", data: "2027-01-15", ora: "", tipo: "ricetta", cosa: "Ricetta della pressione", chi: "" },
    ];
    const ics = buildGenitoreIcs(app, "Mamma", true, new Date("2026-12-12T10:00:00Z"));
    expect(ics).toContain("SUMMARY:Appuntamento (Mamma)");
    expect(ics).not.toMatch(/cardiolog|pressione/i);
    expect(ics).toContain("DTSTART:20261220T093000");
    expect(ics).toContain("DTSTART;VALUE=DATE:20270115");
    expect(ics).toContain("TRIGGER:-P7D");
    expect(buildGenitoreIcs(app, "Mamma", false)).toContain("Visita cardiologica");
  });

  it("come stai tu: servono tutte le risposte, tre fasce, nessuna diagnosi", () => {
    expect(STANCHEZZA_DOMANDE).toHaveLength(7);
    expect(fasciaStanchezza([0, 0, 0])).toBeNull();
    expect(fasciaStanchezza([0, 1, 0, 1, 0, 1, 0])?.fascia).toBe("leggera");
    expect(fasciaStanchezza([2, 2, 1, 1, 1, 1, 1])?.fascia).toBe("media");
    expect(fasciaStanchezza([3, 3, 2, 2, 2, 2, 2])?.fascia).toBe("pesante");
    expect(fasciaStanchezza([0, 0, 0, 0, 0, 0, null])).toBeNull();
  });
});

describe("ponte dai referti (punto 17)", () => {
  const voce = (nameExact: string, v: string, r: string) => ({
    sourceObservationId: nameExact,
    nameExact,
    originalValueExact: v,
    originalUnitExact: "mg/dL",
    originalReferenceExact: r,
    plainLanguageDefinition: "x",
    printedRangeNote: "",
    sourceCitation: { page: 1, line: 1, excerpt: "" },
    interpretationType: "general-term-definition" as const,
    limits: "",
  });
  it("nella scheda di un genitore la guida aggiunge medicine, busta e calendario; per sé no", () => {
    const items = [voce("Glicemia", "92", "70 - 99")];
    const per = (g: ReturnType<typeof buildGuidaPersonale>) => g.gruppi.flatMap((x) => x.righe.map((r) => r.href)).filter((h) => h.startsWith("/famiglia/segui-un-genitore"));
    expect(per(buildGuidaPersonale({ items }))).toEqual([]);
    expect(per(buildGuidaPersonale({ items }, { perGenitore: true }))).toHaveLength(3);
  });
});
