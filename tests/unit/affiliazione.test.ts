import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { AVVISO_AFFILIAZIONE, farmaciaPartner, farmacistaSelezione, firmaSelezione, linkAffiliato } from "@/content/affiliazione";
import { destinazione, PRODOTTI_SCAFFALE } from "@/content/scaffale";

/** 2/12/2026: l'affiliazione con una farmacia online («continua» di Simone). */
const ENV = { AFFILIATE_FARMACIA_NOME: "Farmacia Prova", AFFILIATE_FARMACIA_DOMINIO: "www.farmacia-prova.invalid", AFFILIATE_FARMACIA_LINK: "https://rete.invalid/click?id=1&url={url}" };

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : /\.(ts|tsx)$/.test(f) ? [p] : [];
  });
}

describe("affiliazione con una farmacia online", () => {
  it("senza contratto configurato non c'è farmacia partner; con i dati completi sì", () => {
    expect(farmaciaPartner({})).toBeNull();
    expect(farmaciaPartner({ ...ENV, AFFILIATE_FARMACIA_LINK: "http://rete.invalid/?url={url}" })).toBeNull();
    expect(farmaciaPartner({ ...ENV, AFFILIATE_FARMACIA_LINK: "https://rete.invalid/" })).toBeNull();
    expect(farmaciaPartner(ENV)?.nome).toBe("Farmacia Prova");
  });

  it("il link di affiliazione vale solo per le pagine della farmacia partner", () => {
    const p = farmaciaPartner(ENV)!;
    expect(linkAffiliato("https://www.farmacia-prova.invalid/vitamina-d", p)).toBe("https://rete.invalid/click?id=1&url=https%3A%2F%2Fwww.farmacia-prova.invalid%2Fvitamina-d");
    expect(linkAffiliato("https://altro.invalid/vitamina-d", p)).toBeNull();
    expect(linkAffiliato("http://www.farmacia-prova.invalid/x", p)).toBeNull();
  });

  it("un prodotto con la pagina nella farmacia partner passa dall'affiliazione; gli esempi no", () => {
    const base = PRODOTTI_SCAFFALE[0]!;
    expect(destinazione(base, {})).toMatchObject({ affiliato: false, negozio: base.negozi[0]!.nome });
    const vero = { ...base, partnerUrl: "https://www.farmacia-prova.invalid/solgar-d3" };
    expect(destinazione(vero, ENV)).toMatchObject({ affiliato: true, negozio: "Farmacia Prova" });
  });

  it("la firma del farmacista: dichiarata se manca, con nome e iscrizione quando c'è", () => {
    expect(farmacistaSelezione({})).toBeNull();
    expect(firmaSelezione(null)).toMatch(/in attesa della firma di un farmacista/);
    const f = farmacistaSelezione({ FARMACISTA_SELEZIONE: "Dott.ssa Prova|Ordine dei Farmacisti n. 1|2026-12-15" });
    expect(firmaSelezione(f)).toMatch(/Dott\.ssa Prova, farmacista \(Ordine dei Farmacisti n\. 1\), il 15 dicembre 2026/);
    expect(AVVISO_AFFILIAZIONE).toMatch(/commissione/);
  });

  it("mai un prodotto accanto ai valori del referto: report, guida personale e flusso del documento non toccano lo Scaffale", () => {
    const files = [...walk("src/components/report"), ...walk("src/domain/reporting"), "src/components/area/document-workflow.tsx", "src/components/sezioni/integratore-article.tsx"];
    for (const f of files) {
      const s = readFileSync(f, "utf8");
      expect(s, f).not.toMatch(/ScaffaleStrip|@\/content\/scaffale|@\/content\/affiliazione|\/vai\//);
    }
  });

  it("i collegamenti verso la farmacia passano da /vai, dichiarati come sponsorizzati, senza dire la pagina di provenienza", () => {
    const strip = readFileSync("src/components/scaffale/scaffale-strip.tsx", "utf8");
    expect(strip).toContain("href={`/vai/${p.id}`}");
    expect(strip).toContain('rel="sponsored nofollow noopener noreferrer"');
    const route = readFileSync("src/app/vai/[prodotto]/route.ts", "utf8");
    expect(route).toContain('"referrer-policy": "no-referrer"');
    expect(readFileSync("src/app/robots.ts", "utf8")).toContain('"/vai"');
  });
});
