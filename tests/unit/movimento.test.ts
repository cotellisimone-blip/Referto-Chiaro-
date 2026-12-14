import { describe, expect, it } from "vitest";
import { AUTOVALUTAZIONI_MOVIMENTO, FASCIA_LIVELLO, LIVELLI, MOVIMENTO_CONDIZIONI, MOVIMENTO_PAGINE, MOVIMENTO_PROBLEMI, getMovimentoPagina, testoAutovalutazioneMovimento, testoMovimento } from "@/content/movimento";
import { MOVIMENTO_EXTRA_FORBIDDEN, MOVIMENTO_SOURCE_DOMAINS_EXTRA, MovimentoAutovalutazioneSchema, MovimentoPaginaSchema } from "@/content/movimento/schema";
import { SONNO_SOURCE_DOMAINS_EXTRA } from "@/content/sonno/schema";
import { MALATTIE_EXTRA_FORBIDDEN, MALATTIE_SOURCE_DOMAINS, MALATTIA_SLUGS } from "@/content/malattie/schema";
import { getSonnoPagina } from "@/content/sonno";
import { getStressPagina } from "@/content/stress";
import { FORBIDDEN_PHRASES } from "@/content/guides/schema";
import { contaParole } from "@/content/malattie";
import { TITLE_MAX, TITLE_SUFFIX, malattiaIndexable } from "@/lib/seo";
import { calcolaEsito } from "@/domain/sonno/autovalutazione";
import { ATTIVITA, minutiEquivalenti } from "@/domain/movimento/attivita";

const DOMINI = [...MALATTIE_SOURCE_DOMAINS, ...SONNO_SOURCE_DOMAINS_EXTRA, ...MOVIMENTO_SOURCE_DOMAINS_EXTRA];
const ok = (url: string) => {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return DOMINI.some((d) => host === d || host.endsWith(`.${d}`));
};
const REGOLE = [...MALATTIE_EXTRA_FORBIDDEN, ...MOVIMENTO_EXTRA_FORBIDDEN];

