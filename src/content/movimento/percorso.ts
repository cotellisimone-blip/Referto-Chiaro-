import type { MovimentoPagina } from "./schema";
import { NHS_ADULTI, NHS_FORZA, SALUTE_LINEE, WHO_LINEE_GUIDA } from "./fonti";

/**
 * Il percorso di otto settimane (12/12/2026, punto 4): tre livelli, una cosa nuova a settimana, tre sedute da spuntare.
 * La settimana non avanza da sola con il calendario: si passa alla successiva quando si sono fatte almeno due sedute su
 * tre, altrimenti il sito propone di ripeterla (la «ripresa se salti»). Sono abitudini generali dalle linee guida OMS,
 * non una scheda di allenamento.
 */

export type LivelloId = "partire" | "crescere" | "consolidare";

export interface SettimanaPercorso {
  /** La cosa nuova della settimana, in poche parole. */
  t: string;
  /** Le tre sedute della settimana. */
  sedute: [string, string, string];
  /** Perché, in una riga. */
  perche: string;
  /** Dove trovare lo strumento o la pagina che serve, se c'è. */
  href?: string;
}

export interface Livello {
  id: LivelloId;
  nome: string;
  per: string;
  /** Dove arrivi alla fine delle otto settimane. */
  arrivo: string;
  settimane: SettimanaPercorso[];
}

const FORZA = "/prenditi-cura-di-te/movimento/esercizi-di-forza-a-casa";
const EQ = "/prenditi-cura-di-te/movimento/equilibrio-e-cadute";
const INT = "/prenditi-cura-di-te/movimento/quanto-e-intenso";

