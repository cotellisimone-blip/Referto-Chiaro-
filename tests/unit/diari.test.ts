import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { PDFDocument } from "pdf-lib";
import { DIARI, DIARI_BOZZA, DIARI_LIMITI, getDiario } from "@/domain/diari/catalogo";
import {
  VoceInputSchema,
  buildDiarioIcs,
  fascia,
  isPlausibleAt,
  normalizza,
  minutiTra,
  riepilogoCefalea,
  riepilogoGlicemia,
  riepilogoPeso,
  riepilogoPressione,
  riepilogoRespiro,
  riepilogoSonno,
  rigaVoce,
  type VoceDiario,
} from "@/domain/diari/voci";
import { vociEsempio } from "@/domain/diari/esempio";
import { renderDiarioVuoto, renderFoglioMedico } from "@/domain/diari/pdf";
import { findForbiddenPhrases } from "@/domain/safety/language";

const OGGI = "2026-11-21";
const conId = (xs: ReturnType<typeof vociEsempio>): VoceDiario[] => xs.map((v, i) => ({ ...v, id: `v${i}`, createdAt: "2026-11-21T00:00:00.000Z" }) as VoceDiario);
const P = (at: string, sys: number, dia: number, bpm: number | null = null): VoceDiario => ({ id: at, profileId: null, diario: "pressione", at, dati: { sys, dia, bpm }, note: null, createdAt: at });

/** Parole che i diari non usano mai: giudizi sui numeri, consigli sulla cura, certezze. */
const VIETATE = [
  /\b(a)?normal[ei]\b/i,
  /\bnella norma\b/i,
  /\banomal/i,
  /\bpatolog/i,
  /\b(alt[oa]|bass[oa]|elevat[oa])\b.{0,20}\b(pressione|glicemia|valore)/i,
  /\b(dovresti|ti consigli|consigliamo)\b/i,
  /\b(aumenta|riduci|sospendi|modifica|cambia)\b.{0,20}\b(dose|terapia|cura|farmac)/i,
  /\bsicuramente|garantit|certificat/i,
];

