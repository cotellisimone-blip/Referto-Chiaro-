/**
 * Dati degli strumenti gratuiti del passo 5 (5/12/2026, «60 miglioramenti», sezione 1). BOZZE da revisione medica:
 * numeri di riferimento pubblici (LARN 2014 della SINU, OMS, National Sleep Foundation), valori indicativi per
 * porzione arrotondati. Gli strumenti fanno conti e mostrano le tabelle di riferimento: non dicono che cosa fare.
 */

/** Fibre per porzione, valori indicativi arrotondati (tabelle di composizione degli alimenti, CREA). */
export const CIBI_FIBRE: { id: string; nome: string; porzione: string; g: number; gruppo: "Legumi" | "Cereali" | "Frutta" | "Verdura" | "Frutta secca" }[] = [
  { id: "fagioli", nome: "Fagioli cotti", porzione: "150 g, un piatto", g: 9, gruppo: "Legumi" },
  { id: "ceci", nome: "Ceci cotti", porzione: "150 g", g: 9, gruppo: "Legumi" },
  { id: "lenticchie", nome: "Lenticchie cotte", porzione: "150 g", g: 8, gruppo: "Legumi" },
  { id: "piselli", nome: "Piselli cotti", porzione: "150 g", g: 7, gruppo: "Legumi" },
  { id: "pasta-int", nome: "Pasta integrale", porzione: "80 g a crudo", g: 6, gruppo: "Cereali" },
  { id: "pasta", nome: "Pasta di semola", porzione: "80 g a crudo", g: 2, gruppo: "Cereali" },
  { id: "pane-int", nome: "Pane integrale", porzione: "50 g, una fetta", g: 3.5, gruppo: "Cereali" },
  { id: "pane", nome: "Pane bianco", porzione: "50 g", g: 1.5, gruppo: "Cereali" },
  { id: "avena", nome: "Fiocchi d'avena", porzione: "30 g", g: 3, gruppo: "Cereali" },
  { id: "riso", nome: "Riso", porzione: "80 g a crudo", g: 1, gruppo: "Cereali" },
  { id: "mela", nome: "Mela, con la buccia", porzione: "1 media, 150 g", g: 3, gruppo: "Frutta" },
  { id: "pera", nome: "Pera", porzione: "1 media, 150 g", g: 5, gruppo: "Frutta" },
  { id: "arancia", nome: "Arancia", porzione: "1 media, 150 g", g: 2.5, gruppo: "Frutta" },
  { id: "banana", nome: "Banana", porzione: "1 media, 120 g", g: 2, gruppo: "Frutta" },
  { id: "kiwi", nome: "Kiwi", porzione: "1, 100 g", g: 2, gruppo: "Frutta" },
  { id: "prugne", nome: "Prugne secche", porzione: "30 g, 4–5 prugne", g: 2, gruppo: "Frutta" },
  { id: "carciofi", nome: "Carciofi", porzione: "200 g", g: 10, gruppo: "Verdura" },
  { id: "broccoli", nome: "Broccoli o cavolfiore", porzione: "200 g", g: 6, gruppo: "Verdura" },
  { id: "carote", nome: "Carote", porzione: "100 g", g: 3, gruppo: "Verdura" },
  { id: "spinaci", nome: "Spinaci", porzione: "200 g", g: 4, gruppo: "Verdura" },
  { id: "zucchine", nome: "Zucchine", porzione: "200 g", g: 2.5, gruppo: "Verdura" },
  { id: "insalata", nome: "Insalata", porzione: "80 g, una ciotola", g: 1, gruppo: "Verdura" },
  { id: "patate", nome: "Patate", porzione: "200 g", g: 3, gruppo: "Verdura" },
  { id: "mandorle", nome: "Mandorle", porzione: "30 g, una manciata", g: 4, gruppo: "Frutta secca" },
  { id: "noci", nome: "Noci", porzione: "30 g", g: 2, gruppo: "Frutta secca" },
];

/** LARN 2014: per gli adulti l'obiettivo indicato è di almeno 25 g di fibra al giorno. */
export const FIBRE_OBIETTIVO = 25;

/** Proteine per porzione, valori indicativi arrotondati. */
export const CIBI_PROTEINE: { nome: string; porzione: string; g: number }[] = [
  { nome: "Uovo", porzione: "1 uovo", g: 7 },
  { nome: "Legumi cotti", porzione: "150 g", g: 10 },
  { nome: "Pesce", porzione: "150 g", g: 30 },
  { nome: "Carne magra", porzione: "100 g", g: 22 },
  { nome: "Yogurt greco", porzione: "150 g", g: 14 },
  { nome: "Latte", porzione: "un bicchiere, 200 ml", g: 7 },
  { nome: "Parmigiano", porzione: "30 g", g: 10 },
  { nome: "Tofu", porzione: "100 g", g: 12 },
  { nome: "Pasta", porzione: "80 g a crudo", g: 9 },
  { nome: "Mandorle", porzione: "30 g", g: 6 },
];

/** LARN 2014: assunzione raccomandata di proteine per gli adulti 0,9 g per kg al giorno; dai 60 anni 1,1 g per kg. */
export function proteineGiorno(kg: number, eta: number): { fattore: number; g: number } | null {
  if (!Number.isFinite(kg) || !Number.isFinite(eta) || kg < 30 || kg > 250 || eta < 18 || eta > 110) return null;
  const fattore = eta >= 60 ? 1.1 : 0.9;
  return { fattore, g: Math.round(kg * fattore) };
}

