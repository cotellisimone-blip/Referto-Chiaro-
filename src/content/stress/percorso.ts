import type { StressPagina } from "./schema";
import { NHS_ALLEVIARE, NHS_INFORM_RILASSAMENTO, NHS_RESPIRO, WHO_GUIDA } from "./fonti";

/**
 * Il percorso «Rallentare» di due settimane (11/12/2026): autovalutazione → un gesto al giorno e un minuto di diario
 * la sera → foglio per il medico. I gesti vengono dalle guide dell'OMS e del servizio sanitario inglese; sono
 * abitudini generali, non una terapia, e nessuno è obbligatorio.
 */

export interface Gesto {
  /** Il gesto in una riga, all'imperativo gentile. */
  t: string;
  /** Perché, in una riga. */
  perche: string;
  /** Dove farlo nel sito, se c'è uno strumento. */
  href?: string;
}

export const GESTI_SETTIMANA_1_TITOLO = "Settimana 1 · Rallentare il corpo";
export const GESTI_SETTIMANA_2_TITOLO = "Settimana 2 · Fare spazio nella testa";

export const GESTI_STRESS: Gesto[] = [
  { t: "Due minuti di respiro con il cerchio, appena sveglio o in pausa pranzo.", perche: "L'espirazione lunga aiuta il corpo a rallentare.", href: "/prenditi-cura-di-te/stress#respiro" },
  { t: "Una camminata di quindici minuti, con il telefono in tasca.", perche: "Il movimento consuma la tensione accumulata.", href: "/prenditi-cura-di-te/movimento" },
  { t: "Il rilassamento muscolare guidato, prima di cena.", perche: "Insegna ai muscoli la differenza tra teso e sciolto.", href: "/prenditi-cura-di-te/stress#rilassamento" },
  { t: "Un'ora senza notifiche la sera: «non disturbare» dalle 21.", perche: "Ogni messaggio è un altro pensiero da elaborare." },
  { t: "Tre pause da cinque minuti nella giornata: alzati, muovi le spalle, guarda lontano.", perche: "Le pause brevi e frequenti proteggono più di una lunga.", href: "/prenditi-cura-di-te/stress#pausa" },
  { t: "Il caffè solo la mattina; nel pomeriggio acqua o una tisana senza caffeina.", perche: "La caffeina resta in circolo molte ore e alza l'allerta." },
  { t: "Rileggi la settimana nel diario: quali giorni sono andati meglio, e che cosa c'era?", perche: "Vedere che cosa aiuta te è il dato più utile.", href: "/area-personale/diari/stress" },
  { t: "Il quarto d'ora delle preoccupazioni, prima di cena, con un foglio.", perche: "Dare ai pensieri un tempo li tiene lontani dal letto.", href: "/prenditi-cura-di-te/stress/penso-troppo-la-sera" },
  { t: "Prima di dormire, scrivi tre cose andate bene oggi, anche piccole.", perche: "Sposta l'attenzione da quello che manca a quello che c'è." },
  { t: "Chiama o scrivi a una persona a cui vuoi bene, senza un motivo.", perche: "Il contatto con gli altri è tra le difese più forti contro lo stress." },
  { t: "Chiudi la giornata di lavoro con un gesto: la lista di domani, poi spegni.", perche: "La lista tiene il pensiero al posto tuo.", href: "/prenditi-cura-di-te/stress/non-riesco-a-staccare" },
  { t: "Venti minuti per qualcosa che ti piace e non ha uno scopo.", perche: "Il recupero ha bisogno anche di piacere." },
  { t: "Un «no» o un rinvio: una richiesta che oggi puoi rimandare o lasciare ad altri.", perche: "Ridurre il carico conta quanto recuperare." },
  { t: "Prepara il foglio per il medico e scegli i due gesti da tenere.", perche: "Le abitudini restano se sono poche e tue.", href: "/area-personale/diari/stress" },
];