describe("diari: catalogo", () => {
  it("sei diari, ognuno con cinque passi, fonti e promemoria", () => {
    expect(DIARI.map((d) => d.slug)).toEqual(["pressione", "glicemia", "cefalea", "sonno", "peso", "respiro", "intestino", "stress", "movimento"]);
    for (const d of DIARI) {
      expect(d.passi).toHaveLength(5);
      expect(d.fonti.length).toBeGreaterThanOrEqual(2);
      for (const f of d.fonti) expect(f.url).toMatch(/^https:\/\//);
      expect(d.promemoria.orari.length).toBeGreaterThan(0);
      expect(getDiario(d.slug)).toBe(d);
    }
    expect(getDiario("colesterolo")).toBeNull();
  });

  it("i testi non giudicano i numeri e non dicono di cambiare la cura", () => {
    const testi = [
      ...DIARI.flatMap((d) => [d.titolo, d.em, d.lead, d.perChi, d.quando, ...d.passi.flatMap((p) => [p.titolo, p.testo]), ...d.colonne, ...d.calcoli, ...d.faq.flatMap((f) => [f.d, f.r]), d.promemoria.testo]),
      ...DIARI_LIMITI,
      DIARI_BOZZA,
    ];
    for (const t of testi) {
      expect(findForbiddenPhrases(t), t).toEqual([]);
      for (const re of VIETATE) expect(re.test(t), `${t} ~ ${re}`).toBe(false);
    }
  });

  it("anche i sorgenti dell'interfaccia rispettano le stesse regole", () => {
    const dir = "src/components/diari";
    for (const f of readdirSync(dir).filter((x) => x.endsWith(".tsx"))) {
      const s = readFileSync(path.join(dir, f), "utf8");
      for (const re of VIETATE) expect(re.test(s), `${f} ~ ${re}`).toBe(false);
      expect(findForbiddenPhrases(s), f).toEqual([]);
    }
  });
});

describe("diari: voci", () => {
  it("accetta una misura vera e scarta gli errori di battitura", () => {
    expect(VoceInputSchema.safeParse({ diario: "pressione", at: "2026-11-21T07:30", dati: { sys: 128, dia: 82 } }).success).toBe(true);
    expect(VoceInputSchema.safeParse({ diario: "pressione", at: "2026-11-21T07:30", dati: { sys: 1280, dia: 82 } }).success).toBe(false);
    const inv = VoceInputSchema.safeParse({ diario: "pressione", at: "2026-11-21T07:30", dati: { sys: 80, dia: 120 } });
    expect(inv.success).toBe(false);
    expect(inv.error?.issues[0].message).toMatch(/invertite/);
    expect(VoceInputSchema.safeParse({ diario: "glicemia", at: "2026-11-21T07:30", dati: { mgdl: 104, momento: "digiuno" } }).success).toBe(true);
    expect(VoceInputSchema.safeParse({ diario: "glicemia", at: "2026-11-21T07:30", dati: { mgdl: 104 } }).success).toBe(false);
    expect(VoceInputSchema.safeParse({ diario: "cefalea", at: "2026-11-21T07:30", dati: { tipo: "episodio" } }).success).toBe(false);
    expect(VoceInputSchema.safeParse({ diario: "cefalea", at: "2026-11-21T21:00", dati: { tipo: "nessuno" } }).success).toBe(true);
    expect(VoceInputSchema.safeParse({ diario: "cefalea", at: "2026-11-21T21:00", dati: { tipo: "nessuno" }, extra: 1 }).success).toBe(false);
  });

  it("la spunta «niente» non porta con sé campi di un episodio", () => {
    const p = VoceInputSchema.parse({ diario: "cefalea", at: "2026-11-21T21:00", dati: { tipo: "nessuno", intensita: "forte", farmaco: "x" } });
    expect(normalizza(p)).toMatchObject({ dati: { tipo: "nessuno", intensita: null, farmaco: null, sintomi: [] } });
  });

  it("data e ora: vere, non nel futuro, non troppo vecchie", () => {
    const now = new Date("2026-11-21T10:00:00");
    expect(isPlausibleAt("2026-11-21T07:30", now)).toBe(true);
    expect(isPlausibleAt("2026-11-22T07:30", now)).toBe(false);
    expect(isPlausibleAt("2026-02-30T07:30", now)).toBe(false);
    expect(isPlausibleAt("2023-11-21T07:30", now)).toBe(false);
  });

  it("mattina fino alle 12, sera dalle 17", () => {
    expect(fascia("2026-11-21T07:30")).toBe("mattina");
    expect(fascia("2026-11-21T14:00")).toBe("giorno");
    expect(fascia("2026-11-21T20:05")).toBe("sera");
  });
});

describe("diari: riepiloghi", () => {
  it("pressione: con almeno 4 giorni le medie escludono il primo, come le linee guida", () => {
    const xs = [P("2026-11-17T07:30", 160, 100), P("2026-11-18T07:30", 130, 80, 70), P("2026-11-18T20:00", 120, 76, 72), P("2026-11-19T07:30", 130, 80), P("2026-11-20T20:00", 120, 76)];
    const r = riepilogoPressione(xs, 7, OGGI);
    expect(r.giorni).toBe(4);
    expect(r.senzaPrimoGiorno).toBe(true);
    expect(r.totale).toEqual({ sys: 125, dia: 78, n: 4 });
    expect(r.mattina).toEqual({ sys: 130, dia: 80, n: 2 });
    expect(r.sera).toEqual({ sys: 120, dia: 76, n: 2 });
    expect(r.bpm).toBe(71);
    const tre = riepilogoPressione(xs.slice(0, 3), 7, OGGI);
    expect(tre.senzaPrimoGiorno).toBe(false);
    expect(tre.totale?.n).toBe(3);
  });

  it("le voci fuori dal periodo non contano", () => {
    expect(riepilogoPressione([P("2026-10-01T07:30", 150, 90)], 7, OGGI).misure).toBe(0);
  });

  it("glicemia: media, minimo e massimo per momento", () => {
    const r = riepilogoGlicemia(conId(vociEsempio(OGGI)), 14, OGGI);
    const dig = r.perMomento.find((s) => s.momento === "digiuno")!;
    expect(dig.n).toBe(7);
    expect(dig.min).toBeLessThanOrEqual(dig.media);
    expect(dig.max).toBeGreaterThanOrEqual(dig.media);
  });

  it("mal di testa: giorni con dolore, giorni compilati e giorni con qualcosa per il dolore", () => {
    const r = riepilogoCefalea(conId(vociEsempio(OGGI)), 30, OGGI);
    expect(r.episodi).toBe(5);
    expect(r.giorniConDolore).toBe(5);
    expect(r.giorniConFarmaco).toBe(4);
    expect(r.perIntensita).toEqual({ lieve: 1, media: 2, forte: 2 });
    expect(r.calendario).toHaveLength(30);
    expect(r.giorniSegnati).toBeGreaterThan(20);
    expect(r.giorniSegnati).toBeLessThan(30);
  });

  it("ogni voce si legge in una riga, senza giudizi", () => {
    for (const v of conId(vociEsempio(OGGI))) {
      const t = rigaVoce(v);
      expect(t.length).toBeGreaterThan(3);
      for (const re of VIETATE) expect(re.test(t)).toBe(false);
    }
  });
});

describe("diari: sonno, peso, respiro (22/11/2026)", () => {
  it("le voci nuove: valori veri accettati, errori di battitura e orari impossibili scartati", () => {
    const ok = (dati: unknown, diario: string) => VoceInputSchema.safeParse({ diario, at: "2026-11-21T07:30", dati }).success;
    expect(ok({ aLetto: "23:30", inPiedi: "07:00", qualita: "bene" }, "sonno")).toBe(true);
    expect(ok({ aLetto: "23:30", inPiedi: "07:00", addormentarsiMin: 20, risvegli: 2, qualita: "cosi" }, "sonno")).toBe(true);
    expect(ok({ aLetto: "23:30", inPiedi: "23:50", qualita: "bene" }, "sonno")).toBe(false);
    expect(ok({ aLetto: "25:00", inPiedi: "07:00", qualita: "bene" }, "sonno")).toBe(false);
    expect(ok({ aLetto: "23:30", inPiedi: "07:00" }, "sonno")).toBe(false);
    expect(ok({ kg: 72.4 }, "peso")).toBe(true);
    expect(ok({ kg: 724 }, "peso")).toBe(false);
    expect(ok({ pef: 420, momento: "mattina" }, "respiro")).toBe(true);
    expect(ok({ pef: 4200, momento: "mattina" }, "respiro")).toBe(false);
    expect(ok({ pef: 420, momento: "mattina", spray: 2 }, "respiro")).toBe(true);
    expect(minutiTra("23:30", "07:00")).toBe(450);
    expect(minutiTra("01:00", "08:30")).toBe(450);
  });

  it("sonno: tempo a letto, minuti per addormentarsi, risvegli e notti per com'è andata", () => {
    const r = riepilogoSonno(conId(vociEsempio(OGGI)), 14, OGGI);
    expect(r.notti).toBe(12);
    expect(r.perQualita.bene + r.perQualita.cosi + r.perQualita.male).toBe(12);
    expect(r.aLettoMin).toBeGreaterThan(6 * 60);
    expect(r.aLettoMin).toBeLessThan(9 * 60);
    // La media degli orari attraversa la mezzanotte senza finire a mezzogiorno.
    expect(r.oraLetto).toMatch(/^(2[23]|00):/);
    expect(r.oraInPiedi).toMatch(/^0[67]:/);
  });

  it("peso: primo, ultimo, differenza e confronto con tre giorni prima", () => {
    const r = riepilogoPeso(conId(vociEsempio(OGGI)), 30, OGGI);
    expect(r.misure).toBe(20);
    expect(r.primo).toBe(74.2);
    expect(r.ultimo).toBe(72.7);
    expect(r.differenza).toBe(-1.5);
    expect(r.in3Giorni).toBe(-0.2);
  });

  it("respiro: medie del mattino e della sera, giorni con lo spray al bisogno", () => {
    const r = riepilogoRespiro(conId(vociEsempio(OGGI)), 14, OGGI);
    expect(r.misure).toBe(20);
    expect(r.mattina?.n).toBe(10);
    expect(r.sera?.n).toBe(10);
    expect(r.giorniConSpray).toBe(3);
    expect(r.sprayTotale).toBe(4);
    expect(r.max).toBe(460);
    expect(r.min).toBe(380);
  });
});

describe("diari: promemoria e PDF", () => {
  it("il promemoria si ripete ogni giorno agli orari scelti, senza numeri né diagnosi nel titolo", () => {
    const ics = buildDiarioIcs(getDiario("pressione")!, ["07:30", "20:00"], 7, OGGI, new Date("2026-11-21T10:00:00Z"));
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(2);
    expect(ics).toContain("RRULE:FREQ=DAILY;COUNT=7");
    expect(ics).toContain("DTSTART:20261121T073000");
    expect(ics).toContain("DTSTART:20261121T200000");
    expect(ics).not.toMatch(/ipertens|diabet|emicrania/i);
    for (const line of ics.split("\r\n")) expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
  });

  it("il diario da stampare e il foglio per il medico stanno in una pagina", async () => {
    const voci = conId(vociEsempio(OGGI));
    for (const d of DIARI) {
      const vuoto = await PDFDocument.load(await renderDiarioVuoto(d));
      expect(vuoto.getPageCount()).toBe(1);
      const foglio = await PDFDocument.load(await renderFoglioMedico(d, voci, { persona: "Tu", giorni: 90, oggi: OGGI }));
      expect(foglio.getPageCount()).toBe(1);
    }
  });
});

describe("diari nel database (RLS)", () => {
  const alice = "6f1d2c55-1111-4d1a-9a1a-aaaaaaaaaaaa";
  const bob = "6f1d2c55-2222-4d1a-9a1a-bbbbbbbbbbbb";
  it("ognuno vede solo le sue voci, e quelle dei suoi familiari", async () => {
    const { resetDatabaseForTests, withSystem } = await import("@/db/client");
    const { createVoce, deleteVoce, listVoci, loadVociEsempio } = await import("@/domain/diari/repository");
    const { createPersona } = await import("@/domain/famiglia/repository");
    await resetDatabaseForTests();
    await withSystem((tx) => tx.query("INSERT INTO users(id, email) VALUES ($1, $2), ($3, $4)", [alice, "alice-diari@test.invalid", bob, "bob-diari@test.invalid"]));
    const n = await loadVociEsempio(alice, OGGI);
    expect(n).toBeGreaterThan(40);
    expect(await loadVociEsempio(alice, OGGI)).toBe(0);
    expect((await listVoci(alice, "io", "pressione")).length).toBe(24);
    expect(await listVoci(bob, "io", null)).toEqual([]);
    const nonna = await createPersona(alice, { name: "Nonna", relation: "nonno", basis: "consenso", declaration: true });
    const nid = nonna.ok ? nonna.id : "";
    const id = await createVoce(alice, normalizza(VoceInputSchema.parse({ diario: "pressione", profileId: nid, at: "2026-11-20T07:30", dati: { sys: 140, dia: 85 } })));
    expect(id).toBeTruthy();
    expect((await listVoci(alice, nid, "pressione")).map((v) => v.id)).toEqual([id]);
    // Bob non scrive nel diario della nonna di Alice e non cancella le sue voci.
    expect(await createVoce(bob, normalizza(VoceInputSchema.parse({ diario: "pressione", profileId: nid, at: "2026-11-20T07:30", dati: { sys: 140, dia: 85 } })))).toBeNull();
    expect(await deleteVoce(bob, id!)).toBe(false);
    expect(await deleteVoce(alice, id!)).toBe(true);
  });
});

describe("diario dell'intestino (5/12/2026)", () => {
  it("accetta i tipi 1–7 della scala di Bristol e scarta il resto", () => {
    const ok = (dati: unknown) => VoceInputSchema.safeParse({ diario: "intestino", at: "2026-12-05T08:10", dati }).success;
    expect(ok({ bristol: 4 })).toBe(true);
    expect(ok({ bristol: 1, gonfiore: true, dolore: true })).toBe(true);
    expect(ok({ bristol: 0 })).toBe(false);
    expect(ok({ bristol: 8 })).toBe(false);
    expect(ok({ bristol: 3.5 })).toBe(false);
  });

  it("riepilogo: volte al giorno, gruppi della scala, giorni con gonfiore e dolore", async () => {
    const { riepilogoIntestino } = await import("@/domain/diari/voci");
    const oggi = "2026-12-05";
    const voci = conId(vociEsempio(oggi));
    const r = riepilogoIntestino(voci, 14, oggi);
    expect(r.volte).toBe(10);
    expect(r.giorni).toBe(10);
    expect(r.alGiorno).toBe(1);
    expect(r.perGruppo).toEqual({ duri: 2, medi: 8, molli: 0 });
    expect(r.giorniGonfiore).toBe(3);
    expect(r.giorniDolore).toBe(1);
  });

  it("il foglio per il medico dell'intestino si genera", async () => {
    const d = getDiario("intestino")!;
    const oggi = "2026-12-05";
    const bytes = await renderFoglioMedico(d, conId(vociEsempio(oggi)), { persona: "Tu", giorni: 14, oggi });
    expect((await PDFDocument.load(bytes)).getPageCount()).toBeGreaterThan(0);
    const vuoto = await renderDiarioVuoto(d);
    expect((await PDFDocument.load(vuoto)).getPageCount()).toBeGreaterThan(0);
  });
});

describe("diario dello stress (11/12/2026)", () => {
  it("accetta un livello da 0 a 10 con cause, corpo e gesti conosciuti", () => {
    const ok = (dati: unknown) => VoceInputSchema.safeParse({ diario: "stress", at: "2026-12-11T21:30", dati }).success;
    expect(ok({ livello: 6, sonno: null, cause: [], corpo: [], gesti: [] })).toBe(true);
    expect(ok({ livello: 0, sonno: "bene", cause: ["lavoro"], corpo: [], gesti: [] })).toBe(true);
    expect(ok({ livello: 11, sonno: null, cause: [], corpo: [], gesti: [] })).toBe(false);
    expect(ok({ livello: 5.5, sonno: null, cause: [], corpo: [], gesti: [] })).toBe(false);
    expect(ok({ livello: 5, sonno: null, cause: ["inventata"], corpo: [], gesti: [] })).toBe(false);
  });

  it("riepilogo: media, sere pesanti e andamento sulle sere di esempio", async () => {
    const { riepilogoStress } = await import("@/domain/diari/voci");
    const oggi = "2026-12-11";
    const r = riepilogoStress(conId(vociEsempio(oggi)), 14, oggi);
    expect(r.giorni).toBe(13);
    expect(r.media).not.toBeNull();
    expect(r.media!).toBeGreaterThan(4);
    expect(r.media!).toBeLessThan(7);
    expect(r.primaMeta!).toBeGreaterThan(r.secondaMeta!);
  });

  it("il foglio per il medico dello stress si genera", async () => {
    const d = getDiario("stress")!;
    const oggi = "2026-12-11";
    const bytes = await renderFoglioMedico(d, conId(vociEsempio(oggi)), { persona: "Tu", giorni: 14, oggi });
    expect((await PDFDocument.load(bytes)).getPageCount()).toBeGreaterThan(0);
    const vuoto = await renderDiarioVuoto(d);
    expect((await PDFDocument.load(vuoto)).getPageCount()).toBeGreaterThan(0);
  });
});

describe("diario del movimento (12/12/2026)", () => {
  it("accetta solo attività dell'elenco, minuti plausibili e fatica da 0 a 10", () => {
    const ok = (dati: unknown) => VoceInputSchema.safeParse({ diario: "movimento", at: "2026-12-12T18:00", dati }).success;
    expect(ok({ attivita: "cammino-svelto", minuti: 30 })).toBe(true);
    expect(ok({ attivita: "corsa", minuti: 20, intensita: "intensa", fatica: 7, dopo: "meglio", passi: 9000 })).toBe(true);
    expect(ok({ attivita: "inventata", minuti: 30 })).toBe(false);
    expect(ok({ attivita: "corsa", minuti: 0 })).toBe(false);
    expect(ok({ attivita: "corsa", minuti: 601 })).toBe(false);
    expect(ok({ attivita: "corsa", minuti: 20, fatica: 11 })).toBe(false);
    expect(ok({ attivita: "corsa", minuti: 20, calorie: 300 })).toBe(false);
  });

  it("normalizza con l'intensità abituale dell'attività", async () => {
    const { normalizza } = await import("@/domain/diari/voci");
    const v = normalizza({ diario: "movimento", at: "2026-12-12T18:00", dati: { attivita: "salita", minuti: 10 } });
    expect(v.dati).toEqual({ attivita: "salita", minuti: 10, intensita: "intensa", fatica: null, dopo: null, passi: null });
  });

  it("riepilogo: settimane da lunedì, intensi doppi, leggeri fuori dai 150, forza ed equilibrio", async () => {
    const { riepilogoMovimento, lunediDi } = await import("@/domain/diari/voci");
    expect(lunediDi("2026-12-12")).toBe("2026-12-07");
    expect(lunediDi("2026-12-07")).toBe("2026-12-07");
    const v = (at: string, attivita: string, minuti: number, intensita: "leggera" | "moderata" | "intensa", passi: number | null = null) => ({
      id: at + attivita,
      profileId: null,
      diario: "movimento" as const,
      at,
      note: null,
      createdAt: at,
      dati: { attivita, minuti, intensita, fatica: 5, dopo: "meglio" as const, passi },
    });
    const voci = [
      v("2026-11-30T18:00", "cammino-svelto", 100, "moderata", 6000),
      v("2026-12-02T18:00", "corsa", 30, "intensa", 8000),
      v("2026-12-03T18:00", "cammino-lento", 60, "leggera"),
      v("2026-12-04T18:00", "esercizi-forza", 15, "moderata"),
      v("2026-12-08T18:00", "tai-chi", 30, "leggera"),
    ];
    const r = riepilogoMovimento(voci, 28, "2026-12-12");
    expect(r.settimane.map((s) => s.lunedi)).toEqual(["2026-11-30", "2026-12-07"]);
    expect(r.settimane[0].minuti150).toBe(100 + 60 + 15);
    expect(r.settimane[0].minutiTutti).toBe(100 + 30 + 60 + 15);
    expect(r.settimane[0].giorniForza).toBe(1);
    expect(r.settimane[1].giorniEquilibrio).toBe(1);
    expect(r.settimaneA150).toBe(1);
    expect(r.mediaPassi).toBe(7000);
    expect(r.attivita[0].id).toBe("cammino-svelto");
  });

  it("gli esempi crescono e il foglio per il medico si genera", async () => {
    const { riepilogoMovimento } = await import("@/domain/diari/voci");
    const oggi = "2026-12-12";
    const r = riepilogoMovimento(conId(vociEsempio(oggi)), 28, oggi);
    expect(r.voci).toBe(18);
    expect(r.settimane.length).toBeGreaterThanOrEqual(4);
    const d = getDiario("movimento")!;
    const bytes = await renderFoglioMedico(d, conId(vociEsempio(oggi)), { persona: "Tu", giorni: 28, oggi });
    expect((await PDFDocument.load(bytes)).getPageCount()).toBeGreaterThan(0);
    const vuoto = await renderDiarioVuoto(d);
    expect((await PDFDocument.load(vuoto)).getPageCount()).toBeGreaterThan(0);
  });
});
