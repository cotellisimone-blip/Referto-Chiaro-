import type { MovimentoPagina } from "./schema";
import { NHS_ADULTI, NHS_ANZIANI, NHS_CAMMINARE, NHS_FORZA, NHS_OSTACOLI, NHS_SEDUTI, SALUTE_LINEE, WHO_LINEE_GUIDA, WHO_SCHEDA, CDC_STEADI, ISS_LINEE_2021 } from "./fonti";

/**
 * Le porte «per situazione» della sezione movimento (12/12/2026). Si entra da come si vive, non da una malattia: chi
 * parte da zero, chi ha poco tempo, chi lavora seduto, chi ha più di 65 anni, chi riprende dopo una pausa, chi non esce
 * di casa. Tutte rimandano al percorso di otto settimane e all'autovalutazione «Da dove parti».
 */

const AGG = "2026-12-12";
const BOZZA = { stato: "bozza" } as const;

export const PARTO_DA_ZERO: MovimentoPagina = {
  slug: "parto-da-zero",
  tipo: "problema",
  porta: "Non mi muovo quasi mai",
  icona: "mo-zero",
  riga: "Da dove cominciare quando il movimento è poco o niente: i primi dieci minuti, il ritmo giusto, che cosa aspettarsi.",
  seoTitle: "Cominciare a muoversi partendo da zero",
  metaDescription: "Come cominciare a muoversi se oggi non fai attività fisica: i primi dieci minuti, come aumentare piano, che cosa sentire e quando parlarne prima con il medico.",
  titolo: "Partire da zero",
  em: "è il passo che vale di più.",
  inBreve: [
    "Chi parte da poco movimento guadagna di più dal primo passo: le linee guida dell'OMS dicono che fare qualcosa è meglio di niente.",
    "Si comincia con dieci minuti di cammino al giorno, a passo comodo, e si aggiunge un poco ogni settimana: il corpo si abitua in fretta.",
    "Prima di cominciare, due minuti di autovalutazione ti dicono da quale livello del percorso partire e se è meglio sentire prima il medico.",
  ],
  sezioni: [
    {
      id: "perche-conviene",
      kicker: "Perché proprio tu",
      titolo: "Il primo passo è quello che rende di più",
      blocchi: [
        {
          p: "Gli studi che hanno seguito migliaia di persone per anni mostrano una curva sempre uguale: il guadagno più grande lo ha chi passa da quasi niente a un po' di movimento. Andare da zero a venti minuti di cammino al giorno conta, per il cuore e per l'umore, più che passare da un'ora a un'ora e mezza. Per questo l'Organizzazione mondiale della sanità, nelle linee guida del 2020, ha tolto il vecchio limite dei «dieci minuti di fila» e scrive che ogni movimento conta. Non serve una tuta, non serve una palestra e non serve sudare: serve cominciare da una cosa che si riesce a ripetere domani.",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Che cosa conta come movimento",
            testo: "Camminare, salire le scale, portare la spesa, giocare con i nipoti, fare giardinaggio, pulire casa con energia, ballare in cucina. Tutto quello che ti fa respirare un po' più in fretta va nel conto dei minuti della settimana.",
          },
        },
      ],
    },
    {
      id: "prime-due-settimane",
      kicker: "Le prime due settimane",
      titolo: "Dieci minuti, ogni giorno, alla stessa ora",
      blocchi: [
        {
          p: "Scegli un momento che c'è sempre: dopo pranzo, quando porti fuori il cane, appena torni dal lavoro. Esci e cammina dieci minuti a passo comodo, cinque all'andata e cinque al ritorno. Non guardare la velocità e non contare i passi: conta solo esserci. Dopo una settimana, se tutto va bene, porta il tempo a quindici minuti, e prova ad allungare un poco il passo negli ultimi cinque. Alla fine della seconda settimana avrai fatto più di due ore di movimento senza accorgertene.",
        },
        {
          punti: [
            "Metti le scarpe vicino alla porta la sera prima: togliere un ostacolo aiuta più della forza di volontà.",
            "Se piove, cammina in casa o in un centro commerciale, oppure sali e scendi le scale di casa per cinque minuti.",
            "Segna ogni uscita nel contatore della pagina Movimento: vedere la barra che cresce dà la spinta per domani.",
            "Se un giorno salti, riprendi il giorno dopo da dove eri: non si ricomincia da capo.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "cosa-sentire",
      kicker: "Il segnale giusto",
      titolo: "Quanto deve costare la fatica",
      blocchi: [
        {
          p: "All'inizio il passo giusto è quello in cui riesci a parlare in frasi intere ma non a cantare: è il «test del parlare», usato dai servizi sanitari di molti paesi. Un po' di fiato più corto, un po' di caldo e le gambe che si fanno sentire il giorno dopo vanno bene: sono il corpo che si adatta. Un dolore al petto, un fiato che non torna dopo qualche minuto di riposo, un capogiro o un battito molto irregolare invece no: ti fermi e ne parli con il medico, e se il dolore al petto non passa chiami il 112.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/quanto-e-intenso", titolo: "Il test del parlare, interattivo", testo: "Che cosa vuol dire moderato e intenso, con la scala della fatica da 0 a 10." } },
      ],
    },
    {
      id: "dopo",
      kicker: "Dopo il primo mese",
      titolo: "Dal cammino alla settimana completa",
      blocchi: [
        {
          p: "Quando i quindici o venti minuti al giorno sono diventati un'abitudine, il percorso di otto settimane aggiunge un passo alla volta: un giorno a passo più svelto, poi due giorni con esercizi per i muscoli fatti con il peso del corpo, poi un po' di equilibrio. L'obiettivo indicato dall'OMS per gli adulti è di 150 minuti di attività moderata a settimana, più due giorni di forza. Non è un traguardo da raggiungere in un mese: per chi parte da zero ci vogliono spesso due o tre mesi, ed è proprio questo il ritmo che fa durare l'abitudine.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/percorso-otto-settimane", titolo: "Il percorso di otto settimane", testo: "Tre livelli, una cosa nuova a settimana, le spunte che restano sul tuo telefono." } },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Dolore o peso al petto durante lo sforzo che non passa con qualche minuto di riposo: fermati e chiama il 112."],
    presto: [
      "Convivi con una malattia del cuore, dei polmoni o dei reni, o con il diabete in cura, e non hai mai parlato con il medico del movimento.",
      "Ti manca il fiato in modo sproporzionato per sforzi piccoli, come una rampa di scale.",
      "Ti sono capitati svenimenti o capogiri forti durante uno sforzo.",
    ],
  },
  autovalutazione: "autovalutazione-da-dove-parti",
  domande: [
    "Con i farmaci che prendo, ci sono attenzioni da avere quando cammino o faccio esercizi?",
    "Da quanti minuti al giorno posso partire nel mio caso?",
    "Ci sono sintomi per cui fermarmi e chiamarla?",
    "Esiste nella mia zona un gruppo di cammino o un corso di attività fisica adattata?",
  ],
  faq: [
    { d: "Ho più di 60 anni e non ho mai fatto sport: è tardi?", r: "No. Le linee guida valgono a ogni età e i benefici si vedono anche cominciando a 70 o 80 anni. Si parte più piano, con più attenzione all'equilibrio, e se ci sono malattie croniche se ne parla prima con il medico." },
    { d: "Mi fanno male le gambe il giorno dopo: devo fermarmi?", r: "Un indolenzimento dei muscoli che passa in uno o due giorni fa parte dell'adattamento: riposa un giorno o cammina più piano. Un dolore a un'articolazione che peggiora, o che ti fa zoppicare, è un motivo per sentire il medico." },
    { d: "Meglio la mattina o la sera?", r: "L'ora migliore è quella che riesci a tenere. Per molte persone è legarla a un gesto che c'è già: dopo pranzo, dopo il lavoro, con il cane. Se cammini la sera, finisci un'ora prima di andare a letto." },
  ],
  correlate: ["percorso-otto-settimane", "quanto-e-intenso", "prima-di-cominciare"],
  ricerche: ["iniziare a fare attività fisica", "cominciare a camminare", "attività fisica per principianti", "sedentario come iniziare", "muoversi partendo da zero"],
  fonti: [WHO_LINEE_GUIDA, SALUTE_LINEE, NHS_ADULTI, NHS_CAMMINARE, NHS_OSTACOLI],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const HO_POCO_TEMPO: MovimentoPagina = {
  slug: "ho-poco-tempo",
  tipo: "problema",
  porta: "Non ho mai tempo",
  icona: "mo-tempo",
  riga: "Come arrivare ai minuti della settimana a pezzi da cinque o dieci: le scale, i tragitti, le pause, il fine settimana.",
  seoTitle: "Fare movimento quando non hai tempo",
  metaDescription: "Fare attività fisica con poco tempo: i minuti a pezzi che contano, le scale, i tragitti a piedi, l'intensità che vale doppio e come usare il fine settimana.",
  titolo: "Poco tempo,",
  em: "a pezzi da dieci minuti.",
  inBreve: [
    "Le linee guida dell'OMS del 2020 dicono che anche pochi minuti alla volta contano: tre camminate da dieci minuti valgono una da trenta.",
    "Un minuto di attività intensa vale circa due di attività moderata: chi ha poco tempo può puntare su meno minuti, ma più svelti.",
    "Le scale, i tragitti e le pause al lavoro sono minuti già nella giornata: basta trasformarli in movimento e contarli.",
  ],
  sezioni: [
    {
      id: "a-pezzi",
      kicker: "La buona notizia",
      titolo: "I minuti si sommano",
      blocchi: [
        {
          p: "Per anni si è detto che il movimento contava solo a blocchi di almeno dieci minuti. Le linee guida dell'Organizzazione mondiale della sanità del 2020 hanno cambiato la regola: ogni minuto di attività moderata o intensa entra nel conto della settimana. Per chi lavora, ha figli piccoli o si occupa di un genitore è la differenza tra «non ce la faccio» e «ce la faccio a pezzi». Centocinquanta minuti a settimana sono poco più di venti minuti al giorno, che possono diventare cinque la mattina, dieci a pranzo e cinque la sera.",
        },
        {
          tabella: {
            colonne: ["Momento", "Idea", "Minuti"],
            righe: [
              ["Andando al lavoro", "Scendi una fermata prima, o parcheggia più lontano", "5–10"],
              ["In ufficio", "Le scale al posto dell'ascensore, due volte", "3–5"],
              ["A pranzo", "Una camminata a passo svelto prima di mangiare", "10"],
              ["Con i figli", "Al parco cammini o giochi invece di sederti", "10–20"],
              ["La sera", "Una passeggiata dopo cena, anche in casa", "10"],
            ],
          },
          nota: "Sono esempi: conta trovare due o tre momenti che ci sono già nella tua giornata e trasformarli in movimento.",
        },
      ],
    },
    {
      id: "intensita",
      kicker: "Meno minuti, più svelti",
      titolo: "L'intensità vale doppio",
      blocchi: [
        {
          p: "Le linee guida indicano da 150 a 300 minuti di attività moderata, oppure da 75 a 150 di attività intensa, o un mix delle due. Intensa vuol dire che riesci a dire solo poche parole senza fermarti a prendere fiato: una corsa leggera, la bici in salita, salire le scale a passo svelto. Per chi ha poco tempo, due o tre sedute da quindici o venti minuti in cui alterni un minuto più svelto e un minuto più calmo possono bastare a raggiungere la settimana. Se parti da poco movimento, o con una malattia del cuore, comincia però dalla parte moderata e parla con il medico prima di aumentare l'intensità.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/quanto-e-intenso", titolo: "Moderato o intenso?", testo: "Il test del parlare e la scala della fatica, per capire a che passo sei." } },
      ],
    },
    {
      id: "forza-in-casa",
      kicker: "I muscoli",
      titolo: "La forza in otto minuti, in cucina",
      blocchi: [
        {
          p: "Due volte a settimana servono anche gli esercizi per i muscoli. Non servono pesi: alzarsi e sedersi dalla sedia dieci volte, spingere contro il muro, salire sulle punte mentre aspetti il caffè. Sei esercizi da un minuto ciascuno, con un minuto di pausa a metà, fanno una seduta completa in meno di dieci minuti. Nella pagina degli esercizi di forza li trovi disegnati, con come farli e come renderli più facili o più difficili.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/esercizi-di-forza-a-casa", titolo: "Sei esercizi di forza a casa", testo: "Sedia, muro, punte, ponte, elastico: disegnati, con la versione più facile." } },
      ],
    },
    {
      id: "fine-settimana",
      kicker: "Il fine settimana",
      titolo: "Se in settimana proprio non riesci",
      blocchi: [
        {
          p: "Alcuni studi su grandi popolazioni hanno visto che chi concentra il movimento in uno o due giorni, i cosiddetti «guerrieri del fine settimana», ottiene benefici simili a chi lo distribuisce, a parità di minuti totali. È una buona notizia per chi in settimana ha giornate impossibili. Due attenzioni però: chi parte da poco movimento non salta subito a due ore di bici la domenica, perché il rischio di farsi male è più alto; e qualche minuto in settimana, anche solo le scale, aiuta il corpo a non perdere l'abitudine.",
        },
        {
          punti: [
            "Una lunga camminata la domenica, in compagnia, conta più di una palestra mai frequentata.",
            "Le attività di casa e giardino fatte con energia entrano nel conto dei minuti.",
            "Il contatore della pagina Movimento somma i minuti di tutta la settimana e riparte il lunedì.",
          ],
          stile: "segni",
        },
      ],
    },
  ],
  domande: [
    "Con la mia salute posso fare anche attività intensa, o meglio restare sul moderato?",
    "Ci sono esercizi per i muscoli che è meglio evitare nel mio caso?",
    "Concentrare il movimento nel fine settimana va bene per me?",
  ],
  faq: [
    { d: "Dieci minuti servono davvero a qualcosa?", r: "Sì. Le linee guida dell'OMS dicono che ogni minuto conta e che anche brevi momenti di movimento, sommati nella settimana, portano benefici. Dieci minuti oggi sono meglio di un'ora rimandata." },
    { d: "Le faccende di casa contano?", r: "Contano quando ti fanno respirare più in fretta: lavare i pavimenti con energia, portare pesi, vangare l'orto. Spolverare o cucinare in piedi aiutano a stare meno seduti, ma non entrano tra i minuti moderati." },
    { d: "Posso fare tutto in un giorno solo?", r: "Alcuni studi dicono che i benefici sono simili a parità di minuti. Se parti da poco, però, aumenta piano: due ore di colpo, senza abitudine, espongono a dolori e piccoli infortuni." },
  ],
  correlate: ["quanto-e-intenso", "esercizi-di-forza-a-casa", "lavoro-seduto"],
  ricerche: ["attività fisica poco tempo", "allenamento 10 minuti", "muoversi al lavoro", "150 minuti a settimana", "movimento a pezzi"],
  fonti: [WHO_LINEE_GUIDA, WHO_SCHEDA, NHS_ADULTI, NHS_OSTACOLI],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const LAVORO_SEDUTO: MovimentoPagina = {
  slug: "lavoro-seduto",
  tipo: "problema",
  porta: "Passo la giornata seduto",
  icona: "mo-sedia",
  riga: "Otto, dieci ore sulla sedia: perché pesano anche se vai in palestra, e come spezzarle senza alzarti dal lavoro.",
  seoTitle: "Stare troppo seduti: come spezzare le ore",
  metaDescription: "Lavori seduto tutto il giorno? Perché le ore sulla sedia pesano anche per chi fa sport, quanto stai seduto davvero e come spezzare la giornata ogni mezz'ora.",
  titolo: "Tante ore seduto:",
  em: "il segreto è alzarsi spesso.",
  inBreve: [
    "Stare seduti molte ore pesa sulla salute anche in chi fa movimento: le linee guida chiedono di ridurre il tempo seduti, oltre a muoversi.",
    "Il gesto più utile è spezzare: alzarsi ogni 30–60 minuti per uno o due minuti, camminare durante le telefonate, le scale.",
    "Lo strumento «Quanto stai seduto» somma le ore della tua giornata e ti propone dove togliere un po' di sedia.",
  ],
  sezioni: [
    {
      id: "perche-pesa",
      kicker: "Perché pesa",
      titolo: "La sedia non si compensa del tutto",
      blocchi: [
        {
          p: "Quando stiamo seduti a lungo i grandi muscoli delle gambe restano fermi, e il corpo usa meno lo zucchero e i grassi del sangue. Gli studi che hanno misurato le ore seduti di migliaia di persone trovano più malattie del cuore, più diabete di tipo 2 e una vita più breve in chi sta seduto di più, anche tra chi fa attività fisica. L'effetto si riduce molto in chi si muove tanto, ma per la maggior parte di noi la regola è doppia: muoversi di più e stare seduti di meno. Per questo l'OMS, nelle linee guida del 2020, ha messo per la prima volta anche un'indicazione sul tempo seduti: ridurlo, e sostituirlo con movimento di qualsiasi intensità.",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Non c'è un numero di ore «giusto»",
            testo: "Le linee guida non fissano un limite di ore seduti: dicono di ridurle e di interromperle. Lo strumento qui sotto ti mostra le tue ore per aiutarti a decidere dove intervenire, non per darti un voto.",
          },
        },
      ],
    },
    {
      id: "spezzare",
      kicker: "Al lavoro",
      titolo: "Spezzare la giornata, senza farsi notare",
      blocchi: [
        {
          punti: [
            "Ogni 30–60 minuti alzati per uno o due minuti: a prendere l'acqua, a stampare, a guardare fuori dalla finestra.",
            "Le telefonate in piedi, o camminando nel corridoio.",
            "Le riunioni brevi con un collega si possono fare camminando.",
            "Bevi spesso: la borraccia da riempire è un promemoria naturale per alzarti.",
            "Le scale al posto dell'ascensore, almeno per un piano o due.",
            "Il bagno o la macchinetta più lontani, invece dei più vicini.",
            "Se puoi, una scrivania che si alza: alterna seduto e in piedi, senza stare in piedi fermo per ore.",
          ],
          stile: "segni",
        },
        {
          p: "Se ti dimentichi, metti un promemoria ripetuto sul telefono o sul computer: dalla pagina Movimento puoi aggiungere al calendario un avviso per la pausa, a orari che scegli tu. Ogni pausa è anche un'occasione per sciogliere collo e spalle, che dopo ore di schermo si irrigidiscono: la pausa di cinque minuti della pagina dello stress è pensata proprio per la scrivania.",
        },
      ],
    },
    {
      id: "a-casa",
      kicker: "Dopo il lavoro",
      titolo: "La sera, la seconda sedia",
      blocchi: [
        {
          p: "Spesso alle ore in ufficio si aggiungono quelle in auto e quelle sul divano. La sera è il momento più facile per recuperare: una camminata dopo cena di quindici minuti aiuta anche la glicemia dopo il pasto, e alzarsi durante la pubblicità o tra un episodio e l'altro spezza il blocco più lungo della giornata. Nel fine settimana, scegliere un'attività che si fa in piedi o camminando, una visita, un mercato, l'orto, toglie ore di sedia senza che sembri un allenamento.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento#seduto", titolo: "Quanto stai seduto?", testo: "Somma le ore del lavoro, dei tragitti e della sera, e scopri dove toglierne una." } },
      ],
    },
    {
      id: "schiena-collo",
      kicker: "Schiena e collo",
      titolo: "Quando la sedia fa male",
      blocchi: [
        {
          p: "Il mal di schiena e la rigidità del collo sono frequenti in chi lavora al computer. Non dipendono da una postura «sbagliata» da correggere per sempre, ma soprattutto dallo stare fermi a lungo nella stessa posizione: la postura migliore è la prossima. Cambiare spesso posizione, muoversi e rinforzare i muscoli della schiena e delle gambe aiuta più di una sedia costosa. Se il dolore scende lungo una gamba, si accompagna a formicolii o debolezza, o non passa in qualche settimana, parlane con il medico.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/con-il-mal-di-schiena", titolo: "Muoversi con il mal di schiena", testo: "Perché il riposo a letto non aiuta, e quali movimenti sì." } },
      ],
    },
  ],
  domande: [
    "Con il mio lavoro seduto, che cosa mi consiglia di cambiare per primo?",
    "Il dolore al collo o alla schiena che sento a fine giornata merita un controllo?",
    "Ci sono esercizi da fare alla scrivania adatti a me?",
  ],
  faq: [
    { d: "Se vado in palestra tre volte a settimana, le ore seduto contano ancora?", r: "Contano meno, ma contano. Gli studi vedono che molto movimento attenua l'effetto delle ore seduti; per la maggior parte delle persone, però, conviene fare entrambe le cose: allenarsi e alzarsi spesso durante il giorno." },
    { d: "Stare in piedi tutto il giorno è meglio?", r: "Non del tutto: stare fermi in piedi per ore affatica gambe e schiena. L'ideale è alternare e, soprattutto, muoversi: alzarsi, camminare, cambiare posizione." },
    { d: "Quanto spesso alzarsi?", r: "Non c'è un numero ufficiale. Molti servizi sanitari suggeriscono di interrompere il tempo seduti ogni 30–60 minuti, anche solo per uno o due minuti." },
  ],
  correlate: ["ho-poco-tempo", "con-il-mal-di-schiena", "perche-funziona"],
  ricerche: ["stare seduti troppo", "lavoro sedentario", "sedentarietà rischi", "esercizi alla scrivania", "quante ore seduti", "alzarsi ogni ora"],
  fonti: [WHO_LINEE_GUIDA, NHS_SEDUTI, WHO_SCHEDA, NHS_ADULTI],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const HO_PIU_DI_65_ANNI: MovimentoPagina = {
  slug: "ho-piu-di-65-anni",
  tipo: "problema",
  porta: "Ho più di 65 anni",
  icona: "mo-65",
  riga: "Le stesse indicazioni degli adulti, con in più equilibrio e forza tre volte a settimana: per restare autonomi.",
  seoTitle: "Attività fisica dopo i 65 anni",
  metaDescription: "Attività fisica dopo i 65 anni: quanto muoversi, perché equilibrio e forza contano di più, come prevenire le cadute e quando parlarne con il medico.",
  titolo: "Dopo i 65 anni,",
  em: "muoversi per restare autonomi.",
  inBreve: [
    "Per l'OMS valgono gli stessi 150–300 minuti di attività moderata a settimana degli adulti, adattati a quello che il corpo permette.",
    "In più contano esercizi di equilibrio e di forza almeno tre volte a settimana: sono quelli che proteggono dalle cadute.",
    "Con malattie croniche o farmaci che danno capogiri, il primo passo è parlarne con il medico; poi si parte piano e si cresce.",
  ],
  sezioni: [
    {
      id: "che-cosa-cambia",
      kicker: "Che cosa cambia",
      titolo: "Gli stessi minuti, con più attenzione all'equilibrio",
      blocchi: [
        {
          p: "Le linee guida dell'Organizzazione mondiale della sanità del 2020 indicano anche per chi ha più di 65 anni da 150 a 300 minuti a settimana di attività moderata, come camminare a passo svelto, e due giorni di esercizi per i muscoli. Aggiungono una cosa: almeno tre giorni a settimana di attività «multicomponente», che mettono insieme equilibrio, forza e coordinazione. Con gli anni i muscoli delle gambe perdono forza più in fretta di quelli delle braccia, e i riflessi che ci tengono in piedi quando inciampiamo rallentano. Allenarli è il modo più efficace che conosciamo per prevenire le cadute, che dopo una certa età sono la prima causa di perdita di autonomia.",
        },
        {
          tabella: {
            colonne: ["Che cosa", "Quanto", "Esempi"],
            righe: [
              ["Movimento moderato", "150–300 minuti a settimana", "Camminare, bici in piano, ballo, nuoto tranquillo"],
              ["Forza", "2 o più giorni", "Alzarsi dalla sedia, punte, elastico, borse della spesa"],
              ["Equilibrio", "3 o più giorni", "Su un piede appoggiati, tallone-punta, tai chi"],
              ["Stare meno seduti", "Ogni giorno", "Alzarsi spesso, camminare in casa"],
            ],
          },
          nota: "Indicazioni generali dell'OMS 2020 per chi ha più di 65 anni. Con una malattia cronica si parte da quello che il medico ritiene adatto.",
        },
      ],
    },
    {
      id: "equilibrio",
      kicker: "Equilibrio",
      titolo: "Tre esercizi da fare vicino al lavello",
      blocchi: [
        {
          p: "Gli esercizi di equilibrio si fanno vicino a un appoggio sicuro, come il lavello della cucina o lo schienale di una sedia pesante, con qualcuno in casa le prime volte. Stare su un piede per qualche secondo, camminare mettendo il tallone davanti alla punta come su una linea, alzarsi dalla sedia senza usare le mani: sono gesti semplici che, ripetuti tre volte a settimana, migliorano la stabilità. Nella pagina sull'equilibrio li trovi disegnati, con la versione più facile; l'autovalutazione sull'equilibrio ti aiuta a capire se parlarne con il medico.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/equilibrio-e-cadute", titolo: "Equilibrio e cadute", testo: "Le prove semplici, gli esercizi disegnati, la casa più sicura." } },
        { vai: { href: "/prenditi-cura-di-te/movimento/autovalutazione-equilibrio", titolo: "Autovalutazione dell'equilibrio", testo: "Dieci domande scritte da noi, ispirate a quelle dei CDC americani." } },
      ],
    },
    {
      id: "insieme",
      kicker: "In compagnia",
      titolo: "Gruppi di cammino e attività fisica adattata",
      blocchi: [
        {
          p: "Muoversi con altre persone aiuta a non smettere. Molte ASL e ATS organizzano gruppi di cammino gratuiti, guidati da un volontario formato, una o due volte a settimana. Per chi ha disturbi cronici, come mal di schiena, artrosi o esiti di un ictus, esistono corsi di attività fisica adattata (AFA) in palestre convenzionate, a costo contenuto, con istruttori preparati. Chiedi al tuo medico o al distretto della tua ASL che cosa c'è nella tua zona: nella pagina «Vicino a te» trovi come cercarli nella tua Regione.",
        },
        { vai: { href: "/vicino-a-te#muoversi", titolo: "Dove muoversi vicino a te", testo: "Gruppi di cammino e AFA: come trovarli nella tua Regione." } },
      ],
    },
    {
      id: "attenzioni",
      kicker: "Attenzioni",
      titolo: "Farmaci, caldo, scarpe",
      blocchi: [
        {
          punti: [
            "Alcuni farmaci per la pressione, il cuore o il sonno possono dare capogiri: alzati piano e chiedi al medico se cambiare l'orario dell'attività.",
            "Con il caldo esci la mattina presto o la sera, bevi prima di avere sete e porta un cappello.",
            "Scarpe chiuse, con la suola che non scivola e il tallone fermo: le ciabatte sono tra le prime cause di cadute in casa.",
            "Se usi un bastone o un deambulatore, usalo anche durante la camminata: è un aiuto, non una sconfitta.",
            "Porta con te il telefono, e se esci solo di' a qualcuno il giro che fai.",
          ],
          stile: "segni",
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Dolore al petto, fiato che manca all'improvviso, debolezza o formicolio a un lato del corpo, parola confusa: chiama il 112."],
    presto: [
      "Sei caduto nell'ultimo anno, anche senza farti male.",
      "Ti senti instabile quando cammini o ti alzi, o hai paura di cadere.",
      "Hai capogiri quando ti alzi in piedi.",
    ],
  },
  autovalutazione: "autovalutazione-equilibrio",
  domande: [
    "Sono caduto o ho rischiato di cadere: è il caso di controllare equilibrio, vista o farmaci?",
    "Qualcuno dei miei farmaci può darmi capogiri durante il movimento?",
    "C'è un corso di attività fisica adattata o un gruppo di cammino vicino a me?",
    "Mi serve un controllo della densità delle ossa?",
  ],
  faq: [
    { d: "Camminare basta, alla mia età?", r: "Camminare è la base, ma da solo non allena abbastanza forza ed equilibrio. Per questo le linee guida chiedono di aggiungere esercizi per i muscoli e per l'equilibrio almeno tre volte a settimana." },
    { d: "Ho paura di cadere facendo gli esercizi.", r: "È una paura comprensibile. Si fanno sempre vicino a un appoggio sicuro, le prime volte con qualcuno in casa, partendo dalla versione più facile. Se la paura ti fa uscire di meno, parlane con il medico: esistono corsi guidati." },
    { d: "Il tai chi serve davvero?", r: "Il tai chi è tra le attività studiate per la prevenzione delle cadute nelle persone anziane, con risultati favorevoli. Va bene anche il ballo, la ginnastica dolce di gruppo o un corso AFA: conta che alleni l'equilibrio." },
  ],
  correlate: ["equilibrio-e-cadute", "esercizi-di-forza-a-casa", "con-l-osteoporosi"],
  ricerche: ["attività fisica anziani", "esercizi over 65", "ginnastica per anziani", "prevenire le cadute", "camminare anziani", "AFA attività fisica adattata"],
  fonti: [WHO_LINEE_GUIDA, NHS_ANZIANI, CDC_STEADI, ISS_LINEE_2021, NHS_FORZA],
  aggiornato: AGG,
  revisione: BOZZA,
  esercizi: ["sedia", "un-piede", "tallone-punta", "punte"],
};

export const RIPRENDO_DOPO_UNA_PAUSA: MovimentoPagina = {
  slug: "riprendo-dopo-una-pausa",
  tipo: "problema",
  porta: "Mi sono fermato e voglio riprendere",
  icona: "mo-ripresa",
  riga: "Dopo un inverno, una malattia, un figlio o un periodo pesante: ripartire senza strafare e senza ricominciare da zero.",
  seoTitle: "Riprendere l'attività fisica dopo una pausa",
  metaDescription: "Come riprendere l'attività fisica dopo una pausa, una malattia o un periodo difficile: da quale livello ripartire, quanto aumentare e i segnali per fermarsi.",
  titolo: "Riprendere dopo una pausa,",
  em: "un gradino sotto a dove eri.",
  inBreve: [
    "Dopo qualche settimana di stop il fiato e la forza calano, ma tornano più in fretta di quanto ci abbiano messo a costruirsi.",
    "La regola più semplice: ripartire da circa metà di quello che facevi, e aumentare di poco ogni settimana.",
    "Dopo una malattia importante, un intervento, una gravidanza o un problema al cuore, il quando e il quanto li decide il medico.",
  ],
  sezioni: [
    {
      id: "perche-succede",
      kicker: "Perché succede",
      titolo: "Le pause fanno parte della vita",
      blocchi: [
        {
          p: "Quasi tutti, prima o poi, smettono di muoversi per un periodo: un inverno lungo, un'influenza, un cambio di lavoro, un figlio, un lutto, un periodo di stress. Non è un fallimento e non cancella quello che si era costruito. Dopo due o tre settimane di fermo il fiato si accorcia un po' e i muscoli perdono un poco di forza; dopo qualche mese la perdita è più grande. Ma la memoria del corpo esiste: chi riprende torna di solito al livello di prima in meno tempo di quanto ci avesse messo la prima volta, se riparte con calma.",
        },
      ],
    },
    {
      id: "da-dove",
      kicker: "Da dove ripartire",
      titolo: "Metà di prima, poi un poco alla volta",
      blocchi: [
        {
          p: "Il rischio più frequente di chi riprende è strafare: rifare subito la corsa o il giro in bici di prima, con il risultato di un dolore che costringe a fermarsi di nuovo. Una regola pratica usata da molti allenatori è ripartire da circa metà dei minuti e dell'intensità di prima, e aumentare di non più di un decimo o un quinto a settimana. L'autovalutazione «Da dove parti» ti propone un livello del percorso di otto settimane: chi riprende spesso parte dal secondo, ma se la pausa è stata lunga o dovuta a una malattia, il primo livello è la scelta più prudente.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/autovalutazione-da-dove-parti", titolo: "Da dove parti?", testo: "Sette domande per scegliere il livello del percorso, con gli avvisi per il medico." } },
      ],
    },
    {
      id: "dopo-una-malattia",
      kicker: "Dopo una malattia",
      titolo: "Quando chiedere prima al medico",
      blocchi: [
        {
          punti: [
            "Dopo un infarto, un intervento al cuore o uno scompenso: la ripresa passa dalla riabilitazione cardiologica, con il cardiologo.",
            "Dopo un intervento chirurgico: il chirurgo indica quando e che cosa si può fare, soprattutto per sforzi e pesi.",
            "Dopo il COVID o un'infezione con febbre alta: riprendi solo quando sei senza febbre da qualche giorno, partendo molto piano.",
            "Dopo una gravidanza: chiedi alla ginecologa o all'ostetrica, in genere alla visita di controllo dopo il parto.",
            "Dopo una frattura o una distorsione: il fisioterapista o il medico indicano gli esercizi e i tempi.",
          ],
          stile: "segni",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/dopo-un-problema-al-cuore", titolo: "Dopo un problema al cuore", testo: "La riabilitazione cardiologica e che cosa chiedere al cardiologo." } },
      ],
    },
    {
      id: "non-smettere",
      kicker: "Per non fermarsi di nuovo",
      titolo: "Un piano per la prossima pausa",
      blocchi: [
        {
          p: "Le pause torneranno, ed è utile decidere prima che cosa fare quando arrivano. Una «versione minima» del proprio movimento, per esempio dieci minuti di cammino e tre esercizi a casa, permette di non scendere a zero nei periodi difficili. Il percorso di otto settimane ha la ripresa già prevista: se salti una settimana, il sito te la ripropone invece di farti andare avanti, così non ti trovi a fare un passo troppo grande. E il diario del movimento ti mostra quante settimane hai tenuto, che è il dato che motiva di più.",
        },
        { vai: { href: "/area-personale/diari/movimento", titolo: "Il diario del movimento", testo: "Minuti, attività, fatica: la settimana in un grafico e il foglio per il medico." } },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Dolore al petto, fiato che manca all'improvviso o svenimento durante lo sforzo: fermati e chiama il 112."],
    presto: [
      "Ti sei fermato per una malattia del cuore, dei polmoni o per un intervento, e non hai ancora avuto indicazioni sul movimento.",
      "Dopo la ripresa hai un fiato corto che non migliora con le settimane.",
    ],
  },
  autovalutazione: "autovalutazione-da-dove-parti",
  domande: [
    "Dopo questa pausa, da quanti minuti e da quale intensità posso ripartire?",
    "Ci sono movimenti o pesi da evitare per un periodo?",
    "Quali sintomi mi devono far fermare e richiamarla?",
  ],
  faq: [
    { d: "Quanto tempo ci vuole per tornare come prima?", r: "Dipende da quanto è durata la pausa e dal motivo. Dopo qualche settimana di stop, spesso ne bastano altrettante per tornare vicino al livello di prima. Dopo una malattia i tempi li indica il medico." },
    { d: "Il dolore muscolare dei primi giorni è un segno che ho esagerato?", r: "Un indolenzimento leggero che passa in uno o due giorni fa parte della ripresa. Se ti blocca o dura di più, nella seduta successiva riduci minuti e intensità." },
  ],
  correlate: ["parto-da-zero", "percorso-otto-settimane", "dopo-un-problema-al-cuore"],
  ricerche: ["riprendere attività fisica", "ricominciare a correre", "tornare in forma dopo una pausa", "ripresa allenamento", "ricominciare a muoversi"],
  fonti: [WHO_LINEE_GUIDA, NHS_ADULTI, NHS_OSTACOLI, SALUTE_LINEE],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const NON_ESCO_DI_CASA: MovimentoPagina = {
  slug: "non-esco-di-casa",
  tipo: "problema",
  porta: "Esco poco di casa",
  icona: "mo-casa",
  riga: "Per chi non può o non vuole uscire: il cammino in casa, le scale, gli esercizi con la sedia, la musica.",
  seoTitle: "Fare movimento in casa, senza attrezzi",
  metaDescription: "Attività fisica in casa senza attrezzi: camminare in casa, le scale, la sedia, il muro, ballare. Per chi esce poco, d'inverno o assiste un familiare.",
  titolo: "Muoversi in casa:",
  em: "sedia, scale, musica.",
  inBreve: [
    "Anche chi esce poco, per il freddo, per un familiare da assistere o per una difficoltà, può arrivare ai minuti della settimana in casa.",
    "La marcia sul posto, le scale di casa e gli esercizi con la sedia allenano fiato, gambe ed equilibrio senza attrezzi.",
    "Lo spazio di un tappeto, una sedia pesante e una canzone di tre minuti bastano per cominciare.",
  ],
  sezioni: [
    {
      id: "chi",
      kicker: "Per chi",
      titolo: "Quando uscire non è facile",
      blocchi: [
        {
          p: "Ci sono periodi in cui uscire è difficile: d'inverno, quando fa buio presto; quando si assiste un genitore o un figlio piccolo; quando si vive in un posto senza marciapiedi; quando l'ansia o un dolore rendono faticosa la strada. Non vuol dire rinunciare al movimento. Le linee guida contano tutti i minuti di attività moderata, dovunque si facciano, e molti esercizi di forza ed equilibrio si fanno meglio in casa, vicino a un appoggio sicuro. L'importante è avere un momento fisso e un posto pronto.",
        },
      ],
    },
    {
      id: "fiato",
      kicker: "Per il fiato",
      titolo: "Camminare senza uscire",
      blocchi: [
        {
          punti: [
            "Marcia sul posto alzando bene le ginocchia, muovendo le braccia: tre canzoni sono dieci minuti.",
            "Un giro della casa a passo svelto, corridoio compreso, ripetuto per dieci minuti.",
            "Le scale di casa o del condominio: sali e scendi tenendoti al corrimano, cinque minuti alla volta.",
            "Ballare in salotto con la musica che ti piace: conta come attività moderata se ti fa respirare più in fretta.",
            "Le faccende fatte con energia: pavimenti, finestre, tappeti da sbattere.",
          ],
          stile: "segni",
        },
        {
          p: "Il passo giusto è quello del test del parlare: riesci a dire una frase intera, ma non a cantarla. Se fai le scale e convivi con una malattia del cuore o dei polmoni, chiedi prima al medico quanto puoi spingere.",
        },
      ],
    },
    {
      id: "forza-equilibrio",
      kicker: "Forza ed equilibrio",
      titolo: "La sedia è la tua palestra",
      blocchi: [
        {
          p: "Una sedia pesante e stabile, appoggiata al muro, serve per quasi tutto. Alzarsi e sedersi lentamente allena le gambe; tenendosi allo schienale si sale sulle punte, si alza una gamba di lato, si sta su un piede per qualche secondo. Contro il muro si fanno i piegamenti per braccia e petto. Un elastico da pochi euro aggiunge gli esercizi per la schiena. Nella pagina degli esercizi di forza trovi tutto disegnato, con le ripetizioni da cui partire e come renderli più facili.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/esercizi-di-forza-a-casa", titolo: "Sei esercizi di forza a casa", testo: "Disegnati, con le ripetizioni da cui partire." } },
      ],
    },
    {
      id: "chi-assiste",
      kicker: "Se assisti qualcuno",
      titolo: "Muoversi insieme, quando si può",
      blocchi: [
        {
          p: "Chi si occupa di un familiare spesso mette per ultimo il proprio corpo. Alcuni esercizi si possono fare insieme: la marcia sul posto con la musica, alzarsi dalla sedia a turno, una breve camminata in casa tenendosi sottobraccio. Se il familiare ha una malattia, chiedi al suo medico o al fisioterapista quali movimenti vanno bene anche per lui. Quando qualcuno può darti il cambio, anche solo per mezz'ora, usala per uscire: la luce del giorno e l'aria aiutano anche l'umore e il sonno.",
        },
        { vai: { href: "/prenditi-cura-di-te/stress/mi-occupo-di-un-familiare", titolo: "Quando ti occupi di un familiare", testo: "Lo stress di chi assiste, e dove trovare un aiuto." } },
      ],
    },
  ],
  domande: [
    "Posso fare le scale di casa come esercizio, con la mia salute?",
    "Quali esercizi con la sedia sono adatti a me?",
    "C'è un servizio che può aiutarmi a uscire di più, o un fisioterapista a domicilio?",
  ],
  faq: [
    { d: "Camminare in casa conta come camminare fuori?", r: "Sì, se il passo ti fa respirare più in fretta. Fuori c'è in più la luce e l'aria, che fanno bene all'umore e al sonno: appena puoi, alterna." },
    { d: "Mi serve un tappetino o dei pesi?", r: "Per cominciare no. Una sedia stabile, un muro libero e, se vuoi, un elastico bastano per un allenamento completo di forza ed equilibrio." },
    { d: "I video di ginnastica online vanno bene?", r: "Possono andare bene se sono adatti al tuo livello. Scegli quelli che propongono una versione più facile di ogni esercizio e fermati se senti dolore." },
  ],
  correlate: ["esercizi-di-forza-a-casa", "equilibrio-e-cadute", "ho-poco-tempo"],
  ricerche: ["esercizi in casa", "attività fisica in casa", "camminare in casa", "ginnastica a casa senza attrezzi", "esercizi con la sedia", "muoversi d'inverno"],
  fonti: [WHO_LINEE_GUIDA, NHS_FORZA, NHS_ANZIANI, NHS_OSTACOLI],
  aggiornato: AGG,
  revisione: BOZZA,
  esercizi: ["marcia", "sedia", "muro", "gamba-laterale"],
};