describe("sezione movimento: le pagine (12/12/2026)", () => {
  it("venti pagine e due autovalutazioni, rispettano gli schemi", () => {
    expect(MOVIMENTO_PAGINE).toHaveLength(20);
    expect(MOVIMENTO_PROBLEMI).toHaveLength(6);
    expect(MOVIMENTO_CONDIZIONI).toHaveLength(7);
    for (const p of MOVIMENTO_PAGINE) {
      const r = MovimentoPaginaSchema.safeParse(p);
      expect(r.success, `${p.slug}: ${r.success ? "" : JSON.stringify(r.error.issues)}`).toBe(true);
    }
    expect(AUTOVALUTAZIONI_MOVIMENTO).toHaveLength(2);
    for (const a of AUTOVALUTAZIONI_MOVIMENTO) {
      const r = MovimentoAutovalutazioneSchema.safeParse(a);
      expect(r.success, `${a.slug}: ${r.success ? "" : JSON.stringify(r.error.issues)}`).toBe(true);
    }
  });

  it("percorso: tre livelli da otto settimane, tre sedute ciascuna", () => {
    expect(LIVELLI.map((l) => l.id)).toEqual(["partire", "crescere", "consolidare"]);
    for (const l of LIVELLI) {
      expect(l.settimane).toHaveLength(8);
      for (const s of l.settimane) expect(s.sedute).toHaveLength(3);
    }
  });

  it("nessuna frase diagnostica, prescrittiva o di promessa sul corpo", () => {
    const testi = [
      ...MOVIMENTO_PAGINE.map((p) => [p.slug, testoMovimento(p)]),
      ...AUTOVALUTAZIONI_MOVIMENTO.map((a) => [a.slug, testoAutovalutazioneMovimento(a)]),
      ["percorso", LIVELLI.flatMap((l) => [l.per, l.arrivo, ...l.settimane.flatMap((s) => [s.t, s.perche, ...s.sedute])]).join("\n")],
      ["attivita", ATTIVITA.map((a) => `${a.nome} ${a.esempio}`).join("\n")],
    ];
    for (const [slug, t] of testi) {
      expect(FORBIDDEN_PHRASES.filter((f) => t.toLowerCase().includes(f)), slug).toEqual([]);
      for (const { regola, re } of REGOLE) expect(re.test(t), `${slug}: ${regola} → ${t.match(re)?.[0]}`).toBe(false);
    }
  });

  it("le regole bloccano davvero promesse, calorie e schede su misura", () => {
    const re = (s: string) => MOVIMENTO_EXTRA_FORBIDDEN.some((r) => r.re.test(s));
    expect(re("Con questa camminata bruci 300 calorie")).toBe(true);
    expect(re("Perdi 5 chili in un mese")).toBe(true);
    expect(re("La tua scheda personalizzata")).toBe(true);
    expect(re("Dal test risulta che sei sedentario")).toBe(true);
    expect(re("Il movimento aiuta la glicemia")).toBe(false);
  });

  it("almeno 500 parole proprie per pagina", () => {
    for (const p of MOVIMENTO_PAGINE) expect(contaParole(testoMovimento(p)), p.slug).toBeGreaterThanOrEqual(500);
  });

  it("i collegamenti interni portano a pagine che esistono", () => {
    const malattie = new Set<string>(MALATTIA_SLUGS);
    const esiste = (href: string) => {
      const path = href.split(/[?#]/)[0];
      if (path === "/prenditi-cura-di-te/movimento") return true;
      if (path.startsWith("/prenditi-cura-di-te/movimento/")) {
        const s = path.slice("/prenditi-cura-di-te/movimento/".length);
        return Boolean(getMovimentoPagina(s)) || AUTOVALUTAZIONI_MOVIMENTO.some((a) => a.slug === s);
      }
      if (path.startsWith("/prenditi-cura-di-te/stress/")) return Boolean(getStressPagina(path.slice("/prenditi-cura-di-te/stress/".length)));
      if (path.startsWith("/prenditi-cura-di-te/sonno/")) return Boolean(getSonnoPagina(path.slice("/prenditi-cura-di-te/sonno/".length)));
      if (path.startsWith("/malattie/")) return malattie.has(path.slice(10));
      return [
        "/prenditi-cura-di-te/stress",
        "/prenditi-cura-di-te/sonno",
        "/vicino-a-te",
        "/area-personale/diari/movimento",
        "/area-personale/diari/pressione",
        "/area-personale/diari/glicemia",
        "/area-personale/diari/peso",
        "/diari/movimento",
        "/strumenti/domande-per-il-medico",
      ].includes(path);
    };
    for (const p of MOVIMENTO_PAGINE) {
      for (const s of p.sezioni) for (const b of s.blocchi) if ("vai" in b) expect(esiste(b.vai.href), `${p.slug} → ${b.vai.href}`).toBe(true);
      for (const c of p.correlate) expect(getMovimentoPagina(c), `${p.slug} → ${c}`).not.toBeNull();
      expect(p.correlate).not.toContain(p.slug);
    }
    for (const a of AUTOVALUTAZIONI_MOVIMENTO) for (const x of a.poi) expect(esiste(x.href), `${a.slug} → ${x.href}`).toBe(true);
    for (const l of LIVELLI) for (const s of l.settimane) if (s.href) expect(esiste(s.href), s.href).toBe(true);
  });

  it("fonti solo da istituzioni, società scientifiche e riviste", () => {
    for (const p of [...MOVIMENTO_PAGINE, ...AUTOVALUTAZIONI_MOVIMENTO]) for (const f of p.fonti) expect(ok(f.url), `${p.slug}: ${f.url}`).toBe(true);
  });

  it("titoli entro 65 caratteri con il nome del sito, tutti diversi", () => {
    const tutti = [...MOVIMENTO_PAGINE, ...AUTOVALUTAZIONI_MOVIMENTO];
    for (const p of tutti) expect((p.seoTitle + TITLE_SUFFIX).length, p.seoTitle).toBeLessThanOrEqual(TITLE_MAX);
    expect(new Set(tutti.map((p) => p.seoTitle.toLowerCase())).size).toBe(tutti.length);
  });

  it("restano bozze fuori da Google finché un medico dello sport o un fisiatra non le firma", () => {
    for (const p of [...MOVIMENTO_PAGINE, ...AUTOVALUTAZIONI_MOVIMENTO]) {
      expect(p.revisione.stato).toBe("bozza");
      expect(malattiaIndexable(p, { ENABLE_INDEXING: "true" })).toBe(false);
    }
  });

  it("le pagine che toccano il cuore o lo sforzo dicono quando chiamare il 112", () => {
    const devono = ["parto-da-zero", "percorso-otto-settimane", "dopo-un-problema-al-cuore", "con-la-pressione-alta", "quanto-e-intenso", "prima-di-cominciare", "in-gravidanza"];
    for (const s of devono) expect(getMovimentoPagina(s)?.quandoChiamare?.subito.join(" "), s).toMatch(/112/);
  });

  it("autovalutazioni: domande nostre, fasce senza buchi, gli avvisi del cuore scattano anche con il punteggio alto", () => {
    for (const a of AUTOVALUTAZIONI_MOVIMENTO) {
      expect(a.ispirazione.nota.toLowerCase()).toMatch(/nostre/);
      expect(a.ispirazione.nota.toLowerCase()).toMatch(/non (sono state )?validat/);
      expect(a.fonti.some((f) => f.url.includes("pubmed.ncbi.nlm.nih.gov"))).toBe(true);
      const max = a.domande.filter((d) => d.contaNelPunteggio !== false).reduce((s, d) => s + Math.max(...d.opzioni.map((o) => o.v)), 0);
      for (let n = 0; n <= max; n++) expect(a.fasce.filter((f) => n >= f.min && n <= f.max), `${a.slug} punteggio ${n}`).toHaveLength(1);
    }
    const a = AUTOVALUTAZIONI_MOVIMENTO[0];
    const tutto = { giorni: 3, minuti: 3, forza: 2, scale: 3, seduto: 3, malattie: 0, sintomi: 1 };
    const e = calcolaEsito(a as never, tutto);
    expect(e.punti).toBe(14);
    expect(FASCIA_LIVELLO[e.fascia.titolo]).toBe("consolidare");
    expect(e.avvisi[0]?.tono).toBe("attenzione");
    expect(e.avvisi[0]?.testo).toContain("112");
    const zero = calcolaEsito(a as never, { giorni: 0, minuti: 0, forza: 0, scale: 0, seduto: 0, malattie: 0, sintomi: 0 });
    expect(FASCIA_LIVELLO[zero.fascia.titolo]).toBe("partire");
    expect(zero.avvisi).toHaveLength(0);
    for (const f of a.fasce) expect(FASCIA_LIVELLO[f.titolo], f.titolo).toBeTruthy();
  });
});

describe("attività e minuti (12/12/2026)", () => {
  it("un minuto intenso vale due, le attività leggere non entrano nei 150", () => {
    expect(minutiEquivalenti("moderata", 30)).toBe(30);
    expect(minutiEquivalenti("intensa", 20)).toBe(40);
    expect(minutiEquivalenti("leggera", 30)).toBe(0);
    expect(ATTIVITA.length).toBeGreaterThanOrEqual(15);
    expect(new Set(ATTIVITA.map((a) => a.id)).size).toBe(ATTIVITA.length);
  });
});

describe("promemoria del movimento (12/12/2026)", () => {
  it("un evento settimanale nei giorni scelti e il riepilogo della domenica", async () => {
    const { buildMovimentoIcs } = await import("@/domain/movimento/promemoria");
    // 12/12/2026 è un sabato: il primo giorno utile tra lunedì e giovedì è lunedì 14.
    const ics = buildMovimentoIcs({ giorni: [0, 3, 9], ora: "18:30", settimane: 8, dal: "2026-12-12", riepilogo: true }, new Date("2026-12-12T10:00:00Z"));
    expect(ics.match(/BEGIN:VEVENT/g)?.length).toBe(2);
    expect(ics).toContain("DTSTART:20261214T183000");
    expect(ics).toContain("BYDAY=MO,TH;COUNT=16");
    expect(ics).toContain("DTSTART:20261213T190000");
    expect(ics).toContain("BYDAY=SU;COUNT=8");
    expect(ics).not.toMatch(/salute|malattia|pressione|diabete/i);
    const vuoto = buildMovimentoIcs({ giorni: [], ora: "25:00", settimane: 4, dal: "2026-12-12", riepilogo: false });
    expect(vuoto.match(/BEGIN:VEVENT/g)).toBeNull();
  });
});
