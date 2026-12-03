import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CATEGORIE_MARKET, PRODOTTI_MARKET, SEZIONI_MARKET } from "@/content/market";
import { prodottiDellaCategoria } from "@/content/scaffale";
import { FORBIDDEN_PHRASES } from "@/content/guides/schema";

/** 3/12/2026, Simone: «ogni scheda integratore avrà 1 prodotto consigliato da Cura Privata e 2 concorrenti», «senza aggiungerlo dopo i referti». */
function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

describe("il Market", () => {
  it("ha cinque sezioni e ogni categoria appartiene a una sezione", () => {
    expect(SEZIONI_MARKET.map((s) => s.id)).toEqual(["intestino", "vitamine", "minerali", "specifici", "novita"]);
    for (const c of CATEGORIE_MARKET) expect(SEZIONI_MARKET.some((s) => s.id === c.sezione), c.id).toBe(true);
    // Le quattro fasi dell'intestino, in ordine.
    expect(CATEGORIE_MARKET.filter((c) => c.sezione === "intestino").map((c) => c.id)).toEqual(["prebiotici", "probiotici", "simbiotici", "postbiotici"]);
  });

  it("ogni categoria ha tre prodotti: una scelta Cura Privata (per prima) e due alternative", () => {
    for (const c of CATEGORIE_MARKET) {
      const ps = prodottiDellaCategoria(c.id);
      expect(ps.length, c.id).toBe(3);
      expect(ps[0]!.ruolo, c.id).toBe("scelta");
      expect(ps.filter((p) => p.ruolo === "scelta").length, c.id).toBe(1);
      expect(ps[0]!.perche, c.id).toBeTruthy();
    }
    expect(new Set(PRODOTTI_MARKET.map((p) => p.id)).size).toBe(PRODOTTI_MARKET.length);
  });

  it("i prodotti sono esempi dichiarati, con pagine vere della farmacia e senza affiliazione finché non c'è il contratto", () => {
    for (const p of PRODOTTI_MARKET) {
      expect(p.esempio, p.id).toBe(true);
      for (const n of p.negozi) {
        expect(n.url, p.id).toMatch(/^https:\/\/www\.redcare\.it\//);
        expect(n.affiliateUrl, p.id).toBeNull();
      }
    }
  });

  it("i testi non usano frasi vietate né promesse di cura", () => {
    const testo = JSON.stringify([SEZIONI_MARKET, CATEGORIE_MARKET.map((c) => ({ ...c, colori: undefined })), PRODOTTI_MARKET.map((p) => [p.nome, p.perche])]).toLowerCase();
    expect(FORBIDDEN_PHRASES.filter((f) => testo.includes(f))).toEqual([]);
    expect(testo).not.toMatch(/guarisc|cura (?:la|il|i|le)\b|depura|detox|miracol|€/);
  });

  it("i prodotti non compaiono mai nel report né nelle pagine dei referti", () => {
    for (const f of [...walk("src/components/report"), "src/components/area/document-workflow.tsx"]) {
      const s = readFileSync(f, "utf8");
      expect(s, f).not.toMatch(/components\/market|content\/market|ScaffaleStrip|PRODOTTI_SCAFFALE/);
    }
    // Dal report la scheda si apre con ?da=referto e lì i prodotti non si vedono.
    expect(readFileSync("src/domain/reporting/guida-personale.ts", "utf8")).toContain("?da=referto");
  });
});
