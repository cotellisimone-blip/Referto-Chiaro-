import type { ProdottoScaffale } from "./scaffale";

/**
 * Dati dei prodotti del Market (5/12/2026, «60 miglioramenti», sezione 2, punti 1, 2, 5, 6, 16).
 *
 * Rilevati a mano il 5/12/2026 dalle pagine dei prodotti su redcare.it (la farmacia online dei link): prezzo, numero di
 * pezzi, dose indicata dal produttore, contenuto per dose, avvertenze e diciture «senza glutine» / «senza lattosio».
 * I PREZZI CAMBIANO: la pagina dice sempre la data della rilevazione e rimanda alla farmacia. Con il contratto Awin i
 * prezzi si potranno aggiornare dal catalogo della farmacia (feed prodotti), senza toccare questo file.
 *
 * La «dose» è quella scritta dal produttore sulla confezione, riportata com'è: non è un nostro consiglio. Dove la
 * confezione indica un intervallo («da 1 a 2») il costo al giorno usa la dose più bassa e lo dice.
 * `pezzi` = unità della confezione (capsule, bustine…); per polveri e gocce = giorni coperti alla dose indicata.
 */
export interface DatiProdotto {
  /** Euro, prezzo di vendita il giorno della rilevazione; null = non indicato o prodotto non disponibile. */
  prezzo: number | null;
  pezzi: number | null;
  /** Unità al giorno secondo il produttore (la più bassa, se è un intervallo). */
  dosiGiorno: number;
  /** La dose come la scrive la confezione. */
  doseGiorno: string;
  /** Che cosa c'è dentro, per dose giornaliera. */
  perDose: string;
  /** L'avvertenza specifica dell'etichetta, oltre a quelle che valgono per tutti. */
  avvertenze?: string;
  senzaGlutine?: true;
  senzaLattosio?: true;
  vegano?: true;
  /** Vitamina D per dose giornaliera, in microgrammi (per «Sommali»). */
  vitD?: number;
}

export const DATA_RILEVAZIONE = "2026-12-05";
export const DATA_RILEVAZIONE_TESTO = "5 dicembre 2026";