export const LIVELLI: Livello[] = [
  {
    id: "partire",
    nome: "Partire",
    per: "Per chi oggi si muove poco o niente, riprende dopo una malattia o ha più di 75 anni.",
    arrivo: "Venti minuti di cammino quasi ogni giorno e due sedute di forza a settimana.",
    settimane: [
      { t: "Dieci minuti a passo comodo", sedute: ["10 minuti di cammino", "10 minuti di cammino", "10 minuti di cammino"], perche: "Il primo obiettivo è esserci, non andare veloce." },
      { t: "Dodici minuti, e le scale", sedute: ["12 minuti di cammino", "12 minuti di cammino", "Un piano di scale invece dell'ascensore, due volte"], perche: "Piccoli aumenti, che il corpo quasi non nota." },
      { t: "La prima seduta di forza", sedute: ["15 minuti di cammino", "Alzarsi dalla sedia 5 volte, piegamenti al muro 5 volte", "15 minuti di cammino"], perche: "I muscoli delle gambe sono la base dell'autonomia.", href: FORZA },
      { t: "Ogni ora, in piedi", sedute: ["15 minuti di cammino", "Forza: sedia, muro, punte, 6 volte ciascuno", "15 minuti di cammino e alzarsi ogni ora"], perche: "Spezzare il tempo seduti aiuta anche chi cammina." },
      { t: "Un poco più svelto", sedute: ["18 minuti, gli ultimi 5 più svelti", "Forza: sedia, muro, punte, 8 volte", "18 minuti di cammino"], perche: "Il test del parlare ti dice quando sei a passo moderato.", href: INT },
      { t: "L'equilibrio", sedute: ["20 minuti di cammino", "Forza e su un piede vicino al lavello", "20 minuti di cammino"], perche: "L'equilibrio si allena come un muscolo.", href: EQ },
      { t: "Due volte in un giorno", sedute: ["Due camminate da 12 minuti nello stesso giorno", "Forza: 8 volte, due serie se riesci", "20 minuti di cammino"], perche: "I minuti si sommano, anche a pezzi." },
      { t: "La tua settimana", sedute: ["20 minuti a passo moderato", "Forza ed equilibrio", "20 minuti, poi scegli i due gesti da tenere"], perche: "Le abitudini restano se sono poche e tue." },
    ],
  },
  {
    id: "crescere",
    nome: "Crescere",
    per: "Per chi cammina già un po', o riprende dopo una pausa di qualche mese.",
    arrivo: "I 150 minuti della settimana, due giorni di forza e un po' di intensità.",
    settimane: [
      { t: "Venti minuti a passo svelto", sedute: ["20 minuti svelti", "20 minuti svelti", "20 minuti svelti"], perche: "Il passo moderato è quello che conta per il cuore.", href: INT },
      { t: "La forza, due volte", sedute: ["25 minuti svelti", "Forza: i sei esercizi, 8 volte", "Forza: i sei esercizi, 8 volte"], perche: "Due giorni di forza a settimana sono l'indicazione dell'OMS.", href: FORZA },
      { t: "Trenta minuti", sedute: ["30 minuti svelti", "Forza: 10 volte ciascuno", "30 minuti svelti"], perche: "Cinque giorni da trenta fanno i 150 minuti." },
      { t: "Un tratto in salita", sedute: ["30 minuti con una salita o le scale", "Forza: 10 volte, due serie", "30 minuti svelti"], perche: "Un po' di intensità allena il fiato più in fretta." },
      { t: "Alternare svelto e calmo", sedute: ["25 minuti: 1 minuto più svelto, 2 calmi", "Forza: 12 volte", "30 minuti svelti"], perche: "Un minuto intenso vale circa due moderati." },
      { t: "Equilibrio e scioltezza", sedute: ["30 minuti svelti", "Forza ed equilibrio: su un piede, tallone-punta", "35 minuti, anche in bici o a nuoto"], perche: "Cambiare attività allena muscoli diversi.", href: EQ },
      { t: "Un'attività nuova", sedute: ["Prova un'attività nuova: bici, ballo, piscina, un gruppo di cammino", "Forza: 12 volte, due serie", "35 minuti svelti"], perche: "Il piacere è quello che fa durare un'abitudine." },
      { t: "La tua settimana", sedute: ["40 minuti svelti", "Forza ed equilibrio", "30 minuti con un tratto intenso, poi scegli che cosa tenere"], perche: "Alla fine hai i minuti della settimana e un'abitudine tua." },
    ],
  },
  {
    id: "consolidare",
    nome: "Consolidare",
    per: "Per chi fa già i 150 minuti e vuole più fiato, più forza e più costanza.",
    arrivo: "Fino a 300 minuti moderati o 150 intensi, forza tre volte, equilibrio sempre.",
    settimane: [
      { t: "Misurare la settimana", sedute: ["40 minuti, segnando la fatica nel diario", "Forza: i sei esercizi, 12 volte, due serie", "40 minuti"], perche: "Il diario mostra da dove parti davvero." },
      { t: "Più intensità", sedute: ["30 minuti con 6 tratti da 1 minuto intensi", "Forza: tre serie", "45 minuti moderati"], perche: "L'intensità migliora il fiato più del tempo in più.", href: INT },
      { t: "Pesi più grandi", sedute: ["45 minuti moderati", "Forza con bottiglie o zaino", "Forza con bottiglie o zaino"], perche: "I muscoli crescono se il lavoro cresce un poco.", href: FORZA },
      { t: "Settimana più leggera", sedute: ["30 minuti moderati", "Forza leggera", "30 minuti, attività che ti piace"], perche: "Ogni tanto una settimana più leggera aiuta il corpo a recuperare." },
      { t: "Tre giorni di forza", sedute: ["Forza: gambe e glutei", "Forza: schiena, petto, braccia", "Forza ed equilibrio"], perche: "Tre giorni di forza ed equilibrio sono l'indicazione dell'OMS dopo i 65 anni." },
      { t: "Una lunga", sedute: ["Una camminata o una pedalata di 60–90 minuti", "Forza", "30 minuti con tratti intensi"], perche: "Un'uscita lunga allena la resistenza." },
      { t: "In compagnia", sedute: ["Un'attività con altre persone", "Forza ed equilibrio", "45 minuti, intensità a scelta"], perche: "Chi si muove in gruppo smette meno spesso." },
      { t: "La tua settimana", sedute: ["La tua uscita preferita", "Forza ed equilibrio", "Scegli come continuare nei prossimi mesi"], perche: "Ora sai che cosa funziona per te." },
    ],
  },
];

