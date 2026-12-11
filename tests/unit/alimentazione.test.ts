import { describe, expect, it } from "vitest";
import { ALIM_PAGINE, DIETE, TAPPE, getAlimPagina, testoAlim } from "@/content/alimentazione";
import { ALIM_EXTRA_FORBIDDEN, ALIM_SOURCE_DOMAINS_EXTRA, AlimPaginaSchema } from "@/content/alimentazione/schema";
import { MALATTIE_EXTRA_FORBIDDEN, MALATTIE_SOURCE_DOMAINS } from "@/content/malattie/schema";
import { SONNO_SOURCE_DOMAINS_EXTRA } from "@/content/sonno/schema";
import { FORBIDDEN_PHRASES } from "@/content/guides/schema";
import { GUIDES } from "@/content/guides";
import { contaParole } from "@/content/malattie";
import { buildSearchIndex, searchSite as cerca } from "@/lib/search-index";

const DOMINI = [...MALATTIE_SOURCE_DOMAINS, ...SONNO_SOURCE_DOMAINS_EXTRA, ...ALIM_SOURCE_DOMAINS_EXTRA];
const ok = (url: string) => {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return DOMINI.some((d) => host === d || host.endsWith(`.${d}`));
};
const REGOLE = [...MALATTIE_EXTRA_FORBIDDEN, ...ALIM_EXTRA_FORBIDDEN];

describe("percorso alimentazione (11/12/2026)", () => {
  it("dodici tappe numerate da 1 a 12 e tredici diete, slug unici, rispettano lo schema", () => {
    expect(TAPPE.map((t) => t.numero)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(DIETE).toHaveLength(13);
    expect(new Set(ALIM_PAGINE.map((p) => p.slug)).size).toBe(ALIM_PAGINE.length);
    for (const p of ALIM_PAGINE) {
      const r = AlimPaginaSchema.safeParse(p);
      expect(r.success, `${p.slug}: ${r.success ? "" : JSON.stringify(r.error.issues)}`).toBe(true);
    }
  });

  it("c'è la chetogenica, con chi deve parlarne prima con il medico", () => {
    const k = getAlimPagina("dieta-chetogenica");
    expect(k?.tipo).toBe("dieta");
    if (k?.tipo !== "dieta") return;
    const t = k.scheda.attenzione.join(" ").toLowerCase();
    for (const parola of ["diabete", "reni", "gravidanza", "disturbi alimentari"]) expect(t).toContain(parola);
  });

  it("nessuna frase diagnostica o prescrittiva, niente chili promessi, calorie su misura o integratori da prendere", () => {
    for (const p of ALIM_PAGINE) {
      const t = testoAlim(p);
      expect(FORBIDDEN_PHRASES.filter((f) => t.toLowerCase().includes(f)), p.slug).toEqual([]);
      for (const { regola, re } of REGOLE) expect(re.test(t), `${p.slug}: ${regola} → ${t.match(re)?.[0]}`).toBe(false);
    }
  });

  it("le regole bloccano davvero le promesse e le prescrizioni", () => {
    const re = (s: string) => ALIM_EXTRA_FORBIDDEN.some((r) => r.re.test(s));
    expect(re("Con questa dieta perderai 5 kg in un mese")).toBe(true);
    expect(re("Mangia 1200 calorie al giorno")).toBe(true);
    expect(re("Ecco la dieta perfetta per te")).toBe(true);
    expect(re("Prendi un integratore di proteine")).toBe(true);
    expect(re("Una dieta detox per depurare il fegato")).toBe(true);
    expect(re("Fegato e reni eliminano già le sostanze di scarto")).toBe(false);
  });

  it("almeno 300 parole proprie per pagina", () => {
    for (const p of ALIM_PAGINE) expect(contaParole(testoAlim(p)), p.slug).toBeGreaterThanOrEqual(300);
  });

  it("i collegamenti interni portano a pagine che esistono, le correlate pure", () => {
    const guide = new Set(GUIDES.map((g) => g.slug));
    const esiste = (href: string) => {
      const path = href.split(/[?#]/)[0];
      if (path.startsWith("/prevenzione/alimentazione/")) return Boolean(getAlimPagina(path.slice("/prevenzione/alimentazione/".length)));
      if (path.startsWith("/guide/")) return guide.has(path.slice(7));
      return ["/prevenzione/alimentazione", "/prevenzione/intestino-e-microbiota", "/prenditi-cura-di-te/sonno", "/prenditi-cura-di-te/stress", "/lettura-referti", "/diari/pressione"].includes(path);
    };
    for (const p of ALIM_PAGINE) {
      for (const s of p.sezioni) for (const b of s.blocchi) if ("vai" in b) expect(esiste(b.vai.href), `${p.slug} → ${b.vai.href}`).toBe(true);
      for (const c of p.correlate) expect(getAlimPagina(c), `${p.slug} → ${c}`).not.toBeNull();
      expect(p.correlate).not.toContain(p.slug);
    }
  });

  it("fonti solo da istituzioni, società scientifiche e università", () => {
    for (const p of ALIM_PAGINE) for (const f of p.fonti) expect(ok(f.url), `${p.slug}: ${f.url}`).toBe(true);
  });

  it("tutto in bozza finché un medico non firma", () => {
    for (const p of ALIM_PAGINE) expect(p.revisione.stato, p.slug).toBe("bozza");
  });

  it("la ricerca del sito trova le diete e le tappe", () => {
    const indice = buildSearchIndex();
    const primo = (q: string) => cerca(indice, q).items[0]?.href;
    expect(primo("dieta chetogenica")).toBe("/prevenzione/alimentazione/dieta-chetogenica");
    expect(primo("digiuno intermittente")).toBe("/prevenzione/alimentazione/digiuno-intermittente");
    expect(cerca(indice, "fame emotiva").items.map((i) => i.href)).toContain("/prevenzione/alimentazione/fuori-casa-feste-ed-emozioni");
  });
});
