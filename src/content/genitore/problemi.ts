import type { GenitorePagina } from "./schema";
import { AIFA_ANZIANI, AIFA_OSMED, GIUSTIZIA_ADS, ISS_CADUTE, ISS_CDCD, LOMBARDIA_ONLINE, MIND_CAREGIVER, NHS_CADUTE, NHS_DEMENZA, NHS_DIMISSIONE, NHS_DIMISSIONE_PIANO, NHS_PAUSA, PIANO_DEMENZE, INPS_104, TOSCANA_ADI } from "./fonti";

/**
 * Le porte «per situazione» della sezione Segui un genitore (12/12/2026). Si entra da quello che succede al genitore o a
 * chi lo segue. Ogni pagina dice che cosa guardare, che cosa preparare e a chi chiedere; nessuna dice che cosa ha il
 * genitore.
 */

const AGG = "2026-12-12";
const BOZZA = { stato: "bozza" } as const;

export const VIVE_DA_SOLO: GenitorePagina = {
  slug: "vive-da-solo",
  tipo: "problema",
  porta: "Vive da solo",
  icona: "ge-solo",
  riga: "Che cosa preparare perché stia sicuro in casa, chi può passare, il telesoccorso e i segnali da non lasciar correre.",
  seoTitle: "Genitore anziano che vive da solo: che fare",
  metaDescription: "Un genitore anziano che vive da solo: la casa sicura, chi passa, il telesoccorso del Comune, le chiavi, i numeri giusti e i segnali da non lasciar correre.",
  titolo: "Vive da solo",
  em: "e vuole restare a casa sua",
  inBreve: [
    "Restare nella propria casa è quello che la maggior parte delle persone anziane desidera: il lavoro di chi le segue è renderlo più sicuro, non toglierlo.",
    "Le cose che contano di più sono semplici: una casa senza inciampi, un modo per chiedere aiuto anche da terra, qualcuno che passa, i numeri giusti a portata di mano.",
    "Se qualcosa cambia (mangia meno, la casa è in disordine, cade, si confonde) non è «l'età»: è un motivo per sentire il medico di famiglia.",
  ],
  sezioni: [
    {
      id: "la-rete",
      kicker: "Chi c'è",
      titolo: "Una piccola rete intorno a lui o a lei",
      blocchi: [
        {
          p: "Chi vive da solo ha bisogno di poche persone, ma affidabili. Prova a scriverle su un foglio insieme a tuo padre o a tua madre: un vicino che ha le chiavi, un parente o un amico che passa una volta alla settimana, il medico di famiglia con gli orari dello studio, la farmacia sotto casa. Quando qualcosa va storto non serve una grande organizzazione: serve sapere subito chi chiamare e che quella persona risponda.",
        },
        {
          punti: [
            "Un mazzo di chiavi a un vicino di fiducia, o una cassetta a codice vicino alla porta: in caso di caduta chi arriva deve poter entrare.",
            "Un giro di telefonate a orari fissi, per esempio la mattina: se non risponde, c'è un piano già deciso su chi va a vedere.",
            "Il numero del medico di famiglia, della guardia medica e del 112 scritti in grande vicino al telefono.",
            "La farmacia e il negozio sotto casa: molte consegnano a domicilio, e chi ci lavora si accorge se qualcuno non si vede più.",
          ],
          stile: "segni",
        },
        { vai: { href: "/famiglia/segui-un-genitore/busta-per-il-pronto-soccorso", titolo: "La busta per il pronto soccorso", testo: "Medicine, allergie, contatti e ultimi referti in un foglio solo, da tenere vicino alla porta." } },
      ],
    },
    {
      id: "chiedere-aiuto",
      kicker: "Se cade",
      titolo: "Poter chiedere aiuto anche da terra",
      blocchi: [
        {
          p: "Il rischio più concreto per chi vive da solo è cadere e non riuscire a rialzarsi, magari per ore. Esistono diversi modi per chiedere aiuto senza arrivare al telefono. Il telesoccorso è un piccolo pulsante da portare al collo o al polso: premendolo parte una chiamata verso una centrale che risponde giorno e notte e avvisa i familiari o i soccorsi. In molti Comuni è un servizio sociale, gratuito o con un contributo che dipende dal reddito: si chiede all'ufficio servizi sociali del Comune. Esistono anche versioni private, a pagamento, e orologi o telefoni che riconoscono una caduta.",
        },
        {
          tabella: {
            colonne: ["Soluzione", "Come funziona", "A chi chiedere"],
            righe: [
              ["Telesoccorso del Comune", "Pulsante al collo o al polso, centrale sempre attiva", "Servizi sociali del Comune"],
              ["Telesoccorso privato", "Simile, con abbonamento mensile", "Aziende del settore, a confronto"],
              ["Telefono o orologio con allarme", "Chiamata rapida, a volte riconosce la caduta", "Negozio, con la persona presente alla prova"],
              ["Telefonata quotidiana", "Un familiare chiama sempre alla stessa ora", "Si organizza in famiglia"],
            ],
          },
          nota: "Il dispositivo migliore è quello che tuo padre o tua madre porta davvero: provatelo insieme, e scegliete qualcosa di comodo.",
        },
      ],
    },
    {
      id: "la-casa",
      kicker: "La casa",
      titolo: "Una casa che non fa inciampare",
      blocchi: [
        {
          p: "Le cadute sono la causa più frequente degli incidenti in casa delle persone anziane, secondo i dati dell'Istituto superiore di sanità. Molte si possono rendere meno probabili con interventi piccoli: tappeti fissati o tolti, una luce che si accende la notte tra il letto e il bagno, un maniglione nella doccia, le cose usate spesso ad altezza di mano. Nella pagina sulle cadute c'è una lista stanza per stanza da spuntare durante una visita.",
        },
        { vai: { href: "/famiglia/segui-un-genitore/cadute-in-casa", titolo: "La casa sicura, stanza per stanza", testo: "Ingresso, bagno, cucina e camera: che cosa guardare, con un disegno e una lista da spuntare." } },
      ],
    },
    {
      id: "segnali",
      kicker: "Da non lasciar correre",
      titolo: "I segnali che qualcosa sta cambiando",
      blocchi: [
        {
          p: "Chi passa a trovare un genitore vede cose che il medico non vede. Non sono diagnosi, ma meritano una telefonata allo studio del medico di famiglia, soprattutto se compaiono in poche settimane.",
        },
        {
          punti: [
            "Il frigorifero quasi vuoto o pieno di cibo scaduto; ha perso peso senza volerlo.",
            "La casa, i vestiti o la cura di sé molto diversi dal solito.",
            "Bollette non pagate, posta non aperta, medicine rimaste nella confezione.",
            "Lividi che non sa spiegare, o racconta di essere caduto.",
            "Si confonde con giorni e orari, o ripete le stesse domande più del solito.",
            "Non esce più, non vede più nessuno, dice che non ha voglia di niente.",
          ],
          stile: "segni",
        },
        {
          riquadro: { tono: "nota", titolo: "Parlarne senza fare un processo", testo: "Meglio una domanda aperta («come vanno le giornate?») che un elenco di cose che non vanno. Se ti sembra il caso, proponi di andare insieme dal medico di famiglia per un controllo, presentandolo come una cosa normale da fare ogni tanto." },
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: [
      "È a terra e non riesce a rialzarsi, o ha battuto la testa ed è confuso.",
      "Dolore al petto, fatica a parlare o a muovere un braccio, viso storto, respiro molto difficile.",
      "Non risponde al telefono né al campanello per ore, fuori dalle sue abitudini: chi ha le chiavi va a vedere, e se serve chiama il 112.",
    ],
    presto: ["Cadute ripetute, anche senza conseguenze.", "Perdita di peso, poco appetito o poca acqua bevuta per giorni.", "Confusione nuova o peggiorata nel giro di pochi giorni."],
  },
  domande: [
    "Ci sono controlli che conviene fare adesso, visto che vive da solo?",
    "Le medicine che prende possono dare capogiri o sonnolenza?",
    "Può valutare il rischio di cadute, o indicarci chi lo fa?",
    "Il distretto o il Comune offrono telesoccorso o assistenza a casa?",
    "Chi chiamiamo se non riusciamo a raggiungerla?",
  ],
  faq: [
    { d: "Il telesoccorso del Comune è gratuito?", r: "Dipende dal Comune: in molti è gratuito o con una piccola quota legata al reddito (ISEE). Si chiede all'ufficio servizi sociali del Comune di residenza del genitore, non del tuo." },
    { d: "Mia madre non vuole il pulsante al collo. Che si fa?", r: "È frequente: molte persone lo vivono come un segno di vecchiaia. Si può partire da un orologio o da un telefono semplice con chiamata rapida, o da una telefonata a orari fissi. La pagina «Non vuole farsi aiutare» ha qualche idea su come parlarne." },
  ],
  correlate: ["cadute-in-casa", "busta-per-il-pronto-soccorso", "assistenza-a-casa", "abita-lontano"],
  ricerche: ["anziano solo in casa", "genitore vive da solo", "telesoccorso anziani", "pulsante di emergenza anziani", "anziani soli sicurezza"],
  fonti: [ISS_CADUTE, NHS_CADUTE, TOSCANA_ADI],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const ABITA_LONTANO: GenitorePagina = {
  slug: "abita-lontano",
  tipo: "problema",
  porta: "Abito lontano",
  icona: "ge-lontano",
  riga: "Seguire un genitore da un'altra città: il Fascicolo sanitario con delega, le visite in collegamento, chi c'è sul posto.",
  seoTitle: "Seguire un genitore a distanza: che cosa fare",
  metaDescription: "Seguire la salute di un genitore che vive in un'altra città: la delega sul Fascicolo sanitario, i referti online, le visite, chi c'è sul posto e il calendario.",
  titolo: "Abito lontano",
  em: "e voglio esserci lo stesso",
  inBreve: [
    "Da lontano non si può fare tutto, ma si può fare molto: tenere in ordine le carte, il calendario delle visite e i numeri, e preparare le domande per il medico.",
    "La delega sul Fascicolo sanitario elettronico, dove la Regione la prevede, permette di vedere referti e prescrizioni del genitore con il suo permesso.",
    "Serve sempre qualcuno sul posto: un fratello, un vicino, un'assistente. Dividersi i compiti evita che tutto ricada su una persona sola.",
  ],
  sezioni: [
    {
      id: "le-carte",
      kicker: "Le carte",
      titolo: "Vedere referti e prescrizioni da lontano",
      blocchi: [
        {
          p: "Il Fascicolo sanitario elettronico raccoglie referti, prescrizioni e lettere di dimissione. In molte Regioni il titolare può delegare un familiare a consultarlo, oppure il familiare può accedere con le credenziali digitali del genitore, se lui o lei è d'accordo. Le regole cambiano da Regione a Regione: in Lombardia i servizi sono raccolti nella pagina dei servizi sanitari online della Regione, altrove si chiede all'ASL o allo sportello del Fascicolo. Senza delega, il genitore può comunque scaricare un referto e mandartelo, oppure farselo dare dal laboratorio.",
        },
        {
          punti: [
            "Chiedi a tuo padre o a tua madre se è d'accordo che tu veda i suoi referti, e scrivetelo: è un suo diritto dire di no, o dire di sì solo per alcune cose.",
            "Se ha lo SPID o la carta d'identità elettronica, imparate insieme ad accedere al Fascicolo durante una visita, con calma.",
            "Nella scheda del genitore su Cura Privata i referti restano separati dai tuoi, in fila nel tempo.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "le-visite",
      kicker: "Le visite",
      titolo: "Esserci alla visita anche senza viaggiare",
      blocchi: [
        {
          p: "Molti medici accettano che un familiare partecipi alla visita al telefono o in videochiamata, se il paziente è d'accordo. Chiedilo prima allo studio. Prima della visita scrivete insieme le domande: che cosa è cambiato, che cosa preoccupa, quali medicine prende davvero. Dopo la visita chiedi a chi era presente di riassumere in tre righe che cosa ha detto il medico, e tieni il riassunto nella sua scheda.",
        },
        { vai: { href: "/strumenti/preparati-alla-visita", titolo: "Preparati alla visita", testo: "Il foglio di una pagina con che cosa è cambiato e che cosa chiedere: si compila insieme, anche al telefono." } },
      ],
    },
    {
      id: "sul-posto",
      kicker: "Sul posto",
      titolo: "Chi c'è vicino a lui o a lei",
      blocchi: [
        {
          p: "Seguire un genitore da lontano funziona quando c'è qualcuno vicino che può passare. Non deve essere una persona sola, e non deve fare tutto. Un modo semplice è dividere i compiti per tipo, invece che per giorno: chi tiene le carte e il calendario (spesso chi è lontano), chi accompagna alle visite, chi fa la spesa o passa a vedere.",
        },
        {
          tabella: {
            colonne: ["Compito", "Chi può farlo da lontano", "Chi serve sul posto"],
            righe: [
              ["Calendario di visite ed esami", "Sì", "No"],
              ["Prenotazioni al CUP e ricette", "Spesso sì, online o al telefono", "A volte, per ritirare"],
              ["Foglio delle medicine aggiornato", "Sì, se qualcuno manda le foto", "Per controllare le scatole"],
              ["Accompagnare alle visite", "Solo in collegamento", "Sì"],
              ["Spesa, farmacia, passare a vedere", "No", "Sì"],
            ],
          },
          nota: "Scrivete chi fa che cosa e tenetelo dove tutti lo vedono: un messaggio fissato nel gruppo di famiglia basta.",
        },
        { vai: { href: "/vicino-a-te", titolo: "I servizi vicino a lui o a lei", testo: "ASL, CUP, guardia medica e servizi della sua Regione, non della tua." } },
      ],
    },
    {
      id: "il-calendario",
      kicker: "Il calendario",
      titolo: "Un calendario solo, per non perdere niente",
      blocchi: [
        {
          p: "Visite, esami, screening, il rinnovo delle ricette e dei piani terapeutici: quando sono tanti, è facile che qualcosa scada. Un calendario unico del genitore, con le date in fila e un promemoria, aiuta chi è lontano a tenere il filo e a ricordarlo a chi è vicino. Quello di questa pagina resta sul tuo telefono e si può aggiungere al calendario con un file, senza scrivere dettagli sanitari.",
        },
      ],
    },
  ],
  strumento: { id: "calendario", dopo: "il-calendario" },
  quandoChiamare: {
    subito: [
      "Al telefono è confuso, parla male o non riesce a muovere un braccio: chiama il 112 e dai il suo indirizzo, anche se sei lontano.",
      "Ti dice di avere un dolore al petto o di respirare male.",
    ],
    presto: ["Ti sembra diverso dal solito da qualche giorno: chiedi a chi è sul posto di passare e senti il medico di famiglia.", "Ha saltato più volte le medicine o una visita importante."],
  },
  domande: [
    "Posso partecipare alle visite al telefono, se mio padre è d'accordo?",
    "Possiamo ricevere ricette e referti per email o sul Fascicolo?",
    "A chi telefono se ho un dubbio e lo studio è chiuso?",
    "Ci sono controlli che scadono nei prossimi mesi?",
  ],
  faq: [
    { d: "Posso chiamare il 112 per un genitore che vive in un'altra città?", r: "Sì. Il 112 smista la chiamata alla centrale del luogo dove si trova la persona: tieni pronto il suo indirizzo completo, il piano, il citofono e il nome di chi ha le chiavi." },
    { d: "Il medico può parlare con me dei suoi esami?", r: "Solo se il genitore è d'accordo. Il modo più semplice è che sia lui o lei a dirlo al medico, anche per iscritto. Se il genitore non è più in grado di decidere, si parla con il medico di come procedere; la pagina sulle carte e i diritti spiega l'amministratore di sostegno." },
  ],
  correlate: ["vive-da-solo", "le-carte-e-i-diritti", "busta-per-il-pronto-soccorso"],
  ricerche: ["genitore anziano lontano", "assistere un genitore a distanza", "delega fascicolo sanitario", "fascicolo sanitario familiare", "caregiver a distanza"],
  fonti: [LOMBARDIA_ONLINE, GIUSTIZIA_ADS, NHS_PAUSA],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const DOPO_UN_RICOVERO: GenitorePagina = {
  slug: "dopo-un-ricovero",
  tipo: "problema",
  porta: "È appena uscito dall'ospedale",
  icona: "ge-ricovero",
  riga: "La lettera di dimissione, le medicine nuove, i controlli e i primi giorni a casa: una lista da spuntare, in ordine.",
  seoTitle: "Dimissione dall'ospedale di un anziano: che fare",
  metaDescription: "Un genitore torna a casa dopo un ricovero: che cosa chiedere prima di uscire, la lettera di dimissione, le medicine nuove, i controlli, quando richiamare.",
  titolo: "È appena uscito dall'ospedale",
  em: "i primi giorni a casa",
  inBreve: [
    "I giorni subito dopo un ricovero sono delicati: cambiano le medicine, le forze sono poche e le istruzioni sono tante. Una lista aiuta a non perderne nessuna.",
    "La lettera di dimissione è il documento più importante: va letta, portata al medico di famiglia e tenuta a portata di mano.",
    "Le domande conviene farle prima di uscire, quando i medici del reparto sono ancora lì a rispondere.",
  ],
  sezioni: [
    {
      id: "prima-di-uscire",
      kicker: "Prima di uscire",
      titolo: "Che cosa chiedere in reparto",
      blocchi: [
        {
          p: "La dimissione a volte viene comunicata il giorno prima, o la mattina stessa. Se puoi, chiedi un momento per parlare con il medico o con l'infermiere del reparto. Porta un foglio con le domande: è facile dimenticarle nel momento in cui servono.",
        },
        {
          punti: [
            "Quali medicine sono nuove, quali sono cambiate, quali non deve più prendere.",
            "Quali controlli o visite sono già prenotati, e quali vanno prenotati da noi.",
            "Che cosa può fare e che cosa no: camminare, salire le scale, guidare, lavarsi da solo.",
            "Quali segnali devono farci richiamare il medico o tornare in ospedale.",
            "Se servono ausili (deambulatore, letto, materasso) o assistenza a casa, e chi li attiva.",
          ],
          stile: "numeri",
        },
      ],
    },
    {
      id: "la-lettera",
      kicker: "La lettera",
      titolo: "La lettera di dimissione",
      blocchi: [
        {
          p: "La lettera di dimissione riassume perché è stato ricoverato, che cosa è stato fatto, quali esami ha fatto e quali sono le indicazioni per casa. Di solito c'è una parte con la terapia alla dimissione. Fanne una copia o una foto, portala al medico di famiglia nei primi giorni e tienila nella busta per il pronto soccorso: se dovesse tornare in ospedale, chi lo visita capisce subito la storia recente. In molte Regioni la lettera arriva anche sul Fascicolo sanitario.",
        },
        {
          riquadro: { tono: "attenzione", titolo: "Le medicine di prima e quelle di adesso", testo: "Capita che a casa restino le scatole delle medicine di prima del ricovero accanto a quelle nuove. Confrontate la lista della lettera con le scatole che ha in casa e, se qualcosa non torna, chiedete al medico di famiglia o al farmacista prima di cambiare qualcosa da soli." },
        },
        { vai: { href: "/famiglia/segui-un-genitore/prende-molte-medicine", titolo: "Il foglio delle medicine", testo: "Una riga per medicina: nome, a che serve, quando si prende, chi l'ha prescritta. Si stampa." } },
      ],
    },
    {
      id: "i-primi-giorni",
      kicker: "A casa",
      titolo: "La lista dei primi giorni",
      blocchi: [
        {
          p: "Questa lista resta sul tuo telefono: spunta le voci man mano. Non serve farle tutte il primo giorno, ma è utile averle in vista. Se qualcuno sul posto aiuta, mandagli la lista o stampala.",
        },
      ],
    },
    {
      id: "aiuto-a-casa",
      kicker: "Aiuto",
      titolo: "Se a casa non ce la fa da solo",
      blocchi: [
        {
          p: "Dopo un ricovero lungo le forze possono mancare per settimane. Se il genitore ha bisogno di medicazioni, iniezioni, fisioterapia o di controlli a casa, si può chiedere l'assistenza domiciliare: spesso la propone già il reparto, altrimenti la si chiede al medico di famiglia, che la attiva con il distretto dell'ASL. Per l'aiuto nelle cose di tutti i giorni (lavarsi, la spesa, i pasti) ci sono i servizi sociali del Comune e, a pagamento, assistenti familiari.",
        },
        { vai: { href: "/famiglia/segui-un-genitore/assistenza-a-casa", titolo: "L'assistenza a casa", testo: "Assistenza domiciliare dell'ASL, servizi del Comune, assistente familiare, telesoccorso: a chi chiedere e in che ordine." } },
      ],
    },
  ],
  strumento: { id: "dimissione", dopo: "i-primi-giorni" },
  quandoChiamare: {
    subito: [
      "Respiro molto difficile, dolore al petto, svenimento.",
      "Confusione improvvisa, fatica a parlare o a muovere un braccio.",
      "Febbre alta con brividi e un malessere che peggiora in fretta.",
    ],
    presto: ["Febbre, una ferita che arrossa o perde liquido.", "Mangia o beve molto poco, urina poco.", "Non riesce più ad alzarsi o cade.", "Dubbi su quale medicina prendere."],
  },
  domande: [
    "Quali medicine sono cambiate rispetto a prima del ricovero?",
    "Quali controlli dobbiamo prenotare noi, ed entro quando?",
    "Che cosa può fare e che cosa deve evitare nelle prossime settimane?",
    "Quali segnali devono farci richiamare?",
    "Serve l'assistenza domiciliare? Chi la attiva?",
  ],
  faq: [
    { d: "Chi prenota i controlli dopo la dimissione?", r: "Dipende: a volte li prenota il reparto, a volte la lettera dice di prenotarli con la ricetta del medico di famiglia. Se non è chiaro, chiedilo prima di uscire e scrivilo nel calendario del genitore." },
    { d: "Il medico di famiglia sa già del ricovero?", r: "Non sempre in tempo. Portagli o mandagli la lettera di dimissione nei primi giorni: è lui o lei che segue la terapia da lì in avanti." },
  ],
  correlate: ["prende-molte-medicine", "assistenza-a-casa", "busta-per-il-pronto-soccorso"],
  ricerche: ["dimissione ospedale anziano", "lettera di dimissione", "dopo il ricovero a casa", "dimissioni protette", "anziano dimesso dall'ospedale"],
  fonti: [NHS_DIMISSIONE, NHS_DIMISSIONE_PIANO, TOSCANA_ADI],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const PRENDE_MOLTE_MEDICINE: GenitorePagina = {
  slug: "prende-molte-medicine",
  tipo: "problema",
  porta: "Prende molte medicine",
  icona: "ge-medicine",
  riga: "Un foglio con tutte le medicine, il portapillole, la revisione periodica con il medico: per non confondersi.",
  seoTitle: "Anziano con tante medicine: come organizzarsi",
  metaDescription: "Un genitore che prende molte medicine: il foglio con nome, motivo e orari, il portapillole, che cosa chiedere al medico e al farmacista per una revisione.",
  titolo: "Prende molte medicine",
  em: "e non vogliamo confonderci",
  inBreve: [
    "Prendere cinque o più medicine al giorno è frequente dopo i 65 anni: secondo AIFA riguarda milioni di persone in Italia. Più sono, più è facile confondersi.",
    "Un foglio aggiornato con tutte le medicine, anche quelle senza ricetta e gli integratori, è lo strumento più utile per lui, per te e per ogni medico che lo visita.",
    "Le medicine si cambiano solo con il medico. Quello che si può fare in famiglia è tenerle in ordine e portare al medico le domande giuste.",
  ],
  sezioni: [
    {
      id: "il-foglio",
      kicker: "Il foglio",
      titolo: "Tutte le medicine, in un foglio",
      blocchi: [
        {
          p: "Il foglio delle medicine è una tabella semplice: una riga per medicina, con il nome scritto sulla scatola, a che cosa serve detto con parole sue, quando si prende e chi l'ha prescritta. Conviene compilarlo con le scatole davanti, non a memoria: tirate fuori tutto, anche le gocce, le pomate, i colliri, gli integratori e le medicine prese «ogni tanto». Il foglio va portato a ogni visita e in pronto soccorso.",
        },
        {
          punti: [
            "Scrivi il nome che c'è sulla scatola: lo stesso principio attivo può avere nomi diversi, e il farmacista a volte dà un equivalente.",
            "Accanto a ogni medicina, «a che serve» detto semplice: pressione, stomaco, cuore, dormire.",
            "Gli orari come li vive lui o lei: colazione, pranzo, cena, prima di dormire.",
            "Chi l'ha prescritta: medico di famiglia, cardiologo, ospedale. Serve per sapere a chi chiedere.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "in-ordine",
      kicker: "Ogni giorno",
      titolo: "Tenerle in ordine ogni giorno",
      blocchi: [
        {
          p: "Un portapillole settimanale, con gli scomparti per giorno e momento della giornata, aiuta molto: si prepara una volta alla settimana, magari insieme, e a colpo d'occhio si vede se una dose è stata saltata. Alcune medicine non si possono togliere dal blister o vanno prese in modi particolari: chiedi al farmacista quali si possono mettere nel portapillole. Molte farmacie offrono anche un servizio di preparazione o un promemoria.",
        },
        {
          tabella: {
            colonne: ["Problema", "Che cosa può aiutare"],
            righe: [
              ["Non ricorda se l'ha presa", "Portapillole con scomparti, sveglia sul telefono"],
              ["Scatole simili tra loro", "Foglio delle medicine attaccato vicino alle scatole"],
              ["Medicine finite all'improvviso", "Segnare in calendario quando rinnovare la ricetta"],
              ["Fa fatica ad aprire le confezioni", "Chiedere al farmacista confezioni più facili"],
            ],
          },
        },
      ],
    },
    {
      id: "la-revisione",
      kicker: "Con il medico",
      titolo: "Rivedere la lista con il medico",
      blocchi: [
        {
          p: "Con gli anni le medicine si aggiungono una alla volta, spesso prescritte da medici diversi. Una volta all'anno, o dopo un ricovero, ha senso chiedere al medico di famiglia di rivedere tutta la lista insieme: se servono ancora tutte, se ci sono doppioni, se qualcuna può dare capogiri o sonnolenza. Solo il medico può decidere di cambiare o fermare una medicina: in famiglia non si tolgono e non si cambiano le dosi, anche quando sembrano troppe.",
        },
        {
          riquadro: { tono: "fonte", titolo: "Che cosa dicono i dati", testo: "Uno studio dell'Agenzia italiana del farmaco ha stimato che quasi sette milioni e mezzo di persone anziane in Italia prendono cinque o più medicine al giorno, e oltre un milione dieci o più. Il rapporto OsMed di AIFA segue ogni anno l'uso dei farmaci nella popolazione." },
        },
      ],
    },
  ],
  strumento: { id: "medicine", dopo: "il-foglio" },
  quandoChiamare: {
    subito: ["Ha preso per sbaglio molte compresse insieme, o una medicina di un'altra persona, e sta male: chiama il 112 e tieni in mano le scatole.", "Sonnolenza molto forte, confusione o svenimento."],
    presto: ["Capogiri nuovi, cadute, stitichezza o confusione comparsi dopo una medicina nuova.", "Ha saltato più dosi di una medicina importante.", "Dubbi su due medicine che sembrano uguali."],
  },
  domande: [
    "Tutte queste medicine servono ancora?",
    "Ci sono medicine che possono dare capogiri o aumentare il rischio di cadute?",
    "Quali si possono mettere nel portapillole e quali no?",
    "Che cosa facciamo se salta una dose?",
    "Gli integratori che prende vanno bene con le altre medicine?",
  ],
  faq: [
    { d: "Il farmacista può aiutarci a mettere in ordine le medicine?", r: "Sì, molte farmacie offrono un aiuto per capire la terapia, preparare il portapillole o ricordare quando rinnovare le ricette. Porta il foglio delle medicine e le scatole." },
    { d: "Se una medicina sembra inutile, possiamo smettere?", r: "No, non da soli: alcune medicine non vanno interrotte all'improvviso. Porta la domanda al medico che l'ha prescritta o al medico di famiglia, con il foglio delle medicine." },
  ],
  correlate: ["dopo-un-ricovero", "busta-per-il-pronto-soccorso", "cadute-in-casa"],
  ricerche: ["anziano troppe medicine", "politerapia anziani", "foglio delle medicine", "lista farmaci anziano", "portapillole settimanale", "schema terapia stampabile"],
  fonti: [AIFA_ANZIANI, AIFA_OSMED, NHS_CADUTE],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const COMINCIA_A_DIMENTICARE: GenitorePagina = {
  slug: "comincia-a-dimenticare",
  tipo: "problema",
  porta: "Comincia a dimenticare",
  icona: "ge-memoria",
  riga: "Quali cambiamenti portare al medico, come parlarne senza spaventare, che cosa sono i centri per i disturbi della memoria.",
  seoTitle: "Un genitore che dimentica: quando parlarne",
  metaDescription: "Un genitore che comincia a dimenticare: quali cambiamenti annotare, come proporre una visita senza spaventare, il medico di famiglia e i centri per la memoria.",
  titolo: "Comincia a dimenticare",
  em: "e non sappiamo se preoccuparci",
  inBreve: [
    "Qualche dimenticanza capita a tutti, a ogni età. Quello che conta è se è un cambiamento rispetto a prima, se peggiora e se pesa sulla vita di tutti i giorni.",
    "Le cause di un cambiamento della memoria sono tante, e alcune si possono trattare: per questo vale la pena parlarne con il medico di famiglia, senza aspettare.",
    "Annotare esempi concreti, con le date, aiuta il medico più di un «non è più lui».",
  ],
  sezioni: [
    {
      id: "che-cosa-guardare",
      kicker: "Che cosa guardare",
      titolo: "I cambiamenti da annotare",
      blocchi: [
        {
          p: "Non sei tu a dover capire che cosa sta succedendo: è il lavoro del medico. Il tuo aiuto più prezioso è raccontare bene i cambiamenti. Tieni un piccolo diario: che cosa è successo, quando, se è la prima volta. Il servizio sanitario inglese suggerisce di fare attenzione soprattutto alle cose nuove rispetto al solito, non alle distrazioni di sempre.",
        },
        {
          punti: [
            "Dimentica cose successe da poco, o ripete le stesse domande nella stessa conversazione.",
            "Si perde in posti che conosce bene, o si confonde con il giorno e l'ora.",
            "Fa fatica con cose che faceva da sempre: pagare le bollette, cucinare un piatto abituale, usare il telefono.",
            "Cerca le parole più di prima, o segue a fatica una conversazione.",
            "Cambia umore o carattere, è più sospettoso, più chiuso, più irritabile.",
            "Mette gli oggetti in posti strani e poi non li trova.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "altre-cause",
      kicker: "Non solo l'età",
      titolo: "Perché vale la pena andare dal medico",
      blocchi: [
        {
          p: "Un cambiamento della memoria o del comportamento può avere molte cause diverse: alcune medicine, la tiroide, carenze di vitamine, un'infezione, problemi di udito o di vista, il sonno, l'umore. Alcune di queste si possono trattare. Per questo non conviene dire «è l'età» e aspettare: il medico di famiglia può fare le prime domande, chiedere qualche esame e, se serve, indirizzare a un centro specializzato.",
        },
        {
          riquadro: { tono: "nota", titolo: "I centri per i disturbi cognitivi e le demenze (CDCD)", testo: "Sono i servizi pubblici o convenzionati dove si valutano i disturbi della memoria. In Italia sono più di cinquecento, e l'Istituto superiore di sanità ne pubblica la mappa con indirizzi e orari. Di solito ci si arriva con la richiesta del medico di famiglia: chiedi a lui o a lei come funziona nella vostra zona." },
        },
      ],
    },
    {
      id: "come-parlarne",
      kicker: "Parlarne",
      titolo: "Come proporre la visita senza spaventare",
      blocchi: [
        {
          p: "Molte persone si accorgono di dimenticare e ne hanno paura; altre non se ne accorgono, o lo negano. In entrambi i casi un discorso diretto («secondo me hai un problema di memoria») può ferire. Spesso funziona meglio proporre un controllo generale, dire che anche tu fai i tuoi controlli, o partire da una cosa concreta che preoccupa anche lui o lei: la stanchezza, il sonno, l'udito. Se possibile, avvisa prima il medico di famiglia di che cosa hai notato, così può fare le domande giuste durante la visita.",
        },
        {
          punti: [
            "Scegli un momento tranquillo, non subito dopo un episodio.",
            "Parla di te («mi preoccupo», «vorrei stare tranquillo») più che di lui o di lei.",
            "Proponi di andare insieme, e chiedi se vuole che tu entri nello studio.",
            "Se dice di no, non insistere quel giorno: riprova più avanti, o chiedi aiuto a qualcuno di cui si fida.",
          ],
          stile: "numeri",
        },
        { vai: { href: "/famiglia/segui-un-genitore/non-vuole-farsi-aiutare", titolo: "Quando non vuole farsi aiutare", testo: "Come parlarne rispettando le sue scelte, e che cosa fare se le cose si complicano." } },
      ],
    },
    {
      id: "intanto",
      kicker: "Intanto",
      titolo: "Che cosa si può fare in famiglia",
      blocchi: [
        {
          p: "Nell'attesa della visita, e anche dopo, alcune cose aiutano la vita di tutti i giorni: un calendario grande in cucina, un foglio con i numeri importanti, il portapillole, le stesse abitudini ogni giorno. Anche le carte vanno pensate per tempo: chi può firmare, chi può parlare con il medico, chi gestisce i conti se un giorno servirà. Parlarne quando il genitore può ancora decidere è un modo di rispettarlo.",
        },
        { vai: { href: "/famiglia/segui-un-genitore/le-carte-e-i-diritti", titolo: "Le carte e i diritti", testo: "Delega sul Fascicolo, invalidità, permessi della 104, amministratore di sostegno: spiegati semplici." } },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Confusione comparsa all'improvviso, in poche ore, con febbre, sonnolenza o agitazione: chiama il 112 o la guardia medica.", "Fatica a parlare, viso storto o un braccio che non si muove."],
    presto: ["Confusione o cambiamenti che peggiorano nel giro di giorni o settimane.", "Si perde fuori casa, o lascia il gas acceso.", "Non riesce più a gestire le medicine."],
  },
  domande: [
    "I cambiamenti che abbiamo notato possono dipendere da una medicina o da un altro problema?",
    "Servono esami del sangue o una visita in un centro per la memoria?",
    "Come funziona l'accesso al CDCD nella nostra zona?",
    "Che cosa possiamo fare in casa per aiutarlo?",
    "A chi ci rivolgiamo se la situazione cambia in fretta?",
  ],
  faq: [
    { d: "Qualche dimenticanza a 80 anni è da segnalare?", r: "Le piccole dimenticanze di sempre no. Un cambiamento rispetto a prima, che peggiora o pesa sulle cose di tutti i giorni, sì: è un buon motivo per parlarne con il medico di famiglia." },
    { d: "Serve la richiesta del medico per il centro della memoria?", r: "Di solito sì, ma le regole cambiano da Regione a Regione. Chiedi al medico di famiglia; la mappa dell'Istituto superiore di sanità aiuta a trovare il centro più vicino." },
  ],
  correlate: ["non-vuole-farsi-aiutare", "le-carte-e-i-diritti", "sono-stanco-io"],
  ricerche: ["genitore perde la memoria", "anziano dimentica le cose", "primi segni demenza", "centro per la memoria", "CDCD", "visita della memoria"],
  fonti: [ISS_CDCD, PIANO_DEMENZE, NHS_DEMENZA],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const NON_VUOLE_FARSI_AIUTARE: GenitorePagina = {
  slug: "non-vuole-farsi-aiutare",
  tipo: "problema",
  porta: "Non vuole farsi aiutare",
  icona: "ge-non-vuole",
  riga: "Come parlarne rispettando le sue scelte, piccoli passi che funzionano meglio delle grandi discussioni, quando chiedere aiuto.",
  seoTitle: "Genitore anziano che rifiuta aiuto: come parlarne",
  metaDescription: "Un genitore anziano che rifiuta aiuto, visite o assistenza: perché succede, come parlarne rispettando le sue scelte, i piccoli passi e quando chiedere aiuto.",
  titolo: "Non vuole farsi aiutare",
  em: "e non so come parlargliene",
  inBreve: [
    "Rifiutare aiuto è molto frequente: spesso dietro c'è la paura di perdere l'autonomia, di pesare sui figli o di non essere più padroni in casa propria.",
    "Una persona adulta, anche anziana, ha il diritto di decidere per sé. Il punto di partenza è il suo permesso, come per ogni passo di questa sezione.",
    "Funzionano meglio piccoli passi, proposte concrete e le persone di cui si fida, che una grande discussione.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché",
      titolo: "Che cosa c'è dietro un «no»",
      blocchi: [
        {
          p: "Per molti genitori accettare aiuto vuol dire ammettere di essere cambiati. A volte c'è l'orgoglio di chi si è sempre arrangiato, a volte il timore che un'assistente in casa voglia dire perdere la propria libertà, a volte la paura del costo. Altre volte il genitore non si accorge di avere bisogno, perché il cambiamento è stato lento. Capire quale di queste paure c'è dietro aiuta a trovare le parole giuste.",
        },
        {
          punti: [
            "«Non voglio estranei in casa»: la paura di perdere la propria intimità.",
            "«Non voglio pesare»: il timore di diventare un problema per i figli.",
            "«Sto benissimo»: a volte è vero, a volte il cambiamento non si vede da dentro.",
            "«Costa troppo»: spesso non si conoscono i servizi pubblici e gratuiti.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "come-parlarne",
      kicker: "Parlarne",
      titolo: "Come parlarne",
      blocchi: [
        {
          p: "Meglio una conversazione tranquilla, in un momento senza urgenze, che una discussione subito dopo uno spavento. Parlare di sé («io sono preoccupato», «io dormirei più tranquillo») è diverso dal dire che cosa non va in lui o in lei. Ascoltare le sue ragioni, senza correggerle subito, fa sentire rispettati. E dare una scelta tra più possibilità lascia a lui o a lei il controllo.",
        },
        {
          tabella: {
            colonne: ["Invece di", "Si può provare con"],
            righe: [
              ["«Non ce la fai più da solo»", "«Mi farebbe stare tranquillo se qualcuno passasse il martedì»"],
              ["«Mettiti il pulsante, e basta»", "«Proviamo per un mese? Se non ti piace, lo togliamo»"],
              ["«Ho già chiamato i servizi sociali»", "«Ti va se chiediamo insieme che cosa offre il Comune?»"],
              ["«Ti sei dimenticato di nuovo»", "«Scriviamolo sul calendario grande, così lo vediamo tutti»"],
            ],
          },
          nota: "Non ci sono frasi magiche: sono esempi di un tono, quello di chi propone e non impone.",
        },
      ],
    },
    {
      id: "piccoli-passi",
      kicker: "Piccoli passi",
      titolo: "Cominciare dal più piccolo",
      blocchi: [
        {
          p: "Spesso un genitore accetta più facilmente un aiuto piccolo e temporaneo: qualcuno che fa le pulizie due ore alla settimana, la spesa consegnata a casa, un controllo dal medico «visto che c'è il rinnovo della patente». Un passo accettato rende più facile il successivo. Anche una persona esterna di cui si fida (il medico di famiglia, il farmacista, un amico, il parroco) può dire cose che un figlio non riesce a far passare.",
        },
        {
          punti: [
            "Proponi una prova a tempo: un mese, poi si decide insieme.",
            "Parti da quello che a lui o a lei pesa di più, non da quello che preoccupa te.",
            "Coinvolgi il medico di famiglia: un suo consiglio spesso pesa più del tuo.",
            "Lascia che sia lui o lei a scegliere la persona, l'orario, il modo.",
          ],
          stile: "numeri",
        },
      ],
    },
    {
      id: "i-limiti",
      kicker: "I limiti",
      titolo: "Quando la sua sicurezza è in gioco",
      blocchi: [
        {
          p: "Rispettare una scelta non vuol dire restare fermi davanti a un pericolo. Se il genitore rischia di farsi male (cade spesso, si perde, lascia il gas acceso, non mangia), parlane con il medico di famiglia e con i servizi sociali del Comune. Se non è più in grado di decidere per sé su cose importanti, la legge prevede l'amministratore di sostegno: una persona nominata dal giudice tutelare per aiutarlo solo nelle cose in cui serve, lasciandogli tutto il resto. Il ricorso si può presentare anche senza avvocato.",
        },
        { vai: { href: "/famiglia/segui-un-genitore/le-carte-e-i-diritti", titolo: "Le carte e i diritti", testo: "Che cos'è l'amministratore di sostegno, chi lo chiede e come, in parole semplici." } },
      ],
    },
  ],
  domande: [
    "Può parlargli lei dell'aiuto a casa? Da lei lo accetta più facilmente.",
    "Quali servizi offre il Comune o il distretto, anche per poche ore?",
    "Ci sono segnali per cui dovremmo intervenire anche se dice di no?",
    "A chi chiediamo se pensiamo che non riesca più a decidere da solo?",
  ],
  faq: [
    { d: "Posso attivare l'assistenza a casa senza il suo permesso?", r: "Se il genitore è in grado di decidere, la scelta è sua. Si può proporre, spiegare, chiedere aiuto al medico di famiglia, ma non imporre. Se non è più in grado di decidere, il medico e i servizi sociali possono indicare come procedere, per esempio con l'amministratore di sostegno." },
    { d: "Il medico di famiglia può parlarci se nostro padre non vuole?", r: "Il medico tutela la riservatezza del paziente. Puoi comunque raccontargli che cosa hai notato: ascoltarti non viola nessuna regola, e lo aiuta a fare le domande giuste." },
  ],
  correlate: ["comincia-a-dimenticare", "le-carte-e-i-diritti", "sono-stanco-io", "vive-da-solo"],
  ricerche: ["genitore rifiuta aiuto", "anziano non vuole badante", "convincere un genitore", "genitore testardo anziano", "anziano rifiuta il medico"],
  fonti: [GIUSTIZIA_ADS, MIND_CAREGIVER, NHS_DEMENZA],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const SONO_STANCO_IO: GenitorePagina = {
  slug: "sono-stanco-io",
  tipo: "problema",
  porta: "Sono stanco io",
  icona: "ge-stanco",
  riga: "Chi si prende cura di chi cura: riconoscere la stanchezza, dividere i compiti, i permessi, le pause e a chi chiedere aiuto.",
  seoTitle: "Caregiver stanco: chi si prende cura di chi cura",
  metaDescription: "Chi assiste un genitore si stanca: come riconoscerlo, dividere i compiti, i permessi della legge 104, le pause, il sollievo e a chi chiedere aiuto per sé.",
  titolo: "Sono stanco io",
  em: "chi si prende cura di chi cura",
  inBreve: [
    "Assistere un genitore è un lavoro vero, spesso sommato al proprio lavoro e alla propria famiglia. Sentirsi stanchi, arrabbiati o in colpa capita a moltissimi.",
    "Prendersi delle pause non è egoismo: chi cura e si esaurisce poi non riesce più a curare nessuno.",
    "Ci sono aiuti anche per chi assiste: permessi dal lavoro, servizi di sollievo, gruppi di sostegno, il proprio medico.",
  ],
  sezioni: [
    {
      id: "riconoscerla",
      kicker: "Riconoscerla",
      titolo: "Come si riconosce la stanchezza di chi cura",
      blocchi: [
        {
          p: "La fatica di chi assiste arriva piano, e chi la vive spesso è l'ultimo ad accorgersene. Le associazioni che si occupano di chi assiste, come Mind nel Regno Unito, descrivono segnali che ritornano: dormire male, non avere più tempo per sé, sentirsi irritabili con tutti, ammalarsi più spesso, avere la sensazione che non finirà mai. Le domande qui sotto sono nostre e servono solo a fermarsi un momento: non danno un punteggio ufficiale e non dicono che cosa hai.",
        },
      ],
    },
    {
      id: "dividere",
      kicker: "Dividere",
      titolo: "Non fare tutto da soli",
      blocchi: [
        {
          p: "In molte famiglie l'assistenza ricade su una persona sola, spesso una figlia, senza che nessuno l'abbia deciso. Un incontro di famiglia, anche in videochiamata, per mettere in fila i compiti e dividerli è uno dei passi più utili. Chi è lontano può tenere le carte, il calendario e le prenotazioni; chi è vicino può accompagnare e passare; chi non ha tempo può contribuire alle spese di un aiuto esterno.",
        },
        { vai: { href: "/famiglia/segui-un-genitore/abita-lontano", titolo: "Dividere i compiti, anche da lontano", testo: "Una tabella semplice di chi fa che cosa: carte, visite, spesa, farmacia." } },
      ],
    },
    {
      id: "aiuti",
      kicker: "Gli aiuti",
      titolo: "Gli aiuti per chi assiste",
      blocchi: [
        {
          punti: [
            "Permessi dal lavoro: chi è dipendente e assiste un familiare con disabilità grave riconosciuta può avere tre giorni di permesso retribuito al mese (legge 104), secondo le regole dell'INPS.",
            "Servizi di sollievo: alcuni Comuni e ASL offrono ricoveri temporanei, centri diurni o ore di assistenza per dare una pausa a chi cura.",
            "Gruppi di sostegno: associazioni di familiari, spesso legate a una malattia, dove si parla con chi vive la stessa cosa.",
            "Il tuo medico di famiglia: se dormi male, sei sempre teso o giù di morale, parlane anche per te.",
          ],
          stile: "segni",
        },
        { vai: { href: "/famiglia/segui-un-genitore/le-carte-e-i-diritti", titolo: "Le carte e i diritti", testo: "Permessi della 104, congedo, invalidità, accompagnamento: che cosa sono e a chi chiedere." } },
        { vai: { href: "/famiglia/segui-un-genitore/la-legge-sul-caregiver", titolo: "La legge sul caregiver familiare", testo: "A che punto è in Parlamento e che cosa prevede il testo, con la data dell'ultimo aggiornamento." } },
      ],
    },
    {
      id: "per-te",
      kicker: "Per te",
      titolo: "Qualcosa per te, questa settimana",
      blocchi: [
        {
          p: "Non serve una vacanza per riprendere fiato. Bastano cose piccole e regolari: una camminata, un'ora con un amico, una notte di sonno intera mentre qualcun altro è di turno. Nella sezione Prenditi cura di te ci sono pagine sullo stress e sul sonno pensate per chi ha poco tempo.",
        },
        { vai: { href: "/prenditi-cura-di-te/stress", titolo: "Lo stress, spiegato bene", testo: "Che cosa succede al corpo, il respiro lento, quando parlarne con qualcuno." } },
        { vai: { href: "/prenditi-cura-di-te/sonno", titolo: "Dormire meglio", testo: "Se ti svegli di notte pensando a tutto quello che c'è da fare." } },
      ],
    },
  ],
  strumento: { id: "stanchezza", dopo: "riconoscerla" },
  quandoChiamare: {
    subito: ["Pensi di farti del male o di non farcela più: chiama il 112. Puoi anche parlarne oggi con il tuo medico o con Telefono Amico Italia, che ascolta per telefono e in chat."],
    presto: ["Dormi male da settimane, sei sempre teso o non provi più piacere per niente: parlane con il tuo medico di famiglia.", "Ti accorgi di perdere la pazienza con il genitore più spesso di quanto vorresti."],
  },
  domande: [
    "Mi sento sempre stanco e teso da quando assisto mio padre: che cosa posso fare per me?",
    "Ci sono servizi di sollievo o centri diurni nella nostra zona?",
    "Ho diritto ai permessi della legge 104? Che cosa serve per chiederli?",
    "Conosce un gruppo di sostegno per familiari?",
  ],
  faq: [
    { d: "Provare rabbia verso il genitore che assisto vuol dire essere una cattiva persona?", r: "No. Stanchezza, rabbia e senso di colpa sono sentimenti molto comuni in chi assiste a lungo qualcuno. Sono un segnale che serve una pausa o un aiuto, non un giudizio su di te." },
    { d: "Il permesso della legge 104 vale per un genitore?", r: "Il genitore deve avere una disabilità grave riconosciuta dalla commissione medica. Se è così, il figlio lavoratore dipendente può chiedere i permessi secondo le regole dell'INPS. Chiedi al tuo datore di lavoro, a un patronato o all'INPS." },
  ],
  correlate: ["le-carte-e-i-diritti", "la-legge-sul-caregiver", "assistenza-a-casa", "non-vuole-farsi-aiutare"],
  ricerche: ["caregiver stanco", "stress caregiver", "assistere un genitore anziano", "esaurimento caregiver", "burnout di chi assiste", "sollievo caregiver"],
  fonti: [MIND_CAREGIVER, NHS_PAUSA, INPS_104],
  aggiornato: AGG,
  revisione: BOZZA,
};
