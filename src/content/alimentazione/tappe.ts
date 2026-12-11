import type { Tappa } from "./schema";
import { F } from "./fonti";

/**
 * Le dodici tappe del percorso alimentazione (11/12/2026). Una a settimana: si legge in cinque minuti, si sceglie un
 * piccolo impegno, si spuntano le prove sul telefono. Ordine pensato per costruire: prima guardare (1), poi il piatto
 * e la fame (2–3), poi i cibi uno per uno (4–9), infine la vita vera (10–12). Bozza: la firma un medico.
 */

const BOZZA = { stato: "bozza" } as const;
const AGG = "2026-12-11";

export const DA_DOVE_PARTI: Tappa = {
  slug: "da-dove-parti",
  tipo: "tappa",
  numero: 1,
  porta: "Da dove parti",
  icona: "a-quaderno",
  riga: "Tre giorni per guardare come mangi davvero, senza giudicarti e senza cambiare niente.",
  seoTitle: "Diario alimentare: da dove partire",
  metaDescription: "La prima tappa del percorso: tre giorni di diario alimentare per vedere orari, fame, porzioni e abitudini, senza contare calorie e senza sensi di colpa.",
  titolo: "Prima di cambiare,",
  em: "guarda.",
  inBreve: [
    "Per tre giorni scrivi che cosa mangi e bevi, a che ora e con quanta fame: niente calorie, niente bilancia.",
    "Due giorni feriali e uno festivo: sono diversi, e spesso le abitudini si nascondono proprio nel fine settimana.",
    "Alla fine cerchi due cose: quello che fai già bene e un solo punto da cui ripartire.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché guardare",
      titolo: "Quello che crediamo di mangiare non è quello che mangiamo",
      blocchi: [
        {
          p: "Quasi tutti ricordano bene i pasti e dimenticano il resto: il caffè zuccherato a metà mattina, i grissini mentre si cucina, il bicchiere di vino della sera, il pezzo di cioccolato davanti alla televisione. Non c'è niente di male, ma senza vederli è difficile capire da dove arrivano la stanchezza del pomeriggio, la fame della sera o qualche chilo in più che non si spiega.",
        },
        {
          p: "Scrivere per qualche giorno serve a questo: avere sotto gli occhi un quadro vero, non uno immaginato. Le linee guida italiane per una sana alimentazione insistono proprio sulla consapevolezza come primo passo, prima di qualunque regola.",
        },
      ],
    },
    {
      id: "come",
      kicker: "Come si fa",
      titolo: "Il diario di tre giorni, in quattro colonne",
      blocchi: [
        {
          tabella: {
            colonne: ["Che cosa scrivi", "Esempio"],
            righe: [
              ["Ora", "10:30"],
              ["Che cosa e quanto, a occhio", "Un cornetto e un cappuccino"],
              ["Fame da 0 a 3", "1: non avevo fame, ero al bar con i colleghi"],
              ["Dove e con chi", "Al lavoro, in piedi"],
            ],
          },
          nota: "Le quantità vanno bene «a occhio»: un piatto fondo, mezzo panino, due cucchiai. Pesare il cibo non serve e spesso fa smettere dopo un giorno.",
        },
        {
          punti: [
            "Scrivi subito, anche sul telefono: a fine giornata metà delle cose si dimenticano.",
            "Conta anche le bevande: succhi, bibite, alcol, caffè zuccherati.",
            "Non cambiare niente apposta: il diario deve fotografare una settimana normale.",
          ],
        },
      ],
    },
    {
      id: "leggere",
      kicker: "Dopo tre giorni",
      titolo: "Che cosa cercare nel diario",
      blocchi: [
        {
          punti: [
            "Gli orari: salti spesso un pasto? Arrivi a cena con una fame da lupo?",
            "La verdura: quante volte compare in tre giorni?",
            "I fuori pasto: quanti sono, e quanti con fame vera (2 o 3)?",
            "Le bevande: quanta acqua, quanto zucchero e alcol nei bicchieri?",
            "Le situazioni: si mangia di più da soli, davanti a uno schermo, quando si è stanchi?",
          ],
          stile: "numeri",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Se il diario ti mette ansia",
            testo: "Per alcune persone scrivere ogni boccone diventa un pensiero fisso, o fa venire sensi di colpa. Se ti succede, smetti: non è indispensabile. Se il cibo è da tempo motivo di sofferenza, parlane con il medico di famiglia: il Ministero della Salute ha una mappa dei servizi pubblici dedicati.",
          },
        },
      ],
    },
  ],
  impegno: {
    titolo: "Tre giorni di diario, poi una frase",
    testo: "Compila il diario per due giorni feriali e un giorno festivo. Alla fine scrivi una sola frase: «La cosa che faccio già bene è… e il punto da cui voglio ripartire è…».",
  },
  prova: [
    "Ho scritto il diario per un giorno feriale",
    "Ho scritto il diario per un secondo giorno feriale",
    "Ho scritto il diario per un giorno festivo",
    "Ho trovato una cosa che faccio già bene e un punto da cui ripartire",
  ],
  domande: [
    "Con i miei esami e i farmaci che prendo, c'è qualcosa nel mio modo di mangiare a cui fare più attenzione?",
    "Mi può essere utile un dietista o un nutrizionista, e come ci arrivo con il servizio pubblico?",
  ],
  faq: [
    { d: "Devo contare le calorie?", r: "No. Questo percorso non conta calorie: guarda abitudini, orari, porzioni a occhio e qualità del cibo. Contare le calorie ha senso solo in alcuni casi, dentro un piano seguito da un professionista." },
    { d: "E se in quei giorni mangio in modo diverso dal solito?", r: "Succede: sapendo di scrivere, si mangia un po' meglio. Va bene lo stesso. Se vuoi un quadro più vero, ripeti il diario dopo qualche settimana, senza pensarci troppo." },
  ],
  correlate: ["il-piatto", "fame-e-sazieta", "tenere-nel-tempo"],
  ricerche: ["diario alimentare", "come iniziare a mangiare bene", "abitudini alimentari", "educazione alimentare"],
  fonti: [F.crea, F.oms, F.dna],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const IL_PIATTO: Tappa = {
  slug: "il-piatto",
  tipo: "tappa",
  numero: 2,
  porta: "Il piatto",
  icona: "a-piatto",
  riga: "Metà verdura, un quarto cereali integrali, un quarto proteine: il piatto che vale per quasi tutti.",
  seoTitle: "Il piatto sano: come comporlo",
  metaDescription: "Come comporre un piatto equilibrato senza bilancia: metà verdura e frutta, un quarto cereali integrali, un quarto proteine, olio extravergine e acqua.",
  titolo: "Il piatto",
  em: "che regge tutto il resto.",
  inBreve: [
    "Il «piatto sano» delle università e delle linee guida: metà verdura e frutta, un quarto cereali meglio integrali, un quarto proteine.",
    "Nel piatto all'italiana si traduce bene: un primo più piccolo con legumi o verdure, un secondo leggero e tanta verdura.",
    "Le porzioni si misurano con la mano: il pugno, il palmo, il pollice. Niente bilancia.",
  ],
  sezioni: [
    {
      id: "modello",
      kicker: "Il modello",
      titolo: "Un piatto, quattro parti",
      blocchi: [
        {
          tabella: {
            colonne: ["Parte del piatto", "Che cosa", "Esempi"],
            righe: [
              ["Metà", "Verdura e un po' di frutta", "Insalata, verdure cotte, minestrone, un frutto"],
              ["Un quarto", "Cereali, meglio integrali", "Pasta, riso, pane, farro, orzo, patate con moderazione"],
              ["Un quarto", "Proteine", "Legumi, pesce, uova, carne bianca, formaggi ogni tanto"],
              ["A parte", "Olio extravergine e acqua", "Un filo d'olio a crudo, l'acqua come bevanda"],
            ],
          },
          nota: "È il modello della Harvard T.H. Chan School of Public Health, molto vicino alle linee guida italiane del CREA: vale per gli adulti sani, non è una dieta.",
        },
      ],
    },
    {
      id: "all-italiana",
      kicker: "All'italiana",
      titolo: "Primo e secondo, senza rinunce",
      blocchi: [
        {
          p: "In Italia si mangia spesso un primo e un secondo, e il modello del piatto sembra non c'entrare. In realtà si adatta bene: un piatto di pasta e legumi con un contorno di verdura è già un piatto completo. Se mangi primo e secondo, basta che il primo sia un po' più piccolo e che il secondo arrivi con molta verdura. La verdura all'inizio del pasto aiuta anche a sentirsi sazi prima.",
        },
        {
          punti: [
            "Pasta e fagioli, pasta e ceci, riso e piselli: piatti unici della tradizione, con cereali e proteine insieme.",
            "Il pane conta come cereale: se c'è la pasta, ne basta poco o niente.",
            "La frutta è ottima a fine pasto o come spuntino; il succo di frutta non la sostituisce.",
          ],
        },
      ],
    },
    {
      id: "mano",
      kicker: "Senza bilancia",
      titolo: "Le porzioni con la mano",
      blocchi: [
        {
          tabella: {
            colonne: ["Misura", "Porzione di"],
            righe: [
              ["Il pugno chiuso", "Pasta, riso o cereali cotti"],
              ["Il palmo, senza le dita", "Carne o pesce"],
              ["Due mani aperte", "Verdura, cruda o cotta"],
              ["Il pollice", "Olio, burro o formaggio stagionato"],
              ["Una manciata", "Frutta secca senza sale"],
            ],
          },
          nota: "La mano cresce con la persona, quindi la misura si adatta da sola. Chi ha bisogni particolari (gravidanza, sport intenso, una malattia) segue le indicazioni del medico o del dietista.",
        },
        { vai: { href: "/prevenzione/alimentazione", titolo: "Calcola le tue proteine", testo: "Nella pagina dell'alimentazione c'è lo strumento gratuito: peso ed età, e a che cosa corrisponde nel piatto." } },
      ],
    },
  ],
  impegno: {
    titolo: "Un pasto al giorno con metà piatto di verdura",
    testo: "Per una settimana, a pranzo o a cena, riempi metà del piatto di verdura prima di aggiungere il resto. Non togli niente: aggiungi.",
  },
  prova: [
    "Ho fatto almeno cinque pasti con metà piatto di verdura",
    "Ho provato un piatto unico con cereali e legumi",
    "Ho usato la mano per una porzione invece della bilancia o dell'occhio",
  ],
  domande: [
    "Le porzioni del «piatto sano» vanno bene anche per me, con le mie malattie o i miei farmaci?",
    "Con il mio peso e il mio girovita, ha senso lavorare sulle porzioni o su altro?",
  ],
  faq: [
    { d: "Le patate contano come verdura?", r: "No: nel modello del piatto le patate stanno con i cereali, perché portano soprattutto amido. Vanno benissimo, al posto della pasta o del pane, non come contorno in più." },
    { d: "E chi non mangia carne né pesce?", r: "Il quarto delle proteine si riempie con legumi, uova, latticini, tofu o tempeh. Le schede vegetariana e vegana spiegano a che cosa fare attenzione." },
  ],
  correlate: ["fame-e-sazieta", "fibre-legumi-e-cereali", "dieta-mediterranea"],
  ricerche: ["piatto sano", "porzioni", "piatto unico", "quanta pasta", "porzioni con la mano"],
  fonti: [F.piatto, F.crea, F.eatwell],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const FAME_E_SAZIETA: Tappa = {
  slug: "fame-e-sazieta",
  tipo: "tappa",
  numero: 3,
  porta: "Fame e sazietà",
  icona: "a-orologio",
  riga: "Mangiare più lentamente, a orari regolari, riconoscendo la fame vera da quella di abitudine.",
  seoTitle: "Fame e sazietà: mangiare con calma",
  metaDescription: "Come riconoscere la fame vera, perché mangiare lentamente aiuta a sentirsi sazi, il ruolo degli orari regolari e del sonno. Seconda settimana del percorso.",
  titolo: "Fame vera",
  em: "e fame di abitudine.",
  inBreve: [
    "Il segnale di sazietà arriva al cervello con qualche minuto di ritardo: chi mangia in fretta tende a mangiare di più.",
    "Orari abbastanza regolari aiutano a non arrivare affamati al pasto successivo.",
    "Poco sonno e molta stanchezza aumentano la voglia di cibi dolci e grassi: anche il sonno fa parte dell'alimentazione.",
  ],
  sezioni: [
    {
      id: "scala",
      kicker: "La scala della fame",
      titolo: "Da 0 a 3, prima e dopo",
      blocchi: [
        {
          tabella: {
            colonne: ["Numero", "Come ti senti"],
            righe: [
              ["0", "Nessuna fame: mangerei solo perché il cibo c'è"],
              ["1", "Un po' di voglia, ma potrei aspettare"],
              ["2", "Fame vera: lo stomaco brontola, ho meno concentrazione"],
              ["3", "Fame fortissima: mangerei qualunque cosa, in fretta"],
            ],
          },
          nota: "L'obiettivo non è non avere mai fame: è arrivare ai pasti sul 2, non sul 3, e alzarsi da tavola sazi ma non pieni.",
        },
      ],
    },
    {
      id: "lento",
      kicker: "Mangiare lentamente",
      titolo: "Venti minuti a tavola",
      blocchi: [
        {
          p: "Lo stomaco e l'intestino mandano al cervello i segnali di sazietà con un certo ritardo. Se un piatto sparisce in cinque minuti, il segnale arriva quando si è già fatto il bis. Mangiare con calma è uno dei consigli più semplici e più condivisi dalle linee guida: non costa niente e non toglie niente.",
        },
        {
          punti: [
            "Appoggia la forchetta tra un boccone e l'altro.",
            "Mangia seduto, possibilmente lontano dallo schermo del telefono o della televisione.",
            "Comincia dalla verdura: riempie e rallenta.",
            "Prima del bis, aspetta qualche minuto e bevi un bicchiere d'acqua.",
          ],
        },
      ],
    },
    {
      id: "orari",
      kicker: "Orari e sonno",
      titolo: "Il ritmo della giornata",
      blocchi: [
        {
          p: "Non esiste un numero di pasti giusto per tutti: c'è chi sta bene con tre pasti e chi preferisce uno spuntino. Conta di più la regolarità. Saltare il pranzo per «risparmiare» spesso porta a una cena enorme e a spizzicare fino a tardi. Anche il sonno conta: dopo una notte corta, gli ormoni della fame cambiano e aumenta la voglia di cibi molto dolci o grassi.",
        },
        { vai: { href: "/prenditi-cura-di-te/sonno", titolo: "La sezione sonno", testo: "Se dormi poco o male, il percorso di due settimane sul sonno aiuta anche a mangiare meglio." } },
      ],
    },
  ],
  impegno: {
    titolo: "Un pasto al giorno, con calma",
    testo: "Per una settimana scegli un pasto al giorno da fare seduto, senza schermi, appoggiando la forchetta tra un boccone e l'altro. Prima e dopo, segna la fame da 0 a 3.",
  },
  prova: [
    "Ho fatto almeno cinque pasti seduto e senza schermi",
    "Ho segnato la fame prima e dopo, almeno per tre giorni",
    "Ho aspettato qualche minuto prima di un bis",
  ],
  domande: [
    "La mia fame è cambiata molto negli ultimi tempi: può dipendere da un farmaco o da un esame da fare?",
    "Ho spesso fame di notte o sono sempre stanco dopo i pasti: può valere la pena controllare qualcosa?",
  ],
  faq: [
    { d: "La colazione è indispensabile?", r: "Le linee guida italiane la consigliano, perché aiuta molte persone a distribuire meglio il cibo nella giornata. Ma conta più che cosa si mangia nell'insieme: se non hai fame al mattino, una colazione piccola o più tardi va bene." },
    { d: "E se ho fame subito dopo aver mangiato?", r: "Spesso il pasto era povero di fibre e proteine, oppure è stato mangiato molto in fretta. Se la fame è continua e nuova, o si accompagna a sete e stanchezza, parlane con il medico." },
  ],
  correlate: ["il-piatto", "fuori-casa-feste-ed-emozioni", "digiuno-intermittente"],
  ricerche: ["mangiare lentamente", "fame nervosa", "sazietà", "fame continua", "orari dei pasti"],
  fonti: [F.crea, F.ottoConsigli, F.oms],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const LEGGERE_L_ETICHETTA: Tappa = {
  slug: "leggere-l-etichetta",
  tipo: "tappa",
  numero: 4,
  porta: "Leggere l'etichetta",
  icona: "a-etichetta",
  riga: "Ingredienti, tabella nutrizionale, porzione: le tre cose da guardare in trenta secondi al supermercato.",
  seoTitle: "Come leggere l'etichetta degli alimenti",
  metaDescription: "Come leggere l'etichetta di un alimento in trenta secondi: ordine degli ingredienti, tabella per 100 grammi, zuccheri, sale e scritte sulla confezione.",
  titolo: "L'etichetta,",
  em: "in trenta secondi.",
  inBreve: [
    "Gli ingredienti sono in ordine di quantità: il primo è quello che c'è di più.",
    "La tabella «per 100 grammi» permette di confrontare due prodotti simili, anche di marche diverse.",
    "Le scritte grandi sulla confezione («light», «ricco di fibre», «senza zuccheri aggiunti») vanno lette insieme alla tabella.",
  ],
  sezioni: [
    {
      id: "tre-cose",
      kicker: "Tre cose",
      titolo: "Che cosa guardare, in quest'ordine",
      blocchi: [
        {
          punti: [
            "Gli ingredienti: se lo zucchero, o uno dei suoi nomi (sciroppo di glucosio, destrosio, fruttosio, maltodestrine), è tra i primi tre, il prodotto è soprattutto dolce.",
            "La tabella nutrizionale, nella colonna «per 100 g»: zuccheri, sale e grassi saturi sono le tre voci più utili.",
            "La porzione: alcune confezioni indicano valori «per porzione» molto piccole, che nella realtà sono il doppio o il triplo.",
          ],
          stile: "numeri",
        },
      ],
    },
    {
      id: "soglie",
      kicker: "Poco o tanto?",
      titolo: "Le soglie del semaforo britannico",
      blocchi: [
        {
          tabella: {
            colonne: ["Per 100 g", "Poco", "Tanto"],
            righe: [
              ["Zuccheri", "5 g o meno", "Più di 22,5 g"],
              ["Grassi saturi", "1,5 g o meno", "Più di 5 g"],
              ["Sale", "0,3 g o meno", "Più di 1,5 g"],
              ["Grassi totali", "3 g o meno", "Più di 17,5 g"],
            ],
          },
          nota: "Sono le soglie usate dal servizio sanitario britannico (NHS) per le etichette a semaforo. In Italia non sono obbligatorie, ma sono un riferimento pratico per capire se un valore è alto o basso.",
        },
      ],
    },
    {
      id: "scritte",
      kicker: "Le scritte sulla confezione",
      titolo: "Che cosa vogliono dire davvero",
      blocchi: [
        {
          tabella: {
            colonne: ["Scritta", "Che cosa significa"],
            righe: [
              ["Senza zuccheri aggiunti", "Non è stato aggiunto zucchero, ma può contenerne di suo (frutta, latte)"],
              ["Light / leggero", "Almeno il 30% in meno di qualcosa rispetto al prodotto simile, non per forza poco"],
              ["Integrale", "Guarda gli ingredienti: la farina integrale dovrebbe essere la prima"],
              ["Fonte di fibre", "Almeno 3 g di fibre per 100 g"],
            ],
          },
          nota: "Le scritte sono regolate dalle norme europee sulle indicazioni nutrizionali; la tabella resta comunque il modo più sicuro per confrontare.",
        },
      ],
    },
  ],
  impegno: {
    titolo: "Confronta tre prodotti che compri sempre",
    testo: "Alla prossima spesa scegli tre prodotti che compri di solito (biscotti, cereali, sugo pronto, yogurt…) e confrontali con un'alternativa sullo stesso scaffale, guardando zuccheri e sale per 100 g.",
  },
  prova: [
    "Ho letto gli ingredienti di tre prodotti che compro sempre",
    "Ho confrontato due prodotti simili usando la colonna per 100 g",
    "Ho trovato un'alternativa con meno zuccheri o meno sale",
  ],
  domande: [
    "Con la mia pressione o i miei reni, a quale voce dell'etichetta conviene fare più attenzione?",
    "Ci sono ingredienti che, con i miei farmaci, è meglio evitare?",
  ],
  faq: [
    { d: "Il Nutri-Score è affidabile?", r: "È un riassunto utile per confrontare prodotti della stessa categoria, ma semplifica: un olio extravergine può avere una lettera peggiore di una bibita «zero». Meglio leggerlo insieme agli ingredienti e alla tabella." },
    { d: "Sale e sodio sono la stessa cosa?", r: "No: il sale contiene sodio. In Europa l'etichetta riporta già il sale; se trovi solo il sodio, moltiplicalo per 2,5 per avere il sale." },
  ],
  correlate: ["zuccheri-sale-e-cibi-pronti", "spesa-e-cucina", "dieta-senza-glutine"],
  ricerche: ["leggere etichetta", "tabella nutrizionale", "zuccheri nascosti", "nutri-score", "etichetta alimentare"],
  fonti: [F.etichette, F.crea, F.menoZucchero],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const ZUCCHERI_SALE: Tappa = {
  slug: "zuccheri-sale-e-cibi-pronti",
  tipo: "tappa",
  numero: 5,
  porta: "Zuccheri, sale, cibi pronti",
  icona: "a-cucchiaino",
  riga: "Dove si nascondono zucchero e sale, e come ridurli piano piano senza sentirne la mancanza.",
  seoTitle: "Zuccheri, sale e cibi ultra-processati",
  metaDescription: "Quanto zucchero e quanto sale indica l'Organizzazione mondiale della sanità, dove si nascondono nei cibi pronti e come ridurli gradualmente, abituando il gusto.",
  titolo: "Zucchero e sale:",
  em: "il gusto si rieduca.",
  inBreve: [
    "L'Organizzazione mondiale della sanità indica di tenere gli zuccheri aggiunti sotto il 10% dell'energia della giornata, meglio sotto il 5%, e il sale sotto i 5 grammi al giorno.",
    "Gran parte dello zucchero e del sale arriva da cibi pronti e bevande, non dalla zuccheriera o dalla saliera.",
    "Il gusto si abitua in poche settimane: ridurre piano piano funziona meglio che togliere tutto.",
  ],
  sezioni: [
    {
      id: "dove",
      kicker: "Dove si trovano",
      titolo: "Quelli che non si vedono",
      blocchi: [
        {
          tabella: {
            colonne: ["Alimento", "Che cosa nasconde"],
            righe: [
              ["Bibite, tè freddi, succhi", "Zucchero: una lattina può superare da sola la quota della giornata"],
              ["Cereali da colazione, biscotti, merendine", "Zucchero, spesso anche grassi"],
              ["Pane, crackers, grissini", "Sale: piccole quantità, ma mangiate tutti i giorni"],
              ["Salumi, formaggi stagionati, dadi", "Sale in quantità alte"],
              ["Sughi e piatti pronti, salse", "Sale e zucchero insieme"],
            ],
          },
        },
      ],
    },
    {
      id: "ultra",
      kicker: "Cibi ultra-processati",
      titolo: "Che cosa sono e perché se ne parla",
      blocchi: [
        {
          p: "Si chiamano ultra-processati i prodotti fatti soprattutto di ingredienti industriali (sciroppi, oli raffinati, amidi modificati, aromi, additivi) che in una cucina di casa non si usano. Molti studi osservano che chi ne mangia tanti ha più spesso problemi di peso, di cuore e di metabolismo. Non vuol dire che un pacchetto di crackers faccia male: vuol dire che, se occupano gran parte della dieta, lasciano poco spazio a verdura, legumi, cereali integrali e frutta.",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Non tutto ciò che è confezionato è da evitare",
            testo: "Legumi in scatola, verdure surgelate, yogurt bianco, passata di pomodoro, pesce in scatola: sono confezionati ma semplici, e rendono più facile mangiare bene quando c'è poco tempo.",
          },
        },
      ],
    },
    {
      id: "ridurre",
      kicker: "Come ridurre",
      titolo: "Un passo alla volta",
      blocchi: [
        {
          punti: [
            "Metà zucchero nel caffè per due settimane, poi metà della metà.",
            "Acqua, anche frizzante o con una fetta di limone, al posto delle bibite.",
            "Spezie, erbe, limone e aglio per dare sapore con meno sale.",
            "Assaggia prima di salare: spesso non serve.",
            "Yogurt bianco con frutta fresca invece di quello già zuccherato.",
          ],
        },
        { vai: { href: "/guide/glicemia", titolo: "La guida alla glicemia", testo: "Che cosa misura, come si legge nel referto e quando parlarne con il medico." } },
      ],
    },
  ],
  impegno: {
    titolo: "Una sola riduzione, per due settimane",
    testo: "Scegli una cosa sola: lo zucchero nel caffè, la bibita a pranzo, il sale nell'acqua della pasta, la merendina del pomeriggio. Riducila a metà per due settimane e osserva come cambia il gusto.",
  },
  prova: [
    "Ho scelto una sola cosa da ridurre",
    "L'ho ridotta a metà per almeno una settimana",
    "Ho dato sapore con spezie, erbe o limone al posto del sale",
  ],
  domande: [
    "Con la mia pressione, quanto sale è indicato per me?",
    "Con i miei valori di glicemia, a quali zuccheri fare più attenzione?",
  ],
  faq: [
    { d: "Il miele e lo zucchero di canna sono meglio dello zucchero bianco?", r: "Per il corpo sono molto simili: contano come zuccheri aggiunti. Hanno un sapore diverso, ma la quantità resta la cosa importante." },
    { d: "Gli edulcoranti sono una buona soluzione?", r: "Possono aiutare a passare dalle bibite zuccherate all'acqua, ma l'Organizzazione mondiale della sanità non li consiglia per controllare il peso nel lungo periodo. L'obiettivo resta abituarsi a sapori meno dolci." },
  ],
  correlate: ["leggere-l-etichetta", "bere", "dieta-dash"],
  ricerche: ["zuccheri aggiunti", "quanto sale al giorno", "cibi ultra processati", "ridurre lo zucchero", "sale nascosto"],
  fonti: [F.oms, F.omsSale, F.zucchero, F.crea],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const GRASSI: Tappa = {
  slug: "grassi",
  tipo: "tappa",
  numero: 6,
  porta: "Grassi",
  icona: "a-goccia-olio",
  riga: "Non tutti i grassi sono uguali: quali preferire, quali limitare, e perché l'olio extravergine è un alleato.",
  seoTitle: "Grassi buoni e grassi da limitare",
  metaDescription: "Grassi insaturi e saturi spiegati in parole semplici: olio extravergine, pesce, frutta secca da una parte; burro, salumi, fritture e grassi trans dall'altra.",
  titolo: "Grassi:",
  em: "quali scegliere.",
  inBreve: [
    "I grassi servono: portano energia, vitamine e danno gusto. Conta soprattutto quali grassi si mangiano.",
    "Olio extravergine d'oliva, frutta secca, semi e pesce portano grassi insaturi, legati a un cuore più sano.",
    "Burro, panna, salumi, carni grasse e formaggi stagionati portano grassi saturi: le linee guida indicano di limitarli.",
  ],
  sezioni: [
    {
      id: "tipi",
      kicker: "I tipi di grasso",
      titolo: "Due famiglie, più una da evitare",
      blocchi: [
        {
          tabella: {
            colonne: ["Tipo", "Dove si trova", "Indicazione generale"],
            righe: [
              ["Insaturi", "Olio extravergine, frutta secca, semi, avocado, pesce", "Da preferire"],
              ["Saturi", "Burro, panna, lardo, salumi, carni grasse, formaggi, olio di cocco e di palma", "Da limitare"],
              ["Trans industriali", "Alcuni prodotti con grassi «parzialmente idrogenati»", "Da evitare: in Europa oggi sono limitati per legge"],
            ],
          },
        },
        {
          p: "Sostituire una parte dei grassi saturi con grassi insaturi è una delle indicazioni più solide della nutrizione: secondo il servizio sanitario britannico e le linee guida italiane aiuta a tenere più basso il colesterolo LDL, quello che il medico guarda di più per il cuore e i vasi.",
        },
      ],
    },
    {
      id: "pesce",
      kicker: "Il pesce",
      titolo: "Due volte a settimana",
      blocchi: [
        {
          p: "Le linee guida indicano il pesce almeno due volte a settimana, alternando pesce azzurro (sgombro, alici, sardine) e altri pesci. Il pesce in scatola al naturale va bene. Per donne in gravidanza e bambini piccoli ci sono indicazioni particolari sui pesci grandi, come pesce spada e tonno, che il medico o l'ostetrica sanno spiegare.",
        },
      ],
    },
    {
      id: "in-cucina",
      kicker: "In cucina",
      titolo: "Piccoli scambi",
      blocchi: [
        {
          punti: [
            "Olio extravergine al posto del burro, misurato con il cucchiaio invece che versato a occhio.",
            "Una manciata di frutta secca al posto degli snack salati.",
            "Formaggio come secondo una o due volte a settimana, non come aggiunta a ogni piatto.",
            "Cotture al forno, al vapore o in padella antiaderente al posto della frittura di tutti i giorni.",
          ],
        },
        { vai: { href: "/guide/colesterolo-ldl", titolo: "La guida al colesterolo LDL", testo: "Che cosa misura il valore del referto e perché il medico lo guarda insieme agli altri rischi." } },
      ],
    },
  ],
  impegno: {
    titolo: "Due scambi di grassi",
    testo: "Questa settimana fai due scambi: per esempio olio al posto del burro sul pane, e frutta secca al posto delle patatine. Aggiungi un pasto di pesce se di solito non lo mangi.",
  },
  prova: [
    "Ho fatto almeno due scambi da grassi saturi a insaturi",
    "Ho mangiato pesce almeno due volte",
    "Ho misurato l'olio con il cucchiaio almeno una volta, per vedere quanto ne uso",
  ],
  domande: [
    "Con il mio colesterolo e il mio rischio per il cuore, quanto conta l'alimentazione e quanto il resto?",
    "Posso mangiare uova e formaggi con i miei valori?",
  ],
  faq: [
    { d: "Le uova alzano il colesterolo?", r: "Per la maggior parte delle persone sane, il colesterolo delle uova pesa poco sul colesterolo del sangue: le linee guida italiane indicano fino a 2–4 uova a settimana. Con un colesterolo alto o il diabete, decide il medico." },
    { d: "L'olio di cocco è sano?", r: "Ha molti grassi saturi, più del burro. Le prove non mostrano benefici per il cuore: va usato come gli altri grassi saturi, con moderazione." },
  ],
  correlate: ["proteine", "dieta-mediterranea", "dieta-chetogenica"],
  ricerche: ["grassi saturi", "grassi buoni", "olio extravergine", "omega 3", "colesterolo e alimentazione"],
  fonti: [F.grassi, F.grassiSaturi, F.crea, F.oms],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const PROTEINE: Tappa = {
  slug: "proteine",
  tipo: "tappa",
  numero: 7,
  porta: "Proteine",
  icona: "a-uovo",
  riga: "Legumi, pesce, uova, latticini, carne: alternare le fonti e dare più spazio a quelle vegetali.",
  seoTitle: "Proteine: quante e da dove",
  metaDescription: "Le proteine di tutti i giorni: fonti vegetali e animali, quante ne servono a un adulto e a un anziano, carne rossa e lavorata, integratori.",
  titolo: "Proteine,",
  em: "alternando le fonti.",
  inBreve: [
    "Per un adulto sano bastano di solito circa 0,9 grammi per chilo di peso al giorno; dai 60 anni le indicazioni salgono a circa 1,1.",
    "Le linee guida italiane suggeriscono di alternare legumi, pesce, uova, latticini e carne bianca, e di limitare carne rossa e salumi.",
    "Quasi tutti ne mangiano abbastanza con il cibo: gli integratori servono solo in casi particolari.",
  ],
  sezioni: [
    {
      id: "settimana",
      kicker: "Nella settimana",
      titolo: "Una rotazione semplice",
      blocchi: [
        {
          tabella: {
            colonne: ["Fonte", "Quante volte a settimana"],
            righe: [
              ["Legumi", "Almeno 3 volte, anche come piatto unico"],
              ["Pesce", "Almeno 2 volte"],
              ["Uova", "Da 2 a 4 uova"],
              ["Carne bianca", "1–3 volte"],
              ["Carne rossa", "Al massimo 1 volta"],
              ["Salumi e carni lavorate", "Il meno possibile"],
              ["Latte e yogurt", "Ogni giorno, in piccole porzioni"],
            ],
          },
          nota: "Frequenze indicative tratte dalle linee guida italiane del CREA per un adulto sano. Con una malattia o una dieta prescritta valgono le indicazioni del medico.",
        },
      ],
    },
    {
      id: "carne-rossa",
      kicker: "Carne rossa e salumi",
      titolo: "Perché limitarli",
      blocchi: [
        {
          p: "L'Agenzia internazionale per la ricerca sul cancro (IARC, parte dell'Organizzazione mondiale della sanità) classifica le carni lavorate, come salumi e würstel, nel gruppo con prove sufficienti di legame con il tumore del colon, e la carne rossa tra quelle con un legame probabile. Il rischio cresce con la quantità mangiata ogni giorno. Non serve eliminarle: basta che diventino un'eccezione e non un'abitudine.",
        },
      ],
    },
    {
      id: "anziani-sport",
      kicker: "Anziani e sport",
      titolo: "Quando servono più proteine",
      blocchi: [
        {
          p: "Con l'età i muscoli si perdono più facilmente, e mangiare abbastanza proteine, insieme al movimento, aiuta a mantenerli. Chi si allena molto ha bisogni un po' più alti. In entrambi i casi di solito basta distribuire le proteine nei pasti della giornata: qualcosa a colazione (yogurt, latte, uova), qualcosa a pranzo e a cena.",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Con una malattia dei reni",
            testo: "Con una malattia renale, le proteine vanno decise con il medico o con il nefrologo: troppe possono affaticare i reni. Non aumentarle di tua iniziativa e non usare integratori proteici senza averne parlato.",
          },
        },
        { vai: { href: "/prevenzione/alimentazione", titolo: "Quante proteine ti servono?", testo: "Lo strumento gratuito nella pagina dell'alimentazione: peso ed età, e a che cosa corrisponde nel piatto." } },
      ],
    },
  ],
  impegno: {
    titolo: "Tre pasti di legumi in una settimana",
    testo: "Porta i legumi in tavola tre volte questa settimana: pasta e ceci, zuppa di lenticchie, insalata di fagioli, hummus. Se non li mangi mai, comincia da una volta.",
  },
  prova: [
    "Ho mangiato legumi almeno tre volte",
    "Ho sostituito un pasto di carne rossa o salumi con pesce, uova o legumi",
    "Ho messo una fonte di proteine anche a colazione",
  ],
  domande: [
    "Con i miei reni e i miei esami, quante proteine sono indicate per me?",
    "Con l'età e il poco appetito, come posso mantenere i muscoli?",
  ],
  faq: [
    { d: "I legumi gonfiano: come fare?", r: "Si può cominciare da porzioni piccole e da legumi decorticati (lenticchie rosse, piselli spezzati), sciacquare bene quelli in scatola e aumentare piano piano: l'intestino si abitua. Se il gonfiore è forte e continuo, parlane con il medico." },
    { d: "Servono le proteine in polvere?", r: "Di solito no: il cibo ne porta abbastanza. In alcuni casi (anziani che mangiano molto poco, sport intenso) se ne può parlare con il medico o con il dietista." },
  ],
  correlate: ["fibre-legumi-e-cereali", "dieta-iperproteica", "dieta-vegetariana"],
  ricerche: ["quante proteine", "proteine vegetali", "carne rossa", "proteine anziani", "legumi"],
  fonti: [F.crea, F.oms, F.piatto],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const FIBRE: Tappa = {
  slug: "fibre-legumi-e-cereali",
  tipo: "tappa",
  numero: 8,
  porta: "Fibre, legumi, cereali",
  icona: "a-spiga",
  riga: "Le fibre nutrono l'intestino e aiutano cuore e glicemia: dove trovarle e come aumentarle senza fastidi.",
  seoTitle: "Fibre: perché servono e dove trovarle",
  metaDescription: "Le fibre alimentari spiegate in parole semplici: perché fanno bene a intestino, cuore e glicemia, dove si trovano e come aumentarle piano piano, con acqua.",
  titolo: "Fibre:",
  em: "il cibo dell'intestino.",
  inBreve: [
    "Le fibre si trovano in verdura, frutta, legumi, cereali integrali, frutta secca e semi.",
    "Aiutano l'intestino a funzionare, nutrono il microbiota, rallentano l'assorbimento degli zuccheri e aiutano il colesterolo.",
    "Si aumentano piano piano, bevendo di più: un aumento brusco può dare gonfiore.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché servono",
      titolo: "Che cosa fanno le fibre",
      blocchi: [
        {
          p: "Le fibre sono la parte dei vegetali che il nostro intestino non digerisce. Proprio per questo sono preziose: danno volume, rendono l'intestino più regolare e diventano cibo per i batteri buoni del colon, il microbiota. Le fibre solubili, come quelle dell'avena e dei legumi, rallentano l'assorbimento degli zuccheri e aiutano a tenere più basso il colesterolo. Molti studi collegano una dieta ricca di fibre a meno malattie di cuore, diabete di tipo 2 e tumore del colon.",
        },
        { vai: { href: "/prevenzione/intestino-e-microbiota", titolo: "Intestino e microbiota", testo: "La pagina sull'intestino, con il diario delle feci e le domande più frequenti." } },
      ],
    },
    {
      id: "dove",
      kicker: "Dove trovarle",
      titolo: "Una giornata ricca di fibre",
      blocchi: [
        {
          tabella: {
            colonne: ["Momento", "Idea"],
            righe: [
              ["Colazione", "Fiocchi d'avena o pane integrale, con un frutto"],
              ["Pranzo", "Pasta integrale con verdure, o un piatto di legumi"],
              ["Spuntino", "Un frutto intero o una manciata di frutta secca"],
              ["Cena", "Verdure abbondanti, cereali come farro o orzo"],
            ],
          },
          nota: "Il servizio sanitario britannico indica per gli adulti circa 30 grammi di fibre al giorno; la maggior parte delle persone ne mangia molto meno.",
        },
      ],
    },
    {
      id: "integrali",
      kicker: "Cereali integrali",
      titolo: "Come riconoscerli",
      blocchi: [
        {
          punti: [
            "La prima voce degli ingredienti è la farina integrale, non la farina «00» con un po' di crusca.",
            "Il colore scuro non basta: alcuni pani sono scuri per il malto o il caramello.",
            "Riso integrale, farro, orzo, avena, grano saraceno e miglio sono cereali integrali naturali.",
          ],
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Con un intestino delicato",
            testo: "Chi ha il colon irritabile o una malattia infiammatoria dell'intestino può avere bisogno di scegliere con cura le fibre. In questi casi la scheda sulla dieta a basso contenuto di FODMAP e il medico aiutano a capire come fare.",
          },
        },
      ],
    },
  ],
  impegno: {
    titolo: "Un cereale integrale al giorno, e un bicchiere d'acqua in più",
    testo: "Per una settimana scegli un cereale integrale al giorno (pane, pasta, avena, farro…) e aggiungi un bicchiere d'acqua. Se aumenti le fibre, aumenta anche l'acqua.",
  },
  prova: [
    "Ho mangiato un cereale integrale ogni giorno per almeno cinque giorni",
    "Ho scelto un frutto intero al posto di un succo",
    "Ho provato un cereale nuovo, come farro, orzo o grano saraceno",
  ],
  domande: [
    "Ho cambiamenti dell'intestino nuovi o sangue nelle feci: quali esami sono indicati?",
    "Alla mia età, mi spetta lo screening del tumore del colon?",
  ],
  faq: [
    { d: "Gli integratori di fibre sostituiscono il cibo?", r: "Possono aiutare in alcune situazioni, su indicazione del medico o del farmacista, ma non portano le vitamine, i minerali e le altre sostanze dei cibi vegetali. La prima scelta resta il piatto." },
    { d: "Le fibre gonfiano: è un brutto segno?", r: "Un po' di gonfiore all'inizio è frequente e di solito passa in qualche settimana aumentando piano piano. Se è forte, persistente o accompagnato da dolore o perdita di peso, parlane con il medico." },
  ],
  correlate: ["proteine", "dieta-low-fodmap", "dieta-mediterranea"],
  ricerche: ["fibre alimentari", "cereali integrali", "stitichezza alimentazione", "microbiota", "pane integrale"],
  fonti: [F.fibre, F.crea, F.piatto],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const BERE: Tappa = {
  slug: "bere",
  tipo: "tappa",
  numero: 9,
  porta: "Bere",
  icona: "a-bicchiere",
  riga: "Acqua come bevanda di ogni giorno, attenzione alle bibite, e quello che sappiamo oggi sull'alcol.",
  seoTitle: "Acqua, bevande e alcol: cosa sapere",
  metaDescription: "Quanta acqua bere, quanto zucchero c'è in bibite e succhi, caffè e tè, e che cosa dice oggi l'Organizzazione mondiale della sanità sull'alcol.",
  titolo: "Bere bene,",
  em: "un bicchiere alla volta.",
  inBreve: [
    "L'acqua è la bevanda di ogni giorno: il bisogno cambia con il caldo, il movimento e l'età.",
    "Bibite e succhi portano molto zucchero senza saziare: è uno dei cambiamenti con più effetto.",
    "Per l'alcol, l'Organizzazione mondiale della sanità ricorda che non esiste una quantità senza rischi: meno se ne beve, meglio è.",
  ],
  sezioni: [
    {
      id: "acqua",
      kicker: "L'acqua",
      titolo: "Quanta, e come ricordarsene",
      blocchi: [
        {
          p: "Le linee guida italiane indicano per gli adulti circa 2 litri al giorno per le donne e 2,5 per gli uomini, contando anche l'acqua che arriva dal cibo: in pratica, per molti, sei-otto bicchieri. Gli anziani sentono meno la sete e rischiano di bere troppo poco, soprattutto d'estate. Un segnale semplice è il colore delle urine: chiaro va bene, molto scuro può voler dire che si è bevuto poco.",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Con il cuore o i reni",
            testo: "Chi ha uno scompenso cardiaco, una malattia renale avanzata o prende diuretici può avere indicazioni diverse sulla quantità d'acqua: valgono quelle del medico, anche se sono meno di quanto scritto qui.",
          },
        },
      ],
    },
    {
      id: "bibite",
      kicker: "Bibite, succhi, caffè",
      titolo: "Che cosa c'è nel bicchiere",
      blocchi: [
        {
          tabella: {
            colonne: ["Bevanda", "Da sapere"],
            righe: [
              ["Bibite zuccherate", "Una lattina può contenere circa 7–9 cucchiaini di zucchero"],
              ["Succhi di frutta", "Anche senza zuccheri aggiunti, lo zucchero della frutta c'è tutto, senza le fibre"],
              ["Caffè e tè", "Vanno bene per la maggior parte degli adulti, attenti allo zucchero aggiunto"],
              ["Bevande energetiche", "Molta caffeina e spesso molto zucchero: non adatte a ragazzi e in gravidanza"],
            ],
          },
        },
      ],
    },
    {
      id: "alcol",
      kicker: "L'alcol",
      titolo: "Che cosa sappiamo oggi",
      blocchi: [
        {
          p: "Per anni si è detto che un bicchiere di vino al giorno facesse bene al cuore. Gli studi più recenti ridimensionano molto questa idea, mentre il legame tra alcol e diversi tumori, compreso quello del seno, è chiaro anche a dosi basse. Per questo l'Organizzazione mondiale della sanità ricorda che non esiste una quantità sicura. Chi beve può ridurre: bere a pasto e non a stomaco vuoto, alternare con l'acqua, tenere alcuni giorni senza alcol.",
        },
        {
          punti: [
            "In gravidanza, durante l'allattamento e prima di guidare: niente alcol.",
            "Con alcuni farmaci l'alcol è pericoloso: chiedi al medico o al farmacista.",
            "Se ridurre è difficile, il medico di famiglia e i servizi per le dipendenze della ASL possono aiutare, senza giudizio.",
          ],
        },
      ],
    },
  ],
  impegno: {
    titolo: "Una bottiglia d'acqua sempre a portata",
    testo: "Tieni una bottiglia o una borraccia sulla scrivania o in borsa. Se bevi bibite, sostituiscine una al giorno con acqua; se bevi alcol, aggiungi due giorni senza.",
  },
  prova: [
    "Ho tenuto l'acqua sempre a portata per almeno cinque giorni",
    "Ho sostituito almeno una bibita o un succo con acqua",
    "Ho fatto almeno due giorni senza alcol, se di solito ne bevo",
  ],
  domande: [
    "Con il mio cuore, i reni o i farmaci, quanta acqua è indicata per me?",
    "L'alcol interferisce con i farmaci che prendo?",
  ],
  faq: [
    { d: "Il caffè disidrata?", r: "In quantità abituali no: anche caffè e tè contribuiscono all'acqua della giornata. Chi ha palpitazioni, insonnia o reflusso può trarre beneficio dal ridurlo." },
    { d: "L'acqua del rubinetto va bene?", r: "In Italia l'acqua del rubinetto è controllata e, salvo avvisi del Comune, è sicura da bere. La scelta tra rubinetto e bottiglia dipende dal gusto e dalle abitudini." },
  ],
  correlate: ["zuccheri-sale-e-cibi-pronti", "fuori-casa-feste-ed-emozioni", "diete-di-moda"],
  ricerche: ["quanta acqua bere", "alcol e salute", "bibite zuccherate", "succhi di frutta", "idratazione anziani"],
  fonti: [F.acqua, F.omsAlcol, F.crea],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const SPESA_E_CUCINA: Tappa = {
  slug: "spesa-e-cucina",
  tipo: "tappa",
  numero: 10,
  porta: "Spesa e cucina",
  icona: "a-carrello",
  riga: "Una lista, un'ora di cucina la domenica, una dispensa furba: mangiare bene diventa più facile e costa meno.",
  seoTitle: "Spesa e cucina: mangiare bene spendendo meno",
  metaDescription: "Organizzare spesa e cucina per mangiare bene spendendo meno: la lista, la stagione, la dispensa, i surgelati e un'ora di cucina in anticipo.",
  titolo: "La spesa decide",
  em: "che cosa mangerai.",
  inBreve: [
    "Quello che entra in casa finisce nel piatto: una lista fatta a stomaco pieno aiuta più di qualunque regola.",
    "Verdura di stagione, legumi secchi o in scatola, surgelati semplici: si mangia bene anche spendendo poco.",
    "Un'ora di cucina nel fine settimana regala pasti pronti per i giorni più pieni.",
  ],
  sezioni: [
    {
      id: "lista",
      kicker: "La lista",
      titolo: "Prima di uscire di casa",
      blocchi: [
        {
          punti: [
            "Pensa a quattro o cinque pasti della settimana e scrivi gli ingredienti.",
            "Fai la spesa dopo aver mangiato: con la fame finisce nel carrello molto di più.",
            "Comincia dal reparto di frutta e verdura, che ha i colori dell'intera spesa.",
            "Leggi le etichette dei prodotti nuovi, non di tutti: bastano trenta secondi.",
          ],
          stile: "numeri",
        },
      ],
    },
    {
      id: "dispensa",
      kicker: "La dispensa",
      titolo: "Quello che conviene avere sempre",
      blocchi: [
        {
          tabella: {
            colonne: ["Dove", "Che cosa"],
            righe: [
              ["Dispensa", "Legumi secchi o in scatola, pasta e riso integrali, avena, passata di pomodoro, tonno o sgombro al naturale, frutta secca"],
              ["Frigorifero", "Uova, yogurt bianco, verdura di stagione, formaggio fresco"],
              ["Congelatore", "Verdure surgelate semplici, minestrone, pesce, pane integrale a fette"],
              ["Sapori", "Olio extravergine, aceto, spezie, erbe, aglio, limone"],
            ],
          },
          nota: "Con questa dispensa un pasto completo è pronto in un quarto d'ora anche nei giorni in cui non c'è niente di fresco.",
        },
      ],
    },
    {
      id: "anticipo",
      kicker: "Cucinare in anticipo",
      titolo: "Un'ora la domenica",
      blocchi: [
        {
          p: "Non serve passare il fine settimana ai fornelli. In un'ora si può cuocere una pentola di legumi, un cereale come farro o orzo, una teglia di verdure al forno e lavare l'insalata. Tenuti in frigorifero in contenitori chiusi, si combinano in pochi minuti durante la settimana: insalata di farro e ceci, zuppa di legumi, pasta con le verdure, frittata con gli avanzi.",
        },
        {
          punti: [
            "Cuoci il doppio e congela metà: zuppe, sughi e legumi si conservano bene.",
            "In frigorifero, i cibi cotti vanno consumati di solito entro tre-quattro giorni.",
            "Gli avanzi diventano un altro piatto: frittata, polpette di legumi, minestra.",
          ],
        },
      ],
    },
  ],
  impegno: {
    titolo: "Una lista e un'ora in cucina",
    testo: "Questa settimana fai la spesa con una lista di quattro pasti e, nel giorno libero, prepara in anticipo almeno due cose: un cereale, dei legumi o una teglia di verdure.",
  },
  prova: [
    "Ho fatto la spesa con una lista",
    "Ho preparato in anticipo almeno due ingredienti per la settimana",
    "Ho cucinato un pasto completo in meno di venti minuti con la dispensa",
  ],
  domande: [
    "Con le mie condizioni, ci sono alimenti che conviene sempre avere o sempre evitare in casa?",
    "Esistono corsi di cucina o di educazione alimentare nella mia ASL?",
  ],
  faq: [
    { d: "Le verdure surgelate valgono quanto le fresche?", r: "Sì, in molti casi: vengono surgelate poco dopo la raccolta e mantengono bene vitamine e minerali. Meglio quelle semplici, senza condimenti o sughi già aggiunti." },
    { d: "Mangiare bene costa di più?", r: "Non per forza. Legumi, cereali, uova, verdura di stagione e surgelati semplici costano poco. Spesso si spende di più per snack, bibite e piatti pronti." },
  ],
  correlate: ["leggere-l-etichetta", "fuori-casa-feste-ed-emozioni", "dieta-flessitariana"],
  ricerche: ["lista della spesa", "mangiare sano spendendo poco", "meal prep", "cucinare in anticipo", "dispensa"],
  fonti: [F.budget, F.crea, F.eatwell],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const FUORI_CASA: Tappa = {
  slug: "fuori-casa-feste-ed-emozioni",
  tipo: "tappa",
  numero: 11,
  porta: "Fuori casa, feste, emozioni",
  icona: "a-cuore-piatto",
  riga: "Ristorante, mensa, feste e giornate storte: come mangiare bene anche quando la vita non segue il piano.",
  seoTitle: "Mangiare fuori casa e fame emotiva",
  metaDescription: "Come mangiare bene al ristorante, in mensa e alle feste, e come riconoscere la fame emotiva: noia, stress, stanchezza. Senza divieti e senza sensi di colpa.",
  titolo: "Quando il piano",
  em: "salta.",
  inBreve: [
    "Un pranzo fuori o una festa non rovinano niente: conta quello che si fa la maggior parte dei giorni.",
    "Al ristorante e in mensa aiutano tre trucchi semplici: verdura, porzione, bevanda.",
    "A volte si mangia per noia, stress o stanchezza: riconoscerlo è già metà della strada.",
  ],
  sezioni: [
    {
      id: "fuori",
      kicker: "Fuori casa",
      titolo: "Ristorante, pizzeria, mensa",
      blocchi: [
        {
          punti: [
            "Comincia con una verdura o un'insalata, anche come contorno a parte.",
            "Scegli un piatto unico o primo e contorno, invece di antipasto, primo, secondo e dolce.",
            "Dividi il dolce, se ti va: il gusto è nei primi bocconi.",
            "Acqua in tavola, e il vino, se c'è, un bicchiere.",
            "In pizzeria, una margherita o una pizza con verdure, e un'insalata invece delle patatine.",
          ],
        },
      ],
    },
    {
      id: "feste",
      kicker: "Le feste",
      titolo: "Godersele, senza recuperi",
      blocchi: [
        {
          p: "Natale, compleanni, matrimoni: sono giorni da godere. Non servono digiuni il giorno dopo né «diete detox»: il corpo non ne ha bisogno e spesso portano a mangiare di più dopo. Il giorno seguente si torna semplicemente alle abitudini di sempre, con pasti leggeri, verdura, acqua e una passeggiata. Le linee guida italiane lo dicono chiaro: conta l'insieme, non il singolo pasto.",
        },
      ],
    },
    {
      id: "emozioni",
      kicker: "La fame emotiva",
      titolo: "Quando non è lo stomaco a chiedere",
      blocchi: [
        {
          tabella: {
            colonne: ["Fame fisica", "Fame emotiva"],
            righe: [
              ["Arriva piano piano", "Arriva all'improvviso"],
              ["Va bene quasi qualunque cibo", "Vuole un cibo preciso, di solito dolce o salato"],
              ["Si ferma quando si è sazi", "Continua anche da sazi"],
              ["Non lascia sensi di colpa", "Lascia spesso sensi di colpa"],
            ],
          },
        },
        {
          punti: [
            "Prima di aprire la dispensa, chiediti: che cosa sento? Stanchezza, noia, rabbia, tristezza?",
            "Prova un'alternativa di dieci minuti: una passeggiata, una telefonata, una doccia, il respiro lento.",
            "Se mangi comunque, fallo seduto e con calma, senza punirti dopo.",
          ],
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Quando il cibo fa soffrire",
            testo: "Abbuffate frequenti con perdita di controllo, vomito o digiuni per compensare, paura intensa di ingrassare: sono segnali da non tenere per sé. Il medico di famiglia e i servizi pubblici per i disturbi della nutrizione e dell'alimentazione possono aiutare; la mappa del Ministero della Salute indica quelli della tua zona.",
          },
        },
        { vai: { href: "/prenditi-cura-di-te/stress", titolo: "Stress e respiro", testo: "La pagina sullo stress, con l'esercizio di respiro lento che si fa in due minuti." } },
      ],
    },
  ],
  impegno: {
    titolo: "Riconoscere un episodio di fame emotiva",
    testo: "Questa settimana, quando ti viene voglia di mangiare fuori dai pasti, fermati un momento e chiediti che cosa senti. Non serve rinunciare: basta notarlo, e scrivere una parola.",
  },
  prova: [
    "Ho usato almeno un trucco al ristorante, in mensa o in pizzeria",
    "Ho riconosciuto almeno un momento di fame emotiva",
    "Ho provato un'alternativa di dieci minuti prima di mangiare",
  ],
  domande: [
    "Mangio spesso per stress o ho episodi di abbuffata: a chi posso rivolgermi?",
    "Il mio umore o il mio sonno possono influenzare la fame? Vale la pena parlarne?",
  ],
  faq: [
    { d: "Dopo una festa ha senso digiunare un giorno?", r: "Non serve. Il corpo gestisce bene un pasto abbondante, e i digiuni «di compensazione» spesso portano a mangiare di più nei giorni successivi. Si torna semplicemente alle abitudini solite." },
    { d: "La fame emotiva è un disturbo?", r: "Mangiare qualche volta per consolarsi capita a quasi tutti. Diventa un problema quando succede spesso, si perde il controllo o fa stare male: allora vale la pena parlarne con il medico." },
  ],
  correlate: ["fame-e-sazieta", "tenere-nel-tempo", "diete-di-moda"],
  ricerche: ["fame emotiva", "fame nervosa", "mangiare al ristorante", "dopo le feste", "abbuffate"],
  fonti: [F.crea, F.dna, F.ottoConsigli],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const TENERE_NEL_TEMPO: Tappa = {
  slug: "tenere-nel-tempo",
  tipo: "tappa",
  numero: 12,
  porta: "Tenere nel tempo",
  icona: "a-sentiero",
  riga: "Le abitudini restano se sono piccole, legate a qualcosa che fai già, e se una ricaduta non diventa un abbandono.",
  seoTitle: "Abitudini alimentari che durano nel tempo",
  metaDescription: "Come far durare le nuove abitudini alimentari: piccoli passi legati a gesti quotidiani, ricadute senza abbandono, quando chiedere aiuto.",
  titolo: "Un'abitudine",
  em: "alla volta, per sempre.",
  inBreve: [
    "Le abitudini restano quando sono piccole e legate a qualcosa che si fa già ogni giorno.",
    "Una giornata storta fa parte del percorso: conta tornare alla strada, non non uscirne mai.",
    "Ogni tre mesi vale la pena riguardare il diario della tappa 1 e scegliere il prossimo passo.",
  ],
  sezioni: [
    {
      id: "come-restano",
      kicker: "Come restano",
      titolo: "Piccole, legate, visibili",
      blocchi: [
        {
          punti: [
            "Piccole: «una verdura a cena» funziona meglio di «mangerò sano».",
            "Legate a un gesto che fai già: «dopo il caffè del mattino riempio la borraccia».",
            "Visibili: la frutta sul tavolo, la borraccia sulla scrivania, i biscotti nell'armadio in alto.",
            "Una alla volta: quando una abitudine è diventata automatica, si aggiunge la successiva.",
          ],
        },
      ],
    },
    {
      id: "ricadute",
      kicker: "Le ricadute",
      titolo: "Una giornata storta non è un fallimento",
      blocchi: [
        {
          p: "Nessuno mangia bene tutti i giorni. Il pensiero «ormai ho sgarrato, tanto vale» è quello che trasforma una cena abbondante in una settimana persa. Un modo più utile di vederla: la regola delle quattro volte su cinque. Se la maggior parte dei pasti va nella direzione giusta, il resto conta poco. Dopo una giornata storta non servono punizioni: si torna al pasto successivo come se niente fosse.",
        },
      ],
    },
    {
      id: "riepilogo",
      kicker: "Il percorso in breve",
      titolo: "Le dodici tappe in una tabella",
      blocchi: [
        {
          tabella: {
            colonne: ["Tappe", "Il cuore"],
            righe: [
              ["1–3", "Guardare come mangi, comporre il piatto, ascoltare la fame"],
              ["4–5", "Leggere l'etichetta, ridurre zucchero e sale"],
              ["6–9", "Grassi, proteine, fibre, bevande: le scelte di ogni giorno"],
              ["10–12", "Spesa, vita fuori casa, abitudini che durano"],
            ],
          },
          nota: "Puoi ricominciare il percorso quando vuoi: le tappe che hai spuntato restano salvate su questo telefono.",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Quando chiedere aiuto a un professionista",
            testo: "Con il diabete o malattie dei reni, del fegato o dell'intestino, in gravidanza, se vuoi perdere molto peso o se il cibo è fonte di sofferenza, un percorso con il medico e con un dietista o un nutrizionista abilitato è la strada più sicura.",
          },
        },
        { vai: { href: "/lettura-referti", titolo: "Capisci i tuoi esami", testo: "Se hai esami del sangue recenti, la guida personale del report li mette in fila per parlarne con il medico." } },
      ],
    },
  ],
  impegno: {
    titolo: "Scegli la tua abitudine di domani",
    testo: "Riguarda le tappe e scegli l'abitudine che ti è riuscita meglio: è la tua base. Poi scegline una nuova, piccola, legata a un gesto che fai già. Rimetti il diario fra tre mesi.",
  },
  prova: [
    "Ho scelto l'abitudine che voglio tenere",
    "L'ho legata a un gesto che faccio già ogni giorno",
    "Ho segnato sul calendario un nuovo diario di tre giorni tra tre mesi",
  ],
  domande: [
    "Con i miei esami di oggi, quali controlli ha senso ripetere tra qualche mese per vedere i cambiamenti?",
    "Mi può essere utile un percorso con un dietista?",
  ],
  faq: [
    { d: "Quanto ci vuole perché un'abitudine diventi automatica?", r: "Dipende molto dalla persona e dall'abitudine: in uno studio molto citato servivano in media circa due mesi, con grandi differenze. Per questo il percorso va avanti una settimana alla volta, senza fretta." },
    { d: "E se non ho fatto tutte le tappe?", r: "Va bene così. Il percorso non è un esame: anche una sola abitudine nuova che resta nel tempo vale più di dodici settimane perfette e poi abbandonate." },
  ],
  correlate: ["da-dove-parti", "fuori-casa-feste-ed-emozioni", "dieta-mediterranea"],
  ricerche: ["abitudini alimentari", "mantenere la dieta", "ricadute dieta", "cambiare abitudini", "educazione alimentare"],
  fonti: [F.crea, F.oms, F.dna],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const TAPPE: Tappa[] = [DA_DOVE_PARTI, IL_PIATTO, FAME_E_SAZIETA, LEGGERE_L_ETICHETTA, ZUCCHERI_SALE, GRASSI, PROTEINE, FIBRE, BERE, SPESA_E_CUCINA, FUORI_CASA, TENERE_NEL_TEMPO];
