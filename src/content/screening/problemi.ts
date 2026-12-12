import type { ScreeningPagina } from "./schema";
import { ISS_SCREENING, ISS_SCREENING_2023, LOMBARDIA_SCREENING, UE_2022, UK_SENO_71, LOMBARDIA_PROSTATA, UK_SENO, ONS, UK_COLON } from "./fonti";
import { NUMERI_RICHIAMO_SENO, NUMERI_COLONSCOPIA } from "./numeri";

/**
 * Le porte «per situazione» della sezione screening (12/12/2026). Si entra da quello che succede: la lettera arrivata,
 * l'invito che non arriva, il richiamo, un familiare malato, l'età oltre i 70 anni.
 */

const AGG = "2026-12-12";
const BOZZA = { stato: "bozza" } as const;

export const MI_E_ARRIVATA_LA_LETTERA: ScreeningPagina = {
  slug: "mi-e-arrivata-la-lettera",
  tipo: "problema",
  porta: "Mi è arrivata la lettera",
  icona: "sc-lettera",
  riga: "Che cosa c'è scritto nell'invito, come spostare l'appuntamento, che cosa portare e come prepararsi all'esame.",
  seoTitle: "Lettera di invito allo screening: che fare",
  metaDescription: "È arrivata la lettera dell'ATS o dell'ASL per lo screening: che cosa c'è scritto, come cambiare data, che cosa portare e quando arriva il risultato.",
  titolo: "La lettera è arrivata",
  em: "e adesso che si fa?",
  inBreve: [
    "La lettera viene dal centro screening della tua ATS o ASL: l'esame è gratuito, non serve la ricetta e di solito c'è già una data proposta.",
    "Se la data non va bene la puoi spostare: il numero, il sito o il modo per farlo sono scritti nella lettera stessa.",
    "Il risultato arriva per lettera o sul Fascicolo sanitario. Se serve un altro esame ti richiamano, sempre gratis e dentro lo stesso programma.",
  ],
  sezioni: [
    {
      id: "che-cosa-c-e-scritto",
      kicker: "La lettera",
      titolo: "Che cosa c'è scritto nell'invito",
      blocchi: [
        {
          p: "Gli screening organizzati funzionano così: è il servizio sanitario a cercarti, non sei tu a doverti ricordare. Il centro screening della tua ATS o ASL prende l'elenco delle persone della tua età iscritte al servizio sanitario e manda a ciascuna una lettera. Dentro di solito trovi quale esame ti viene offerto, la data e l'ora proposte, l'indirizzo dell'ambulatorio, un numero di telefono o un sito per cambiare appuntamento e qualche riga su come prepararti. Per il colon retto, in molte Regioni, la lettera dice invece di ritirare il kit in farmacia: lì non c'è un appuntamento, c'è un tempo entro cui riconsegnarlo.",
        },
        {
          tabella: {
            colonne: ["Esame", "Che cosa ti chiede la lettera", "Quanto dura"],
            righe: [
              ["Mammografia", "Presentarti in ambulatorio alla data indicata", "Pochi minuti per l'esame, mezz'ora in tutto"],
              ["Test HPV o Pap test", "Presentarti al consultorio o all'ambulatorio", "Pochi minuti"],
              ["Sangue occulto nelle feci", "Ritirare il kit in farmacia e riportarlo", "Un prelievo a casa, di un minuto"],
              ["PSA (prostata, in Lombardia)", "Compilare un questionario sul Fascicolo sanitario", "Un prelievo di sangue"],
            ],
          },
          nota: "Età e modi cambiano un po' da Regione a Regione: conta sempre quello che c'è scritto nella tua lettera.",
        },
      ],
    },
    {
      id: "spostare",
      kicker: "La data",
      titolo: "Se la data non va bene",
      blocchi: [
        {
          p: "L'appuntamento proposto non è un obbligo: è un posto tenuto per te. Se quel giorno lavori, hai una visita o sei via, chiama il numero scritto nella lettera o usa il sito indicato e chiedi un'altra data. In Lombardia, per esempio, si può cambiare anche dai servizi online della Regione. Avvisare serve a lasciare il posto a un'altra persona. Se perdi l'appuntamento senza avvisare, di solito puoi richiamare e chiederne uno nuovo: l'invito non scade il giorno dopo.",
        },
        {
          punti: [
            "Per la mammografia, se hai il ciclo, alcune donne preferiscono una data lontana dai giorni in cui il seno è più dolente.",
            "Per il test HPV o il Pap test conviene evitare i giorni del ciclo: se arriva proprio quel giorno, chiama per spostare.",
            "Per il kit del sangue occulto non c'è un giorno fisso: c'è un tempo entro cui riportarlo, scritto nelle istruzioni.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "che-cosa-portare",
      kicker: "Il giorno dell'esame",
      titolo: "Che cosa portare e come prepararsi",
      blocchi: [
        {
          punti: [
            "La lettera di invito e la tessera sanitaria.",
            "Se hai fatto lo stesso esame in privato negli ultimi anni, il referto o le immagini: servono per il confronto.",
            "Per la mammografia: niente deodorante, talco o crema sotto le ascelle e sul seno quel giorno, perché possono lasciare segni sulle immagini.",
            "Per il test HPV o il Pap test: nei due giorni prima niente rapporti, lavande o creme vaginali, se possibile.",
            "Per il kit del colon: segui le istruzioni del kit. Di solito non serve una dieta particolare.",
          ],
          stile: "segni",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Se hai disturbi, non aspettare l'appuntamento",
            testo: "Lo screening è pensato per chi sta bene. Se nel frattempo noti un nodulo, un sanguinamento insolito o un altro cambiamento, parlane subito con il medico di famiglia: non è il caso di aspettare la data della lettera.",
          },
        },
        { vai: { href: "/prevenzione/screening/quando-non-aspettare", titolo: "Quando non aspettare l'invito", testo: "I segnali da raccontare subito al medico, screening per screening." } },
      ],
    },
    {
      id: "il-risultato",
      kicker: "Dopo",
      titolo: "Quando e come arriva il risultato",
      blocchi: [
        {
          p: "Se l'esame non mostra niente da approfondire, ricevi una lettera, o trovi il referto sul Fascicolo sanitario elettronico, di solito entro qualche settimana. Il prossimo invito arriverà da solo alla scadenza: dopo due anni per mammografia e colon, dopo cinque per il test HPV. Se invece serve un controllo in più, il centro screening ti telefona o ti scrive per fissare un secondo esame. Succede a una parte delle persone e nella maggior parte dei casi il controllo in più chiarisce che non c'è niente da curare.",
        },
        { vai: { href: "/prevenzione/screening/mi-hanno-richiamato", titolo: "Mi hanno richiamato: che cosa vuol dire", testo: "Che cosa succede dopo un richiamo, quanto si aspetta e come affrontare l'attesa." } },
        { vai: { href: "/prevenzione/screening#che-cosa-mi-spetta", titolo: "Segna l'esame e la prossima scadenza", testo: "Nel registro degli screening, sul tuo telefono, con il promemoria nel calendario." } },
      ],
    },
  ],
  domande: [
    "L'esame che mi propongono è adatto alla mia età e alla mia storia familiare?",
    "Ho fatto lo stesso esame in privato l'anno scorso: devo comunque andare all'invito?",
    "Prendo farmaci per il sangue: cambia qualcosa per gli esami che potrebbero seguire?",
    "Se ho un disturbo adesso, devo aspettare lo screening o fare prima un controllo?",
  ],
  faq: [
    {
      d: "Lo screening si paga?",
      r: "No. Gli screening organizzati per seno, collo dell'utero e colon retto sono nei Livelli essenziali di assistenza: l'esame e gli eventuali approfondimenti dentro il programma sono gratuiti e non serve la ricetta.",
    },
    {
      d: "Posso rifiutare?",
      r: "Sì, l'adesione è volontaria. Se non vuoi più essere invitato, chiedi al centro screening come fare. Se cambi idea, puoi sempre chiedere di rientrare nel programma.",
    },
    {
      d: "Ho fatto la mammografia in privato sei mesi fa. Vado lo stesso?",
      r: "Dillo al centro screening quando chiami: in genere ti propongono di spostare l'invito più avanti, così l'intervallo tra un esame e l'altro resta quello giusto. Porta comunque il referto privato al prossimo appuntamento.",
    },
  ],
  correlate: ["mi-hanno-richiamato", "seno-mammografia", "colon-retto-sangue-occulto"],
  ricerche: ["lettera screening", "invito screening ats", "invito mammografia", "spostare appuntamento screening", "kit sangue occulto farmacia", "screening gratuito"],
  fonti: [ISS_SCREENING, LOMBARDIA_SCREENING, ISS_SCREENING_2023],
  aggiornato: AGG,
  revisione: BOZZA,
  autovalutazione: "che-cosa-mi-spetta",
};

export const L_INVITO_NON_ARRIVA: ScreeningPagina = {
  slug: "l-invito-non-arriva",
  tipo: "problema",
  porta: "L'invito non mi arriva",
  icona: "sc-attesa",
  riga: "Perché a volte la lettera non arriva, a chi chiedere e come entrare nel programma senza aspettare.",
  seoTitle: "Invito allo screening che non arriva",
  metaDescription: "Hai l'età giusta ma la lettera dello screening non arriva? I motivi più comuni, a chi chiedere, come entrare nel programma e che cosa fare intanto, gratis.",
  titolo: "L'invito non arriva",
  em: "ecco a chi chiedere.",
  inBreve: [
    "La lettera si basa sull'indirizzo e sul medico scelti nel servizio sanitario: un trasloco o un cambio di medico possono farla perdere.",
    "Puoi chiedere tu al centro screening della tua ATS o ASL, o al medico di famiglia: lo screening è un tuo diritto e resta gratuito.",
    "Per il colon retto in molte Regioni basta andare in farmacia con la tessera sanitaria e chiedere il kit, anche senza la lettera.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché succede",
      titolo: "I motivi più comuni",
      blocchi: [
        {
          p: "I centri screening invitano le persone in ordine, a gruppi di età e di zona: può passare qualche mese tra il compleanno che ti fa entrare nella fascia e l'arrivo della lettera. Altre volte la lettera parte ma non arriva, perché l'indirizzo registrato nell'anagrafe sanitaria è quello vecchio, il nome sul citofono non corrisponde o il domicilio è diverso dalla residenza. Anche cambiare medico di famiglia o Regione può far slittare l'invito, finché i dati non vengono aggiornati.",
        },
        {
          punti: [
            "Hai cambiato casa negli ultimi anni, o abiti in un posto diverso dalla residenza.",
            "Sei appena entrato nella fascia di età: la lettera può arrivare nei mesi successivi.",
            "Hai fatto da poco lo stesso esame in privato e lo hai comunicato: l'invito viene spostato.",
            "Nella tua Regione il programma per quella fascia di età è attivo solo in alcune zone o si sta allargando.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "a-chi-chiedere",
      kicker: "Che cosa fare",
      titolo: "A chi chiedere, in quest'ordine",
      blocchi: [
        {
          punti: [
            "Il centro screening della tua ATS o ASL: il numero è sul sito dell'azienda sanitaria, alla voce screening oncologici. Chiedi se risulti nell'elenco e quando arriverà il tuo invito.",
            "Il medico di famiglia: vede se sei nell'elenco degli inviti e può segnalare il tuo nome.",
            "La farmacia, per il colon retto: in molte Regioni il kit si ritira con la tessera sanitaria anche se la lettera è scaduta o non è arrivata.",
            "Il Fascicolo sanitario elettronico: in alcune Regioni mostra gli inviti e i referti dello screening, e per la prostata in Lombardia è il modo per aderire.",
          ],
          stile: "numeri",
        },
        { vai: { href: "/vicino-a-te#regione", titolo: "Il servizio sanitario della tua Regione", testo: "CUP online, Fascicolo sanitario e i servizi della tua zona, Regione per Regione." } },
      ],
    },
    {
      id: "intanto",
      kicker: "Intanto",
      titolo: "Aspettare o prenotare per conto tuo?",
      blocchi: [
        {
          p: "Se l'invito tarda di qualche mese e stai bene, di solito conviene chiedere e aspettare: dentro il programma l'esame è gratuito, gli approfondimenti sono già organizzati e il prossimo invito arriva da solo. Prenotare in privato una mammografia o un test HPV è possibile, ma fuori dal programma paghi tu e se serve un controllo in più va organizzato con il medico. Se invece hai un disturbo, non è più una domanda di screening: ne parli con il medico, che prescrive gli esami con la ricetta.",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Con un disturbo, non aspettare la lettera",
            testo: "Un nodulo al seno, un sanguinamento fuori dal ciclo o dopo la menopausa, sangue nelle feci o un cambiamento delle abitudini intestinali che dura settimane: parlane subito con il medico di famiglia.",
          },
        },
      ],
    },
    {
      id: "segna",
      kicker: "Per non perderlo",
      titolo: "Tieni tu il conto delle scadenze",
      blocchi: [
        {
          p: "Il calcolo «Che cosa mi spetta» ti dice, per la tua età, quali programmi ti riguardano adesso e quali arriveranno. Se segni la data dell'ultimo esame fatto, ti mostra quando cade il prossimo e ti prepara un promemoria da mettere nel calendario del telefono. Tutto resta sul tuo telefono: non lo vediamo noi e non lo vede nessun altro.",
        },
        { vai: { href: "/prevenzione/screening#che-cosa-mi-spetta", titolo: "Che cosa mi spetta, con le date", testo: "Età, sesso, Regione ed esami già fatti: le prossime scadenze e il promemoria." } },
      ],
    },
  ],
  domande: [
    "Risulto nell'elenco degli inviti dello screening della mia zona?",
    "Ho cambiato residenza: i miei dati sono aggiornati per gli inviti?",
    "Nella mia storia familiare ci sono tumori: devo cominciare prima dell'età dell'invito?",
    "Posso ritirare il kit del sangue occulto in farmacia anche senza lettera?",
  ],
  faq: [
    {
      d: "Ho 46 anni: la mammografia mi spetta?",
      r: "Dipende dalla Regione. Il programma nazionale invita dai 50 ai 69 anni, ma molte Regioni, tra cui la Lombardia, invitano già dai 45 anni, con una mammografia all'anno fino ai 49. Chiedi al centro screening della tua ATS o ASL.",
    },
    {
      d: "Vivo in una Regione ma ho il medico in un'altra. Chi mi invita?",
      r: "In genere la Regione e l'azienda sanitaria in cui sei iscritto al servizio sanitario, cioè quella del tuo medico di famiglia. Se ti sposti spesso, chiedi al centro screening come ricevere l'invito dove abiti davvero.",
    },
    {
      d: "Sono straniero e iscritto al servizio sanitario: ho diritto allo screening?",
      r: "Sì. Chi è iscritto al servizio sanitario nazionale riceve gli stessi inviti, con le stesse età. Molti centri hanno lettere e materiali anche in altre lingue: chiedi al centro screening.",
    },
  ],
  correlate: ["mi-e-arrivata-la-lettera", "colon-retto-sangue-occulto", "un-familiare-ha-avuto-un-tumore"],
  ricerche: ["invito screening non arrivato", "lettera mammografia non arrivata", "come prenotare screening", "kit sangue occulto senza lettera", "centro screening ats", "screening gratuito come fare"],
  fonti: [ISS_SCREENING, LOMBARDIA_SCREENING, ISS_SCREENING_2023],
  aggiornato: AGG,
  revisione: BOZZA,
  autovalutazione: "che-cosa-mi-spetta",
};

export const MI_HANNO_RICHIAMATO: ScreeningPagina = {
  slug: "mi-hanno-richiamato",
  tipo: "problema",
  porta: "Mi hanno richiamato",
  icona: "sc-richiamo",
  riga: "Che cosa vuol dire un richiamo, quali esami seguono, quanto si aspetta e come affrontare i giorni di attesa.",
  seoTitle: "Richiamo dopo lo screening: che cosa vuol dire",
  metaDescription: "Ti hanno richiamato dopo la mammografia, il test HPV o il sangue occulto? Che cosa vuol dire, quali esami seguono, quanto si aspetta e come vivere l'attesa.",
  titolo: "Mi hanno richiamato",
  em: "non è un risultato, è una domanda.",
  inBreve: [
    "Un richiamo vuol dire che il primo esame non basta a dire che è tutto a posto: serve un secondo esame per chiarire. Non è una diagnosi.",
    "Nella maggior parte delle persone richiamate il secondo esame non trova un tumore: le cifre dei programmi sono più sotto, a pallini.",
    "Gli approfondimenti dentro il programma sono gratuiti e già organizzati. Nell'attesa è comprensibile avere paura: qui trovi che cosa aiuta.",
  ],
  sezioni: [
    {
      id: "che-cosa-vuol-dire",
      kicker: "Il richiamo",
      titolo: "Che cosa vuol dire, davvero",
      blocchi: [
        {
          p: "Un esame di screening è fatto per non lasciarsi sfuggire niente: per questo è tarato in modo da segnalare anche cose che, guardate meglio, si rivelano innocue. Un'ombra sulla mammografia può essere una zona del seno più fitta o una piccola cisti; un sangue occulto positivo può venire da emorroidi o da un polipo; un test HPV positivo dice che il virus c'è, non che ci sono lesioni. Il richiamo serve a passare da «qualcosa da guardare» a una risposta. È il programma che funziona, non un segnale che le cose vanno male.",
        },
        {
          tabella: {
            colonne: ["Dopo", "Che cosa ti propongono", "Di solito"],
            righe: [
              ["Mammografia", "Altre immagini, un'ecografia, a volte un piccolo prelievo con l'ago", "Si fa in un centro di senologia, spesso nello stesso giorno"],
              ["Test HPV positivo", "Il Pap test sullo stesso prelievo; se serve, la colposcopia", "La colposcopia guarda il collo dell'utero con una lente, in ambulatorio"],
              ["Sangue occulto positivo", "La colonscopia", "Con una preparazione intestinale il giorno prima, e la sedazione se vuoi"],
            ],
          },
          nota: "Ogni Regione organizza i suoi percorsi: la lettera o la telefonata dicono dove e quando.",
        },
      ],
    },
    {
      id: "i-numeri",
      kicker: "I numeri",
      titolo: "Quante persone richiamate hanno davvero un tumore",
      blocchi: [
        {
          p: "Le cifre cambiano tra paesi e programmi, ma la forma è la stessa ovunque: le persone richiamate sono poche, e tra loro quelle con un tumore sono una parte piccola. Nel programma inglese, su 100 donne che fanno la mammografia, 4 vengono richiamate e una di loro ha un tumore. Per il colon, tra le persone che fanno la colonscopia dopo un sangue occulto positivo, la maggior parte ha polipi, cioè piccole escrescenze che si tolgono durante l'esame, o niente di importante. Togliere un polipo è proprio uno dei modi in cui lo screening del colon evita che un tumore si formi.",
        },
        { vai: { href: "/prevenzione/screening/numeri-onesti", titolo: "Tutti i numeri, a pallini", testo: "Benefici e limiti di ogni screening, su 100 o 1.000 persone, con le fonti." } },
      ],
    },
    {
      id: "l-attesa",
      kicker: "L'attesa",
      titolo: "I giorni prima del secondo esame",
      blocchi: [
        {
          p: "Aspettare è spesso la parte più dura. È comprensibile pensarci di notte, cercare su internet, immaginare il peggio. Alcune cose aiutano: sapere la data esatta del secondo esame e scriverla; dire a una persona di fiducia che cosa sta succedendo; scrivere le domande su un foglio invece di tenerle in testa; continuare con le abitudini di tutti i giorni, anche una camminata. Leggere storie di altri su internet di solito non aiuta, perché ogni caso è diverso dal tuo.",
        },
        {
          punti: [
            "Chiedi al centro screening quando avrai la risposta e chi te la darà.",
            "Porta con te una persona all'approfondimento, se ti fa stare meglio.",
            "Se non riesci a dormire o a mangiare per giorni, parlane con il medico di famiglia.",
          ],
          stile: "segni",
        },
        { vai: { href: "/prenditi-cura-di-te/stress/aspettare-un-referto", titolo: "Aspetto un referto e ho paura", testo: "Che cosa succede nella testa e nel corpo durante l'attesa, e che cosa aiuta." } },
      ],
    },
    {
      id: "la-risposta",
      kicker: "Dopo l'approfondimento",
      titolo: "Le risposte possibili",
      blocchi: [
        {
          p: "Dopo il secondo esame le strade sono tre. La più frequente: non c'è niente da curare e torni agli inviti normali. A volte si trova qualcosa da tenere d'occhio, e ti propongono un controllo a distanza di mesi invece dei soliti due o cinque anni. In una parte più piccola di persone si trova una lesione da trattare o un tumore, spesso in una fase iniziale, che è proprio quella in cui le cure sono più semplici. In questo caso il programma ti accompagna dallo specialista, senza dover cercare tu chi chiamare.",
        },
        { vai: { href: "/lettura-referti", titolo: "Il referto spiegato in parole semplici", testo: "Carica il referto dell'approfondimento: lo spieghiamo riga per riga e prepariamo le domande per il medico." } },
      ],
    },
  ],
  domande: [
    "Che cosa avete visto nel primo esame, in parole semplici?",
    "Quale esame faremo adesso e come mi preparo?",
    "Quando avrò la risposta, e chi me la comunicherà?",
    "Se l'approfondimento non trova niente, quando faccio il prossimo controllo?",
    "Posso portare qualcuno con me?",
  ],
  faq: [
    {
      d: "Mi hanno richiamato: devo preoccuparmi?",
      r: "Un richiamo non è una diagnosi. Nella maggior parte delle persone richiamate il secondo esame non trova un tumore. Sentirsi in ansia è comprensibile, ma la risposta la dà l'approfondimento, non il primo esame.",
    },
    {
      d: "Quanto devo aspettare per l'approfondimento?",
      r: "I programmi cercano di fissarlo in poche settimane. Se ti sembra troppo, chiedi al centro screening: hanno tempi di riferimento e possono dirti la data prevista.",
    },
    {
      d: "Posso fare l'approfondimento in privato per fare prima?",
      r: "Puoi, ma fuori dal programma paghi tu e perdi il percorso già organizzato. Prima di decidere chiedi al centro screening quanto manca: spesso i tempi sono più brevi di quanto si pensi.",
    },
  ],
  numeri: [NUMERI_RICHIAMO_SENO, NUMERI_COLONSCOPIA],
  correlate: ["numeri-onesti", "seno-mammografia", "colon-retto-sangue-occulto", "collo-dell-utero-test-hpv"],
  ricerche: ["richiamo mammografia", "richiamo screening", "sangue occulto positivo", "test hpv positivo", "colposcopia dopo hpv", "approfondimento mammografia"],
  fonti: [UK_SENO, ONS, UK_COLON, ISS_SCREENING],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const UN_FAMILIARE_HA_AVUTO_UN_TUMORE: ScreeningPagina = {
  slug: "un-familiare-ha-avuto-un-tumore",
  tipo: "problema",
  porta: "Un mio familiare ha avuto un tumore",
  icona: "sc-famiglia",
  riga: "Quando la storia di famiglia cambia età e controlli, che cosa raccogliere e che cosa chiedere al medico.",
  seoTitle: "Tumore in famiglia: quando cambiano i controlli",
  metaDescription: "Un genitore, un fratello o una sorella ha avuto un tumore? Quando la familiarità cambia età e controlli, e che cosa raccogliere per il medico.",
  titolo: "Un tumore in famiglia",
  em: "cambia i controlli, a volte.",
  inBreve: [
    "Avere un familiare con un tumore non vuol dire ammalarsi: la maggior parte dei tumori non è ereditaria. Conta chi era, quale tumore e a che età.",
    "Per seno, ovaio, colon, utero e prostata, alcune storie familiari portano a controlli più precoci o più frequenti, o a una consulenza genetica.",
    "Non calcoliamo il rischio per te: raccogli le informazioni sulla famiglia e portale al medico, che decide se e come cambiare i controlli.",
  ],
  sezioni: [
    {
      id: "quando-conta",
      kicker: "Quando conta",
      titolo: "Che cosa rende importante una storia familiare",
      blocchi: [
        {
          p: "I tumori sono frequenti: in molte famiglie c'è un nonno o una zia che ne ha avuto uno, spesso in età avanzata, e questo di solito non cambia niente per gli altri. La storia familiare pesa di più quando riguarda parenti stretti, cioè genitori, fratelli, sorelle e figli; quando il tumore è comparso in giovane età; quando più persone dello stesso ramo hanno avuto tumori legati tra loro, come seno e ovaio, oppure colon e utero; quando lo stesso familiare ne ha avuti due. In questi casi il medico può proporre di cominciare prima, di controllarsi più spesso o di parlare con un genetista.",
        },
        {
          punti: [
            "Seno e ovaio: più parenti dello stesso ramo, un tumore del seno prima dei 50 anni, un tumore del seno in un uomo, un tumore dell'ovaio.",
            "Colon e utero: un genitore, un fratello o una sorella con tumore del colon, soprattutto se giovane; più casi di colon e utero nella stessa famiglia.",
            "Prostata: un padre o un fratello con tumore della prostata. In Lombardia, chi aderisce allo screening e ha questa storia va direttamente alla visita urologica.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "geni",
      kicker: "I geni",
      titolo: "BRCA, sindrome di Lynch e consulenza genetica",
      blocchi: [
        {
          p: "Una parte piccola dei tumori nasce da una variante genetica ereditata. Le più note sono quelle dei geni BRCA1 e BRCA2, legate a seno, ovaio, prostata e pancreas, e la sindrome di Lynch, legata a colon e utero. Il test genetico non si fa per curiosità: si propone dopo una consulenza genetica, di solito partendo dal familiare malato. Se la variante c'è, i controlli cambiano davvero, con esami più frequenti e a volte diversi, decisi da centri specializzati. Se non c'è, spesso basta lo screening di tutti.",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Diffida dei test genetici venduti online",
            testo: "I kit genetici fai da te spesso guardano solo poche varianti e non sostituiscono la consulenza: un risultato «tranquillo» non esclude le varianti che contano. Parla prima con il medico.",
          },
        },
      ],
    },
    {
      id: "raccogli",
      kicker: "Da fare",
      titolo: "Che cosa raccogliere prima della visita",
      blocchi: [
        {
          punti: [
            "Chi era: madre, padre, fratello, sorella, nonni, zii, e di quale ramo della famiglia.",
            "Quale tumore e in quale organo, se possibile dal referto o dalla lettera di dimissione.",
            "A che età è stato scoperto.",
            "Se ha fatto un test genetico e con quale risultato.",
            "I tuoi esami già fatti: mammografie, colonscopie, test HPV, PSA, con la data.",
          ],
          stile: "numeri",
        },
        {
          p: "Basta un foglio. Molti non conoscono tutti i dettagli dei parenti: scrivi quello che sai e segna con un punto di domanda quello di cui non sei sicuro. Il registro degli screening qui sotto ti permette di aggiungere la storia familiare al foglio da portare al medico.",
        },
        { vai: { href: "/prevenzione/screening#che-cosa-mi-spetta", titolo: "Il foglio per il medico", testo: "Screening fatti, scadenze e storia familiare in una pagina, da stampare o mostrare dal telefono." } },
      ],
    },
    {
      id: "intanto",
      kicker: "Intanto",
      titolo: "Che cosa resta uguale",
      blocchi: [
        {
          p: "Anche con una storia familiare, gli screening del programma restano il punto di partenza: se il medico non ti indica altro, vai agli inviti come tutti. Le abitudini che riducono il rischio di molti tumori valgono a maggior ragione: non fumare, muoversi ogni giorno, limitare l'alcol e la carne lavorata, mantenere un peso stabile. E se compare un disturbo, non aspettare il prossimo controllo: parlane con il medico raccontando anche la storia di famiglia.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento", titolo: "Il movimento, partendo da dove sei", testo: "Il percorso di otto settimane e gli esercizi disegnati, gratis." } },
      ],
    },
  ],
  domande: [
    "Con la mia storia familiare, i controlli del programma bastano o devo cominciare prima?",
    "Ha senso una consulenza genetica, per me o per il mio familiare malato?",
    "Ogni quanto devo fare la colonscopia, la mammografia o il PSA?",
    "I miei figli o i miei fratelli devono fare qualcosa?",
  ],
  faq: [
    {
      d: "Mia madre ha avuto un tumore al seno a 70 anni. Cambia qualcosa per me?",
      r: "Spesso un solo caso in età avanzata non cambia i controlli, ma la decisione spetta al medico. Raccontalo alla prossima visita, insieme ad altri eventuali casi in famiglia.",
    },
    {
      d: "Il test genetico è gratuito?",
      r: "Quando il medico o il genetista lo ritengono indicato, in molte Regioni la consulenza e il test sono offerti dal servizio sanitario con l'esenzione prevista per i portatori di varianti. Chiedi al medico di famiglia come funziona nella tua Regione.",
    },
  ],
  correlate: ["seno-mammografia", "colon-retto-sangue-occulto", "prostata-psa", "esami-da-decidere-col-medico"],
  ricerche: ["familiarità tumore seno", "tumore in famiglia controlli", "brca test", "sindrome di lynch", "colonscopia familiarità", "padre tumore prostata"],
  fonti: [ISS_SCREENING, LOMBARDIA_PROSTATA, UE_2022],
  aggiornato: AGG,
  revisione: BOZZA,
  autovalutazione: "che-cosa-mi-spetta",
};

export const HO_PIU_DI_70_ANNI: ScreeningPagina = {
  slug: "ho-piu-di-70-anni",
  tipo: "problema",
  porta: "Ho più di 70 anni",
  icona: "sc-70",
  riga: "Quando gli inviti si fermano, perché, e come decidere con il medico se continuare qualche controllo.",
  seoTitle: "Screening dopo i 70 anni: continuare o no",
  metaDescription: "Dopo i 70 o i 74 anni gli inviti allo screening si fermano. Perché succede, quando può avere senso continuare e come deciderlo con il medico, senza fretta.",
  titolo: "Dopo i 70 anni",
  em: "si decide con il medico.",
  inBreve: [
    "Gli inviti si fermano a 69 anni, o a 74 nelle Regioni che li allargano: il colon e la mammografia in Lombardia arrivano fino a 74.",
    "Oltre quell'età il bilancio tra benefici e fastidi cambia da persona a persona: conta la salute generale più dell'età sulla carta d'identità.",
    "Fermarsi con lo screening non vuol dire smettere di controllarsi: un disturbo nuovo si racconta sempre al medico, a qualsiasi età.",
  ],
  sezioni: [
    {
      id: "perche-si-fermano",
      kicker: "Il perché",
      titolo: "Perché gli inviti hanno un'età massima",
      blocchi: [
        {
          p: "Uno screening dà il suo frutto dopo anni: trova un tumore prima che dia disturbi e permette di curarlo quando è più semplice. Più passano gli anni, più aumenta la probabilità di trovare tumori piccoli e lenti, che non avrebbero mai dato problemi nella vita di quella persona. Trovarli porta comunque a esami e cure, con i loro fastidi. Per questo i programmi scelgono un'età oltre la quale smettere di invitare tutti, e lasciano la scelta al singolo, insieme al medico. Non è un taglio dei costi: è un bilancio tra utilità e disturbi.",
        },
        {
          tabella: {
            colonne: ["Screening", "Fino a che età invita", "In Lombardia"],
            righe: [
              ["Mammografia", "69 anni, fino a 74 in alcune Regioni", "Fino a 74 anni"],
              ["Sangue occulto nelle feci", "69 anni, fino a 74 in alcune Regioni", "Fino a 74 anni"],
              ["Test HPV", "64 anni", "64 anni"],
              ["PSA, dove c'è il programma", "-", "Fino a 69 anni"],
            ],
          },
          nota: "Fonti: Istituto superiore di sanità e Regione Lombardia, pagine lette il 12/12/2026.",
        },
      ],
    },
    {
      id: "continuare",
      kicker: "Continuare?",
      titolo: "Quando può avere senso continuare",
      blocchi: [
        {
          p: "Il servizio sanitario inglese, che invita le donne fino a 71 anni, dice chiaramente che dopo quell'età si può continuare a fare la mammografia su richiesta, e che la scelta spetta alla donna. Il ragionamento vale in generale: se stai bene, sei autonomo e hai davanti a te molti anni, un controllo in più può avere senso. Se invece convivi con altre malattie importanti, o un esame e le sue conseguenze ti peserebbero molto, può valere di più fermarsi. Non c'è una risposta giusta per tutti: c'è la tua, da trovare con il medico che ti conosce.",
        },
        {
          punti: [
            "Che cosa ti aspetti da un controllo, e che cosa faresti se trovasse qualcosa.",
            "Come stai in generale, e quali altre cure segui.",
            "Gli esami già fatti e con quali risultati.",
            "Quanto ti pesano gli esami: la preparazione della colonscopia, per esempio, è faticosa.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "comunque",
      kicker: "In ogni caso",
      titolo: "I disturbi si raccontano sempre",
      blocchi: [
        {
          p: "Fermare lo screening non riguarda i disturbi. Un nodulo al seno, sangue nelle feci o nelle urine, un sanguinamento vaginale dopo la menopausa, una tosse che non passa da settimane, un calo di peso senza motivo, un neo che cambia: sono cose da dire al medico, a 75 anni come a 50. In quel caso non si tratta più di screening ma di capire un sintomo, e gli esami si fanno con la ricetta.",
        },
        { vai: { href: "/prevenzione/screening/quando-non-aspettare", titolo: "Quando non aspettare", testo: "I segnali da raccontare subito al medico, per ogni tumore." } },
        { vai: { href: "/famiglia/segui-un-genitore", titolo: "Segui la salute di un genitore", testo: "Per chi aiuta una madre o un padre a tenere in ordine esami e visite." } },
      ],
    },
  ],
  domande: [
    "Con la mia salute di oggi, ha senso continuare la mammografia o il test del colon?",
    "Se smetto con gli screening, quali disturbi devo tenere d'occhio?",
    "Ci sono controlli più utili alla mia età, come la vista, l'udito, le ossa o le vaccinazioni?",
    "Come mi preparo a una colonscopia, se serve, con i farmaci che prendo?",
  ],
  faq: [
    {
      d: "Ho 72 anni e non mi arriva più la lettera. Mi hanno dimenticato?",
      r: "Probabilmente hai superato l'età massima del programma della tua Regione. Se vuoi continuare, parlane con il medico: può prescrivere l'esame con la ricetta, se lo ritiene utile per te.",
    },
    {
      d: "Mia madre ha 80 anni: deve fare la mammografia?",
      r: "Non c'è un obbligo né una regola uguale per tutti. Conta come sta, che cosa desidera e che cosa farebbe se l'esame trovasse qualcosa. È una decisione da prendere con il suo medico, possibilmente insieme a lei.",
    },
  ],
  correlate: ["seno-mammografia", "colon-retto-sangue-occulto", "quando-non-aspettare"],
  ricerche: ["screening dopo 70 anni", "mammografia dopo 70 anni", "screening anziani", "mammografia 75 anni", "sangue occulto 74 anni", "quando smettere screening"],
  fonti: [ISS_SCREENING, LOMBARDIA_SCREENING, UK_SENO_71],
  aggiornato: AGG,
  revisione: BOZZA,
};
