import { addDays, type NuovaVoce } from "./voci";

/**
 * Voci di esempio per l'account dimostrativo (21/11/2026): sei giorni di pressione, due settimane di glicemia, un
 * mese di diario del mal di testa; dal 22/11 anche sonno, peso e respiro. Numeri inventati, plausibili, senza storia clinica: servono a vedere medie,
 * grafico e foglio per il medico. Le date partono da `oggi` all'indietro.
 */
export function vociEsempio(oggi: string): NuovaVoce[] {
  const out: NuovaVoce[] = [];
  const P: [number, number, number][][] = [
    [[136, 85, 70], [133, 84, 69], [131, 82, 72], [130, 81, 71]],
    [[134, 86, 68], [131, 84, 67], [129, 80, 73], [128, 80, 72]],
    [[132, 84, 71], [130, 83, 70], [133, 82, 75], [129, 81, 74]],
    [[135, 87, 69], [131, 85, 68], [128, 79, 72], [127, 79, 70]],
    [[131, 83, 70], [129, 82, 70], [130, 81, 73], [128, 80, 72]],
    [[133, 85, 68], [130, 83, 67], [127, 80, 71], [126, 79, 70]],
  ];
  P.forEach((g, i) => {
    const day = addDays(oggi, -(P.length - i));
    const at = (h: string) => `${day}T${h}`;
    out.push(
      { diario: "pressione", profileId: null, at: at("07:30"), note: i === 0 ? "Primo giorno con l'apparecchio nuovo" : null, dati: { sys: g[0][0], dia: g[0][1], bpm: g[0][2] } },
      { diario: "pressione", profileId: null, at: at("07:32"), note: null, dati: { sys: g[1][0], dia: g[1][1], bpm: g[1][2] } },
      { diario: "pressione", profileId: null, at: at("20:05"), note: null, dati: { sys: g[2][0], dia: g[2][1], bpm: g[2][2] } },
      { diario: "pressione", profileId: null, at: at("20:07"), note: null, dati: { sys: g[3][0], dia: g[3][1], bpm: g[3][2] } },
    );
  });
  const G: [number, string, "digiuno" | "dopo-pasto" | "prima-pasto" | "sera", string | null][] = [
    [-13, "07:15", "digiuno", null], [-13, "15:00", "dopo-pasto", "Pranzo con pasta"],
    [-11, "07:20", "digiuno", null], [-11, "21:50", "sera", null],
    [-9, "07:10", "digiuno", null], [-9, "12:30", "prima-pasto", null],
    [-7, "07:25", "digiuno", null], [-7, "14:40", "dopo-pasto", "Passeggiata dopo pranzo"],
    [-5, "07:05", "digiuno", null], [-5, "22:00", "sera", null],
    [-3, "07:30", "digiuno", "Dormito poco"], [-3, "14:50", "dopo-pasto", null],
    [-1, "07:15", "digiuno", null], [-1, "12:40", "prima-pasto", null],
  ];
  const GV = [112, 148, 108, 121, 115, 102, 109, 132, 105, 118, 121, 141, 107, 99];
  G.forEach(([d, h, momento, note], i) => out.push({ diario: "glicemia", profileId: null, at: `${addDays(oggi, d)}T${h}`, note, dati: { mgdl: GV[i], momento } }));
  const C: Record<number, { h: string; i: "lieve" | "media" | "forte"; ore: number; s: ("nausea" | "luce" | "rumori" | "vista")[]; f: string | null; n: string | null }> = {
    [-26]: { h: "15:00", i: "media", ore: 5, s: ["luce"], f: "Paracetamolo", n: "Dormito poco" },
    [-19]: { h: "09:30", i: "forte", ore: 10, s: ["nausea", "luce", "rumori"], f: "Ibuprofene", n: "Ciclo" },
    [-18]: { h: "08:00", i: "lieve", ore: 3, s: [], f: null, n: null },
    [-11]: { h: "17:45", i: "media", ore: 4, s: ["luce"], f: "Paracetamolo", n: "Giornata di lavoro lunga" },
    [-4]: { h: "07:15", i: "forte", ore: 8, s: ["nausea", "luce"], f: "Ibuprofene", n: null },
  };
  for (let d = -29; d <= -1; d++) {
    const e = C[d];
    const day = addDays(oggi, d);
    if (e) out.push({ diario: "cefalea", profileId: null, at: `${day}T${e.h}`, note: e.n, dati: { tipo: "episodio", intensita: e.i, durataOre: e.ore, sintomi: e.s, farmaco: e.f } });
    else if (d % 9 !== 0) out.push({ diario: "cefalea", profileId: null, at: `${day}T21:00`, note: null, dati: { tipo: "nessuno", intensita: null, durataOre: null, sintomi: [], farmaco: null } });
  }
  // 22/11/2026: dodici notti, venti giorni di peso, dieci giorni di picco di flusso.
  // 22/11/2026 sezione sonno: anche i minuti svegli di notte e, in due notti, il risveglio prima della sveglia.
  const S: [string, string, number, number, "male" | "cosi" | "bene", string | null, number, string | null][] = [
    ["23:40", "06:50", 45, 3, "male", "Caffè dopo cena", 50, "05:20"], ["23:15", "06:45", 30, 2, "cosi", null, 25, null], ["22:50", "06:40", 20, 1, "bene", null, 10, null],
    ["00:10", "07:00", 60, 3, "male", "Pensieri di lavoro", 45, "05:40"], ["23:20", "06:50", 25, 2, "cosi", null, 20, null], ["23:00", "07:30", 15, 1, "bene", "Domenica", 5, null],
    ["23:30", "06:45", 35, 2, "cosi", null, 25, null], ["23:10", "06:40", 20, 1, "bene", null, 10, null], ["23:45", "06:50", 40, 4, "male", "Pisolino alle 16", 60, null],
    ["23:00", "06:45", 20, 2, "cosi", null, 20, null], ["22:55", "06:40", 15, 1, "bene", null, 5, null], ["23:15", "06:50", 25, 2, "cosi", null, 15, null],
  ];
  S.forEach(([letto, piedi, add, ris, q, n, sv, sveglia], i) =>
    out.push({ diario: "sonno", profileId: null, at: `${addDays(oggi, -(S.length - i))}T07:15`, note: n, dati: { aLetto: letto, inPiedi: piedi, addormentarsiMin: add, risvegli: ris, qualita: q, svegliMin: sv, sveglia } }),
  );
  const W = [74.2, 74.0, 74.1, 73.8, 73.9, 73.6, 73.7, 73.5, 73.6, 73.3, 73.4, 73.2, 73.4, 73.1, 73.0, 73.2, 72.9, 72.8, 72.9, 72.7];
  W.forEach((kg, i) => out.push({ diario: "peso", profileId: null, at: `${addDays(oggi, -(W.length - i))}T07:20`, note: i === 0 ? "Bilancia nuova" : null, dati: { kg } }));
  const R: [number, number, number][] = [
    [410, 440, 0], [400, 430, 1], [380, 420, 2], [390, 430, 1], [420, 450, 0], [430, 450, 0], [420, 440, 0], [440, 460, 0], [430, 450, 0], [440, 460, 0],
  ];
  R.forEach(([m, sera, spray], i) => {
    const day = addDays(oggi, -(R.length - i));
    out.push(
      { diario: "respiro", profileId: null, at: `${day}T07:40`, note: i === 2 ? "Raffreddore" : null, dati: { pef: m, momento: "mattina", spray: spray || null } },
      { diario: "respiro", profileId: null, at: `${day}T20:30`, note: null, dati: { pef: sera, momento: "sera", spray: null } },
    );
  });
  // 5/12/2026: dieci giorni del diario dell'intestino (tipo della scala di Bristol, gonfiore, dolore).
  const I: [number, boolean, boolean][] = [[2, true, false], [3, true, false], [2, true, true], [4, false, false], [3, false, false], [4, false, false], [4, false, false], [5, false, false], [4, false, false], [4, false, false]];
  I.forEach(([bristol, gonfiore, dolore], i) => {
    const day = addDays(oggi, -(I.length - i));
    out.push({ diario: "intestino", profileId: null, at: `${day}T08:10`, note: i === 3 ? "Più fibre da ieri" : null, dati: { bristol, gonfiore, dolore } });
  });
  // 11/12/2026: due settimane del diario dello stress, che scende un po' nella seconda settimana del percorso.
  const ST: [number, "male" | "cosi" | "bene", ("lavoro" | "famiglia" | "attesa" | "soldi")[], ("collo" | "testa" | "pancia" | "stanchezza")[], ("respiro" | "movimento" | "pausa" | "persone" | "rilassamento")[]][] = [
    [7, "male", ["lavoro"], ["collo", "testa"], []],
    [8, "cosi", ["lavoro", "attesa"], ["collo"], ["respiro"]],
    [6, "male", ["lavoro"], ["stanchezza"], ["movimento"]],
    [7, "cosi", ["lavoro", "famiglia"], ["collo", "pancia"], ["respiro"]],
    [5, "cosi", ["attesa"], ["collo"], ["respiro", "movimento"]],
    [4, "bene", [], [], ["movimento", "persone"]],
    [6, "cosi", ["lavoro"], ["testa"], ["rilassamento"]],
    [5, "bene", ["lavoro"], ["collo"], ["respiro", "pausa"]],
    [6, "cosi", ["soldi"], ["stanchezza"], ["movimento"]],
    [4, "bene", ["lavoro"], [], ["respiro", "pausa"]],
    [5, "cosi", ["famiglia"], ["collo"], ["persone"]],
    [3, "bene", [], [], ["movimento", "respiro"]],
    [4, "bene", ["lavoro"], [], ["pausa", "rilassamento"]],
  ];
  ST.forEach(([livello, sonno, cause, corpo, gesti], i) => {
    const day = addDays(oggi, -(ST.length - i));
    out.push({ diario: "stress", profileId: null, at: `${day}T21:40`, note: i === 4 ? "Arrivato il referto, era tutto a posto" : null, dati: { livello, sonno, cause, corpo, gesti } });
  });
  // 12/12/2026: quattro settimane del diario del movimento, livello «Partire» del percorso: si parte da poco e si cresce.
  const MO: [number, string, number, number | null, "meglio" | "uguale" | "peggio" | null, number | null, string | null][] = [
    [-27, "cammino-svelto", 15, 5, "meglio", 4200, "Prima camminata dopo tanto"],
    [-25, "cammino-svelto", 15, 5, "uguale", 3900, null],
    [-23, "esercizi-forza", 10, 4, "meglio", null, null],
    [-22, "cammino-lento", 30, 2, "meglio", 5100, "Al mercato"],
    [-20, "cammino-svelto", 20, 5, "meglio", 5600, null],
    [-18, "ginnastica", 45, 5, "meglio", null, "Prima lezione di AFA"],
    [-16, "cammino-svelto", 20, 6, "peggio", 5200, "Un po' di male al ginocchio, passato"],
    [-15, "giardino", 30, 4, "meglio", null, null],
    [-13, "cammino-svelto", 25, 5, "meglio", 6100, null],
    [-11, "ginnastica", 45, 5, "meglio", null, null],
    [-10, "esercizi-forza", 15, 5, "meglio", null, null],
    [-9, "bici-piano", 25, 5, "meglio", 4800, null],
    [-8, "cammino-svelto", 30, 5, "meglio", 6800, "Con un’amica"],
    [-6, "cammino-svelto", 30, 5, "meglio", 7000, null],
    [-4, "ginnastica", 45, 5, "meglio", null, null],
    [-3, "esercizi-forza", 15, 6, "uguale", null, null],
    [-2, "salita", 10, 7, "meglio", 7400, "Le scale fino al quarto piano"],
    [-1, "cammino-svelto", 35, 5, "meglio", 7600, null],
  ];
  MO.forEach(([g, attivita, minuti, fatica, dopo, passi, note]) => {
    const intensita = attivita === "salita" ? "intensa" : attivita === "cammino-lento" ? "leggera" : "moderata";
    out.push({ diario: "movimento", profileId: null, at: `${addDays(oggi, g)}T18:10`, note, dati: { attivita, minuti, intensita, fatica, dopo, passi } });
  });
  return out;
}