export const DATI_PRODOTTI: Record<string, DatiProdotto> = {
  "2in-inulina-bustine": { prezzo: null, pezzi: 20, dosiGiorno: 2, doseGiorno: "2 bustine al giorno", perDose: "4,4 g di fibra (2,7 g inulina, 1,6 g FOS)", avvertenze: "Tenere fuori dalla portata dei bambini sotto i tre anni. Prendere lontano dai farmaci." },
  "now-inulina-227": { prezzo: 12.19, pezzi: 57, dosiGiorno: 1, doseGiorno: "1 cucchiaino raso (circa 4 g)", perDose: "4 g di fibra, di cui 3,3 g di inulina da agave", avvertenze: "Sconsigliato in gravidanza e allattamento." },
  "nu3-prebiolin-300": { prezzo: 19.99, pezzi: 60, dosiGiorno: 1, doseGiorno: "1 misurino (5 g)", perDose: "3,8 g di fibre, di cui 2,3 g di inulina, più fibra di acacia e di agrumi", senzaGlutine: true, senzaLattosio: true, vegano: true },
  "enterolactis-plus-30": { prezzo: 21.59, pezzi: 30, dosiGiorno: 1, doseGiorno: "1 capsula, a stomaco vuoto", perDose: "L. paracasei DG, almeno 24 miliardi di cellule vive", avvertenze: "Con l'antibiotico, prenderlo almeno 3 ore dopo.", senzaGlutine: true, senzaLattosio: true },
  "enterelle-plus-24": { prezzo: 17.69, pezzi: 24, dosiGiorno: 2, doseGiorno: "2 capsule, dopo i pasti", perDose: "4 ceppi, tra cui L. acidophilus LA-14 (1 miliardo)", avvertenze: "Conservare al fresco e all'asciutto." },
  "yovis-caps": { prezzo: 19.49, pezzi: 20, dosiGiorno: 1, doseGiorno: "1 capsula, lontano dai pasti", perDose: "50 miliardi di UFC di 4 ceppi (S. thermophilus, L. acidophilus, B. breve, B. lactis)", senzaGlutine: true, senzaLattosio: true },
  "redcare-probio4-inulina-30": { prezzo: 21.99, pezzi: 30, dosiGiorno: 1, doseGiorno: "1 bustina (2 g)", perDose: "4 ceppi, 6,2 miliardi di UFC in tutto, e 1,74 g di inulina", senzaGlutine: true, senzaLattosio: true },
  "simbiflor-plus-10": { prezzo: null, pezzi: 10, dosiGiorno: 1, doseGiorno: "1 bustina", perDose: "L. acidophilus LA-5 e B. lactis BB-12, 5 miliardi di UFC, con 2,5 g di FOS e inulina", senzaGlutine: true, senzaLattosio: true },
  "xflor-bustine-12": { prezzo: 16.99, pezzi: 12, dosiGiorno: 1, doseGiorno: "1 o 2 bustine", perDose: "13 miliardi di fermenti, 2 g di inulina, 100 mg di lattoferrina", senzaGlutine: true },
  "postbiotix-restore-20": { prezzo: 24.59, pezzi: 20, dosiGiorno: 1, doseGiorno: "1 o 2 bustine", perDose: "200 mg di postbiotico da L. paracasei CNCM I-5220, con malva e tamarindo", senzaGlutine: true, senzaLattosio: true },
  "postbiotix-comfort-20": { prezzo: 20.79, pezzi: 20, dosiGiorno: 1, doseGiorno: "1 o 2 bustine", perDose: "200 mg di postbiotico da L. paracasei CNCM I-5220, con melissa", senzaGlutine: true, senzaLattosio: true },
  "postbiotix-motility-14": { prezzo: 18.79, pezzi: 14, dosiGiorno: 1, doseGiorno: "1 o 2 stick", perDose: "200 mg di postbiotico da L. paracasei CNCM I-5220, con malva, tamarindo e prugna", senzaGlutine: true, senzaLattosio: true },
  "vitabenditre-d3-gocce": { prezzo: 19.39, pezzi: 30, dosiGiorno: 1, doseGiorno: "0,5 ml una volta al giorno", perDose: "10 µg (400 UI) di vitamina D3", avvertenze: "Seguire le indicazioni del medico.", senzaGlutine: true, vitD: 10 },
  "buonavit-d3-gocce": { prezzo: 15.39, pezzi: 92, dosiGiorno: 1, doseGiorno: "4 gocce una volta al giorno", perDose: "10 µg (400 UI) di vitamina D3", avvertenze: "Per i bambini chiedere al medico.", senzaGlutine: true, senzaLattosio: true, vitD: 10 },
  "oti-d-vitamina-d3": { prezzo: 15.89, pezzi: null, dosiGiorno: 1, doseGiorno: "3 gocce al giorno", perDose: "1000 UI (25 µg) di vitamina D3", avvertenze: "Dose alta: solo su consiglio del medico, che controlla il calcio nei trattamenti lunghi.", senzaGlutine: true, vitD: 25 },
  "longlife-b12-1000": { prezzo: 17.89, pezzi: 60, dosiGiorno: 1, doseGiorno: "1 tavoletta sotto la lingua", perDose: "1000 µg di vitamina B12 (cianocobalamina)", senzaGlutine: true, vegano: true },
  "be-total-advance-b12": { prezzo: 19.59, pezzi: 15, dosiGiorno: 1, doseGiorno: "1 flaconcino", perDose: "500 µg di vitamina B12, con niacina e zinco", senzaGlutine: true, senzaLattosio: true },
  "solgar-vita-metab12": { prezzo: 21.19, pezzi: 30, dosiGiorno: 1, doseGiorno: "1 compressa, al pasto", perDose: "1000 µg di vitamina B12 (metilcobalamina)", vegano: true },
  "erbamea-acido-folico-90": { prezzo: 8.99, pezzi: 90, dosiGiorno: 1, doseGiorno: "1 compressa", perDose: "400 µg di acido folico" },
  "longlife-folic-100": { prezzo: 11.19, pezzi: 100, dosiGiorno: 1, doseGiorno: "1 compressa, al pasto", perDose: "400 µg di acido folico" },
  "folico-3-mesi-90": { prezzo: 8.59, pezzi: 90, dosiGiorno: 1, doseGiorno: "1 compressa", perDose: "400 µg di acido folico" },
  "named-vitamina-c-1000": { prezzo: 11.69, pezzi: 40, dosiGiorno: 1, doseGiorno: "1 compressa", perDose: "1000 mg di vitamina C", senzaGlutine: true, senzaLattosio: true },
  "pharmalife-vitamina-c-1000": { prezzo: 15.49, pezzi: 120, dosiGiorno: 1, doseGiorno: "1 compressa", perDose: "1000 mg di vitamina C e 25 mg di vitamina B2", senzaGlutine: true, senzaLattosio: true },
  "maxmedix-vitamina-c-liposomiale": { prezzo: 49.9, pezzi: 180, dosiGiorno: 2, doseGiorno: "2 capsule, con un pasto", perDose: "vitamina C liposomiale (la quantità per capsula va letta in etichetta)", vegano: true },
  "redcare-complesso-b-forte-60": { prezzo: 8.99, pezzi: 60, dosiGiorno: 1, doseGiorno: "1 capsula, al mattino", perDose: "8 vitamine del gruppo B, tra cui 450 µg di acido folico e 10 µg di B12" },
  "be-total-vitamina-b-40": { prezzo: 18.49, pezzi: 40, dosiGiorno: 1, doseGiorno: "1 compressa (adulti)", perDose: "7 vitamine del gruppo B, tra cui 200 µg di acido folico e 2,5 µg di B12", senzaGlutine: true, senzaLattosio: true },
  "vitativ-b-complex-gocce": { prezzo: 14.9, pezzi: 50, dosiGiorno: 1, doseGiorno: "20 gocce (1 ml)", perDose: "B1, B3, B5, B6 e B12 in gocce" },
  "stardea-ferro-bisglicinato-14": { prezzo: null, pezzi: 60, dosiGiorno: 1, doseGiorno: "1 al giorno", perDose: "14 mg di ferro, con vitamina B2, acido folico e B12", avvertenze: "In gravidanza e allattamento chiedere al medico." },
  "health-aid-ferro-bisglicinato-30": { prezzo: 14.99, pezzi: 30, dosiGiorno: 1, doseGiorno: "1 compressa, con il cibo", perDose: "30 mg di ferro e 120 mg di vitamina C", avvertenze: "In gravidanza, allattamento o per i bambini chiedere al medico.", senzaGlutine: true, senzaLattosio: true },
  "winter-ferro-capsule": { prezzo: 14.19, pezzi: 100, dosiGiorno: 1, doseGiorno: "1 capsula, al pasto principale", perDose: "14 mg di ferro, con vitamina C, acido folico e B12", senzaGlutine: true, senzaLattosio: true },
  "magnesio-supremo-300": { prezzo: 22.69, pezzi: 62, dosiGiorno: 1, doseGiorno: "fino a 2 cucchiaini (circa 4,8 g)", perDose: "430 mg di magnesio con 2 cucchiaini", senzaGlutine: true },
  "redcare-magnesio-400-105": { prezzo: 12.49, pezzi: 105, dosiGiorno: 1, doseGiorno: "1 capsula", perDose: "400 mg di magnesio (ossido)", avvertenze: "Prendere con molto liquido." },
  "redcare-magnesio-diretto-400": { prezzo: 14.29, pezzi: 50, dosiGiorno: 1, doseGiorno: "1 bustina sciolta sulla lingua", perDose: "400 mg di magnesio", avvertenze: "Sopra i 250 mg al giorno il magnesio può avere effetto lassativo." },
  "kos-zinco-60": { prezzo: 8.89, pezzi: 60, dosiGiorno: 1, doseGiorno: "1 compressa, ai pasti", perDose: "12,5 mg di zinco", avvertenze: "Solo per adulti." },
  "longlife-zinc-25": { prezzo: 13.69, pezzi: 100, dosiGiorno: 0.5, doseGiorno: "½ compressa, al pasto", perDose: "12,5 mg di zinco", senzaGlutine: true, vegano: true },
  "colours-of-life-zinco-15": { prezzo: 14.89, pezzi: 120, dosiGiorno: 1, doseGiorno: "1 compressa", perDose: "15 mg di zinco", senzaGlutine: true, senzaLattosio: true, vegano: true },
  "massigen-magnesio-potassio": { prezzo: 5.99, pezzi: 30, dosiGiorno: 3, doseGiorno: "3 bustine, dopo i pasti", perDose: "magnesio e potassio, con vitamine C, E e A (per bustina: 112,5 mg di magnesio, 300 mg di potassio)", avvertenze: "Con malattie dei reni, in gravidanza o allattamento chiedere al medico.", senzaGlutine: true, senzaLattosio: true },
  "supradyn-magnesio-potassio-14": { prezzo: 8.1, pezzi: 14, dosiGiorno: 1, doseGiorno: "1 bustina", perDose: "225 mg di magnesio, 300 mg di potassio, vitamine B e C", senzaGlutine: true, senzaLattosio: true, vegano: true },
  "swisse-magnesio-potassio-forte": { prezzo: 26.69, pezzi: 48, dosiGiorno: 1, doseGiorno: "1 bustina in acqua", perDose: "225 mg di magnesio, 400 mg di potassio, con vitamina C, ferro e zinco", avvertenze: "Chiedere al medico se prendi altri integratori.", senzaGlutine: true },
  "enerzona-omega-3rx-180": { prezzo: 47.19, pezzi: 180, dosiGiorno: 8, doseGiorno: "da 1 a 10 mini capsule (indicazione tipica 8)", perDose: "con 8 capsule circa 2,5 g di EPA e DHA", avvertenze: "Non superare 5 g di EPA e DHA al giorno.", senzaGlutine: true },
  "redcare-omega3-forte-120": { prezzo: 19.49, pezzi: 120, dosiGiorno: 2, doseGiorno: "2 capsule", perDose: "olio di pesce con EPA e DHA (quantità in etichetta)", avvertenze: "Non adatto in gravidanza e allattamento.", senzaGlutine: true, senzaLattosio: true },
  "omega3-viti-tripla-azione-60": { prezzo: 6.99, pezzi: 60, dosiGiorno: 1, doseGiorno: "da 1 a 3 perle", perDose: "per perla 150 mg di EPA e 100 mg di DHA", senzaGlutine: true, senzaLattosio: true },
  "solgar-coenzima-q10": { prezzo: 26.19, pezzi: 30, dosiGiorno: 1, doseGiorno: "1 capsula vegetale", perDose: "30 mg di coenzima Q10" },
  "kos-coenzima-q10-30": { prezzo: 7.99, pezzi: 30, dosiGiorno: 2, doseGiorno: "da 1 a 2 capsule due volte al giorno", perDose: "10 mg di coenzima Q10 per capsula" },
  "redcare-coenzima-q10-2x120": { prezzo: 37.99, pezzi: 240, dosiGiorno: 1, doseGiorno: "1 capsula", perDose: "100 mg di coenzima Q10", avvertenze: "Non in gravidanza, allattamento o sotto i 18 anni.", senzaGlutine: true, senzaLattosio: true, vegano: true },
  "melatonina-viti-fast-60": { prezzo: 4.99, pezzi: 60, dosiGiorno: 1, doseGiorno: "1 compressa", perDose: "1 mg di melatonina" },
  "melatonina-viti-retard-60": { prezzo: 4.39, pezzi: 60, dosiGiorno: 1, doseGiorno: "1 compressa", perDose: "1 mg di melatonina a rilascio prolungato, con vitamina B6", senzaGlutine: true, senzaLattosio: true },
  "zzzquil-natura-mango-60": { prezzo: 20.59, pezzi: 60, dosiGiorno: 1, doseGiorno: "1 gommosa, 30 minuti prima di dormire", perDose: "1 mg di melatonina, con vitamina B6, valeriana, camomilla e lavanda", avvertenze: "Dai 18 anni. Da prendere solo se puoi dormire almeno 6 ore.", senzaGlutine: true, senzaLattosio: true },
  "colours-of-life-collagene-marino": { prezzo: 15.89, pezzi: 30, dosiGiorno: 2, doseGiorno: "da 1 a 2 capsule, ai pasti", perDose: "800 mg di collagene di pesce con 2 capsule", senzaGlutine: true, senzaLattosio: true },
  "vital-proteins-collagen-284": { prezzo: 25.79, pezzi: 14, dosiGiorno: 1, doseGiorno: "20 g (circa 4 cucchiai)", perDose: "20 g di peptidi di collagene bovino", senzaGlutine: true },
  "swisse-collagene-liquido": { prezzo: 19.99, pezzi: 7, dosiGiorno: 1, doseGiorno: "1 flaconcino da bere", perDose: "5,1 g di collagene idrolizzato, con arancia rossa", avvertenze: "In gravidanza, allattamento o con farmaci chiedere al medico." },
  "supradyn-ricarica-35": { prezzo: 14.29, pezzi: 35, dosiGiorno: 1, doseGiorno: "1 compressa", perDose: "vitamine e minerali, tra cui 5 µg di vitamina D e 14 mg di ferro", avvertenze: "Contiene fenilalanina.", senzaGlutine: true, senzaLattosio: true, vitD: 5 },
  "multivitaminico-3plus-30": { prezzo: 11.59, pezzi: 30, dosiGiorno: 1, doseGiorno: "1 compressa", perDose: "vitamine e minerali, tra cui 10 µg di vitamina D e 7 mg di ferro", senzaGlutine: true, senzaLattosio: true, vitD: 10 },
  "trex-360-defender-120": { prezzo: 23.99, pezzi: 120, dosiGiorno: 1, doseGiorno: "1 compressa, non la sera", perDose: "vitamine e minerali, tra cui 10 µg di vitamina D, 7 mg di ferro e 152 mg di calcio", vitD: 10 },
  "stardea-vitamina-c-liposomiale": { prezzo: 14.49, pezzi: 60, dosiGiorno: 1, doseGiorno: "da 1 a 2 compresse", perDose: "500 mg di vitamina C liposomiale per compressa", avvertenze: "In gravidanza e allattamento chiedere al medico.", senzaGlutine: true, vegano: true },
  "inner-d3-k2-liposomiale": { prezzo: 17.29, pezzi: 60, dosiGiorno: 1, doseGiorno: "1 capsula", perDose: "50 µg (2000 UI) di vitamina D3 e 200 µg di vitamina K2", avvertenze: "Oltre 6–8 settimane solo con il parere del medico. Non in gravidanza e allattamento.", vitD: 50 },
  "altrient-liposomal-c": { prezzo: 114.69, pezzi: 60, dosiGiorno: 1, doseGiorno: "1 bustina", perDose: "1000 mg di vitamina C liposomiale", senzaGlutine: true, senzaLattosio: true },
  "ibsa-vitamina-b12-film": { prezzo: 18.29, pezzi: 30, dosiGiorno: 1, doseGiorno: "1 film sulla lingua", perDose: "500 µg di vitamina B12", avvertenze: "Non toccare il film con le mani bagnate.", senzaGlutine: true, senzaLattosio: true },
  "ibsa-melatonina-film": { prezzo: 12.39, pezzi: 30, dosiGiorno: 1, doseGiorno: "1 film, mezz'ora prima di dormire", perDose: "melatonina con vitamina B6, camomilla e lavanda (quantità in etichetta)", senzaGlutine: true, senzaLattosio: true },
  "sidevit-b12-stick": { prezzo: 19.99, pezzi: 20, dosiGiorno: 1, doseGiorno: "1 stick", perDose: "1000 µg di vitamina B12 e 400 µg di acido folico", senzaGlutine: true, senzaLattosio: true },
  "supradyn-energy-gommose": { prezzo: 12.19, pezzi: 70, dosiGiorno: 1, doseGiorno: "1 o 2 gommose", perDose: "per gommosa vitamina C, A, B12 e coenzima Q10", avvertenze: "Conservare sotto i 25 °C.", senzaGlutine: true, senzaLattosio: true },
  "supradyn-difese-gummy": { prezzo: 11.19, pezzi: 60, dosiGiorno: 2, doseGiorno: "2 gommose", perDose: "26 µg di vitamina D, 160 mg di vitamina C, 2 mg di zinco", avvertenze: "Dose alta di vitamina D: solo su consiglio del medico.", vitD: 26 },
  "orsella-multivitaminico-gommose": { prezzo: 7.99, pezzi: 60, dosiGiorno: 1, doseGiorno: "1 o 2 gommose", perDose: "8 vitamine, tra cui vitamina C, E, A, B6, B12 e acido folico" },
};

