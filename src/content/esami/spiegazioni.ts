import type { EsamiPagina } from "./schema";
import { CW_LABORATORIO, CW_PERIODICI, FDA_BIOTINA, FSE_CONTIENE, LOMBARDIA_ONLINE, LTO_INTERVALLI, LTO_REFERTO, LTO_VITD, SALUTE_FARMACIA, SALUTE_RICETTA, SALUTE_TICKET, SLOW_PREVENZIONE } from "./fonti";

/**
 * Le pagine «per capire» della sezione Esami di base (14/12/2026): il giorno del prelievo, come si prenota, quanto
 * costano, che cosa fare dopo, gli esami che non servono a tutti, i falsi allarmi.
 */

const AGG = "2026-12-14";
const BOZZA = { stato: "bozza" } as const;

export const IL_GIORNO_DEL_PRELIEVO: EsamiPagina = {
  slug: "il-giorno-del-prelievo",
  tipo: "spiegazione",
  porta: "Il giorno del prelievo",
  icona: "ea-prelievo",
  riga: "Digiuno, acqua, caffè, medicine, sport, urine: come prepararsi, con una lista fatta sugli esami che hai.",
  seoTitle: "Prima del prelievo: digiuno, caffè, farmaci",
  metaDescription: "Come prepararsi al prelievo: quante ore di digiuno, acqua sì, caffè no, medicine e integratori, sport e alcol il giorno prima, raccolta delle urine.",
  titolo: "Il giorno del prelievo",
  em: "come prepararsi",
  inBreve: [
    "Per alcuni esami (glicemia, a volte i grassi nel sangue) serve il digiuno: di solito 8–12 ore, bevendo solo acqua.",
    "Il caffè, anche amaro, rompe il digiuno; l'acqua no, anzi aiuta il prelievo.",
    "Le medicine si prendono come sempre, salvo indicazioni diverse del medico o del laboratorio; gli integratori con biotina vanno segnalati.",
  ],
  sezioni: [
    {
      id: "digiuno",
      kicker: "Il digiuno",
      titolo: "Quando serve, e che cosa vuol dire",
      blocchi: [
        {
          p: "Digiuno vuol dire niente cibo e niente bevande tranne l'acqua per un certo numero di ore prima del prelievo, di solito 8–12. In pratica: una cena leggera la sera prima, poi solo acqua fino al prelievo del mattino. Serve soprattutto per la glicemia; per colesterolo e trigliceridi alcuni laboratori lo chiedono e altri no. Più di 14 ore di digiuno non aiutano e possono falsare qualche valore.",
        },
        {
          tabella: {
            colonne: ["Prima del prelievo", "Sì o no", "Perché"],
            righe: [
              ["Acqua", "Sì", "Le vene si trovano meglio"],
              ["Caffè, tè, anche amari", "No", "Cambiano glicemia e altri valori"],
              ["Gomma, caramelle", "No", "Contengono zuccheri o dolcificanti"],
              ["Sigaretta", "Meglio di no", "Cambia alcuni valori del sangue"],
              ["Lavarsi i denti", "Sì", "Senza ingoiare il dentifricio"],
            ],
          },
          nota: "Conta sempre quello che dice il tuo laboratorio: le regole cambiano un po' da un laboratorio all'altro.",
        },
      ],
    },
    {
      id: "il-giorno-prima",
      kicker: "Il giorno prima",
      titolo: "Sport, alcol, cena",
      blocchi: [
        {
          punti: [
            "Niente allenamento molto intenso nelle 24–48 ore prima: alza transaminasi, creatinina e altri enzimi dei muscoli.",
            "Niente alcol la sera prima: alza i trigliceridi e alcuni esami del fegato.",
            "Una cena normale, non troppo abbondante, non troppo tardi.",
            "Una notte di sonno il più possibile regolare.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "medicine",
      kicker: "Medicine e integratori",
      titolo: "Come sempre, salvo indicazioni",
      blocchi: [
        {
          p: "Le medicine di tutti i giorni si prendono come sempre: lo dice il buon senso e lo dicono i laboratori. Ci sono alcune eccezioni che decide il medico, come la pastiglia della tiroide quando si controlla il TSH, o le medicine di cui si misura la quantità nel sangue. Gli integratori con biotina, venduti per capelli e unghie, possono falsare alcuni esami come il TSH e la troponina: l'agenzia americana dei farmaci (FDA) lo segnala da anni. Dillo al laboratorio e chiedi al medico se fare una pausa prima del prelievo.",
        },
        {
          riquadro: { tono: "attenzione", titolo: "Niente cambi di testa propria", testo: "Non spostare né saltare medicine per fare il prelievo senza averlo chiesto. Con il diabete, se prendi medicine che abbassano lo zucchero, chiedi al medico come fare con il digiuno." },
        },
      ],
    },
    {
      id: "urine",
      kicker: "Le urine",
      titolo: "La raccolta, passo per passo",
      blocchi: [
        {
          punti: [
            "Un contenitore sterile, comprato in farmacia o dato dal laboratorio.",
            "La prima urina del mattino, salvo indicazioni diverse.",
            "Lavarsi le mani e i genitali con acqua.",
            "Lasciare andare il primo getto nel water, raccogliere quello di metà, finire nel water.",
            "Chiudere bene e portare il campione al laboratorio entro poche ore, di solito due.",
          ],
          stile: "numeri",
        },
        { p: "Durante il ciclo mestruale il sangue può finire nel campione e cambiare il risultato: se puoi, sposta la raccolta di qualche giorno, oppure dillo al laboratorio." },
      ],
    },
    {
      id: "la-tua-lista",
      kicker: "La tua lista",
      titolo: "Scegli gli esami, ti diciamo come prepararti",
      blocchi: [
        { p: "Lo strumento qui sotto fa la lista sugli esami che hai in ricetta: digiuno sì o no, che cosa evitare il giorno prima, che cosa portare. Puoi aggiungere un promemoria discreto nel calendario per la sera prima. Tutto resta sul tuo telefono." },
      ],
    },
  ],
  domande: [
    "Per i miei esami serve il digiuno? Da quante ore?",
    "Prendo le medicine come sempre la mattina del prelievo?",
    "Gli integratori che prendo possono falsare qualcosa?",
    "Con il diabete, come gestisco il digiuno?",
  ],
  faq: [
    { d: "Posso bere il caffè prima del prelievo?", r: "No, se serve il digiuno: anche amaro cambia la glicemia e altri valori. L'acqua invece sì, e aiuta a trovare la vena." },
    { d: "Quanto dura il digiuno?", r: "Di solito 8–12 ore, quindi basta una cena leggera la sera prima. Digiuni molto più lunghi non servono e possono falsare alcuni valori." },
    { d: "Posso guidare dopo il prelievo?", r: "Di solito sì. Se ti capita di sentirti debole o di svenire quando vedi il sangue, dillo prima a chi fa il prelievo: ti farà stendere, e meglio farsi accompagnare." },
  ],
  correlate: ["come-si-prenota", "dopo-il-prelievo", "prendo-farmaci-ogni-giorno"],
  ricerche: ["digiuno prima del prelievo", "caffè prima delle analisi", "quante ore di digiuno", "prelievo del sangue come prepararsi", "raccolta urine", "farmaci prima del prelievo", "biotina esami"],
  fonti: [LTO_REFERTO, FDA_BIOTINA, LTO_INTERVALLI],
  strumento: { id: "prelievo", dopo: "la-tua-lista" },
  disegno: { id: "provette", dopo: "digiuno" },
  aggiornato: AGG,
  revisione: BOZZA,
};

export const COME_SI_PRENOTA: EsamiPagina = {
  slug: "come-si-prenota",
  tipo: "spiegazione",
  porta: "Come si prenota",
  icona: "ea-prenota",
  riga: "Ricetta elettronica, codice NRE, CUP, farmacia, laboratorio privato: le strade, che cosa portare, quanto si aspetta.",
  seoTitle: "Prenotare gli esami del sangue: come fare",
  metaDescription: "Come si prenotano gli esami del sangue: ricetta elettronica e codice NRE, CUP, farmacia dei servizi o laboratorio privato, e che cosa portare il giorno.",
  titolo: "Come si prenota",
  em: "un prelievo",
  inBreve: [
    "Con la ricetta del medico gli esami si fanno nel Servizio sanitario, pagando il ticket quando è dovuto; senza ricetta, a pagamento in un laboratorio privato.",
    "La ricetta oggi è elettronica: basta il codice NRE e la tessera sanitaria, spesso arrivano anche per SMS o nel Fascicolo.",
    "Per gli esami del sangue molti punti prelievo pubblici non chiedono prenotazione o la fanno online; alcune farmacie fanno i prelievi.",
  ],
  sezioni: [
    {
      id: "le-strade",
      kicker: "Le strade",
      titolo: "Con la ricetta o senza",
      blocchi: [
        {
          tabella: {
            colonne: ["Strada", "Che cosa serve", "Quanto si paga"],
            righe: [
              ["Punto prelievo pubblico o convenzionato", "Ricetta elettronica, tessera sanitaria", "Ticket, se non hai esenzioni"],
              ["Farmacia dei servizi (dove c'è)", "Ricetta, o a pagamento", "Dipende dalla Regione e dalla farmacia"],
              ["Laboratorio privato", "Niente ricetta, o la ricetta per il convenzionato", "Prezzo del laboratorio"],
            ],
          },
          nota: "Gli screening del Servizio sanitario (mammografia, Pap o HPV, sangue occulto) non passano dalla ricetta: arriva una lettera della ASL.",
        },
      ],
    },
    {
      id: "la-ricetta",
      kicker: "La ricetta",
      titolo: "Elettronica, con il codice NRE",
      blocchi: [
        {
          p: "La ricetta del medico di famiglia per gli esami è elettronica (si dice anche dematerializzata). Il medico può darti un promemoria di carta, mandarti il codice per SMS o email, o farla comparire nel Fascicolo sanitario elettronico. Il codice che conta si chiama NRE, Numero di ricetta elettronica: con quello e con la tessera sanitaria il punto prelievo trova tutto. In una ricetta si possono scrivere fino a 8 esami dello stesso tipo.",
        },
        {
          punti: [
            "Controlla che sulla ricetta ci siano tutti gli esami di cui avete parlato.",
            "Se hai un'esenzione, controlla che il codice sia scritto.",
            "La ricetta ha una validità: chiedi al medico o al CUP entro quando usarla.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "prenotare",
      kicker: "Prenotare",
      titolo: "CUP, online, farmacia",
      blocchi: [
        {
          p: "Ogni Regione organizza i prelievi a modo suo. In molti ospedali e ambulatori il prelievo è ad accesso diretto, al mattino, con un numero da prendere; in altri si prenota al CUP, per telefono, online o in farmacia. In Lombardia, per esempio, i servizi online e il Fascicolo sanitario permettono di prenotare e poi trovare i referti. Le farmacie dei servizi possono fare alcuni esami di prima istanza e, in alcune Regioni, prelievi e prenotazioni.",
        },
        { vai: { href: "/vicino-a-te#regione", titolo: "Il CUP e i servizi online della tua Regione", testo: "Numeri, siti e app per prenotare, scelti per Regione." } },
      ],
    },
    {
      id: "che-cosa-portare",
      kicker: "Il giorno",
      titolo: "Che cosa portare",
      blocchi: [
        {
          punti: [
            "Tessera sanitaria e documento d'identità.",
            "Il codice NRE o il promemoria della ricetta.",
            "Il contenitore delle urine, se c'è anche quell'esame.",
            "L'elenco delle medicine e degli integratori che prendi.",
            "Un modo per pagare il ticket, se è dovuto.",
          ],
          stile: "segni",
        },
        { vai: { href: "/prevenzione/esami-di-base/il-giorno-del-prelievo#strumento", titolo: "Prima del prelievo, la tua lista", testo: "Digiuno, caffè, medicine, sport, urine: la lista fatta sui tuoi esami." } },
      ],
    },
  ],
  domande: [
    "Mi fa la ricetta elettronica per questi esami? Me la manda per SMS o nel Fascicolo?",
    "Ho diritto a un'esenzione? È scritta sulla ricetta?",
    "Dove si fanno i prelievi vicino a me, e serve prenotare?",
    "Entro quando posso usare la ricetta?",
  ],
  faq: [
    { d: "Che cos'è il codice NRE?", r: "È il Numero di ricetta elettronica: un codice che identifica la tua ricetta nel sistema. Con quello e con la tessera sanitaria il punto prelievo o il CUP trovano gli esami prescritti." },
    { d: "Conviene il privato senza ricetta?", r: "Dipende: per pochi esami il prezzo privato può essere vicino al ticket, e i tempi sono spesso più brevi. Con molti esami, o con un'esenzione, il Servizio sanitario di solito costa meno. Confronta prima." },
  ],
  correlate: ["quanto-costano", "il-giorno-del-prelievo", "dopo-il-prelievo"],
  ricerche: ["come prenotare esami del sangue", "ricetta elettronica NRE", "prenotare prelievo CUP", "farmacia dei servizi prelievo", "esami senza ricetta"],
  fonti: [SALUTE_RICETTA, SALUTE_FARMACIA, LOMBARDIA_ONLINE, SALUTE_TICKET],
  disegno: { id: "viaggio", dopo: "la-ricetta" },
  aggiornato: AGG,
  revisione: BOZZA,
};

export const QUANTO_COSTANO: EsamiPagina = {
  slug: "quanto-costano",
  tipo: "spiegazione",
  porta: "Quanto costano",
  icona: "ea-costi",
  riga: "Ticket con la ricetta, prezzo senza ricetta, esenzioni per età, reddito e malattia: come capire quanto si paga.",
  seoTitle: "Quanto costano gli esami del sangue",
  metaDescription: "Quanto costano gli esami del sangue: il ticket con la ricetta, i prezzi indicativi senza ricetta e le esenzioni per età, reddito e malattie croniche.",
  titolo: "Quanto costano",
  em: "gli esami di base",
  inBreve: [
    "Con la ricetta si paga il ticket: per gli esami di laboratorio il tetto nazionale è di 36,15 euro per ricetta, più eventuali quote regionali.",
    "Senza ricetta si paga il prezzo del laboratorio privato: per un gruppo di esami di base, di solito qualche decina di euro.",
    "Esenzioni per età e reddito, per disoccupazione, per malattie croniche e in gravidanza possono azzerare il ticket: vanno chieste alla ASL.",
  ],
  sezioni: [
    {
      id: "il-ticket",
      kicker: "Con la ricetta",
      titolo: "Il ticket",
      blocchi: [
        {
          p: "Il ticket è la quota che il cittadino paga per gli esami prescritti con la ricetta del Servizio sanitario. Per le prestazioni ambulatoriali e di laboratorio la regola nazionale prevede un tetto di 36,15 euro per ricetta: se la somma delle tariffe è più bassa, si paga la somma. Alcune Regioni aggiungono una quota fissa per ricetta, che dipende a volte dal reddito. Dal 2020 il cosiddetto superticket nazionale non c'è più.",
        },
        {
          riquadro: { tono: "nota", titolo: "Un trucco onesto", testo: "In una ricetta entrano fino a 8 esami: chiedere al medico di metterli insieme, quando ha senso, evita di pagare più ticket per lo stesso prelievo." },
        },
      ],
    },
    {
      id: "senza-ricetta",
      kicker: "Senza ricetta",
      titolo: "I prezzi del privato, indicativi",
      blocchi: [
        {
          tabella: {
            colonne: ["Esame", "Prezzo indicativo senza ricetta"],
            righe: [
              ["Emocromo", "circa 4–10 €"],
              ["Glicemia", "circa 2–5 €"],
              ["Colesterolo totale, HDL, LDL, trigliceridi", "circa 8–20 € in tutto"],
              ["Creatinina", "circa 2–6 €"],
              ["Transaminasi ALT e AST", "circa 4–10 € in tutto"],
              ["Esame delle urine", "circa 3–8 €"],
              ["Un pacchetto di esami di base", "di solito 30–80 €"],
            ],
          },
          nota: "Fasce indicative raccolte a dicembre 2026: cambiano molto tra città e laboratori, e spesso c'è un costo fisso per il prelievo. Chiedi il prezzo prima.",
        },
      ],
    },
    {
      id: "esenzioni",
      kicker: "Le esenzioni",
      titolo: "Quando il ticket non si paga",
      blocchi: [
        {
          tabella: {
            colonne: ["Esenzione", "Per chi, in breve", "Codice"],
            righe: [
              ["Età e reddito", "Sotto i 6 o sopra i 65 anni, con reddito familiare entro il limite", "E01"],
              ["Disoccupati", "E familiari a carico, con reddito entro il limite", "E02"],
              ["Pensione sociale", "Titolari e familiari a carico", "E03"],
              ["Pensione minima", "Dai 60 anni, con reddito entro il limite", "E04"],
              ["Malattie croniche e rare", "Per gli esami collegati alla malattia", "Codice della malattia"],
              ["Gravidanza", "Per gli esami previsti in gravidanza", "Codici dedicati"],
            ],
          },
          nota: "Le soglie di reddito e i dettagli sono sul sito del Ministero e della tua ASL; alcune Regioni hanno esenzioni in più. L'esenzione va chiesta e scritta sulla ricetta.",
        },
        { vai: { href: "/vicino-a-te#esenzioni", titolo: "Esenzioni nella tua Regione", testo: "Dove si chiedono, quali documenti servono, i recapiti della ASL." } },
      ],
    },
    {
      id: "confrontare",
      kicker: "Confrontare",
      titolo: "Pubblico o privato, come scegliere",
      blocchi: [
        {
          p: "Per pochi esami di base, il prezzo privato senza ricetta può essere vicino al ticket, e i tempi sono spesso più brevi. Con molti esami insieme, con un'esenzione o con esami più costosi, la ricetta conviene di solito. In ogni caso il risultato va portato al medico: un esame fatto senza ricetta non sostituisce la visita.",
        },
        { vai: { href: "/prevenzione/esami-di-base/come-si-prenota", titolo: "Come si prenota", testo: "Ricetta elettronica, CUP, farmacia, privato: le strade e che cosa portare." } },
      ],
    },
  ],
  domande: [
    "Posso mettere tutti gli esami nella stessa ricetta?",
    "Ho diritto a un'esenzione per età, reddito o malattia?",
    "Questi esami hanno senso anche senza ricetta, se li faccio privatamente?",
    "C'è un'esenzione per gli esami di controllo della mia malattia?",
  ],
  faq: [
    { d: "Quanto costa il ticket per gli esami del sangue?", r: "La regola nazionale prevede al massimo 36,15 euro per ricetta, più eventuali quote regionali; se gli esami costano meno, si paga meno. Con un'esenzione non si paga." },
    { d: "Perché i prezzi del privato cambiano tanto?", r: "Ogni laboratorio fa i suoi prezzi, e a volte aggiunge un costo fisso per il prelievo. Per questo indichiamo solo fasce, datate: chiedi sempre il prezzo prima." },
  ],
  correlate: ["come-si-prenota", "prendo-farmaci-ogni-giorno", "esami-che-non-servono-a-tutti"],
  ricerche: ["quanto costano gli esami del sangue", "ticket esami del sangue", "esenzione ticket reddito", "esami del sangue prezzo privato", "esenzione E01", "superticket"],
  fonti: [SALUTE_TICKET, SALUTE_RICETTA],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const DOPO_IL_PRELIEVO: EsamiPagina = {
  slug: "dopo-il-prelievo",
  tipo: "spiegazione",
  porta: "Dopo il prelievo",
  icona: "ea-dopo",
  riga: "Quando arrivano i risultati, come scaricarli dal Fascicolo, come leggere i valori fuori intervallo e con chi parlarne.",
  seoTitle: "Dopo il prelievo: referto e Fascicolo",
  metaDescription: "Dopo il prelievo: in quanti giorni arriva il referto, come scaricarlo dal Fascicolo sanitario, che cosa vuol dire un asterisco e con chi parlarne.",
  titolo: "Dopo il prelievo",
  em: "arriva il referto",
  inBreve: [
    "Per gli esami di base il referto arriva di solito in pochi giorni: online, nel Fascicolo sanitario, o da ritirare allo sportello.",
    "Accanto a ogni valore c'è l'intervallo di riferimento del laboratorio: un valore fuori, con l'asterisco, non vuol dire per forza un problema.",
    "Il referto va letto con il medico; intanto puoi capirlo riga per riga in parole semplici.",
  ],
  sezioni: [
    {
      id: "quando-arriva",
      kicker: "Quando",
      titolo: "In quanti giorni, e dove",
      blocchi: [
        {
          p: "Gli esami di base (emocromo, glicemia, colesterolo, creatinina, transaminasi, urine) sono pronti di solito in uno o pochi giorni lavorativi; alcuni esami ormonali o particolari richiedono più tempo. Il punto prelievo ti dice come averli: con le credenziali online, nel Fascicolo sanitario elettronico della tua Regione, o allo sportello con il foglio di ritiro.",
        },
        {
          p: "Il Fascicolo sanitario elettronico raccoglie i referti del Servizio sanitario, le ricette e altri documenti. Ci entri con SPID, carta d'identità elettronica o tessera sanitaria attivata, dal sito o dall'app della tua Regione. I referti dei laboratori privati non sempre ci finiscono: conservali tu.",
        },
      ],
    },
    {
      id: "leggere",
      kicker: "Leggere",
      titolo: "L'intervallo, l'asterisco, la freccia",
      blocchi: [
        {
          p: "Ogni valore ha accanto un intervallo di riferimento: è l'intervallo in cui cade la maggior parte delle persone sane, di solito il 95%. Vuol dire anche che una persona sana su venti, per ogni esame, ha un valore un po' fuori. Per questo un asterisco o una freccia non sono una diagnosi: il medico li guarda insieme agli altri valori, alla tua storia e agli esami precedenti.",
        },
        { vai: { href: "/prevenzione/esami-di-base/troppi-esami-falsi-allarmi", titolo: "Perché un valore può uscire per caso", testo: "I falsi allarmi spiegati con una figura: più esami, più valori fuori intervallo." } },
      ],
    },
    {
      id: "capirlo",
      kicker: "Capirlo",
      titolo: "Riga per riga, in parole semplici",
      blocchi: [
        {
          p: "Puoi caricare il referto su Cura Privata: te lo spieghiamo riga per riga, senza diagnosi, con le domande da portare al medico e una guida personale per preparare la visita. La prima lettura costa 2,90 euro. Se preferisci, ogni esame ha anche una guida gratuita con che cosa misura e che cosa può farlo cambiare.",
        },
        { vai: { href: "/lettura-referti", titolo: "Il referto spiegato", testo: "Carica il PDF o una foto: riga per riga, senza diagnosi, con le domande per il medico." } },
      ],
    },
    {
      id: "tenerli",
      kicker: "Conservare",
      titolo: "Tenere i referti in ordine",
      blocchi: [
        {
          p: "Il valore di un esame cresce quando si può confrontare con quello di prima. Conserva i referti con la data, in un posto solo: nel tuo spazio su Cura Privata vedi l'andamento dei valori nel tempo e segni quando ripetere gli esami.",
        },
        {
          punti: [
            "Scarica il PDF appena arriva: alcuni portali lo tengono solo per un periodo.",
            "Rinomina il file con data ed esami.",
            "Porta alla visita anche i referti precedenti.",
          ],
          stile: "segni",
        },
        { vai: { href: "/area-personale/nel-tempo", titolo: "I tuoi valori nel tempo", testo: "I referti in ordine e l'andamento dei valori, in un posto che vedi solo tu." } },
      ],
    },
  ],
  domande: [
    "Come leggiamo insieme i valori con l'asterisco?",
    "Sono cambiati rispetto agli esami precedenti?",
    "Serve ripetere qualcosa, e quando?",
    "C'è qualcosa che posso fare io per i valori fuori intervallo?",
  ],
  faq: [
    { d: "Un valore con l'asterisco è grave?", r: "Non di per sé. L'intervallo comprende circa 95 persone sane su 100: una su venti è un po' fuori per caso. Il medico lo legge con gli altri valori e con la tua storia." },
    { d: "Non trovo il referto nel Fascicolo, perché?", r: "Può volerci qualche giorno in più, o il laboratorio (soprattutto se privato) non lo invia al Fascicolo. Chiedi al punto prelievo come averlo, e conserva sempre una copia." },
  ],
  correlate: ["troppi-esami-falsi-allarmi", "come-si-prenota", "il-giorno-del-prelievo"],
  ricerche: ["quando arrivano i risultati delle analisi", "referto fascicolo sanitario", "valore con asterisco", "intervallo di riferimento", "scaricare referto analisi"],
  fonti: [FSE_CONTIENE, LOMBARDIA_ONLINE, LTO_INTERVALLI, LTO_REFERTO],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const ESAMI_CHE_NON_SERVONO_A_TUTTI: EsamiPagina = {
  slug: "esami-che-non-servono-a-tutti",
  tipo: "spiegazione",
  porta: "Esami che non servono a tutti",
  icona: "ea-non-servono",
  riga: "Vitamina D a tappeto, marcatori tumorali, check-up da 40 voci: perché fare di più non vuol dire fare meglio.",
  seoTitle: "Esami inutili: quelli che non servono a tutti",
  metaDescription: "Vitamina D a tutti, marcatori tumorali senza motivo, check-up da 40 voci: perché fare di più non vuol dire fare meglio, con le fonti di Choosing Wisely.",
  titolo: "Esami che non servono",
  em: "a tutti",
  inBreve: [
    "Alcuni esami sono utilissimi in certe situazioni e inutili, o dannosi, se fatti a tutti: portano a falsi allarmi, altri esami e cure che non servono.",
    "I medici italiani di Choosing Wisely e Slow Medicine hanno raccolto raccomandazioni precise su che cosa evitare.",
    "Non è risparmio sulla salute: è scegliere gli esami che danno una risposta utile per te.",
  ],
  sezioni: [
    {
      id: "fare-di-piu",
      kicker: "L'idea",
      titolo: "Fare di più non significa fare meglio",
      blocchi: [
        {
          p: "È il nome del progetto italiano di Slow Medicine, legato alla campagna internazionale Choosing Wisely: società scientifiche di medici che indicano gli esami e le cure di cui spesso si abusa. Una delle raccomandazioni per la medicina di laboratorio è chiara: non prescrivere esami periodici senza una precisa ipotesi, cioè senza una domanda a cui l'esame risponde.",
        },
      ],
    },
    {
      id: "gli-esempi",
      kicker: "Gli esempi",
      titolo: "Esami spesso chiesti senza motivo",
      blocchi: [
        {
          tabella: {
            colonne: ["Esame", "Quando ha senso", "Perché non a tutti"],
            righe: [
              ["Vitamina D", "Ossa fragili, alcune malattie e medicine", "A tappeto porta a integratori e controlli inutili"],
              ["Marcatori tumorali (CEA, CA 125, CA 19-9…)", "Per seguire una malattia già nota", "Nelle persone sane danno molti falsi allarmi"],
              ["Check-up con decine di voci", "Quasi mai, così com'è", "Più voci, più valori fuori intervallo per caso"],
              ["Esami ripetuti ogni pochi mesi", "Quando il medico segue una cura", "Senza motivo non aggiungono niente"],
              ["PSA senza averne parlato", "Dopo una scelta informata con il medico", "Può portare a biopsie e cure non necessarie"],
            ],
          },
        },
        { vai: { href: "/prevenzione/screening/numeri-onesti", titolo: "Numeri onesti degli screening", testo: "Benefici e limiti di ogni screening, su 100 o 1.000 persone, con le fonti." } },
      ],
    },
    {
      id: "vitamina-d",
      kicker: "Un caso",
      titolo: "La vitamina D, l'esame più chiesto senza motivo",
      blocchi: [
        {
          p: "In Italia l'esame della vitamina D e gli integratori sono stati per anni tra i più richiesti, tanto che l'AIFA ha limitato a situazioni precise la prescrizione degli integratori a carico del Servizio sanitario (la Nota 96). Il motivo: nella popolazione generale il valore è spesso «basso» rispetto a soglie discusse, d'inverno quasi sempre, e la scoperta porta a integratori che, nelle persone sane, non hanno mostrato benefici chiari. In chi ha ossa fragili o alcune malattie, invece, l'esame ha senso.",
        },
      ],
    },
    {
      id: "come-scegliere",
      kicker: "Come scegliere",
      titolo: "Tre domande prima di ogni esame",
      blocchi: [
        {
          punti: [
            "A quale domanda risponde questo esame, per me?",
            "Se esce fuori intervallo, che cosa cambia?",
            "Che cosa succede se non lo faccio, o lo faccio più avanti?",
          ],
          stile: "numeri",
        },
        { p: "Sono le domande che Slow Medicine propone di fare al medico. Non servono a dire di no, ma a scegliere insieme: a volte la risposta è «sì, è utile», a volte «non adesso»." },
      ],
    },
  ],
  domande: [
    "A quale domanda risponde questo esame, nel mio caso?",
    "Se esce fuori intervallo, che cosa facciamo?",
    "La vitamina D ha senso per me?",
    "Il check-up che mi hanno proposto ha esami che non servono?",
  ],
  faq: [
    { d: "Ma un esame in più non fa male, no?", r: "Il prelievo no, ma il risultato può. Un valore fuori intervallo per caso porta ad altri esami, a volte invasivi, a preoccupazioni e a cure che non servono. Per questo si sceglie." },
    { d: "Il laboratorio mi propone un pacchetto completo: lo faccio?", r: "Guardalo con il medico. Spesso contiene esami utili e altri senza motivo: meglio scegliere le voci che rispondono a una domanda su di te." },
  ],
  correlate: ["troppi-esami-falsi-allarmi", "non-faccio-esami-da-anni", "quanto-costano"],
  ricerche: ["esami inutili", "vitamina d esame serve", "marcatori tumorali check up", "check up completo serve", "choosing wisely esami", "slow medicine"],
  fonti: [CW_PERIODICI, CW_LABORATORIO, SLOW_PREVENZIONE, LTO_VITD],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const TROPPI_ESAMI_FALSI_ALLARMI: EsamiPagina = {
  slug: "troppi-esami-falsi-allarmi",
  tipo: "spiegazione",
  porta: "Troppi esami, falsi allarmi",
  icona: "ea-allarmi",
  riga: "Perché in una persona sana un valore su venti esce fuori intervallo per caso, e che cosa vuol dire per i check-up.",
  seoTitle: "Valori fuori intervallo: i falsi allarmi",
  metaDescription: "Perché con tanti esami qualche valore esce fuori intervallo per caso anche in una persona sana: l'intervallo di riferimento spiegato con una figura semplice.",
  titolo: "Troppi esami",
  em: "falsi allarmi",
  inBreve: [
    "L'intervallo di riferimento comprende circa 95 persone sane su 100: per ogni esame, una persona sana su venti cade un po' fuori.",
    "Con 20 esami diversi, più della metà delle persone sane avrà almeno un valore con l'asterisco, solo per caso.",
    "Per questo i medici scelgono pochi esami con una domanda precisa, e leggono un valore fuori insieme a tutto il resto.",
  ],
  sezioni: [
    {
      id: "l-intervallo",
      kicker: "L'intervallo",
      titolo: "Che cosa vuol dire «fuori intervallo»",
      blocchi: [
        {
          p: "Per costruire l'intervallo di riferimento il laboratorio misura un esame in molte persone sane e prende la fascia centrale, di solito quella che comprende 95 persone su 100. Le altre 5, sane anche loro, restano fuori: 2 o 3 sopra, 2 o 3 sotto. L'asterisco quindi dice «sei fuori dalla fascia della maggior parte delle persone», non che c'è una malattia.",
        },
      ],
    },
    {
      id: "i-numeri",
      kicker: "I numeri",
      titolo: "Più esami, più asterischi per caso",
      blocchi: [
        {
          tabella: {
            colonne: ["Esami fatti", "Sani con almeno un valore fuori"],
            righe: [
              ["1", "circa 5 su 100"],
              ["5", "circa 23 su 100"],
              ["10", "circa 40 su 100"],
              ["20", "circa 64 su 100"],
              ["40", "circa 87 su 100"],
            ],
          },
          nota: "Calcolo semplificato, con esami indipendenti tra loro: nella realtà gli esami si somigliano un po', ma l'ordine di grandezza è questo.",
        },
        { p: "La figura qui sotto lo mostra su 100 persone sane che fanno un check-up da 20 esami: più di metà esce con almeno un asterisco. Ognuno di quegli asterischi può portare a un esame in più, a volte a un altro ancora." },
      ],
    },
    {
      id: "che-cosa-fare",
      kicker: "Che cosa fare",
      titolo: "Un asterisco si legge, non si teme",
      blocchi: [
        {
          punti: [
            "Guardalo con il medico, insieme agli altri valori e agli esami precedenti.",
            "Chiedi se è un valore di poco fuori o molto fuori: cambia molto.",
            "Chiedi se ripeterlo, e quando: spesso la seconda volta rientra.",
            "Pensa a che cosa può averlo spostato: sport, alcol, un'infezione, il digiuno.",
          ],
          stile: "segni",
        },
        { vai: { href: "/lettura-referti", titolo: "Il referto spiegato, riga per riga", testo: "Ogni valore fuori intervallo spiegato in parole semplici, con le domande per il medico." } },
      ],
    },
    {
      id: "la-scelta",
      kicker: "La scelta",
      titolo: "Pochi esami, scelti bene",
      blocchi: [
        {
          p: "È il motivo per cui le società scientifiche raccomandano di non fare esami a pioggia: non per risparmiare, ma per non trasformare persone sane in pazienti preoccupati. Un esame scelto per rispondere a una domanda su di te vale più di dieci fatti per abitudine.",
        },
        { vai: { href: "/prevenzione/esami-di-base/esami-che-non-servono-a-tutti", titolo: "Esami che non servono a tutti", testo: "Vitamina D a tappeto, marcatori tumorali, check-up da 40 voci: gli esempi con le fonti." } },
      ],
    },
  ],
  domande: [
    "Questo valore è di poco o di molto fuori intervallo?",
    "Lo ripetiamo, e quando?",
    "Può dipendere da qualcosa che ho fatto prima del prelievo?",
    "Gli altri valori confermano o no?",
  ],
  faq: [
    { d: "Se un valore è fuori, lo devo rifare subito?", r: "Non per forza: dipende da quale esame, di quanto è fuori e dagli altri valori. Spesso il medico propone di ripeterlo dopo un po', e la seconda volta rientra." },
    { d: "Perché il laboratorio mette l'asterisco se non è un problema?", r: "Perché il laboratorio segnala tutto quello che esce dalla fascia, senza conoscere te. Il compito di dire se conta è del medico, che ha tutta la storia." },
  ],
  correlate: ["esami-che-non-servono-a-tutti", "dopo-il-prelievo", "non-faccio-esami-da-anni"],
  ricerche: ["valori fuori intervallo", "asterisco analisi del sangue", "falsi positivi esami", "intervallo di riferimento 95", "check up falsi allarmi"],
  fonti: [LTO_INTERVALLI, LTO_REFERTO, CW_PERIODICI],
  disegno: { id: "falsi-allarmi", dopo: "i-numeri" },
  aggiornato: AGG,
  revisione: BOZZA,
};
