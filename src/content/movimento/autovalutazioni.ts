import type { MovimentoAutovalutazione } from "./schema";
import { CDC_STEADI, NHS_ANZIANI, NHS_SEDUTI, SALUTE_LINEE_PATOLOGIE, WHO_LINEE_GUIDA } from "./fonti";

/**
 * Le autovalutazioni della sezione movimento (12/12/2026). Domande SCRITTE DA NOI:
 * - «Da dove parti» segue i temi dei questionari sull'attività fisica (IPAQ in forma breve) e del PAR-Q+ per gli avvisi,
 *   senza ricopiarli (il PAR-Q+ ha una forma ufficiale e regole d'uso). Il risultato è il livello del percorso.
 * - «Equilibrio» segue i temi della lista «Stay Independent» del programma STEADI dei CDC, senza ricopiarla.
 * Non sono validate: orientano, non danno un punteggio ufficiale né una diagnosi. Le domande sulla salute non entrano
 * nel punteggio: servono a mostrare gli avvisi per il medico.
 */

const OGGI = "2026-12-12";
const BOZZA = { stato: "bozza" } as const;

const IPAQ = { ente: "Craig CL e altri", titolo: "International Physical Activity Questionnaire: 12-country reliability and validity, Med Sci Sports Exerc 2003", url: "https://pubmed.ncbi.nlm.nih.gov/12900694/" };
const PARQ = { ente: "Warburton DER e altri", titolo: "The Physical Activity Readiness Questionnaire for Everyone (PAR-Q+), Health Fit J Can 2011", url: "https://pubmed.ncbi.nlm.nih.gov/22047993/" };
const STEADI_VAL = { ente: "Rubenstein LZ e altri", titolo: "Validation of a self-rated fall risk questionnaire, J Safety Res 2011", url: "https://pubmed.ncbi.nlm.nih.gov/22152262/" };

/** Il titolo della fascia dice il livello: lo legge anche il percorso (src/components/movimento/strumenti.tsx). */
export const FASCIA_LIVELLO: Record<string, "partire" | "crescere" | "consolidare"> = {
  "Livello consigliato: Partire": "partire",
  "Livello consigliato: Crescere": "crescere",
  "Livello consigliato: Consolidare": "consolidare",
};

