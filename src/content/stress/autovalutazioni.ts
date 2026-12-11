import type { StressAutovalutazione } from "./schema";
import { NHS_STRESS, WHO_BURNOUT, WHO_STRESS } from "./fonti";

/**
 * Le autovalutazioni della sezione stress (11/12/2026). Domande SCRITTE DA NOI sui temi dei questionari usati dagli
 * psicologi, senza ricopiarli (la Perceived Stress Scale e il Maslach Burnout Inventory hanno una forma ufficiale e, il
 * secondo, una licenza). Non sono validate: orientano e aiutano a parlarne con il medico, non fanno diagnosi.
 *
 * La domanda sui pensieri di farsi del male non entra nel punteggio: serve solo a mostrare SUBITO dove chiedere aiuto.
 */

const OGGI = "2026-12-11";
const BOZZA = { stato: "bozza" } as const;
const FREQ = [
  { l: "Mai o quasi mai", v: 0 },
  { l: "Qualche volta", v: 1 },
  { l: "Spesso", v: 2 },
  { l: "Quasi sempre", v: 3 },
];
const PSS = { ente: "Cohen S, Kamarck T, Mermelstein R", titolo: "A global measure of perceived stress, J Health Soc Behav 1983", url: "https://pubmed.ncbi.nlm.nih.gov/6668417/" };
const MASLACH = { ente: "Maslach C, Leiter MP", titolo: "Understanding the burnout experience, World Psychiatry 2016", url: "https://pubmed.ncbi.nlm.nih.gov/27265691/" };

const PENSIERI = {
  id: "pensieri",
  t: "Ti è capitato di pensare che sarebbe meglio non esserci, o di farti del male?",
  aiuto: "Questa risposta non entra nel risultato: serve a mostrarti subito dove trovare aiuto, se ti serve.",
  opzioni: [
    { l: "No", v: 0 },
    { l: "Qualche volta", v: 1 },
    { l: "Spesso", v: 2 },
  ],
  contaNelPunteggio: false,
};
const AVVISO_PENSIERI = {
  domanda: "pensieri",
  daValore: 1,
  tono: "attenzione" as const,
  titolo: "Parlane oggi con qualcuno",
  testo: "Hai scritto che ti capita di pensare di non esserci o di farti del male. Non sei solo: se sei in pericolo adesso chiama il 112. Puoi parlarne oggi con il tuo medico o con una persona di fiducia; Telefono Amico ascolta per telefono e in chat.",
};

