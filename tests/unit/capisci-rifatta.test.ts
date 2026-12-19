import { describe, expect, it } from "vitest";
import { itemGlance, segnoDelLaboratorio } from "@/domain/reporting/glance";
import { DOMANDE_IN_PIU, E_ADESSO, QUANDO_NON_ASPETTARE, prossimoPrelievo, spiegaUnita } from "@/domain/reporting/dopo-il-referto";
import { checkAiLanguage, findForbiddenPhrases } from "@/domain/safety/language";

const g = (v: string, r: string | null, u = "mg/dL") => itemGlance({ originalValueExact: v, originalReferenceExact: r, originalUnitExact: u });

describe("sezione Capisci rifatta (15/12/2026): la lettura di primo livello", () => {
  it("dice il numero, i valori del laboratorio e di quanto è fuori", () => {
    const ldl = g("134", "< 115");
    expect(ldl.frase).toBe("Il tuo numero è 134 mg/dL. Il laboratorio indica meno di 115: il numero è sopra, 19 in più del limite, circa il 17%.");
    const fer = g("14", "30 - 400", "ng/mL");
    expect(fer.distanza).toBe("16 in meno del limite, circa il 53%");
    expect(fer.riferimento).toBe("da 30 a 400");
    expect(g("92", "70 - 99").frase).toBe("Il tuo numero è 92 mg/dL. Il laboratorio indica da 70 a 99: il numero è dentro questi valori.");
    expect(g("92", "70 - 99").distanza).toBeNull();
  });

  it("decimali come sul referto e percentuali piccole dette bene", () => {
    expect(g("1,32", "0,70 - 1,20").distanza).toBe("0,12 in più del limite, circa il 10%");
    expect(g("1000,5", "< 1000").distanza).toBe("0,5 in più del limite, meno dell'1%");
  });

  it("spiega perché un numero non si confronta", () => {
    expect(g("Negativo", "Negativo").perche).toMatch(/scritto a parole/);
    expect(g("12", null).perche).toMatch(/non ha stampato valori di riferimento/);
    expect(g("12", "M: 10-20 F: 8-18").perche).toMatch(/per età o per sesso/);
  });

  it("le frasi non usano giudizi clinici né parole vietate", () => {
    for (const x of [g("134", "< 115"), g("14", "30 - 400"), g("92", "70 - 99"), g("Negativo", "Negativo"), g("45", "> 40"), g("38", ">= 40")]) {
      expect(checkAiLanguage(x.frase), x.frase).toEqual([]);
    }
    for (const t of [QUANDO_NON_ASPETTARE.testo, ...DOMANDE_IN_PIU, ...E_ADESSO.flatMap((p) => [p.t, p.d])]) expect(findForbiddenPhrases(t), t).toEqual([]);
  });

  it("ripete i segni del laboratorio e solo quelli", () => {
    expect(segnoDelLaboratorio("Colesterolo LDL   134   mg/dL   < 115   *")).toBe("*");
    expect(segnoDelLaboratorio("TSH  5,1  µUI/mL  0,4 - 4,0 H")).toBe("H");
    expect(segnoDelLaboratorio("Glicemia   92   mg/dL   70 - 99")).toBeNull();
    expect(segnoDelLaboratorio("HDL   55   mg/dL   > 40")).toBeNull();
  });

  it("unità di misura a parole", () => {
    expect(spiegaUnita("mg/dL")).toMatch(/milligrammi in un decilitro/);
    expect(spiegaUnita("x10^3/µL")).toMatch(/migliaia di cellule/);
    expect(spiegaUnita("µUI/mL")).toMatch(/unità internazionali/);
    expect(spiegaUnita("boh")).toBeNull();
  });

  it("il prossimo prelievo dipende dal nome degli esami, non dal numero", () => {
    const p = prossimoPrelievo([{ nameExact: "Glicemia" }, { nameExact: "Emoglobina glicata (HbA1c)" }, { nameExact: "Colesterolo LDL" }, { nameExact: "Colesterolo totale" }]);
    expect(p.map((r) => r.id)).toEqual(["glicemia", "glicata", "lipidi"]);
    expect(p[0].digiuno).toBe("A digiuno");
    expect(prossimoPrelievo([{ nameExact: "Esame sconosciuto" }])).toEqual([]);
  });
});
