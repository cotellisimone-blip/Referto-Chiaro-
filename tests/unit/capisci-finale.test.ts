import { describe, expect, it } from "vitest";
import { contieneSegnalazioneCritica, segnalazioniCritiche } from "@/domain/reporting/valori-critici";
import { serieDellaScheda } from "@/domain/reporting/serie-della-scheda";
import { getSyntheticDocument, listSyntheticSamples } from "@/fixtures/synthetic";
import { posizioneRiga } from "@/providers/ocr/reader";
import { buildDemoReport } from "@/domain/reporting/demo-report-service";
import type { ExplanationItem } from "@/domain/reporting/explanation-schema";

const voci = (doc: NonNullable<ReturnType<typeof getSyntheticDocument>>) =>
  doc.observations.map((o) => ({ id: o.id, nome: o.nameRaw, pagina: o.sourcePage, riga: o.sourceLine, testo: o.sourceTextExact }));

describe("valori critici scritti dal laboratorio", () => {
  it("riconosce solo parole esplicite, non simboli", () => {
    expect(contieneSegnalazioneCritica("** Valore critico: comunicato telefonicamente **")).toBe(true);
    expect(contieneSegnalazioneCritica("Potassio 6,4 mmol/L 3,5 - 5,1 VALORE DI PANICO")).toBe(true);
    expect(contieneSegnalazioneCritica("Potassio 6,4 mmol/L 3,5 - 5,1 HH")).toBe(false);
    expect(contieneSegnalazioneCritica("Potassio 6,4 mmol/L 3,5 - 5,1 !!")).toBe(false);
    expect(contieneSegnalazioneCritica("Glicemia 92 mg/dL 70 - 99")).toBe(false);
  });

  it("legge la nota del laboratorio nella riga sotto il valore, alla lettera", () => {
    const doc = getSyntheticDocument("demo-referto-elettroliti-006")!;
    const s = segnalazioniCritiche(voci(doc), doc.sourceLines);
    expect(s).toHaveLength(1);
    expect(s[0].nome).toBe("Potassio");
    expect(s[0].paroleDelLaboratorio).toBe("Valore critico: comunicato telefonicamente al medico richiedente");
  });

  it("non usa la riga sotto se è un altro esame, né soglie nostre", () => {
    for (const id of ["demo-referto-lab-001", "demo-referto-emocromo-002", "demo-referto-tiroide-003", "demo-referto-lipidico-004", "demo-referto-epatico-005"]) {
      const doc = getSyntheticDocument(id)!;
      expect(segnalazioniCritiche(voci(doc), doc.sourceLines)).toEqual([]);
    }
    const righe = [
      { page: 1, line: 1, text: "Sodio   139   mmol/L   136 - 145" },
      { page: 1, line: 2, text: "Potassio critico   4,0   mmol/L   3,5 - 5,1" },
    ];
    // «critico» nel NOME di un esame sulla riga sotto non conta: quella riga è un esame.
    const s = segnalazioniCritiche(
      [
        { id: "a", nome: "Sodio", pagina: 1, riga: 1, testo: righe[0].text },
        { id: "b", nome: "Potassio critico", pagina: 1, riga: 2, testo: righe[1].text },
      ],
      righe,
    );
    expect(s).toEqual([]);
  });

  it("il referto di esempio con la nota è nel catalogo e il report si genera", async () => {
    expect(listSyntheticSamples().some((x) => x.id === "demo-referto-elettroliti-006")).toBe(true);
    const doc = getSyntheticDocument("demo-referto-elettroliti-006")!;
    const r = await buildDemoReport(doc.documentId, doc.observations.map((o) => o.id));
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.explanation.items.map((i) => i.nameExact)).toEqual(["Sodio", "Potassio", "Cloro", "Calcio"]);
  });
});

describe("grafico nel tempo dentro la scheda", () => {
  const item = { sourceObservationId: "obs-04", nameExact: "Colesterolo LDL", originalValueExact: "134", originalUnitExact: "mg/dL", originalReferenceExact: "< 115" } as ExplanationItem;
  it("mette in fila i referti precedenti e questo, con la fascia se i valori di riferimento sono uguali", () => {
    const s = serieDellaScheda(
      item,
      [
        { documentId: "b", reportDate: "2025-11-06", valueExact: "128", unitExact: "mg/dL", referenceExact: "< 115" },
        { documentId: "a", reportDate: "2024-11-06", valueExact: "121", unitExact: "mg/dL", referenceExact: "< 115" },
      ],
      "2026-11-04",
    )!;
    expect(s.points.map((p) => p.valueRaw)).toEqual(["121", "128", "134"]);
    expect(s.band).toEqual({ low: null, high: 115, raw: "< 115" });
    expect(s.changeText).toBe("Dal 06/11/2024 a questo referto: da 121 a 134 mg/dL (+13).");
  });
  it("senza referti precedenti o senza data non disegna nulla; senza fascia se i riferimenti cambiano", () => {
    expect(serieDellaScheda(item, [], "2026-11-04")).toBeNull();
    expect(serieDellaScheda(item, [{ documentId: "a", reportDate: "2025-01-01", valueExact: "120", unitExact: "mg/dL", referenceExact: "< 115" }], undefined)).toBeNull();
    const s = serieDellaScheda(item, [{ documentId: "a", reportDate: "2025-01-01", valueExact: "120", unitExact: "mg/dL", referenceExact: "< 130" }], "2026-11-04")!;
    expect(s.band).toBeNull();
  });
});

describe("ritaglio della foto nella conferma", () => {
  it("tiene solo posizioni sensate della riga nella foto", () => {
    expect(posizioneRiga({ top: 0.3, bottom: 0.33 })).toEqual({ top: 0.3, bottom: 0.33 });
    expect(posizioneRiga({ top: -0.1, bottom: 0.02 })).toEqual({ top: 0, bottom: 0.02 });
    expect(posizioneRiga({ top: 0.3, bottom: 0.3 })).toEqual({});
    expect(posizioneRiga({ top: 0.1, bottom: 0.9 })).toEqual({});
    expect(posizioneRiga(undefined)).toEqual({});
  });
});
