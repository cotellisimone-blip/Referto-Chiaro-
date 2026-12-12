import { describe, expect, it } from "vitest";
import { AUTOVALUTAZIONI_STRESS, GESTI_STRESS, STRESS_PAGINE, STRESS_PROBLEMI, getStressPagina, testoAutovalutazioneStress, testoStress } from "@/content/stress";
import { STRESS_EXTRA_FORBIDDEN, STRESS_SOURCE_DOMAINS_EXTRA, StressAutovalutazioneSchema, StressPaginaSchema } from "@/content/stress/schema";
import { SONNO_SOURCE_DOMAINS_EXTRA } from "@/content/sonno/schema";
import { MALATTIE_EXTRA_FORBIDDEN, MALATTIE_SOURCE_DOMAINS, MALATTIA_SLUGS } from "@/content/malattie/schema";
import { getSonnoPagina } from "@/content/sonno";
import { FORBIDDEN_PHRASES } from "@/content/guides/schema";
import { contaParole } from "@/content/malattie";
import { TITLE_MAX, TITLE_SUFFIX, malattiaIndexable } from "@/lib/seo";
import { calcolaEsito, rigaPerIlMedico } from "@/domain/sonno/autovalutazione";

const DOMINI = [...MALATTIE_SOURCE_DOMAINS, ...SONNO_SOURCE_DOMAINS_EXTRA, ...STRESS_SOURCE_DOMAINS_EXTRA];
const ok = (url: string) => {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return DOMINI.some((d) => host === d || host.endsWith(`.${d}`));
};
const REGOLE = [...MALATTIE_EXTRA_FORBIDDEN, ...STRESS_EXTRA_FORBIDDEN];