export const AUTOVALUTAZIONI_STRESS: StressAutovalutazione[] = [
  {
    slug: "autovalutazione-stress",
    porta: "Quanto pesa lo stress",
    titolo: "Quanto pesa lo stress",
    em: "in questo periodo?",
    seoTitle: "Test sullo stress: quanto ti pesa adesso",
    metaDescription: "Otto domande scritte da noi su tensione, sonno, corpo e umore delle ultime due settimane. Gratis, le risposte restano sul tuo telefono. Non è una diagnosi.",
    intro: "Otto domande sulle ultime due settimane: tensione, testa che non si ferma, sonno, corpo, umore. Il risultato non è un punteggio ufficiale né una diagnosi, ma ti aiuta a mettere a fuoco come stai e a raccontarlo al medico.",
    periodo: "Pensa alle ultime due settimane",
    ispirazione: {
      nome: "i temi della Perceived Stress Scale (PSS) di Cohen e i segnali dello stress descritti dal servizio sanitario inglese",
      nota: "Le domande sono nostre e non sono state validate: seguono i temi della PSS, che misura quanto una persona sente la propria vita imprevedibile e sovraccarica, senza ricopiarne le frasi. Non danno una diagnosi: la valutazione la fa il medico.",
    },
    domande: [
      { id: "tensione", t: "Ti sei sentito teso, nervoso o sotto pressione?", opzioni: FREQ },
      { id: "troppo", t: "Hai avuto la sensazione che le cose da fare fossero più di quelle che riuscivi a reggere?", opzioni: FREQ },
      { id: "staccare", t: "Hai fatto fatica a staccare la testa, anche nel tempo libero?", opzioni: FREQ },
      { id: "sonno", t: "I pensieri o la tensione ti hanno fatto dormire male?", opzioni: FREQ },
      { id: "corpo", t: "Hai sentito la tensione nel corpo: collo, mascella, stomaco, mal di testa?", opzioni: FREQ },
      { id: "irritabile", t: "Ti sei sentito irritabile, o hai perso la pazienza per poco?", opzioni: FREQ },
      {
        id: "piacere",
        t: "Hai fatto fatica a provare piacere o interesse per le cose che di solito ti piacciono?",
        aiuto: "Insieme a un umore basso che dura, è un segnale di cui parlare con il medico.",
        opzioni: FREQ,
      },
      PENSIERI,
    ],
    fasce: [
      { min: 0, max: 6, titolo: "Poco stress in questo periodo", testo: "Dalle tue risposte lo stress, in queste due settimane, si fa sentire poco. Le abitudini che ti proteggono sono preziose: il percorso di due settimane può aiutarti a tenerle." },
      { min: 7, max: 13, titolo: "Uno stress che si fa sentire", testo: "Dalle tue risposte lo stress, in queste due settimane, pesa in modo chiaro. Il percorso di due settimane è pensato proprio per questo: un gesto al giorno e il diario la sera. Se dura o peggiora, parlane con il medico." },
      { min: 14, max: 21, titolo: "Uno stress che pesa molto", testo: "Dalle tue risposte lo stress, in queste due settimane, pesa molto su sonno, corpo e umore. Vale la pena parlarne presto con il medico, portando il risultato e, se puoi, qualche giorno di diario. Non serve farcela da solo." },
    ],
    avvisi: [
      AVVISO_PENSIERI,
      {
        domanda: "piacere",
        daValore: 2,
        tono: "nota",
        titolo: "Il piacere che manca",
        testo: "Fare fatica a provare piacere per le cose di sempre, se dura da più di due settimane insieme a un umore basso, è un segnale da raccontare al medico: può valutare se c'è qualcosa di più dello stress.",
      },
    ],
    poi: [
      { href: "/prenditi-cura-di-te/stress/percorso-due-settimane", label: "Il percorso di due settimane" },
      { href: "/prenditi-cura-di-te/stress/quando-chiedere-aiuto", label: "Quando e a chi chiedere aiuto" },
    ],
    fonti: [PSS, NHS_STRESS, WHO_STRESS],
    aggiornato: OGGI,
    revisione: BOZZA,
  },
  {
    slug: "autovalutazione-lavoro",
    porta: "Quanto ti pesa il lavoro",
    titolo: "Quanto ti pesa",
    em: "il lavoro?",
    seoTitle: "Test burnout: quanto ti pesa il lavoro",
    metaDescription: "Sei domande scritte da noi sulle tre dimensioni del burnout descritte dall'OMS: esaurimento, distacco, efficacia. Gratis. Non è una diagnosi.",
    intro: "Sei domande sulle ultime quattro settimane di lavoro, costruite sulle tre dimensioni con cui l'Organizzazione mondiale della sanità descrive il burnout: energie, distacco, efficacia. Non è una diagnosi: ti aiuta a dare un nome alla fatica e a parlarne.",
    periodo: "Pensa alle ultime quattro settimane di lavoro",
    ispirazione: {
      nome: "le tre dimensioni del burnout descritte dall'OMS nell'ICD-11 e studiate da Maslach",
      nota: "Le domande sono nostre e non sono state validate: seguono le tre dimensioni descritte dall'OMS (esaurimento, distacco o cinismo, minore efficacia), senza ricopiare il Maslach Burnout Inventory, che ha una forma ufficiale e una licenza. Non fanno diagnosi: la valutazione la fa il medico.",
    },
    domande: [
      { id: "mattino", t: "Ti sei svegliato già stanco al pensiero della giornata di lavoro?", opzioni: FREQ },
      { id: "scarico", t: "A fine giornata ti sei sentito completamente scarico, senza energie per altro?", opzioni: FREQ },
      { id: "distacco", t: "Hai sentito il lavoro lontano, come se non ti importasse più?", opzioni: FREQ },
      { id: "cinismo", t: "Ti sei scoperto più freddo o insofferente con colleghi, clienti o pazienti?", opzioni: FREQ },
      { id: "efficacia", t: "Hai avuto la sensazione di non combinare niente, anche lavorando molto?", opzioni: FREQ },
      { id: "concentrazione", t: "Hai fatto più fatica del solito a concentrarti o a ricordare le cose?", opzioni: FREQ },
      PENSIERI,
    ],
    fasce: [
      { min: 0, max: 5, titolo: "Il lavoro pesa poco, adesso", testo: "Dalle tue risposte il lavoro, in queste settimane, non toglie troppe energie. Proteggere il recupero ogni sera aiuta a restare così." },
      { min: 6, max: 11, titolo: "Il lavoro si fa sentire", testo: "Dalle tue risposte il lavoro, in queste settimane, pesa su energie e motivazione. Vale la pena costruire confini più chiari e, se puoi, parlarne con chi organizza il tuo lavoro. Il percorso di due settimane può aiutare." },
      { min: 12, max: 18, titolo: "Il lavoro pesa molto", testo: "Dalle tue risposte la fatica da lavoro, in queste settimane, è forte su tutte e tre le dimensioni. Parlane presto con il medico, anche per escludere altre cause della stanchezza, e valuta un sostegno psicologico. Non è una debolezza tua." },
    ],
    avvisi: [AVVISO_PENSIERI],
    poi: [
      { href: "/prenditi-cura-di-te/stress/sempre-stanco-e-svuotato", label: "Mi sento svuotato dal lavoro" },
      { href: "/prenditi-cura-di-te/stress/non-riesco-a-staccare", label: "Non riesco a staccare" },
    ],
    fonti: [MASLACH, WHO_BURNOUT, NHS_STRESS],
    aggiornato: OGGI,
    revisione: BOZZA,
  },
];