export function datiProdotto(id: string): DatiProdotto | null {
  return DATI_PRODOTTI[id] ?? null;
}

/** Euro al giorno alla dose indicata dal produttore; null se manca il prezzo o il numero di pezzi. */
export function costoAlGiorno(id: string): number | null {
  const d = DATI_PRODOTTI[id];
  if (!d || d.prezzo === null || !d.pezzi || !d.dosiGiorno) return null;
  return d.prezzo / (d.pezzi / d.dosiGiorno);
}

/** Per quanti giorni basta la confezione alla dose indicata. */
export function giorniConfezione(id: string): number | null {
  const d = DATI_PRODOTTI[id];
  if (!d || !d.pezzi || !d.dosiGiorno) return null;
  return Math.floor(d.pezzi / d.dosiGiorno);
}

export function euro(n: number): string {
  return new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
}

export function costoTesto(id: string): string | null {
  const c = costoAlGiorno(id);
  return c === null ? null : `circa ${euro(c)} al giorno`;
}

export type FormaProdotto = "bustine" | "capsule" | "compresse" | "gocce" | "polvere" | "gommose" | "film" | "liquido";

export const FORME: Record<FormaProdotto, string> = {
  bustine: "Bustine e stick",
  capsule: "Capsule",
  compresse: "Compresse",
  gocce: "Gocce",
  polvere: "Polvere",
  gommose: "Gommose",
  film: "Film sulla lingua",
  liquido: "Flaconcini",
};