export const PERCORSO_MOVIMENTO: MovimentoPagina = {
  slug: "percorso-otto-settimane",
  tipo: "percorso",
  porta: "Il percorso di otto settimane",
  icona: "mo-settimane",
  riga: "Tre livelli, una cosa nuova a settimana, tre sedute da spuntare. Se salti, la settimana si ripete. Gratis.",
  seoTitle: "Percorso di 8 settimane per muoversi di più",
  metaDescription: "Percorso gratuito di otto settimane per muoversi di più: tre livelli, tre sedute a settimana da spuntare, la ripresa se salti e il foglio per il medico.",
  titolo: "Otto settimane",
  em: "per un'abitudine che resta.",
  inBreve: [
    "Prima: due minuti di autovalutazione ti propongono il livello da cui partire, Partire, Crescere o Consolidare.",
    "Poi, per otto settimane: tre sedute a settimana da spuntare, con una sola cosa nuova ogni volta. Se salti, la settimana si ripete.",
    "Alla fine: il diario del movimento prepara un foglio per il medico con le settimane, i minuti e la fatica. Il sito descrive, non giudica.",
  ],
  sezioni: [
    {
      id: "passo-1",
      kicker: "Passo 1 · Oggi",
      titolo: "Scegli il livello",
      blocchi: [
        {
          p: "Sette domande, scritte da noi, sul movimento di oggi, sulle ore seduto e sulla salute. Alla fine il sito ti propone un livello e, se serve, ti dice di sentire prima il medico. Le risposte restano sul tuo telefono. Se preferisci, scegli tu il livello qui sotto: puoi sempre cambiarlo, e scendere di un livello non è un passo indietro.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/autovalutazione-da-dove-parti", titolo: "Da dove parti?", testo: "Sette domande, due minuti: il livello giusto e gli avvisi per il medico." } },
      ],
    },
    {
      id: "passo-2",
      kicker: "Passo 2 · Per otto settimane",
      titolo: "Tre sedute a settimana, da spuntare",
      blocchi: [
        {
          p: "Ogni settimana ha una cosa nuova e tre sedute, da fare nei giorni che preferisci. Quando ne hai fatte almeno due, passi alla settimana dopo. Se la settimana va storta, la ripeti: non si perde niente, e il passo successivo resta della misura giusta. Le spunte restano solo su questo telefono, senza account.",
        },
        {
          punti: [
            "Tra una seduta e l'altra lascia almeno un giorno, soprattutto per la forza.",
            "Nei giorni senza seduta, cammina come ti viene: conta tutto.",
            "Se senti dolore a un'articolazione, torna alla versione più facile.",
            "Puoi mettere nel calendario del telefono un promemoria per le sedute, dalla pagina Movimento.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "passo-3",
      kicker: "Passo 2 · Dopo ogni seduta",
      titolo: "Trenta secondi di diario",
      blocchi: [
        {
          p: "Dopo ogni uscita, trenta secondi: quanti minuti, che attività, quanta fatica da 0 a 10, se hai fatto forza o equilibrio, e i passi del giorno se li conti. Il diario calcola i minuti della settimana, quante settimane hai raggiunto i 150, i giorni di forza e la fatica media, e disegna il grafico.",
        },
        { vai: { href: "/area-personale/diari/movimento", titolo: "Apri il diario del movimento", testo: "Nell'area personale, gratis. C'è anche un account di prova con un mese di esempio." } },
        { vai: { href: "/diari/movimento", titolo: "Preferisci la carta?", testo: "Il diario da stampare e la guida in cinque passi." } },
      ],
    },
    {
      id: "passo-4",
      kicker: "Passo 3 · Alla fine",
      titolo: "Il foglio per il medico",
      blocchi: [
        {
          p: "Dopo otto settimane, dal diario scarichi un foglio PDF di una pagina: i minuti di ogni settimana, i giorni di forza ed equilibrio, la fatica, i passi, le attività più fatte. Al medico serve per vedere che cosa sei riuscito a fare e per decidere insieme come continuare, soprattutto se hai la pressione alta, il diabete o un problema al cuore.",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Il sito non giudica",
            testo: "Il foglio descrive quello che hai scritto: somme e medie, senza dire se vanno bene o male e senza proporre allenamenti. Le valutazioni le fa il medico, con te.",
          },
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Dolore al petto durante una seduta che non passa con il riposo: fermati e chiama il 112."],
    presto: ["Durante il percorso compaiono fiato corto sproporzionato, capogiri o un battito irregolare.", "Un dolore articolare peggiora di settimana in settimana."],
  },
  autovalutazione: "autovalutazione-da-dove-parti",
  domande: [
    "Le ho portato il foglio delle otto settimane: come continuo?",
    "Posso aumentare l'intensità, nel mio caso?",
    "Con questi risultati, cambia qualcosa negli esami o nella cura?",
  ],
  faq: [
    { d: "Se salto una settimana intera?", r: "La riprendi da dove eri. Il percorso avanza solo quando hai fatto almeno due sedute: così il passo dopo resta della misura giusta." },
    { d: "Posso cambiare livello a metà?", r: "Sì. Se è troppo facile sali, se è troppo faticoso scendi: le spunte fatte restano. Il livello giusto è quello che riesci a tenere." },
    { d: "Il percorso sostituisce un preparatore o un fisioterapista?", r: "No. È un modo semplice per costruire l'abitudine seguendo le linee guida generali. Con una malattia o un dolore, un professionista adatta gli esercizi a te." },
  ],
  correlate: ["parto-da-zero", "esercizi-di-forza-a-casa", "prima-di-cominciare"],
  ricerche: ["programma per iniziare a camminare", "piano attività fisica principianti", "8 settimane allenamento", "programma camminata", "iniziare a muoversi gratis"],
  fonti: [WHO_LINEE_GUIDA, SALUTE_LINEE, NHS_ADULTI, NHS_FORZA],
  aggiornato: "2026-12-12",
  revisione: { stato: "bozza" },
};