export const PERCORSO_STRESS: StressPagina = {
  slug: "percorso-due-settimane",
  tipo: "percorso",
  porta: "Il percorso di due settimane",
  icona: "st-settimane",
  riga: "Un gesto piccolo al giorno, un minuto di diario la sera, un foglio da portare al medico alla fine. Gratis.",
  seoTitle: "Gestire lo stress in due settimane, gratis",
  metaDescription: "Percorso gratuito di due settimane contro lo stress: un gesto al giorno da spuntare, un minuto di diario la sera e un foglio da portare al medico alla fine.",
  titolo: "Due settimane per rallentare:",
  em: "un gesto al giorno, da spuntare.",
  inBreve: [
    "Prima: un'autovalutazione di due minuti, con domande scritte da noi, per mettere a fuoco come stai.",
    "Poi, per 14 giorni: un gesto piccolo al giorno, da spuntare, e un minuto di diario la sera per segnare come è andata.",
    "Alla fine: un foglio PDF per il medico, con l'andamento delle due settimane. Il sito descrive, non giudica.",
  ],
  sezioni: [
    {
      id: "passo-1",
      kicker: "Passo 1 · Oggi",
      titolo: "Un'autovalutazione di due minuti",
      blocchi: [
        {
          p: "Scegli quella che somiglia di più a quello che vivi. Sono domande scritte da noi, ispirate ai temi dei questionari usati dagli psicologi, con le fonti: non sono quei questionari e non danno una diagnosi, ma aiutano a dare un nome alle cose e a raccontarle al medico. Le risposte restano sul tuo telefono; se vuoi, aggiungi il risultato al foglio per il medico.",
        },
        { vai: { href: "/prenditi-cura-di-te/stress/autovalutazione-stress", titolo: "Quanto pesa lo stress", testo: "Otto domande sulle ultime due settimane: tensione, sonno, corpo, umore." } },
        { vai: { href: "/prenditi-cura-di-te/stress/autovalutazione-lavoro", titolo: "Quanto ti pesa il lavoro", testo: "Sei domande sulle tre dimensioni che l'OMS usa per descrivere il burnout." } },
      ],
    },
    {
      id: "passo-2",
      kicker: "Passo 2 · Per 14 giorni",
      titolo: "Un gesto al giorno, da spuntare",
      blocchi: [
        {
          p: "Ogni giorno un gesto piccolo, che richiede da due a venti minuti. La prima settimana lavora sul corpo, la seconda sui pensieri. Se un giorno salti, non importa: il gesto di domani è comunque lì. Le spunte restano solo su questo telefono, senza account.",
        },
        {
          punti: [
            "Comincia oggi: il contatore parte dal primo giorno che segni.",
            "Fai il gesto quando ti è più comodo, anche in due volte.",
            "Se un gesto non fa per te, sostituiscilo con uno della stessa settimana.",
            "Puoi mettere nel calendario del telefono un promemoria per la pausa, dalla pagina dello stress.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "passo-3",
      kicker: "Passo 2 · Ogni sera",
      titolo: "Un minuto di diario",
      blocchi: [
        {
          p: "La sera, un minuto: quanto è stata pesante la giornata da 0 a 10, come hai dormito la notte prima, che cosa ha pesato di più (lavoro, famiglia, salute, soldi, un'attesa), dove l'hai sentito nel corpo e quale gesto hai fatto. Il sito calcola la media, i giorni più pesanti, che cosa torna più spesso e che cosa hai fatto per te.",
        },
        { vai: { href: "/area-personale/diari/stress", titolo: "Apri il diario dello stress", testo: "Nell'area personale, gratis. C'è anche un account di prova con due settimane di esempio." } },
        { vai: { href: "/diari/stress", titolo: "Preferisci la carta?", testo: "Il diario da stampare e la guida in cinque passi." } },
      ],
    },
    {
      id: "passo-4",
      kicker: "Passo 3 · Alla fine",
      titolo: "Il foglio per il medico",
      blocchi: [
        {
          p: "Dopo due settimane, dal diario scarichi un foglio PDF di una pagina: la media della pesantezza, i giorni più difficili, che cosa ha pesato di più, i segnali nel corpo, le notti, i gesti fatti, e se vuoi il risultato dell'autovalutazione. Al medico serve per vedere l'andamento invece di un ricordo: è più facile capire insieme che cosa fare.",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Il sito non giudica",
            testo: "Il foglio descrive quello che hai scritto: medie e conteggi, senza dire se vanno bene o male e senza proporre cure. Le valutazioni le fa il medico, con te.",
          },
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Se durante il percorso compaiono pensieri di farti del male, interrompi e chiama subito il 112."],
    presto: [
      "Dopo due settimane la pesantezza resta alta quasi tutti i giorni.",
      "Il sonno, l'appetito o la voglia di fare peggiorano invece di migliorare.",
    ],
  },
  autovalutazione: "autovalutazione-stress",
  domande: [
    "Le ho portato il foglio delle ultime due settimane: che cosa nota?",
    "Ci sono esami da fare per escludere cause fisiche della stanchezza o della tensione?",
    "Mi consiglia un percorso con uno psicologo? Pubblico o privato?",
    "Quali segnali mi devono far tornare da lei prima?",
  ],
  faq: [
    {
      d: "Devo fare tutti i gesti?",
      r: "No. Sono proposte. Conta di più farne pochi con costanza che tutti una volta sola. Alla fine del percorso ti chiediamo di sceglierne due da tenere.",
    },
    {
      d: "Il percorso sostituisce uno psicologo?",
      r: "No. È un modo strutturato per provare le abitudini che le guide indicano per lo stress di tutti i giorni e per arrivare dal medico con qualcosa in mano. Se lo stress pesa molto o dura, serve un professionista.",
    },
    {
      d: "Chi vede le mie spunte e il mio diario?",
      r: "Le spunte restano solo su questo telefono. Il diario sta nella tua area personale, protetta; il foglio PDF lo scarichi tu e decidi tu a chi darlo.",
    },
  ],
  correlate: ["non-riesco-a-staccare", "penso-troppo-la-sera", "quando-chiedere-aiuto"],
  ricerche: ["come gestire lo stress", "percorso stress", "ridurre lo stress", "esercizi per lo stress", "diario dello stress", "programma antistress gratis"],
  fonti: [WHO_GUIDA, NHS_ALLEVIARE, NHS_RESPIRO, NHS_INFORM_RILASSAMENTO],
  aggiornato: "2026-12-11",
  revisione: { stato: "bozza" },
};
