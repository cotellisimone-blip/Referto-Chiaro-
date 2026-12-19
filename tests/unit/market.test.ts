import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CATEGORIE_MARKET, OBIETTIVI_MARKET, PRODOTTI_MARKET, SEZIONI_MARKET, TESTI_MARKET, categoriaMarket, fraseDelTema, primaFraseUE, soloNotaUE } from "@/content/market";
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

  it("«Da dove parto?»: ogni tema collega solo categorie che hanno una frase autorizzata con le parole del tema, e tutte quelle che la hanno", () => {
    expect(OBIETTIVI_MARKET.length).toBeGreaterThanOrEqual(8);
    expect(new Set(OBIETTIVI_MARKET.map((o) => o.id)).size).toBe(OBIETTIVI_MARKET.length);
    for (const o of OBIETTIVI_MARKET) {
      const chiave = o.chiave.toLowerCase();
      expect(chiave.length, o.id).toBeGreaterThan(8);
      expect(o.categorie.length, o.id).toBeGreaterThan(0);
      expect(new Set(o.categorie).size, o.id).toBe(o.categorie.length);
      for (const id of o.categorie) {
        const c = categoriaMarket(id);
        expect(c, `${o.id} → ${id}`).not.toBeNull();
        // La frase è una frase autorizzata vera (non una nostra nota) e contiene le parole del tema.
        expect(soloNotaUE(c!), `${o.id} → ${id}`).toBe(false);
        expect(c!.frasiUE.some((f) => f.toLowerCase().includes(chiave)), `${o.id} → ${id}`).toBe(true);
        // Quella che si mostra è la frase intera, presa dai dati: mai accorciata.
        expect(c!.frasiUE, `${o.id} → ${id}`).toContain(fraseDelTema(o, c!));
      }
      // Nell'altro verso: nessuna categoria con quella frase resta fuori dal tema.
      const conLaFrase = CATEGORIE_MARKET.filter((c) => !soloNotaUE(c) && c.frasiUE.some((f) => f.toLowerCase().includes(chiave))).map((c) => c.id);
      expect([...o.categorie].sort(), o.id).toEqual([...conLaFrase].sort());
      if (o.nota) expect(SEZIONI_MARKET.some((s) => s.id === o.nota!.sezione), o.id).toBe(true);
    }
  });

  it("«Che cosa dice l'UE» cita la prima frase autorizzata per intero, o niente", () => {
    for (const c of CATEGORIE_MARKET) {
      const f = primaFraseUE(c);
      if (c.frasiUE.length === 0 || soloNotaUE(c)) expect(f, c.id).toBeNull();
      else expect(f, c.id).toBe(c.frasiUE[0]);
    }
    expect(primaFraseUE(categoriaMarket("vitamina-d")!)).toBe("Contribuisce al normale assorbimento e utilizzo del calcio e del fosforo.");
    expect(primaFraseUE(categoriaMarket("probiotici")!)).toBeNull();
    expect(primaFraseUE(categoriaMarket("collagene")!)).toBeNull();
  });

  it("i testi nuovi (temi, confronto, righe dei componenti) non usano frasi vietate né parole da prescrizione", () => {
    const dati = JSON.stringify([TESTI_MARKET, OBIETTIVI_MARKET.map((o) => [o.label, o.nota])]);
    const componenti = ["da-dove-parto.tsx", "confronto.tsx", "prodotto.tsx", "categoria.tsx", "prodotti-scheda.tsx"].map((f) => readFileSync(path.join("src/components/market", f), "utf8"));
    // Il nome del sito contiene «cura»: si toglie prima di cercare la parola.
    // 5/12/2026: il costo al giorno è un conto sul prezzo, non un'indicazione su quanto prendere: si toglie prima di cercare.
    const testo = [dati, ...componenti, readFileSync("src/app/market/page.tsx", "utf8")]
      .join("\n")
      .toLowerCase()
      .replaceAll("cura privata", "")
      .replaceAll("costo al giorno", "")
      .replaceAll("costa meno al giorno", "");
    expect(FORBIDDEN_PHRASES.filter((f) => testo.includes(f))).toEqual([]);
    expect(testo.match(/\b(?:devi|dovresti|cura|curare|guarisc\w*|previen\w*|detox|depura\w*|dose|dosi|miracol\w*)\b|al giorno|€/g) ?? []).toEqual([]);
  });

  it("i prodotti non compaiono mai nel report né nelle pagine dei referti", () => {
    for (const f of [...walk("src/components/report"), "src/components/area/document-workflow.tsx"]) {
      const s = readFileSync(f, "utf8");
      expect(s, f).not.toMatch(/components\/market|content\/market|ScaffaleStrip|PRODOTTI_SCAFFALE/);
    }
    // 15/12/2026: il report non porta più a nessuna scheda integratore (prima con ?da=referto, senza prodotti).
    expect(readFileSync("src/domain/reporting/guida-personale.ts", "utf8")).not.toMatch(/\/integratori\//);
    // «Da dove parto?» lavora solo sui temi e sulle categorie: non legge mai un valore del referto.
    expect(readFileSync("src/components/market/da-dove-parto.tsx", "utf8")).not.toMatch(/domain\/reporting|components\/report|localStorage|sessionStorage|fetch\(/);
  });
});