describe("sezione stress: le pagine (11/12/2026)", () => {
  it("undici pagine e due autovalutazioni, rispettano gli schemi", () => {
    expect(STRESS_PAGINE).toHaveLength(11);
    expect(STRESS_PROBLEMI).toHaveLength(6);
    for (const p of STRESS_PAGINE) {
      const r = StressPaginaSchema.safeParse(p);
      expect(r.success, `${p.slug}: ${r.success ? "" : JSON.stringify(r.error.issues)}`).toBe(true);
    }
    expect(AUTOVALUTAZIONI_STRESS).toHaveLength(2);
    for (const a of AUTOVALUTAZIONI_STRESS) {
      const r = StressAutovalutazioneSchema.safeParse(a);
      expect(r.success, `${a.slug}: ${r.success ? "" : JSON.stringify(r.error.issues)}`).toBe(true);
    }
    expect(GESTI_STRESS).toHaveLength(14);
  });

  it("nessuna frase diagnostica o prescrittiva, nessun integratore o farmaco consigliato", () => {
    const testi = [...STRESS_PAGINE.map((p) => [p.slug, testoStress(p)]), ...AUTOVALUTAZIONI_STRESS.map((a) => [a.slug, testoAutovalutazioneStress(a)]), ["gesti", GESTI_STRESS.map((g) => `${g.t} ${g.perche}`).join("\n")]];
    for (const [slug, t] of testi) {
      expect(FORBIDDEN_PHRASES.filter((f) => t.toLowerCase().includes(f)), slug).toEqual([]);
      for (const { regola, re } of REGOLE) expect(re.test(t), `${slug}: ${regola} → ${t.match(re)?.[0]}`).toBe(false);
    }
  });

  it("le regole bloccano davvero diagnosi e integratori consigliati", () => {
    const re = (s: string) => STRESS_EXTRA_FORBIDDEN.some((r) => r.re.test(s));
    expect(re("Dal test risulta che hai l'ansia")).toBe(true);
    expect(re("Prendi l'ashwagandha la sera")).toBe(true);
    expect(re("Addio allo stress in 7 giorni")).toBe(true);
    expect(re("Gli studi sull'ashwagandha sono pochi")).toBe(false);
  });

  it("almeno 500 parole proprie per pagina", () => {
    for (const p of STRESS_PAGINE) expect(contaParole(testoStress(p)), p.slug).toBeGreaterThanOrEqual(500);
  });

  it("i collegamenti interni portano a pagine che esistono", () => {
    const malattie = new Set<string>(MALATTIA_SLUGS);
    const esiste = (href: string) => {
      const path = href.split(/[?#]/)[0];
      if (path === "/prenditi-cura-di-te/stress") return true;
      if (path.startsWith("/prenditi-cura-di-te/stress/")) {
        const s = path.slice("/prenditi-cura-di-te/stress/".length);
        return Boolean(getStressPagina(s)) || AUTOVALUTAZIONI_STRESS.some((a) => a.slug === s);
      }
      if (path.startsWith("/prenditi-cura-di-te/sonno/")) return Boolean(getSonnoPagina(path.slice("/prenditi-cura-di-te/sonno/".length)));
      if (path.startsWith("/malattie/")) return malattie.has(path.slice(10));
      return ["/lettura-referti", "/integratori", "/famiglia", "/area-personale/diari/stress", "/diari/stress", "/strumenti/domande-per-il-medico", "/prevenzione/intestino-e-microbiota", "/prenditi-cura-di-te/movimento", "/prevenzione/screening/mi-hanno-richiamato"].includes(path);
    };
    for (const p of STRESS_PAGINE) {
      for (const s of p.sezioni) for (const b of s.blocchi) if ("vai" in b) expect(esiste(b.vai.href), `${p.slug} → ${b.vai.href}`).toBe(true);
      for (const c of p.correlate) expect(getStressPagina(c), `${p.slug} → ${c}`).not.toBeNull();
      expect(p.correlate).not.toContain(p.slug);
    }
    for (const a of AUTOVALUTAZIONI_STRESS) for (const x of a.poi) expect(esiste(x.href), `${a.slug} → ${x.href}`).toBe(true);
    for (const g of GESTI_STRESS) if (g.href) expect(esiste(g.href), g.href).toBe(true);
  });

  it("fonti solo da istituzioni, società scientifiche e riviste", () => {
    for (const p of [...STRESS_PAGINE, ...AUTOVALUTAZIONI_STRESS]) for (const f of p.fonti) expect(ok(f.url), `${p.slug}: ${f.url}`).toBe(true);
  });

  it("titoli entro 65 caratteri con il nome del sito, tutti diversi", () => {
    const tutti = [...STRESS_PAGINE, ...AUTOVALUTAZIONI_STRESS];
    for (const p of tutti) expect((p.seoTitle + TITLE_SUFFIX).length, p.seoTitle).toBeLessThanOrEqual(TITLE_MAX);
    expect(new Set(tutti.map((p) => p.seoTitle.toLowerCase())).size).toBe(tutti.length);
  });

  it("restano bozze fuori da Google finché uno psicologo o uno psichiatra non le firma", () => {
    for (const p of [...STRESS_PAGINE, ...AUTOVALUTAZIONI_STRESS]) {
      expect(p.revisione.stato).toBe("bozza");
      expect(malattiaIndexable(p, { ENABLE_INDEXING: "true" })).toBe(false);
    }
  });

  it("ogni pagina dice quando chiamare il 112, tranne le spiegazioni senza rischi immediati", () => {
    for (const p of STRESS_PAGINE.filter((x) => x.tipo !== "spiegazione" || x.slug === "quando-chiedere-aiuto")) expect(p.quandoChiamare?.subito.join(" "), p.slug).toMatch(/112|petto|mal di testa più forte/);
  });

  it("autovalutazioni: domande nostre, fasce senza buchi, i pensieri di farsi del male mostrano subito l'aiuto", () => {
    for (const a of AUTOVALUTAZIONI_STRESS) {
      expect(a.ispirazione.nota.toLowerCase()).toMatch(/nostre/);
      expect(a.ispirazione.nota.toLowerCase()).toMatch(/non (sono state )?validat/);
      expect(a.fonti.some((f) => f.url.includes("pubmed.ncbi.nlm.nih.gov"))).toBe(true);
      const max = a.domande.filter((d) => d.contaNelPunteggio !== false).reduce((s, d) => s + Math.max(...d.opzioni.map((o) => o.v)), 0);
      for (let n = 0; n <= max; n++) expect(a.fasce.filter((f) => n >= f.min && n <= f.max), `${a.slug} punteggio ${n}`).toHaveLength(1);
      const zero = Object.fromEntries(a.domande.map((d) => [d.id, 0])) as Record<string, number>;
      expect(calcolaEsito(a as never, zero).avvisi).toHaveLength(0);
      const e = calcolaEsito(a as never, { ...zero, pensieri: 1 });
      expect(e.punti).toBe(0);
      expect(e.avvisi[0]?.tono).toBe("attenzione");
      expect(e.avvisi[0]?.testo).toContain("112");
    }
    const a = AUTOVALUTAZIONI_STRESS[0];
    const r = { tensione: 2, troppo: 2, staccare: 2, sonno: 1, corpo: 2, irritabile: 1, piacere: 0, pensieri: 0 };
    const e = calcolaEsito(a as never, r);
    expect(e.punti).toBe(10);
    expect(e.fascia.titolo).toBe("Uno stress che si fa sentire");
    expect(rigaPerIlMedico({ slug: a.slug, porta: a.porta, fascia: e.fascia.titolo, punti: 10, massimo: e.massimo, data: "2026-12-11", avvisi: [] })).toBe(
      "Quanto pesa lo stress (11/12/2026): uno stress che si fa sentire, 10 su 21 con le domande di Cura Privata",
    );
  });
});

describe("promemoria della pausa (11/12/2026)", () => {
  it("un evento ripetuto per ogni orario valido, senza dati personali", async () => {
    const { buildPausaIcs } = await import("@/domain/stress/promemoria");
    const ics = buildPausaIcs(["10:30", "16:00", "25:00"], 14, "2026-12-11", new Date("2026-12-11T10:00:00Z"));
    expect(ics.match(/BEGIN:VEVENT/g)?.length).toBe(2);
    expect(ics).toContain("DTSTART:20261211T103000");
    expect(ics).toContain("COUNT=14");
    expect(ics).toContain("SUMMARY:Pausa di due minuti");
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
  });
});
