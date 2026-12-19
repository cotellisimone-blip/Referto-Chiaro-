import { describe, expect, it } from "vitest";
import { buildQuadro } from "@/domain/famiglia/quadro";
import type { Series, Timeline } from "@/domain/famiglia/nel-tempo";
import type { Promemoria } from "@/domain/famiglia/promemoria";
import type { VoceDiario } from "@/domain/diari/voci";
import { testoNotifica } from "@/lib/notifiche-push";

const punto = (date: string, value: number, position: Series["points"][number]["position"], doc = `doc-${date}`, title = "Esami del sangue") => ({
  documentId: doc,
  documentTitle: title,
  date,
  valueRaw: String(value).replace(".", ","),
  value,
  decimals: 0,
  referenceRaw: "70 - 99",
  position,
});

const serie = (key: string, name: string, pts: ReturnType<typeof punto>[]): Series =>
  ({ key, name, unit: "mg/dL", points: pts, band: null, changeText: null, lastStepText: null, lastPositionText: "", outsideCount: 0, question: null }) as Series;

const timeline: Timeline = {
  series: [
    serie("glicemia", "Glicemia", [punto("2026-01-10", 95, "inside"), punto("2026-06-10", 104, "above-range")]),
    serie("colesterolo", "Colesterolo totale", [punto("2026-01-10", 210, "above-range"), punto("2026-06-10", 190, "inside")]),
  ],
  single: [serie("tsh", "TSH", [punto("2026-03-01", 2, "inside", "doc-tiroide", "Tiroide")])],
  notes: [],
  documentCount: 3,
  span: { from: "2026-01-10", to: "2026-06-10" },
  questions: [],
};

const prom = (id: string, dueDate: string, extra: Partial<Promemoria> = {}): Promemoria => ({ id, profileId: null, kind: "visita", title: "Visita", dueDate, note: null, questions: [], doneAt: null, createdAt: "2026-01-01", ...extra });

describe("La salute in una pagina", () => {
  const q = buildQuadro({
    persona: "io",
    timeline,
    promemoria: [
      prom("a", "2026-12-30"),
      prom("b", "2026-12-20", { kind: "controllo", title: "Rifare: Tiroide" }),
      prom("c", "2026-12-01"),
      prom("d", "2026-12-21", { doneAt: "2026-12-10" }),
      prom("e", "2026-12-22", { profileId: "00000000-0000-4000-8000-000000000001" }),
    ],
    voci: [
      { id: "1", profileId: null, diario: "peso", at: "2026-12-18T08:00", dati: { kg: 70 }, note: null, createdAt: "" },
      { id: "2", profileId: null, diario: "peso", at: "2026-11-01T08:00", dati: { kg: 71 }, note: null, createdAt: "" },
    ] as VoceDiario[],
    today: "2026-12-19",
  });

  it("mette in cima gli esami fuori dall'intervallo stampato, senza giudicarli", () => {
    expect(q.esami.map((e) => e.name)).toEqual(["Glicemia", "Colesterolo totale", "TSH"]);
    expect(q.fuoriCount).toBe(1);
    expect(q.esami[0].posizione).toBe("sopra l'intervallo stampato");
    expect(q.esami[0].versoPrima).toBe("su");
    expect(q.esami[1].versoPrima).toBe("giu");
    expect(q.esami[2].versoPrima).toBeNull();
    const testo = JSON.stringify(q).toLowerCase();
    for (const w of ["normale", "anomal", "preoccup", "meglio", "peggio"]) expect(testo).not.toContain(w);
  });

  it("solo le prossime date aperte della persona scelta, in ordine", () => {
    expect(q.prossimi.map((p) => p.id)).toEqual(["b", "a"]);
    expect(q.passati).toBe(1);
  });

  it("propone di segnare la data solo per i referti che non ne hanno una", () => {
    expect(q.senzaData.map((d) => d.title)).toEqual(["Esami del sangue"]);
  });

  it("conta le misure dei diari negli ultimi 7 giorni", () => {
    expect(q.diari).toEqual([{ slug: "peso", nome: "Peso", ultimi7: 1, ultima: "2026-12-18T08:00" }]);
  });
});

describe("Notifiche sul telefono", () => {
  it("dicono solo quando, mai che cosa", () => {
    expect(testoNotifica(0).body).toBe("Hai un promemoria per oggi. Tocca per vederlo.");
    expect(testoNotifica(1).body).toContain("domani");
    expect(testoNotifica(3).body).toContain("tra 3 giorni");
  });
});