/** BMI, fasce dell'OMS per gli adulti. */
export const FASCE_BMI = [
  { da: 0, a: 18.5, nome: "Sottopeso" },
  { da: 18.5, a: 25, nome: "Normopeso" },
  { da: 25, a: 30, nome: "Sovrappeso" },
  { da: 30, a: 99, nome: "Obesità" },
] as const;

export function bmi(kg: number, cm: number): number | null {
  if (!Number.isFinite(kg) || !Number.isFinite(cm) || kg < 30 || kg > 250 || cm < 120 || cm > 230) return null;
  return Math.round((kg / (cm / 100) ** 2) * 10) / 10;
}

/** Circonferenza della vita: soglie usate dall'OMS e dal Ministero della Salute per gli adulti europei. */
export const GIROVITA = {
  donna: { aumentato: 80, alto: 88 },
  uomo: { aumentato: 94, alto: 102 },
} as const;

/** Ore di sonno consigliate per età (National Sleep Foundation, 2015). */
export const ORE_SONNO: { eta: string; ore: string }[] = [
  { eta: "1–2 anni", ore: "11–14 ore" },
  { eta: "3–5 anni", ore: "10–13 ore" },
  { eta: "6–13 anni", ore: "9–11 ore" },
  { eta: "14–17 anni", ore: "8–10 ore" },
  { eta: "18–64 anni", ore: "7–9 ore" },
  { eta: "65 anni e più", ore: "7–8 ore" },
];

/** OMS 2020: adulti 150–300 minuti a settimana di attività moderata (o 75–150 intensa), più rinforzo muscolare 2 giorni. */
export const MOVIMENTO_OBIETTIVO = 150;

/** «Sommali» (punto 1.6): limiti massimi di assunzione per gli adulti stabiliti dall'EFSA, da tutte le fonti. */
export const LIMITI_EFSA: { id: string; nome: string; unita: string; limite: number; nota?: string }[] = [
  { id: "vitD", nome: "Vitamina D", unita: "µg", limite: 100, nota: "Le gocce spesso indicano le UI: 40 UI = 1 µg." },
  { id: "zinco", nome: "Zinco", unita: "mg", limite: 25 },
  { id: "magnesio", nome: "Magnesio (solo da integratori)", unita: "mg", limite: 250, nota: "Il limite riguarda solo il magnesio degli integratori, non quello dei cibi." },
  { id: "b6", nome: "Vitamina B6", unita: "mg", limite: 12 },
  { id: "folico", nome: "Acido folico (da integratori)", unita: "µg", limite: 1000 },
  { id: "vitA", nome: "Vitamina A", unita: "µg", limite: 3000 },
  { id: "ferro", nome: "Ferro", unita: "mg", limite: 40, nota: "Per il ferro l'EFSA indica un «livello sicuro» di 40 mg al giorno da tutte le fonti." },
];

/** Menù di esempio di una settimana, per stagione (punto 1.14): idee, non una dieta. */
export const MENU_STAGIONE: { mesi: number[]; nome: string; giorni: string[] }[] = [
  {
    mesi: [12, 1, 2],
    nome: "Inverno",
    giorni: [
      "Pasta e fagioli · Merluzzo al forno con broccoli",
      "Minestrone con farro · Frittata con spinaci",
      "Risotto alla zucca · Lenticchie in umido con pane integrale",
      "Pasta integrale al pomodoro · Pollo con cavolfiore",
      "Zuppa di ceci · Salmone con finocchi",
      "Polenta con funghi · Uova e verdure cotte",
      "Pasta al ragù · Minestra di verdure e parmigiano",
    ],
  },
  {
    mesi: [3, 4, 5],
    nome: "Primavera",
    giorni: [
      "Pasta con piselli · Sgombro con insalata",
      "Risotto agli asparagi · Frittata con erbette",
      "Pasta integrale e fave · Tacchino con carote",
      "Orzo con verdure · Ceci e spinaci",
      "Pasta ai carciofi · Pesce al forno e patate",
      "Minestra di legumi · Uova con asparagi",
      "Lasagne alle verdure · Insalata con fagioli",
    ],
  },
  {
    mesi: [6, 7, 8],
    nome: "Estate",
    giorni: [
      "Insalata di farro e pomodori · Pesce alla griglia e zucchine",
      "Pasta fredda con verdure · Mozzarella e insalata",
      "Insalata di riso con legumi · Frittata con peperoni",
      "Pasta al pomodoro fresco · Tonno e fagiolini",
      "Panzanella · Pollo e melanzane",
      "Insalata di lenticchie · Pesce e insalata mista",
      "Pasta integrale alle zucchine · Uova e pomodori",
    ],
  },
  {
    mesi: [9, 10, 11],
    nome: "Autunno",
    giorni: [
      "Pasta e ceci · Orata con verdure al forno",
      "Risotto ai funghi · Fagioli e cavolo nero",
      "Zuppa di lenticchie · Frittata con zucca",
      "Pasta integrale con broccoli · Pollo e carote",
      "Minestrone · Salmone e spinaci",
      "Polenta con legumi · Uova e verdure",
      "Pasta al forno con verdure · Zuppa di farro",
    ],
  },
];

export function menuDiStagione(d = new Date()) {
  const m = d.getMonth() + 1;
  return MENU_STAGIONE.find((x) => x.mesi.includes(m)) ?? MENU_STAGIONE[0]!;
}
