import type { GenitorePagina } from "./schema";
import { ANSA_CAREGIVER, ATS_BRESCIA_ADS, ATS_BRIANZA_ADI, CAMERA_CAREGIVER, GIUSTIZIA_ADS, INPS_104, INPS_ACCOMPAGNAMENTO, INPS_RIFORMA, ISS_CADUTE, LOMBARDIA_ONLINE, NHS_CADUTE, NHS_DIMISSIONE, NHS_PAUSA, TOSCANA_ADI } from "./fonti";

/**
 * Le pagine per capire della sezione Segui un genitore (12/12/2026): carte e diritti, legge sul caregiver, assistenza
 * a casa, cadute, busta per il pronto soccorso. Regole e requisiti si descrivono, non si promettono: decide sempre
 * l'ente (INPS, ASL, Comune, giudice), e le pagine lo dicono.
 */

const AGG = "2026-12-12";
const BOZZA = { stato: "bozza" } as const;

export const LE_CARTE_E_I_DIRITTI: GenitorePagina = {
  slug: "le-carte-e-i-diritti",
  tipo: "spiegazione",
  porta: "Le carte e i diritti",
  icona: "ge-carte",
  riga: "Delega sul Fascicolo, invalidità civile, accompagnamento, permessi della 104, amministratore di sostegno: in parole semplici.",
  seoTitle: "Genitore anziano: invalidità, 104 e altre carte",
  metaDescription: "Le carte per seguire un genitore: delega sul Fascicolo sanitario, invalidità civile, accompagnamento, permessi della legge 104 e amministratore di sostegno.",
  titolo: "Le carte e i diritti",
  em: "spiegati senza burocratese",
  inBreve: [
    "Le pratiche per un genitore che invecchia sono tante, ma le principali sono cinque: la delega sul Fascicolo, l'invalidità civile, l'accompagnamento, i permessi della 104 e l'amministratore di sostegno.",
    "Per quasi tutte il primo passo è il medico di famiglia, e un patronato può seguire la domanda gratis. Decide sempre l'ente: INPS, commissione medica o giudice.",
    "Dal 2025 l'INPS sta cambiando il modo di riconoscere la disabilità, provincia per provincia: chiedi al patronato come funziona dove abita il genitore.",
  ],
  sezioni: [
    {
      id: "in-sintesi",
      kicker: "In una tabella",
      titolo: "Le cinque carte, a colpo d'occhio",
      blocchi: [
        {
          tabella: {
            colonne: ["Che cos'è", "A che cosa serve", "Da dove si parte"],
            righe: [
              ["Delega sul Fascicolo sanitario", "Vedere referti e prescrizioni del genitore", "Il genitore stesso, online o allo sportello"],
              ["Invalidità civile", "Il riconoscimento della riduzione delle capacità", "Il medico, poi la domanda all'INPS"],
              ["Indennità di accompagnamento", "Un aiuto economico per chi non è autonomo", "Stessa domanda dell'invalidità"],
              ["Legge 104 (handicap grave)", "Permessi e congedi per chi assiste", "Stessa visita della commissione"],
              ["Amministratore di sostegno", "Aiutarlo nelle decisioni che non riesce più a prendere", "Ricorso al giudice tutelare"],
            ],
          },
          nota: "Le regole sono quelle pubblicate dall'INPS e dal Ministero della giustizia al 12 dicembre 2026. Per il tuo caso chiedi al patronato, al medico o all'ente.",
        },
      ],
    },
    {
      id: "fascicolo",
      kicker: "Fascicolo sanitario",
      titolo: "La delega sul Fascicolo sanitario",
      blocchi: [
        {
          p: "Il Fascicolo sanitario elettronico raccoglie referti, prescrizioni, lettere di dimissione e vaccinazioni. In molte Regioni il titolare può delegare una persona di fiducia a consultarlo. Si fa online, con le credenziali digitali del genitore, oppure allo sportello dell'ASL o della farmacia. In Lombardia i servizi sono nella pagina dei servizi sanitari online della Regione. La delega si può togliere in ogni momento: è uno strumento per aiutare, con il suo permesso.",
        },
      ],
    },
    {
      id: "invalidita",
      kicker: "Invalidità e accompagnamento",
      titolo: "Invalidità civile e indennità di accompagnamento",
      blocchi: [
        {
          p: "L'invalidità civile riconosce che una malattia o una condizione riduce le capacità di una persona. Dopo i 65 anni la valutazione guarda soprattutto alla difficoltà nelle attività di tutti i giorni. La pratica comincia dal medico, di solito quello di famiglia, che compila e invia online all'INPS la parte medica; poi si presenta la domanda, da soli o con un patronato, e la persona viene chiamata a visita. L'indennità di accompagnamento è un aiuto economico per chi ha un'invalidità totale e non riesce a camminare senza l'aiuto permanente di qualcuno, o non riesce a compiere da solo gli atti quotidiani. Secondo l'INPS non dipende dal reddito né dall'età.",
        },
        {
          riquadro: { tono: "nota", titolo: "La riforma della disabilità", testo: "Dal 2025 l'INPS sta sperimentando un nuovo modo di riconoscere la disabilità, con una valutazione unica. Dal marzo 2026 la sperimentazione riguarda decine di province in più, e lì la domanda parte in modo diverso. Le regole cambiano da provincia a provincia: chiedi al medico o al patronato come funziona dove abita il genitore." },
        },
      ],
    },
    {
      id: "legge-104",
      kicker: "Legge 104",
      titolo: "I permessi della legge 104",
      blocchi: [
        {
          p: "La legge 104 del 1992 tutela le persone con disabilità e chi le assiste. Se la commissione riconosce al genitore una disabilità in situazione di gravità, il figlio lavoratore dipendente che lo assiste può chiedere tre giorni di permesso retribuito al mese, secondo le regole dell'INPS. I tre giorni sono per persona assistita: se più familiari assistono lo stesso genitore, se li dividono. Esiste anche un congedo straordinario retribuito, più lungo, con regole proprie. La domanda si fa all'INPS, spesso tramite patronato, e il datore di lavoro va informato.",
        },
        {
          punti: [
            "Serve il riconoscimento della gravità (articolo 3, comma 3), non basta l'invalidità.",
            "I permessi si chiedono di solito per parenti e affini fino al secondo grado; in alcuni casi fino al terzo.",
            "Per i lavoratori autonomi le regole sono diverse: chiedi al patronato.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "amministratore",
      kicker: "Amministratore di sostegno",
      titolo: "Se non riesce più a decidere da solo",
      blocchi: [
        {
          p: "L'amministratore di sostegno è una persona nominata dal giudice tutelare per aiutare chi non riesce più a curare da solo i propri interessi, anche solo in parte. È stato introdotto dalla legge 6 del 2004 ed è pensato per togliere il meno possibile: il giudice dice in quali cose serve l'aiuto (per esempio i conti, o le decisioni sulle cure), e in tutto il resto la persona continua a decidere da sola. Il ricorso lo possono presentare la persona stessa, il coniuge, chi convive stabilmente, i parenti fino al quarto grado, gli affini fino al secondo, e lo possono segnalare i servizi sanitari e sociali. Il Ministero della giustizia precisa che non serve l'avvocato.",
        },
        {
          punti: [
            "Si presenta al giudice tutelare del tribunale del luogo dove il genitore vive.",
            "Il giudice ascolta la persona, di solito incontrandola, prima di decidere.",
            "Spesso viene nominato un familiare, se la persona è d'accordo.",
            "Molte ATS e molti tribunali hanno sportelli e guide gratuite per compilare il ricorso.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "a-chi-chiedere",
      kicker: "A chi chiedere",
      titolo: "Chi ti aiuta con le pratiche, gratis",
      blocchi: [
        {
          p: "I patronati, legati ai sindacati e alle associazioni, aiutano gratuitamente con le domande all'INPS: invalidità, accompagnamento, 104, congedi. Gli assistenti sociali del Comune conoscono i servizi della zona. Per l'amministratore di sostegno ci sono sportelli nei tribunali e nelle ATS. Porta sempre con te i documenti del genitore, la tessera sanitaria, gli ultimi referti e la lettera di dimissione, se c'è.",
        },
      ],
    },
  ],
  domande: [
    "Ha senso chiedere il riconoscimento dell'invalidità per mio padre?",
    "Può inviare lei la parte medica della domanda all'INPS?",
    "Come funziona la nuova procedura nella nostra provincia?",
    "Secondo lei può ancora decidere da solo sulle sue cure?",
  ],
  faq: [
    { d: "Quanto tempo ci vuole per l'invalidità civile?", r: "Dipende dalla zona e dal periodo: dalla domanda alla visita possono passare settimane o mesi. Il patronato può dirti i tempi medi della vostra provincia e seguire la pratica." },
    { d: "L'accompagnamento dipende dalla pensione del genitore?", r: "Secondo l'INPS l'indennità di accompagnamento non dipende dal reddito né dall'età: conta la condizione della persona, valutata dalla commissione." },
    { d: "Serve un avvocato per l'amministratore di sostegno?", r: "No: il Ministero della giustizia indica che il ricorso si può presentare senza avvocato. In situazioni complicate, per esempio con un patrimonio da gestire o disaccordi in famiglia, un consiglio legale può comunque aiutare." },
  ],
  correlate: ["la-legge-sul-caregiver", "assistenza-a-casa", "sono-stanco-io", "non-vuole-farsi-aiutare"],
  ricerche: ["invalidità civile anziani", "indennità di accompagnamento", "legge 104 genitore", "permessi 104", "amministratore di sostegno", "delega fascicolo sanitario", "patronato invalidità", "riforma disabilità"],
  fonti: [INPS_ACCOMPAGNAMENTO, INPS_104, INPS_RIFORMA, GIUSTIZIA_ADS, ATS_BRESCIA_ADS, LOMBARDIA_ONLINE],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const LA_LEGGE_SUL_CAREGIVER: GenitorePagina = {
  slug: "la-legge-sul-caregiver",
  tipo: "spiegazione",
  porta: "La legge sul caregiver",
  icona: "ge-legge",
  riga: "A che punto è la legge sul caregiver familiare, che cosa prevede il testo e che cosa ancora non si sa. Aggiornata al 12 dicembre 2026.",
  seoTitle: "Legge sul caregiver familiare: a che punto è",
  metaDescription: "La legge sul caregiver familiare: approvata dalla Camera, in aula al Senato il 22 e 23 dicembre 2026. Che cosa prevede il testo e che cosa ancora non si sa.",
  titolo: "La legge sul caregiver",
  em: "a che punto è, senza promesse",
  inBreve: [
    "Il disegno di legge sul caregiver familiare è stato approvato dalla Camera ed è all'esame del Senato: l'aula è calendarizzata per il 22 e 23 dicembre 2026.",
    "Il testo riconosce chi assiste un familiare e prevede tutele diverse secondo l'impegno, compreso un contributo economico per chi assiste di più.",
    "Finché la legge non è approvata e non escono le regole per chiedere il contributo, nessuno può dire a chi spetterà né da quando: diffida di chi lo promette.",
  ],
  sezioni: [
    {
      id: "a-che-punto",
      kicker: "A che punto è",
      titolo: "Il percorso in Parlamento",
      blocchi: [
        {
          tabella: {
            colonne: ["Passaggio", "Stato al 12 dicembre 2026"],
            righe: [
              ["Disegno di legge del Governo", "Presentato nel 2026"],
              ["Camera dei deputati", "Approvato (testo A.C. 2789)"],
              ["Senato", "In aula il 22 e 23 dicembre 2026, secondo il calendario annunciato"],
              ["Pubblicazione e regole attuative", "Non ancora"],
            ],
          },
          nota: "Aggiorneremo questa pagina dopo il voto del Senato. Se il Senato cambia il testo, la legge torna alla Camera.",
        },
      ],
    },
    {
      id: "che-cosa-prevede",
      kicker: "Il testo",
      titolo: "Che cosa prevede il testo approvato dalla Camera",
      blocchi: [
        {
          p: "Il disegno di legge definisce chi è il caregiver familiare: la persona che assiste in modo gratuito e continuativo un familiare che non è autosufficiente o ha una disabilità grave. Prevede tutele diverse secondo quanto è pesante l'assistenza. Per chi assiste con l'impegno più forte, convivendo con la persona assistita, è previsto un contributo economico fino a 400 euro al mese, con requisiti che il testo stabilisce e che le regole attuative dovranno precisare. Secondo quanto riferito dalla ministra per le disabilità, l'INPS ha già pronta una piattaforma per registrare i caregiver.",
        },
        {
          punti: [
            "Riconoscimento del ruolo del caregiver familiare, con una registrazione.",
            "Tutele differenziate secondo l'intensità dell'assistenza.",
            "Un contributo economico per chi assiste di più, entro i fondi stanziati.",
            "Misure per conciliare lavoro e assistenza, e per riconoscere le competenze acquisite.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "che-cosa-non-si-sa",
      kicker: "Che cosa non si sa",
      titolo: "Quello che ancora non si sa",
      blocchi: [
        {
          p: "Fino al voto finale il testo può cambiare. Anche dopo l'approvazione, per chiedere il contributo serviranno regole attuative: chi può chiederlo con esattezza, con quali documenti, da quando, come si sceglie se le domande sono più dei fondi. Le opposizioni hanno criticato tra l'altro l'assenza di contributi previdenziali per chi assiste. Per questo, oggi, nessun sito, patronato o professionista può dirti con certezza se e quanto riceverai.",
        },
        {
          riquadro: { tono: "attenzione", titolo: "Attenzione a chi chiede soldi per «prenotare» il bonus", testo: "Quando una misura nuova è annunciata, compaiono offerte a pagamento per «inserirti in graduatoria». Le domande all'INPS si fanno sul suo sito o tramite patronato, che per le pratiche INPS non chiede soldi." },
        },
      ],
    },
    {
      id: "intanto",
      kicker: "Intanto",
      titolo: "Che cosa esiste già oggi",
      blocchi: [
        {
          p: "Nell'attesa, chi assiste un genitore può già contare su alcuni strumenti: i permessi e il congedo della legge 104, se il genitore ha una disabilità grave riconosciuta; l'indennità di accompagnamento per il genitore non autonomo; i contributi che alcune Regioni e alcuni Comuni danno già a chi assiste a casa una persona non autosufficiente; i servizi di sollievo. Sono descritti nella pagina sulle carte e i diritti.",
        },
        { vai: { href: "/famiglia/segui-un-genitore/le-carte-e-i-diritti", titolo: "Le carte e i diritti di oggi", testo: "Invalidità, accompagnamento, 104, amministratore di sostegno: quello che c'è già." } },
      ],
    },
  ],
  domande: [
    "Al patronato: possiamo già fare qualcosa per farci trovare pronti?",
    "Ai servizi sociali del Comune: ci sono contributi regionali per chi assiste a casa?",
    "Al medico: la situazione di mio padre potrebbe rientrare nella disabilità grave?",
  ],
  faq: [
    { d: "Il contributo di 400 euro c'è già?", r: "No. Al 12 dicembre 2026 la legge non è ancora approvata in via definitiva e mancano le regole per chiederlo. Aggiorneremo questa pagina dopo il voto del Senato." },
    { d: "Devo registrarmi adesso da qualche parte?", r: "Non ancora: la registrazione partirà solo dopo l'approvazione e con le istruzioni ufficiali dell'INPS. Diffida di chi chiede soldi o dati per iscriverti prima." },
  ],
  correlate: ["le-carte-e-i-diritti", "sono-stanco-io", "assistenza-a-casa"],
  ricerche: ["legge caregiver familiare", "bonus caregiver 400 euro", "contributo caregiver", "ddl caregiver senato", "caregiver familiare riconoscimento"],
  fonti: [CAMERA_CAREGIVER, ANSA_CAREGIVER, INPS_104],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const ASSISTENZA_A_CASA: GenitorePagina = {
  slug: "assistenza-a-casa",
  tipo: "spiegazione",
  porta: "L'assistenza a casa",
  icona: "ge-casa-aiuto",
  riga: "Assistenza domiciliare dell'ASL, servizi del Comune, assistente familiare, telesoccorso, centro diurno: a chi chiedere e in che ordine.",
  seoTitle: "Assistenza a casa per un anziano: a chi chiedere",
  metaDescription: "Assistenza a casa per un genitore anziano: le cure domiciliari dell'ASL, i servizi del Comune, l'assistente familiare, il telesoccorso e il centro diurno.",
  titolo: "L'assistenza a casa",
  em: "chi fa che cosa, e a chi chiedere",
  inBreve: [
    "Ci sono due tipi di aiuto a casa: quello sanitario (medicazioni, terapie, fisioterapia), dell'ASL e gratuito, e quello per la vita di tutti i giorni, del Comune o privato.",
    "Le cure domiciliari si chiedono al medico di famiglia, che le attiva con il distretto. L'aiuto in casa si chiede ai servizi sociali del Comune.",
    "Si può partire dal poco e aggiungere: qualche ora alla settimana, il telesoccorso, un centro diurno, e se serve un'assistente familiare.",
  ],
  sezioni: [
    {
      id: "due-tipi",
      kicker: "Due tipi di aiuto",
      titolo: "Sanitario e per la vita di tutti i giorni",
      blocchi: [
        {
          tabella: {
            colonne: ["Servizio", "Che cosa fa", "A chi si chiede", "Costo"],
            righe: [
              ["Cure domiciliari (ADI)", "Infermiere, medico, fisioterapista a casa", "Medico di famiglia, distretto ASL", "Gratuito"],
              ["Assistenza domiciliare del Comune", "Igiene, pasti, piccole commissioni", "Servizi sociali del Comune", "Spesso secondo ISEE"],
              ["Telesoccorso", "Pulsante per chiamare aiuto", "Servizi sociali o privati", "Gratuito o a quota"],
              ["Centro diurno", "Giornate con attività e pasti", "Servizi sociali o ASL", "Secondo la Regione"],
              ["Assistente familiare", "Aiuto in casa, anche convivente", "Privatamente, con contratto", "A carico della famiglia"],
            ],
          },
          nota: "I nomi e i costi cambiano da Regione a Regione. In Lombardia le cure domiciliari passano dalle ASST; in altre Regioni dalle ASL o dalle Unità sanitarie.",
        },
      ],
    },
    {
      id: "cure-domiciliari",
      kicker: "Cure domiciliari",
      titolo: "Le cure a casa dell'ASL",
      blocchi: [
        {
          p: "Le cure domiciliari, spesso chiamate ADI, portano a casa le cure sanitarie che il genitore non riesce a ricevere in ambulatorio: medicazioni, iniezioni, prelievi, gestione di un catetere, fisioterapia, visite del medico. Sono gratuite. Le chiede il medico di famiglia, oppure il reparto al momento della dimissione. Un'équipe del distretto valuta i bisogni e decide un piano, con la frequenza delle visite. Le cure palliative a casa seguono un percorso simile.",
        },
      ],
    },
    {
      id: "comune",
      kicker: "Il Comune",
      titolo: "I servizi sociali del Comune",
      blocchi: [
        {
          p: "Per l'aiuto nelle cose di tutti i giorni il punto di partenza sono i servizi sociali del Comune dove vive il genitore. Un'assistente sociale ascolta la situazione e indica che cosa offre il territorio: assistenza domiciliare per l'igiene e la casa, pasti a domicilio, telesoccorso, trasporto per le visite, centri diurni, contributi per chi assiste. Spesso la quota da pagare dipende dall'ISEE. Chiedi un appuntamento al telefono o allo sportello, e porta i documenti del genitore e gli ultimi referti.",
        },
        { vai: { href: "/vicino-a-te", titolo: "I servizi nella sua Regione", testo: "ASL, CUP e guardia medica della Regione dove vive il genitore." } },
      ],
    },
    {
      id: "assistente-familiare",
      kicker: "Assistente familiare",
      titolo: "Un'assistente familiare in casa",
      blocchi: [
        {
          p: "Quando serve aiuto per molte ore al giorno, molte famiglie scelgono un'assistente familiare, spesso chiamata badante. È un lavoro domestico a tutti gli effetti: va regolato con un contratto secondo il contratto collettivo del lavoro domestico e comunicato all'INPS. Patronati, sindacati e associazioni di datori di lavoro domestico aiutano con il contratto e con le buste paga. Alcuni Comuni e alcune Regioni hanno elenchi di assistenti formate o sportelli che aiutano nella scelta.",
        },
        {
          punti: [
            "Scrivete insieme al genitore che cosa serve davvero: orari, compiti, se deve dormire in casa.",
            "Fate un periodo di prova, con la presenza di un familiare i primi giorni.",
            "Lasciate all'assistente il foglio delle medicine e la busta per il pronto soccorso.",
            "Prevedete i giorni di riposo: chi la sostituisce?",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "in-che-ordine",
      kicker: "In che ordine",
      titolo: "Da dove partire",
      blocchi: [
        {
          punti: [
            "Parla con il medico di famiglia: ha bisogno di cure a casa? Le attiva lui o lei.",
            "Chiedi un appuntamento ai servizi sociali del Comune: che cosa offre il territorio?",
            "Valuta il telesoccorso, se vive da solo.",
            "Se le ore di aiuto non bastano, valuta un centro diurno o un'assistente familiare.",
            "Intanto controlla le carte: invalidità, accompagnamento, 104.",
          ],
          stile: "numeri",
        },
        { vai: { href: "/famiglia/segui-un-genitore/le-carte-e-i-diritti", titolo: "Le carte e i diritti", testo: "Invalidità, accompagnamento, permessi: possono aiutare a sostenere le spese dell'assistenza." } },
      ],
    },
  ],
  domande: [
    "Mio padre ha bisogno di cure a casa? Può attivarle lei?",
    "Quante volte alla settimana passerebbe l'infermiere?",
    "Ci sono centri diurni nella nostra zona?",
    "Chi chiamiamo se il piano di cure non basta più?",
  ],
  faq: [
    { d: "Le cure domiciliari dell'ASL si pagano?", r: "Le cure sanitarie a domicilio sono gratuite. Per l'aiuto non sanitario, come l'igiene o i pasti, il Comune può chiedere una quota legata all'ISEE." },
    { d: "Chi decide quante ore di assistenza servono?", r: "Per le cure domiciliari un'équipe del distretto valuta i bisogni e scrive un piano. Per i servizi del Comune l'assistente sociale propone un progetto. Se la situazione cambia, si chiede una nuova valutazione." },
  ],
  correlate: ["dopo-un-ricovero", "vive-da-solo", "le-carte-e-i-diritti", "sono-stanco-io"],
  ricerche: ["assistenza domiciliare anziani", "ADI come attivarla", "cure domiciliari", "badante contratto", "servizi sociali anziani", "centro diurno anziani", "pasti a domicilio anziani"],
  fonti: [TOSCANA_ADI, ATS_BRIANZA_ADI, NHS_DIMISSIONE, NHS_PAUSA],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const CADUTE_IN_CASA: GenitorePagina = {
  slug: "cadute-in-casa",
  tipo: "spiegazione",
  porta: "Cadute in casa",
  icona: "ge-cadute",
  riga: "La casa stanza per stanza, con un disegno e una lista da spuntare, l'equilibrio, le medicine e che cosa fare dopo una caduta.",
  seoTitle: "Prevenire le cadute in casa di un anziano",
  metaDescription: "Le cadute in casa delle persone anziane: ingresso, bagno, cucina e camera stanza per stanza, con una lista da spuntare, l'equilibrio e che fare dopo una caduta.",
  titolo: "Cadute in casa",
  em: "la casa, stanza per stanza",
  inBreve: [
    "Ogni anno cade circa una persona su tre sopra i 65 anni, secondo le stime citate dall'Istituto superiore di sanità, e le cadute sono la prima causa di incidenti in casa a quell'età.",
    "Molte cadute hanno più cause insieme: la casa, l'equilibrio, la vista, le medicine, le scarpe. Lavorare su ciascuna rende la caduta meno probabile.",
    "Una caduta, anche senza conseguenze, va raccontata al medico di famiglia: può essere il segnale di qualcosa da guardare.",
  ],
  sezioni: [
    {
      id: "i-numeri",
      kicker: "I numeri",
      titolo: "Perché le cadute contano",
      blocchi: [
        {
          p: "L'Organizzazione mondiale della sanità stima che cada ogni anno tra il 28 e il 35 per cento delle persone sopra i 65 anni, e tra il 32 e il 42 per cento di quelle sopra i 70. La maggior parte delle cadute non provoca danni gravi, ma circa una su dieci causa una ferita seria e alcune una frattura del femore. Anche senza ferite, dopo una caduta molte persone hanno paura di cadere di nuovo, si muovono meno e diventano più fragili. Per questo vale la pena prevenirle.",
        },
      ],
    },
    {
      id: "stanza-per-stanza",
      kicker: "Stanza per stanza",
      titolo: "La casa, stanza per stanza",
      blocchi: [
        {
          p: "I numeri nel disegno corrispondono alla lista: 1 ingresso e scale, 2 bagno, 3 cucina, 4 camera, più le cose che valgono in tutta la casa. Le cose da guardare sono semplici: un corrimano saldo e una buona luce sulle scale, un maniglione e un tappetino antiscivolo in bagno, gli oggetti di ogni giorno ad altezza di mano in cucina, una luce da accendere prima di alzarsi in camera. La lista qui sotto resta sul tuo telefono: puoi spuntarla durante una visita, insieme a tuo padre o a tua madre, e tornare a vederla la volta dopo.",
        },
      ],
    },
    {
      id: "non-solo-la-casa",
      kicker: "Non solo la casa",
      titolo: "Equilibrio, vista, medicine, scarpe",
      blocchi: [
        {
          p: "La casa è solo una parte. Gli esercizi di forza e di equilibrio sono tra gli interventi che riducono di più le cadute, secondo il servizio sanitario inglese: si possono fare anche a casa, adattati con il medico o il fisioterapista. Contano anche la vista (occhiali aggiornati, attenzione alle lenti progressive sulle scale), le medicine che danno sonnolenza o abbassano la pressione quando ci si alza, e le scarpe: chiuse, con la suola che non scivola, mai le ciabatte aperte.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/equilibrio-e-cadute", titolo: "Equilibrio e cadute", testo: "Gli esercizi di equilibrio spiegati e disegnati, con le cautele per chi ha più di 70 anni." } },
        { vai: { href: "/prenditi-cura-di-te/movimento/autovalutazione-equilibrio", titolo: "L'autovalutazione dell'equilibrio", testo: "Qualche domanda per capire da dove partire, da fare insieme al genitore." } },
      ],
    },
    {
      id: "dopo-una-caduta",
      kicker: "Dopo una caduta",
      titolo: "Se è caduto",
      blocchi: [
        {
          p: "Se il genitore cade e non si è fatto male, può provare a rialzarsi con calma: girarsi su un fianco, mettersi carponi, avvicinarsi a una sedia stabile e appoggiarsi per tirarsi su. Se ha dolore forte, non riesce a muovere una gamba, ha battuto la testa o si sente confuso, non deve alzarsi: va coperto, tenuto al caldo e va chiamato il 112. Dopo ogni caduta, anche leggera, parlatene con il medico di famiglia.",
        },
      ],
    },
  ],
  strumento: { id: "casa", dopo: "stanza-per-stanza" },
  disegno: { id: "casa", dopo: "stanza-per-stanza" },
  quandoChiamare: {
    subito: ["Dopo una caduta non riesce a muovere una gamba, ha un dolore forte all'anca o alla schiena.", "Ha battuto la testa ed è confuso, vomita o ha molto sonno.", "Prende anticoagulanti e ha battuto la testa."],
    presto: ["È caduto, anche senza conseguenze.", "Ha paura di cadere e si muove meno.", "Ha capogiri quando si alza."],
  },
  domande: [
    "Le medicine che prende possono dare capogiri o abbassare la pressione quando si alza?",
    "Può valutare il suo equilibrio o indirizzarci da un fisioterapista?",
    "Servono occhiali nuovi o un controllo della vista?",
    "Dopo questa caduta, ci sono esami da fare?",
  ],
  faq: [
    { d: "Il maniglione in bagno si può avere gratis?", r: "In alcune Regioni e alcuni Comuni ci sono contributi per adattare la casa o per gli ausili, spesso legati all'invalidità riconosciuta. Chiedi ai servizi sociali del Comune o al distretto dell'ASL." },
    { d: "Mia madre non vuole togliere i tappeti. Che si fa?", r: "Si può proporre di fissarli con un antiscivolo, o di toglierne solo uno, quello del percorso tra letto e bagno. Le scelte sulla casa restano sue: meglio un passo accettato che una discussione." },
  ],
  correlate: ["vive-da-solo", "prende-molte-medicine", "busta-per-il-pronto-soccorso"],
  ricerche: ["cadute anziani casa", "prevenire le cadute", "casa sicura anziani", "maniglione bagno anziani", "anziano caduto cosa fare", "rischio cadute anziani"],
  fonti: [ISS_CADUTE, NHS_CADUTE, TOSCANA_ADI],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const BUSTA_PER_IL_PRONTO_SOCCORSO: GenitorePagina = {
  slug: "busta-per-il-pronto-soccorso",
  tipo: "spiegazione",
  porta: "La busta per il pronto soccorso",
  icona: "ge-busta",
  riga: "Medicine, allergie, contatti e ultimi referti in un foglio solo, da tenere vicino alla porta: si compila qui e si stampa.",
  seoTitle: "Busta per il pronto soccorso di un anziano",
  metaDescription: "La busta per il pronto soccorso di un genitore: medicine, allergie, malattie, contatti e ultimi referti in un foglio da stampare e tenere vicino alla porta.",
  titolo: "La busta per il pronto soccorso",
  em: "tutto in un foglio, vicino alla porta",
  inBreve: [
    "In un'emergenza chi arriva ha bisogno di sapere in fretta quali medicine prende la persona, a che cosa è allergica, quali malattie ha e chi chiamare.",
    "Un foglio aggiornato, con le copie degli ultimi referti, in una busta sempre allo stesso posto, fa risparmiare tempo e domande a tutti.",
    "Il foglio si compila qui, resta solo sul tuo telefono e si stampa. Aggiornalo dopo ogni visita o cambio di medicine.",
  ],
  sezioni: [
    {
      id: "a-che-cosa-serve",
      kicker: "A che cosa serve",
      titolo: "Perché una busta",
      blocchi: [
        {
          p: "Quando arriva un'ambulanza, o quando si va in pronto soccorso di corsa, chi accompagna spesso non ricorda il nome di una medicina o la data dell'ultimo ricovero. Se il genitore è confuso o non riesce a parlare, le informazioni mancano del tutto. Una busta con un foglio riassuntivo, le copie dell'ultima lettera di dimissione e degli esami recenti, e i documenti, risolve gran parte del problema. Alcune persone la attaccano dietro la porta d'ingresso o sul frigorifero, con una scritta ben visibile.",
        },
      ],
    },
    {
      id: "che-cosa-mettere",
      kicker: "Che cosa mettere",
      titolo: "Che cosa mettere nella busta",
      blocchi: [
        {
          punti: [
            "Il foglio riassuntivo: nome, data di nascita, medico di famiglia, contatti dei familiari.",
            "Allergie e intolleranze ai farmaci, scritte chiaramente.",
            "Le malattie note e gli interventi passati, con le date se le sai.",
            "Il foglio delle medicine aggiornato, anche gli anticoagulanti e l'insulina.",
            "La copia dell'ultima lettera di dimissione e degli esami più recenti.",
            "La fotocopia della tessera sanitaria e di un documento.",
            "Se ci sono, le volontà sulle cure (disposizioni anticipate di trattamento) e il nome dell'amministratore di sostegno.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "il-foglio",
      kicker: "Il foglio",
      titolo: "Compila il foglio",
      blocchi: [
        {
          p: "Riempi i campi con il genitore, se possibile. Le medicine arrivano dal foglio delle medicine, se lo hai già compilato su questo telefono. Quando hai finito, stampa: viene una pagina sola, con una parte da ritagliare e tenere nel portafoglio.",
        },
      ],
    },
    {
      id: "aggiornarla",
      kicker: "Tenerla viva",
      titolo: "Aggiornarla, e dirlo a tutti",
      blocchi: [
        {
          p: "Una busta vecchia può confondere più di nessuna busta. Mettiti un promemoria ogni tre mesi e dopo ogni visita o ricovero. Di' dove si trova a chi passa da tuo padre o da tua madre: il vicino con le chiavi, l'assistente, i fratelli. E portane una copia quando lo accompagni a una visita.",
        },
        { vai: { href: "/famiglia/segui-un-genitore/abita-lontano#il-calendario", titolo: "Il calendario del genitore", testo: "Segna la data per aggiornare la busta, insieme a visite, esami e ricette." } },
      ],
    },
  ],
  strumento: { id: "busta", dopo: "il-foglio" },
  disegno: { id: "busta", dopo: "a-che-cosa-serve" },
  domande: ["Ci sono informazioni importanti che dovremmo scrivere nella busta?", "Può darci un riassunto aggiornato delle sue malattie e delle terapie?", "Le allergie scritte nella sua scheda sono complete?"],
  faq: [
    { d: "I dati del foglio dove finiscono?", r: "Da nessuna parte: restano solo nel browser di questo telefono, finché non li cancelli. Non li vediamo noi e non viaggiano su internet. Il foglio stampato invece è carta: tienilo in un posto che decidete insieme." },
    { d: "Serve anche se il genitore è in buona salute?", r: "Sì, è utile a tutti dopo una certa età: in un'emergenza chi arriva non conosce la persona. Per chi sta bene il foglio è breve, e si compila in pochi minuti." },
  ],
  correlate: ["prende-molte-medicine", "dopo-un-ricovero", "vive-da-solo"],
  ricerche: ["busta pronto soccorso anziani", "foglio emergenza anziano", "scheda sanitaria di emergenza", "cosa portare in pronto soccorso", "informazioni mediche emergenza"],
  fonti: [NHS_DIMISSIONE, NHS_CADUTE, LOMBARDIA_ONLINE],
  aggiornato: AGG,
  revisione: BOZZA,
};