export function formaProdotto(formato: string): FormaProdotto {
  const f = formato.toLowerCase();
  if (/gommos|gumm/.test(f)) return "gommose";
  if (/film/.test(f)) return "film";
  if (/goccie|gocce/.test(f)) return "gocce";
  if (/bustin|stick/.test(f)) return "bustine";
  if (/polvere/.test(f)) return "polvere";
  if (/capsul|perle/.test(f)) return "capsule";
  if (/compress|tavolett/.test(f)) return "compresse";
  if (/flaconcin|ml|liquid/.test(f)) return "liquido";
  return "compresse";
}

/** Il prodotto che costa meno al giorno nella sua categoria (solo se ne abbiamo almeno due confrontabili). */
export function piuEconomico(prodotti: ProdottoScaffale[]): string | null {
  const conCosto = prodotti.map((p) => ({ id: p.id, c: costoAlGiorno(p.id) })).filter((x): x is { id: string; c: number } => x.c !== null);
  if (conCosto.length < 2) return null;
  return conCosto.sort((a, b) => a.c - b.c)[0]!.id;
}

/** Le diciture dell'etichetta che servono a scegliere (filtri del Market). */
export function diciture(id: string): string[] {
  const d = DATI_PRODOTTI[id];
  if (!d) return [];
  return [d.senzaGlutine ? "Senza glutine" : null, d.senzaLattosio ? "Senza lattosio" : null, d.vegano ? "Vegano" : null].filter((x): x is string => x !== null);
}