export const AUTOVALUTAZIONI_MOVIMENTO: MovimentoAutovalutazione[] = [
  {
    slug: "autovalutazione-da-dove-parti",
    porta: "Da dove parti",
    titolo: "Da dove parti?",
    em: "Il livello giusto per te.",
    seoTitle: "Test: quanto ti muovi e da dove partire",
    metaDescription: "Sette domande scritte da noi su quanto ti muovi, quanto stai seduto e la tua salute: il livello del percorso da cui partire e quando sentire prima il medico.",
    intro: "Sette domande sulla tua settimana tipo: quanti giorni ti muovi, per quanto, con che fatica, quante ore stai seduto, e due domande sulla salute. Il risultato ti propone uno dei tre livelli del percorso di otto settimane e ti dice se è meglio sentire prima il medico.",
    periodo: "Pensa a una settimana tipo degli ultimi due mesi",
    ispirazione: {
      nome: "i temi dell'International Physical Activity Questionnaire (IPAQ) e, per gli avvisi, del PAR-Q+",
      nota: "Le domande sono nostre e non sono state validate: seguono i temi dell'IPAQ, che chiede giorni e minuti di attività, e del PAR-Q+, che individua chi è meglio senta il medico prima di cominciare, senza ricopiarne le frasi. Il livello è una proposta: puoi sempre cambiarlo.",
    },
    domande: [
      {
        id: "giorni",
        t: "In quanti giorni della settimana cammini a passo svelto, vai in bici o fai un'attività che ti scalda, per almeno dieci minuti?",
        opzioni: [
          { l: "Nessuno", v: 0 },
          { l: "1 o 2", v: 1 },
          { l: "3 o 4", v: 2 },
          { l: "5 o più", v: 3 },
        ],
      },
      {
        id: "minuti",
        t: "In quei giorni, quanti minuti in tutto, di solito?",
        opzioni: [
          { l: "Meno di 10", v: 0 },
          { l: "10–20", v: 1 },
          { l: "20–40", v: 2 },
          { l: "Più di 40", v: 3 },
        ],
      },
      {
        id: "forza",
        t: "Quante volte a settimana fai esercizi per i muscoli: pesi, elastico, esercizi a corpo libero, lavori pesanti?",
        opzioni: [
          { l: "Mai", v: 0 },
          { l: "Una", v: 1 },
          { l: "Due o più", v: 2 },
        ],
      },
      {
        id: "scale",
        t: "Come ti senti dopo due piani di scale a passo normale?",
        aiuto: "Una misura semplice del fiato di oggi.",
        opzioni: [
          { l: "Devo fermarmi a metà", v: 0 },
          { l: "Senza fiato in cima", v: 1 },
          { l: "Un po' affannato", v: 2 },
          { l: "Quasi come prima", v: 3 },
        ],
      },
      {
        id: "seduto",
        t: "Quante ore al giorno passi seduto, contando lavoro, auto e divano?",
        opzioni: [
          { l: "Più di 10", v: 0 },
          { l: "7–10", v: 1 },
          { l: "4–7", v: 2 },
          { l: "Meno di 4", v: 3 },
        ],
      },
      {
        id: "malattie",
        t: "Il medico ti ha detto che hai una di queste: malattia del cuore, dei polmoni o dei reni, diabete curato con insulina o compresse, pressione alta ancora non controllata?",
        aiuto: "Questa risposta non entra nel livello: serve a dirti se parlarne prima con il medico.",
        opzioni: [
          { l: "No", v: 0 },
          { l: "Sì", v: 1 },
        ],
        contaNelPunteggio: false,
      },
      {
        id: "sintomi",
        t: "Negli ultimi mesi ti è capitato, durante uno sforzo, di avere dolore al petto, fiato corto fuori misura, capogiri forti o di svenire?",
        aiuto: "Anche questa non entra nel livello.",
        opzioni: [
          { l: "No", v: 0 },
          { l: "Sì", v: 1 },
        ],
        contaNelPunteggio: false,
      },
    ],
    fasce: [
      {
        min: 0,
        max: 5,
        titolo: "Livello consigliato: Partire",
        testo: "Dalle tue risposte oggi ti muovi poco, e il guadagno più grande è proprio il primo passo. Il livello «Partire» comincia da dieci minuti di cammino tre volte a settimana e aggiunge una cosa alla volta.",
      },
      {
        min: 6,
        max: 10,
        titolo: "Livello consigliato: Crescere",
        testo: "Dalle tue risposte ti muovi già un po'. Il livello «Crescere» ti porta in otto settimane verso i 150 minuti della settimana indicati dall'OMS, con due giorni di forza e un po' di intensità.",
      },
      {
        min: 11,
        max: 14,
        titolo: "Livello consigliato: Consolidare",
        testo: "Dalle tue risposte ti muovi già con regolarità. Il livello «Consolidare» lavora su fiato, forza ed equilibrio, verso i 300 minuti moderati o i 150 intensi della settimana.",
      },
    ],
    avvisi: [
      {
        domanda: "sintomi",
        daValore: 1,
        tono: "attenzione",
        titolo: "Prima senti il medico",
        testo: "Hai scritto che durante uno sforzo hai avuto dolore al petto, fiato corto fuori misura, capogiri forti o uno svenimento. Prima di cominciare il percorso parlane con il medico. Se il dolore al petto torna e non passa, chiama il 112.",
      },
      {
        domanda: "malattie",
        daValore: 1,
        tono: "nota",
        titolo: "Una parola con il medico",
        testo: "Con una malattia del cuore, dei polmoni o dei reni, il diabete in cura o la pressione non ancora controllata, è bene chiedere al medico come muoverti in sicurezza. Il foglio «Prima di cominciare» prepara le domande.",
      },
    ],
    poi: [
      { href: "/prenditi-cura-di-te/movimento/percorso-otto-settimane", label: "Il percorso di otto settimane" },
      { href: "/prenditi-cura-di-te/movimento/prima-di-cominciare", label: "Il foglio «Prima di cominciare»" },
    ],
    fonti: [IPAQ, PARQ, WHO_LINEE_GUIDA, SALUTE_LINEE_PATOLOGIE],
    aggiornato: OGGI,
    revisione: BOZZA,
  },
  {
    slug: "autovalutazione-equilibrio",
    porta: "Il tuo equilibrio",
    titolo: "Il tuo equilibrio,",
    em: "in dieci domande.",
    seoTitle: "Test sull'equilibrio e il rischio di cadere",
    metaDescription: "Dieci domande scritte da noi, ispirate alla lista dei CDC, su cadute, equilibrio, forza e farmaci. Gratis, resta sul tuo telefono. Non è una diagnosi.",
    intro: "Dieci domande con risposta sì o no su cadute, equilibrio, forza delle gambe, farmaci e casa. Non misurano il rischio come farebbe un medico, ma ti aiutano a capire se parlarne alla prossima visita e da quali esercizi cominciare.",
    periodo: "Pensa all'ultimo anno",
    ispirazione: {
      nome: "i temi della lista «Stay Independent» del programma STEADI dei Centri per il controllo delle malattie americani (CDC)",
      nota: "Le domande sono nostre e non sono state validate: seguono i temi della lista dei CDC, che chiede di cadute, equilibrio, forza e farmaci, senza ricopiarne le frasi né i punteggi. Il risultato non è una diagnosi: la valutazione del rischio la fa il medico.",
    },
    domande: [
      { id: "caduto", t: "Sei caduto nell'ultimo anno?", opzioni: [{ l: "No", v: 0 }, { l: "Sì", v: 2 }] },
      { id: "paura", t: "Hai paura di cadere, o ti hanno detto di usare un bastone o un deambulatore?", opzioni: [{ l: "No", v: 0 }, { l: "Sì", v: 1 }] },
      { id: "instabile", t: "A volte ti senti instabile mentre cammini?", opzioni: [{ l: "No", v: 0 }, { l: "Sì", v: 1 }] },
      { id: "appoggio", t: "In casa ti tieni ai mobili o ai muri mentre cammini?", opzioni: [{ l: "No", v: 0 }, { l: "Sì", v: 1 }] },
      { id: "sedia", t: "Per alzarti da una sedia ti servono le mani?", opzioni: [{ l: "No", v: 0 }, { l: "Sì", v: 1 }] },
      { id: "marciapiede", t: "Fai fatica a salire su un marciapiede o su un gradino alto?", opzioni: [{ l: "No", v: 0 }, { l: "Sì", v: 1 }] },
      { id: "bagno", t: "Ti capita di correre in bagno per paura di non fare in tempo?", opzioni: [{ l: "No", v: 0 }, { l: "Sì", v: 1 }] },
      { id: "piedi", t: "Hai i piedi poco sensibili o doloranti?", opzioni: [{ l: "No", v: 0 }, { l: "Sì", v: 1 }] },
      { id: "farmaci", t: "Prendi farmaci che a volte ti danno capogiri o sonnolenza?", opzioni: [{ l: "No", v: 0 }, { l: "Sì", v: 1 }] },
      { id: "umore", t: "Ti senti spesso giù di morale o stanco?", opzioni: [{ l: "No", v: 0 }, { l: "Sì", v: 1 }] },
    ],
    fasce: [
      {
        min: 0,
        max: 2,
        titolo: "Pochi segnali di instabilità",
        testo: "Dalle tue risposte ci sono pochi segnali di instabilità. Allenare equilibrio e forza tre volte a settimana aiuta a mantenerli: è più facile conservarli che recuperarli.",
      },
      {
        min: 3,
        max: 5,
        titolo: "Qualche segnale da raccontare",
        testo: "Dalle tue risposte ci sono alcuni segnali che vale la pena raccontare al medico alla prossima visita, insieme ai farmaci che prendi. Intanto gli esercizi di equilibrio vicino a un appoggio sicuro sono un buon inizio.",
      },
      {
        min: 6,
        max: 11,
        titolo: "Molti segnali: parlane presto",
        testo: "Dalle tue risposte ci sono molti segnali di instabilità. Parlane presto con il medico: può controllare equilibrio, vista, piedi e farmaci, e indirizzarti a un fisioterapista o a un corso di equilibrio. Fai gli esercizi solo con qualcuno vicino.",
      },
    ],
    avvisi: [
      {
        domanda: "caduto",
        daValore: 2,
        tono: "nota",
        titolo: "Una caduta va raccontata",
        testo: "Anche una caduta senza conseguenze è un'informazione importante per il medico: spesso ha una causa su cui si può intervenire, come un farmaco, la vista o la pressione che scende quando ci si alza.",
      },
      {
        domanda: "farmaci",
        daValore: 1,
        tono: "nota",
        titolo: "I farmaci e i capogiri",
        testo: "Non togliere né cambiare i farmaci da solo: chiedi al medico o al farmacista se uno di quelli che prendi può dare capogiri, e se c'è un'alternativa.",
      },
    ],
    poi: [
      { href: "/prenditi-cura-di-te/movimento/equilibrio-e-cadute", label: "Gli esercizi di equilibrio" },
      { href: "/prenditi-cura-di-te/movimento/ho-piu-di-65-anni", label: "Muoversi dopo i 65 anni" },
    ],
    fonti: [STEADI_VAL, CDC_STEADI, NHS_ANZIANI, NHS_SEDUTI],
    aggiornato: OGGI,
    revisione: BOZZA,
  },
];
