import type { MovimentoPagina } from "./schema";
import {
  CDC_INTENSITA,
  CDC_STEADI,
  ISS_LINEE_2021,
  NHS_ADULTI,
  NHS_ANZIANI,
  NHS_BENEFICI,
  NHS_CAMMINARE,
  NHS_FORZA,
  NHS_OSSA_65,
  PASSI_2022,
  PASSI_2025,
  SALUTE_LINEE,
  SALUTE_LINEE_PATOLOGIE,
  WHO_LINEE_GUIDA,
  WHO_SCHEDA,
} from "./fonti";

/** Le pagine «per capire» della sezione movimento (12/12/2026). */

const AGG = "2026-12-12";
const BOZZA = { stato: "bozza" } as const;

export const PERCHE_FUNZIONA: MovimentoPagina = {
  slug: "perche-funziona",
  tipo: "spiegazione",
  porta: "Perché il movimento funziona",
  icona: "mo-perche",
  riga: "Cuore, glicemia, umore, sonno, ossa, memoria: che cosa succede nel corpo quando ci muoviamo, in parole semplici.",
  seoTitle: "Perché l'attività fisica fa bene, spiegato",
  metaDescription: "Perché il movimento fa bene: che cosa succede a cuore, vasi, glicemia, umore, sonno, ossa e memoria quando ci muoviamo con regolarità, in parole semplici.",
  titolo: "Perché funziona:",
  em: "che cosa succede nel corpo.",
  inBreve: [
    "Il movimento regolare agisce su quasi tutti gli organi: cuore e vasi, muscoli, ossa, metabolismo, cervello.",
    "Alcuni effetti arrivano subito, come l'umore e la glicemia dopo una camminata; altri dopo settimane, come la pressione e la forza.",
    "Secondo l'OMS, chi è poco attivo ha un rischio di morte più alto del 20–30% rispetto a chi raggiunge i minuti consigliati.",
  ],
  sezioni: [
    {
      id: "cuore",
      kicker: "Cuore e vasi",
      titolo: "Un cuore che fa meno fatica",
      blocchi: [
        {
          p: "Quando ci muoviamo con regolarità il cuore impara a pompare più sangue a ogni battito, e a riposo può battere più piano. Le pareti dei vasi diventano più elastiche e producono più sostanze che li dilatano: la pressione scende un poco, e il colesterolo «buono» tende a salire. È uno dei motivi per cui l'Organizzazione mondiale della sanità e il Ministero della Salute considerano la poca attività fisica tra i principali fattori di rischio per le malattie del cuore e l'ictus, insieme al fumo, alla pressione alta e al diabete.",
        },
      ],
    },
    {
      id: "glicemia",
      kicker: "Zucchero nel sangue",
      titolo: "Muscoli che lavorano, zucchero che scende",
      blocchi: [
        {
          p: "I muscoli sono il posto dove il corpo deposita e consuma la maggior parte dello zucchero. Quando si contraggono, lo prendono dal sangue anche con poca insulina, e l'effetto dura per ore. Con settimane di movimento i muscoli diventano più sensibili all'insulina anche a riposo. Per questo una camminata dopo il pasto abbassa il picco di glicemia, e per questo il movimento è parte della prevenzione e della cura del diabete di tipo 2.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/con-il-diabete", titolo: "Muoversi con il diabete", testo: "La camminata dopo i pasti, la forza, le ipoglicemie." } },
      ],
    },
    {
      id: "testa",
      kicker: "Umore, stress, sonno, memoria",
      titolo: "Anche la testa ne guadagna",
      blocchi: [
        {
          p: "Dopo un'attività moderata molte persone si sentono più calme e di umore migliore: il movimento consuma gli ormoni dello stress e libera sostanze che danno benessere. Con la regolarità migliora anche il sonno, che a sua volta aiuta l'umore. Gli studi trovano meno sintomi di ansia e depressione nelle persone attive, e nelle linee guida il movimento compare tra gli aiuti per chi vive un periodo difficile, accanto, non al posto, dell'aiuto di un professionista. Negli anziani l'attività fisica si accompagna a una memoria che si mantiene meglio.",
        },
        { vai: { href: "/prenditi-cura-di-te/stress", titolo: "Stress e respiro", testo: "Il movimento è uno dei sei gesti contro lo stress di tutti i giorni." } },
        { vai: { href: "/prenditi-cura-di-te/sonno", titolo: "Il sonno", testo: "Porte per problema, autovalutazioni e un percorso di due settimane." } },
      ],
    },
    {
      id: "ossa-muscoli",
      kicker: "Ossa, muscoli, equilibrio",
      titolo: "Restare autonomi a lungo",
      blocchi: [
        {
          p: "Dopo i trent'anni, senza esercizio, muscoli e ossa perdono un poco ogni anno, e dopo i sessanta la perdita accelera. Gli esercizi di forza rallentano questa perdita e possono recuperarne una parte a qualunque età; il carico del cammino e delle scale aiuta le ossa; l'equilibrio allenato riduce le cadute. È la base per continuare a fare da soli le cose di tutti i giorni: alzarsi da una sedia, portare la spesa, salire sull'autobus.",
        },
        {
          punti: [
            "Subito: umore migliore, glicemia più bassa dopo il pasto, sonno più profondo la notte.",
            "Dopo qualche settimana: più fiato, più forza, pressione un po' più bassa.",
            "Dopo mesi: meno rischio di malattie del cuore, diabete, alcuni tumori, cadute e fratture.",
          ],
          stile: "segni",
        },
      ],
    },
  ],
  domande: ["Nel mio caso, quale beneficio del movimento conta di più?", "Ci sono esami che potrebbero mostrare i risultati nel tempo?", "Il movimento può aiutare anche con i miei farmaci?"],
  faq: [
    { d: "In quanto tempo si vedono i risultati?", r: "L'umore e la glicemia cambiano già dopo una sola camminata. Fiato e forza migliorano in qualche settimana; per pressione, colesterolo e peso servono di solito due o tre mesi di regolarità." },
    { d: "Il movimento serve anche se non perdo peso?", r: "Sì. Molti benefici, su cuore, glicemia, umore e ossa, arrivano anche senza calo di peso. Il movimento conta per la salute in sé, non solo per la bilancia." },
  ],
  correlate: ["quanti-passi-al-giorno", "quanto-e-intenso", "parto-da-zero"],
  ricerche: ["benefici attività fisica", "perché fare sport fa bene", "movimento e salute", "attività fisica umore", "movimento e cuore"],
  fonti: [WHO_SCHEDA, WHO_LINEE_GUIDA, SALUTE_LINEE, NHS_BENEFICI],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const QUANTO_E_INTENSO: MovimentoPagina = {
  slug: "quanto-e-intenso",
  tipo: "spiegazione",
  porta: "Leggero, moderato o intenso?",
  icona: "mo-intensita",
  riga: "Il test del parlare e la scala della fatica da 0 a 10: il modo più semplice per sapere a che passo stai andando.",
  seoTitle: "Attività moderata o intensa: il test del parlare",
  metaDescription: "Come capire se un'attività è leggera, moderata o intensa: il test del parlare, la scala della fatica da 0 a 10 e perché un minuto intenso vale due moderati.",
  titolo: "Moderato o intenso?",
  em: "Te lo dice il fiato.",
  inBreve: [
    "Moderato: riesci a parlare in frasi intere ma non a cantare. Intenso: riesci a dire solo poche parole senza riprendere fiato.",
    "Sulla scala della fatica da 0 a 10, moderato è circa 5–6 e intenso 7–8: è la tua sensazione che conta, non la velocità.",
    "Per le linee guida un minuto intenso vale circa due moderati: 75 minuti intensi a settimana equivalgono a 150 moderati.",
  ],
  sezioni: [
    {
      id: "parlare",
      kicker: "Il test del parlare",
      titolo: "Parla, poi canta",
      blocchi: [
        {
          p: "Il modo più semplice per misurare l'intensità non richiede orologi: mentre ti muovi, prova a dire una frase. Se riesci anche a cantare, l'attività è leggera. Se parli in frasi intere ma cantare sarebbe difficile, è moderata: è il passo che vale per i 150 minuti della settimana. Se riesci a dire solo poche parole prima di prendere fiato, è intensa. Il test è usato dai Centri per il controllo delle malattie americani e da molti servizi sanitari perché funziona per tutti, allenati e non, e cambia insieme a te: con le settimane lo stesso passo diventa più leggero.",
        },
      ],
    },
    {
      id: "scala",
      kicker: "La scala della fatica",
      titolo: "Da 0 a 10, come ti senti",
      blocchi: [
        {
          tabella: {
            colonne: ["Fatica", "Come ti senti", "Esempi"],
            righe: [
              ["0–2", "Riposo o quasi: respiro tranquillo", "Seduto, in piedi, passeggio lento"],
              ["3–4", "Leggera: respiri un po' di più, potresti cantare", "Camminare piano, faccende leggere"],
              ["5–6", "Moderata: ti scaldi, parli ma non canti", "Passo svelto, bici in piano, ballo"],
              ["7–8", "Intensa: poche parole alla volta", "Corsa, salita, nuoto veloce"],
              ["9–10", "Al massimo: non riesci a parlare", "Uno sprint, da non cercare"],
            ],
          },
          nota: "La scala si ispira a quella usata in medicina dello sport e in riabilitazione. Con malattie del cuore o dei polmoni il medico può indicare un numero preciso da non superare.",
        },
        {
          p: "La scala è utile soprattutto a chi prende farmaci che rallentano il battito, come i beta-bloccanti, perché in quel caso il numero di battiti al minuto non dice quanto ci si sta impegnando. Ed è utile per segnare nel diario del movimento la fatica di ogni uscita: col tempo vedi lo stesso giro diventare più facile.",
        },
      ],
    },
    {
      id: "minuti",
      kicker: "Come si contano",
      titolo: "Perché un minuto intenso vale doppio",
      blocchi: [
        {
          p: "Le linee guida dell'OMS indicano da 150 a 300 minuti di attività moderata o da 75 a 150 di attività intensa a settimana, o una combinazione. Per sommarle si conta un minuto intenso come due moderati: venti minuti di corsa e sessanta di camminata svelta fanno cento minuti «moderati». Il contatore della pagina Movimento fa questo conto da solo. L'attività leggera, come camminare piano, non entra nei 150 minuti ma non è inutile: rompe il tempo seduti e, per chi parte da zero, è il primo gradino.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento#settimana", titolo: "Il contatore della settimana", testo: "Scegli l'attività, metti i minuti: il conto lo fa il sito." } },
      ],
    },
    {
      id: "battiti",
      kicker: "E i battiti?",
      titolo: "Il cardiofrequenzimetro, se ti piace",
      blocchi: [
        {
          p: "Chi usa un orologio può guardare anche i battiti. Le formule che stimano la frequenza massima, come 220 meno l'età, sono approssimative e possono sbagliare di molto per una singola persona; per questo il test del parlare resta la guida più affidabile per la maggior parte delle persone. Con una malattia del cuore, il cardiologo può darti un intervallo di battiti preciso, spesso dopo un test da sforzo: in quel caso vale il suo.",
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Se durante lo sforzo senti dolore al petto, capogiri forti o un battito molto irregolare, fermati; se non passa, chiama il 112."],
    presto: ["Ti manca il fiato in modo sproporzionato anche a intensità leggera."],
  },
  domande: ["Con i miei farmaci, i battiti sono una guida affidabile?", "C'è un'intensità che non posso superare?", "Il test del parlare va bene per me?"],
  faq: [
    { d: "Camminare veloce è moderato o intenso?", r: "Per la maggior parte delle persone è moderato. Per chi parte da molto poco, o in salita, può diventare intenso: decide il test del parlare." },
    { d: "Devo per forza fare attività intensa?", r: "No. Si può arrivare ai minuti della settimana solo con attività moderata. L'intensità serve a chi ha poco tempo o vuole migliorare il fiato, e va aumentata con gradualità." },
  ],
  correlate: ["ho-poco-tempo", "perche-funziona", "dopo-un-problema-al-cuore"],
  ricerche: ["attività fisica moderata", "test del parlare", "scala di borg", "intensità esercizio", "attività intensa esempi", "frequenza cardiaca allenamento"],
  fonti: [CDC_INTENSITA, WHO_LINEE_GUIDA, NHS_ADULTI],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const QUANTI_PASSI_AL_GIORNO: MovimentoPagina = {
  slug: "quanti-passi-al-giorno",
  tipo: "spiegazione",
  porta: "Quanti passi al giorno servono?",
  icona: "mo-passi",
  riga: "I 10.000 passi non sono una regola: che cosa dicono gli studi più recenti, e come usare il contapassi del telefono.",
  seoTitle: "Quanti passi al giorno: che cosa dicono gli studi",
  metaDescription: "Quanti passi al giorno servono? I 10.000 non sono una regola: gli studi del 2022 e del 2025 vedono benefici già intorno ai 7.000, di più per chi parte da poco.",
  titolo: "Quanti passi?",
  em: "Meno di 10.000, e ognuno conta.",
  inBreve: [
    "Il numero di 10.000 passi nasce da una pubblicità giapponese degli anni Sessanta, non da uno studio.",
    "Una grande analisi del 2025 su The Lancet Public Health trova benefici importanti già intorno ai 7.000 passi al giorno, rispetto ai 2.000.",
    "Il guadagno più grande lo ha chi passa da pochi passi a qualche migliaio in più: conta salire, non arrivare a un numero.",
  ],
  sezioni: [
    {
      id: "studi",
      kicker: "Che cosa dicono gli studi",
      titolo: "Dai 10.000 ai 7.000",
      blocchi: [
        {
          p: "Nel 2022 una ricerca pubblicata su The Lancet Public Health ha messo insieme quindici studi su quasi cinquantamila adulti seguiti per anni: il rischio di morte scendeva con l'aumentare dei passi fino a circa 6.000–8.000 al giorno negli over 60 e 8.000–10.000 nei più giovani, poi il guadagno si appiattiva. Nel 2025 un'analisi più ampia, sulla stessa rivista, ha guardato anche malattie del cuore, diabete, demenza, depressione e cadute: rispetto a 2.000 passi, intorno ai 7.000 i rischi erano già molto più bassi, e oltre i benefici crescevano più piano. Sono studi osservazionali: mostrano un'associazione, non che i passi da soli siano la causa, ma vanno tutti nella stessa direzione.",
        },
        {
          riquadro: {
            tono: "fonte",
            titolo: "Un modo di contare, non un obiettivo obbligato",
            testo: "Le linee guida ufficiali, OMS e Ministero della Salute, parlano di minuti e di intensità, non di passi. I passi sono un modo comodo per tenere il conto della giornata: utile, non indispensabile.",
          },
        },
      ],
    },
    {
      id: "come-usarli",
      kicker: "Come usarli",
      titolo: "Parti dalla tua media e aggiungi mille",
      blocchi: [
        {
          p: "Quasi tutti i telefoni contano i passi da soli, se li porti in tasca. Guarda la media della settimana scorsa: è il tuo punto di partenza. Per due settimane prova ad aggiungere circa mille passi al giorno, cioè dieci minuti di cammino; poi altri mille. Chi parte da 3.000 e arriva a 5.000 ha già fatto il passo che conta di più. Nel contatore della pagina Movimento puoi scrivere i passi di ogni giorno, letti dal telefono: il sito calcola la media della settimana e resta tutto sul tuo dispositivo.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento#passi", titolo: "Scrivi i passi di oggi", testo: "La media della settimana, senza collegare app o account." } },
      ],
    },
    {
      id: "passi-o-minuti",
      kicker: "Passi o minuti?",
      titolo: "Il passo svelto vale di più",
      blocchi: [
        {
          p: "Non tutti i passi sono uguali. Mille passi a passo svelto, intorno ai cento al minuto, sono dieci minuti di attività moderata; mille passi fatti girando per casa no. Per questo i passi vanno bene per vedere quanto ci si muove nella giornata, mentre i minuti di cammino svelto dicono quanta attività moderata si fa. L'ideale è guardare entrambi: i passi per non stare fermi, i minuti per il cuore. Gli esercizi di forza ed equilibrio non si vedono nei passi, e vanno aggiunti a parte.",
        },
        {
          punti: [
            "Circa 100 passi al minuto corrispondono, per molti adulti, a un passo moderato.",
            "Il contapassi del telefono funziona solo se il telefono è addosso: in casa spesso conta meno del vero.",
            "Gli orologi e i braccialetti sono più precisi, ma non sono necessari.",
          ],
          stile: "segni",
        },
      ],
    },
  ],
  domande: ["Nel mio caso, quanti passi al giorno sono un buon obiettivo?", "Con il mio ginocchio o la mia schiena posso aumentare i passi?", "Mi serve un contapassi più preciso?"],
  faq: [
    { d: "10.000 passi sono troppi?", r: "Non sono troppi, ma non sono necessari per avere benefici. Gli studi trovano un guadagno importante già intorno ai 7.000, e qualsiasi aumento da pochi passi aiuta." },
    { d: "Correre conta più passi?", r: "Correndo fai più passi al minuto e con più intensità. Un minuto di corsa vale circa due minuti di camminata svelta nel conto della settimana." },
    { d: "Il telefono in borsa conta i passi?", r: "Spesso sì, ma meno bene che in tasca. Per avere numeri confrontabili, tienilo sempre nello stesso posto." },
  ],
  correlate: ["perche-funziona", "parto-da-zero", "quanto-e-intenso"],
  ricerche: ["quanti passi al giorno", "10000 passi", "7000 passi", "passi al giorno anziani", "contapassi", "camminare quanti passi"],
  fonti: [PASSI_2025, PASSI_2022, NHS_CAMMINARE, WHO_LINEE_GUIDA],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const ESERCIZI_DI_FORZA_A_CASA: MovimentoPagina = {
  slug: "esercizi-di-forza-a-casa",
  tipo: "spiegazione",
  porta: "Esercizi di forza a casa",
  icona: "mo-forza",
  riga: "Sei esercizi senza attrezzi, disegnati: sedia, muro, punte, ponte, elastico, gamba di lato. Con la versione più facile.",
  seoTitle: "Esercizi di forza a casa, senza attrezzi",
  metaDescription: "Sei esercizi di forza da fare a casa senza attrezzi, disegnati e spiegati: quante ripetizioni, come respirare, come renderli più facili o più difficili.",
  titolo: "La forza a casa:",
  em: "sei esercizi, dieci minuti.",
  inBreve: [
    "Per l'OMS gli adulti dovrebbero allenare i muscoli almeno due giorni a settimana; dopo i 65 anni anche l'equilibrio, tre giorni.",
    "Bastano il peso del corpo, una sedia stabile e un muro: sei esercizi da 8–12 ripetizioni, una o due serie.",
    "Si respira sempre, si va piano, e si sceglie la versione che riesci a fare bene: è meglio facile e fatto bene.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché la forza",
      titolo: "Muscoli per le cose di tutti i giorni",
      blocchi: [
        {
          p: "Camminare allena il fiato, ma non basta per i muscoli. Gli esercizi di forza mantengono la massa muscolare, che dopo i trent'anni cala un poco ogni anno, rinforzano le ossa, aiutano la glicemia e la schiena e rendono più facili i gesti di ogni giorno: alzarsi dal divano, portare le borse, salire le scale. Le linee guida dell'Organizzazione mondiale della sanità chiedono almeno due giorni a settimana di esercizi per i grandi gruppi muscolari: gambe, glutei, schiena, petto, spalle e braccia. Non servono palestra né pesi: con il peso del corpo e una sedia si allena tutto.",
        },
      ],
    },
    {
      id: "come",
      kicker: "Come farli",
      titolo: "Le regole della seduta",
      blocchi: [
        {
          punti: [
            "Scaldati con tre minuti di marcia sul posto.",
            "Per ogni esercizio fai da 8 a 12 ripetizioni lente: due secondi per salire, due per scendere.",
            "Espira durante lo sforzo, inspira tornando: non trattenere il fiato.",
            "Riposa un minuto tra un esercizio e l'altro; quando diventa facile, fai una seconda serie.",
            "Le ultime due ripetizioni devono costare un po' di fatica, ma restare fatte bene.",
            "Se un movimento fa male a un'articolazione, passa alla versione più facile o saltalo.",
          ],
          stile: "numeri",
        },
      ],
    },
    {
      id: "esercizi",
      kicker: "I sei esercizi",
      titolo: "Che cosa allena ciascuno",
      blocchi: [
        {
          tabella: {
            colonne: ["Esercizio", "Allena", "Più facile", "Più difficile"],
            righe: [
              ["Alzarsi dalla sedia", "Cosce, glutei", "Aiutati con le mani", "Lento, senza mani, braccia incrociate"],
              ["Piegamenti al muro", "Petto, spalle, braccia", "Piedi vicini al muro", "Piedi più lontani, o al tavolo"],
              ["Sulle punte", "Polpacci, caviglie", "Due mani sulla sedia", "Una mano, o un piede solo"],
              ["Ponte", "Glutei, schiena", "Piccola altezza", "Tieni su tre secondi"],
              ["Rematore con elastico", "Schiena, spalle", "Elastico leggero", "Elastico più corto"],
              ["Gamba di lato", "Fianchi, equilibrio", "Due mani sulla sedia", "Una mano, movimento lento"],
            ],
          },
          nota: "Gli esercizi sono disegnati qui sotto. Sono esercizi generali, non un programma di riabilitazione: con un problema articolare o dopo un intervento, chiedi al fisioterapista.",
        },
      ],
    },
    {
      id: "progressi",
      kicker: "Dopo qualche settimana",
      titolo: "Come crescere",
      blocchi: [
        {
          p: "Quando fai 12 ripetizioni senza troppa fatica, rendi l'esercizio un poco più difficile: una seconda serie, un movimento più lento, la versione successiva della tabella. Una bottiglia d'acqua per mano o uno zaino con qualche libro fanno da pesi. Segna nel diario del movimento i giorni di forza: il percorso di otto settimane li inserisce dalla terza settimana in poi, due volte a settimana, e il contatore della pagina Movimento tiene il conto dei due giorni.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/percorso-otto-settimane", titolo: "Il percorso di otto settimane", testo: "La forza arriva dalla terza settimana, un passo alla volta." } },
      ],
    },
  ],
  domande: ["Ci sono esercizi di forza che nel mio caso è meglio evitare?", "Con la mia pressione posso usare pesi?", "Mi serve un fisioterapista per cominciare?"],
  faq: [
    { d: "Gli esercizi di forza fanno ingrossare i muscoli?", r: "Con il peso del corpo e pochi chili, soprattutto dopo i quarant'anni, i muscoli diventano più forti e più resistenti, non molto più grandi." },
    { d: "Meglio farli tutti insieme o divisi?", r: "Come preferisci: tutti in una seduta di dieci minuti, oppure due o tre esercizi in momenti diversi della giornata. Conta farli almeno due giorni a settimana." },
  ],
  correlate: ["equilibrio-e-cadute", "non-esco-di-casa", "ho-poco-tempo"],
  ricerche: ["esercizi di forza a casa", "esercizi senza attrezzi", "allenamento a corpo libero", "esercizi con la sedia", "rinforzo muscolare", "esercizi con elastico"],
  fonti: [WHO_LINEE_GUIDA, NHS_FORZA, NHS_ADULTI, ISS_LINEE_2021],
  aggiornato: AGG,
  revisione: BOZZA,
  esercizi: ["sedia", "muro", "punte", "ponte", "rematore", "gamba-laterale"],
};

export const EQUILIBRIO_E_CADUTE: MovimentoPagina = {
  slug: "equilibrio-e-cadute",
  tipo: "spiegazione",
  porta: "Equilibrio e cadute",
  icona: "mo-equilibrio",
  riga: "Le cadute si possono prevenire: gli esercizi di equilibrio, le prove semplici da fare con qualcuno, la casa più sicura.",
  seoTitle: "Equilibrio e prevenzione delle cadute",
  metaDescription: "Come prevenire le cadute: esercizi di equilibrio da fare a casa, prove semplici con qualcuno vicino, la casa più sicura e quando parlarne con il medico.",
  titolo: "Equilibrio:",
  em: "si allena, a ogni età.",
  inBreve: [
    "Una persona su tre dopo i 65 anni cade almeno una volta all'anno; molte cadute si possono prevenire.",
    "Gli esercizi di equilibrio e di forza delle gambe, tre volte a settimana, sono l'intervento più efficace che conosciamo.",
    "Farmaci, vista, piedi, scarpe e casa contano quanto i muscoli: il medico può controllarli tutti insieme.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché si cade",
      titolo: "Tante cause piccole, sommate",
      blocchi: [
        {
          p: "Raramente una caduta ha una sola causa. Di solito si sommano muscoli delle gambe più deboli, un equilibrio meno pronto, una vista che cala, piedi doloranti o scarpe che scivolano, un farmaco che dà capogiri, un tappeto, una luce spenta di notte. Le linee guida sulla prevenzione delle cadute, come quelle del programma STEADI dei Centri per il controllo delle malattie americani, guardano a tutte queste cause insieme. La buona notizia è che su molte si può intervenire, e che l'esercizio, da solo, riduce le cadute in modo misurabile.",
        },
      ],
    },
    {
      id: "prove",
      kicker: "Prove semplici",
      titolo: "Tre prove, con qualcuno vicino",
      blocchi: [
        {
          p: "Queste prove non sono un esame medico: servono a farti un'idea e a raccontarla al medico. Falle in casa, vicino a un appoggio sicuro, con una persona accanto, e fermati se ti senti instabile.",
        },
        {
          punti: [
            "Alzarsi dalla sedia: braccia incrociate sul petto, ti alzi e ti siedi cinque volte. Se ti servono le mani o ci metti molto, la forza delle gambe va allenata.",
            "Su un piede: vicino al lavello, sollevi un piede e conti i secondi senza appoggiarti. Se arrivi a pochi secondi, l'equilibrio va allenato.",
            "Tallone-punta: in piedi con un piede davanti all'altro, il tallone che tocca la punta, per dieci secondi.",
          ],
          stile: "numeri",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/autovalutazione-equilibrio", titolo: "Autovalutazione dell'equilibrio", testo: "Dieci domande scritte da noi, ispirate a quelle dei CDC. Il risultato resta sul tuo telefono." } },
      ],
    },
    {
      id: "esercizi",
      kicker: "Esercizi",
      titolo: "Tre volte a settimana, vicino al lavello",
      blocchi: [
        {
          p: "Gli esercizi di equilibrio si fanno lentamente, tenendosi con una o due mani a un appoggio stabile, e diventano più difficili togliendo l'appoggio, chiudendo gli occhi o stando su un cuscino, solo quando la versione precedente è sicura. Su un piede, tallone-punta, camminare all'indietro lungo il corridoio, alzarsi dalla sedia senza mani, salire sulle punte: sono gli esercizi alla base dei programmi studiati per la prevenzione delle cadute. Il tai chi e il ballo sono buone alternative in gruppo.",
        },
      ],
    },
    {
      id: "casa",
      kicker: "La casa",
      titolo: "Una casa più sicura in un pomeriggio",
      blocchi: [
        {
          punti: [
            "Togli o fissa i tappeti piccoli e i fili sul pavimento.",
            "Una luce notturna tra camera e bagno.",
            "Un tappetino antiscivolo nella doccia e, se serve, un maniglione.",
            "Corrimano su entrambi i lati delle scale.",
            "Le cose di tutti i giorni a portata di mano, senza salire su sedie.",
            "Scarpe chiuse, con la suola che non scivola, anche in casa.",
          ],
          stile: "segni",
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Dopo una caduta con colpo alla testa, dolore forte all'anca o impossibilità di alzarsi: chiama il 112."],
    presto: ["Sei caduto nell'ultimo anno.", "Ti senti instabile o hai paura di cadere.", "Hai capogiri quando ti alzi."],
  },
  autovalutazione: "autovalutazione-equilibrio",
  domande: [
    "Posso fare un controllo del rischio di caduta?",
    "Qualcuno dei miei farmaci può dare capogiri o sonnolenza?",
    "Mi serve un controllo della vista o dei piedi?",
    "C'è un corso di equilibrio o di attività fisica adattata vicino a me?",
  ],
  faq: [
    { d: "Se non sono mai caduto, devo preoccuparmi?", r: "Non serve preoccuparsi, ma allenare l'equilibrio conviene a tutti dopo una certa età: è più facile mantenerlo che recuperarlo." },
    { d: "La paura di cadere è un problema?", r: "Può diventarlo, perché fa muovere di meno e così indebolisce le gambe. Parlarne con il medico e allenarsi con un appoggio sicuro aiuta a ritrovare fiducia." },
  ],
  correlate: ["ho-piu-di-65-anni", "con-l-osteoporosi", "esercizi-di-forza-a-casa"],
  ricerche: ["esercizi di equilibrio", "prevenire le cadute anziani", "equilibrio anziani", "rischio caduta", "esercizi per l'equilibrio a casa", "tai chi anziani"],
  fonti: [CDC_STEADI, NHS_ANZIANI, WHO_LINEE_GUIDA, NHS_OSSA_65],
  aggiornato: AGG,
  revisione: BOZZA,
  esercizi: ["un-piede", "tallone-punta", "sedia", "punte"],
};

export const PRIMA_DI_COMINCIARE: MovimentoPagina = {
  slug: "prima-di-cominciare",
  tipo: "spiegazione",
  porta: "Prima di cominciare",
  icona: "mo-prima",
  riga: "Chi può partire subito e chi è meglio che senta prima il medico, con il foglio da stampare e portare alla visita.",
  seoTitle: "Prima di iniziare attività fisica: quando chiedere",
  metaDescription: "Prima di iniziare a fare attività fisica: chi può partire subito, chi è meglio che senta il medico, i segnali per fermarsi e un foglio da stampare.",
  titolo: "Prima di cominciare:",
  em: "quando chiedere al medico.",
  inBreve: [
    "Per la maggior parte delle persone camminare e aumentare piano è sicuro anche senza visita: il rischio vero è restare fermi.",
    "Con una malattia del cuore, dei polmoni o dei reni, il diabete in cura, la pressione non controllata o in gravidanza, conviene parlarne prima.",
    "Il foglio «Prima di cominciare» mette in una pagina le tue condizioni e le domande: lo stampi e lo porti al medico.",
  ],
  sezioni: [
    {
      id: "chi",
      kicker: "Chi può partire",
      titolo: "Partire subito, o prima una parola con il medico",
      blocchi: [
        {
          p: "Le linee guida internazionali sono cambiate negli ultimi anni: per chi sta bene e vuole cominciare con un'attività leggera o moderata, come la camminata, non serve una visita prima. I benefici del movimento superano di molto i rischi, e chiedere una visita a tutti scoraggia proprio chi ne avrebbe più bisogno. La visita prima serve invece a chi ha una malattia che può dare problemi durante lo sforzo, o sintomi che fanno pensare a una malattia non ancora riconosciuta. Per lo sport agonistico, in Italia, serve la visita di idoneità del medico dello sport: è un'altra cosa.",
        },
        {
          tabella: {
            colonne: ["Situazione", "Che cosa fare"],
            righe: [
              ["Stai bene, nessuna malattia nota", "Puoi partire con la camminata e aumentare piano"],
              ["Malattia del cuore, dei polmoni o dei reni", "Parlane prima con il medico o lo specialista"],
              ["Diabete con insulina o farmaci che danno ipoglicemia", "Chiedi al medico come prevenire i cali"],
              ["Pressione alta non controllata", "Prima la cura, poi l'attività più intensa"],
              ["Dolore al petto, fiato corto o svenimenti sotto sforzo", "Senti il medico prima di cominciare"],
              ["Gravidanza", "Chiedi alla ginecologa o all'ostetrica"],
            ],
          },
          nota: "Tabella ispirata ai criteri usati in medicina dello sport e nelle linee guida del Ministero della Salute. Non sostituisce il parere del tuo medico.",
        },
      ],
    },
    {
      id: "foglio",
      kicker: "Il foglio da stampare",
      titolo: "Una pagina da portare alla visita",
      blocchi: [
        {
          p: "Qui sotto trovi il foglio «Prima di cominciare». Spunti le situazioni che ti riguardano, scegli l'attività che vorresti fare, e il foglio prepara le domande per il medico. Lo stampi o lo salvi in PDF dal telefono; puoi anche portare le domande nello strumento «Domande per il medico», dove si aggiungono a quelle che hai già. Niente di quello che scrivi viene inviato a noi.",
        },
        { vai: { href: "/strumenti/domande-per-il-medico", titolo: "Domande per il medico", testo: "Tutte le tue domande in un foglio, pronte per la visita." } },
      ],
    },
    {
      id: "fermarsi",
      kicker: "Durante",
      titolo: "I segnali per fermarsi",
      blocchi: [
        {
          punti: [
            "Dolore, peso o costrizione al petto, al braccio o alla mandibola.",
            "Fiato corto che non torna con qualche minuto di riposo.",
            "Capogiro, vista annebbiata, sensazione di svenire.",
            "Battito molto veloce o irregolare.",
            "Dolore improvviso a un'articolazione o a un muscolo.",
          ],
          stile: "segni",
        },
        {
          p: "Se uno di questi segnali compare, ti fermi. Se il dolore al petto non passa in pochi minuti, chiami il 112. Se passa, ne parli comunque con il medico prima di riprendere.",
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Dolore al petto che non passa in pochi minuti di riposo, svenimento, fiato che manca all'improvviso: chiama il 112."],
    presto: ["Hai avuto sintomi durante uno sforzo, anche se sono passati.", "Convivi con una malattia cronica e non hai mai parlato con il medico del movimento."],
  },
  autovalutazione: "autovalutazione-da-dove-parti",
  domande: [
    "Con la mia salute posso cominciare a camminare da solo, o mi serve prima un controllo?",
    "Mi serve un elettrocardiogramma o un test da sforzo?",
    "Ci sono attività da evitare per i miei farmaci?",
    "Quali segnali mi devono far fermare?",
  ],
  faq: [
    { d: "Serve una visita per andare in palestra?", r: "Molte palestre chiedono un documento del medico per l'attività non agonistica, che rilascia il medico di famiglia o il medico dello sport. Per camminare o fare esercizi a casa non serve." },
    { d: "Il medico mi dirà di non muovermi?", r: "Molto raramente. Quasi sempre il medico indica come muoversi in sicurezza, non se. Il movimento è parte della cura di molte malattie croniche." },
  ],
  correlate: ["parto-da-zero", "quanto-e-intenso", "dopo-un-problema-al-cuore"],
  ricerche: ["visita prima di fare sport", "certificato medico palestra", "quando non fare attività fisica", "rischi attività fisica", "controllo prima di iniziare"],
  fonti: [SALUTE_LINEE_PATOLOGIE, SALUTE_LINEE, WHO_LINEE_GUIDA, NHS_ADULTI],
  aggiornato: AGG,
  revisione: BOZZA,
};
