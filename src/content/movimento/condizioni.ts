import type { MovimentoPagina } from "./schema";
import {
  BHF_RIABILITAZIONE,
  NHS_DIABETE,
  NHS_GRAVIDANZA,
  NHS_INFARTO,
  NHS_OSSA_65,
  NHS_OSTEOPOROSI,
  NHS_PRESSIONE,
  NHS_SCHIENA,
  NICE_ARTROSI,
  ROS_ESERCIZIO,
  SALUTE_LINEE_PATOLOGIE,
  WHO_LINEE_GUIDA,
} from "./fonti";

/**
 * «Movimento con…» (12/12/2026, punto 7): muoversi con una condizione o in un momento particolare. Ogni pagina spiega
 * perché il movimento aiuta, che cosa le linee guida considerano adatto, le attenzioni e quando fermarsi. Non sono
 * schede di allenamento: il quanto e il come li decide il medico (o il fisioterapista) per ogni persona.
 */

const AGG = "2026-12-12";
const BOZZA = { stato: "bozza" } as const;

export const CON_LA_PRESSIONE_ALTA: MovimentoPagina = {
  slug: "con-la-pressione-alta",
  tipo: "condizione",
  porta: "Con la pressione alta",
  icona: "mo-pressione",
  riga: "Il movimento regolare aiuta la pressione: che cosa scegliere, che cosa evitare all'inizio, come misurarla.",
  seoTitle: "Attività fisica con la pressione alta",
  metaDescription: "Attività fisica e pressione alta: perché il movimento regolare aiuta, quali attività scegliere, le attenzioni con i pesi e quando sentire prima il medico.",
  titolo: "Pressione alta:",
  em: "il movimento è parte della cura.",
  inBreve: [
    "Il movimento aerobico regolare, come camminare a passo svelto, è tra le abitudini che le linee guida indicano per aiutare a tenere bassa la pressione.",
    "Anche gli esercizi di forza leggeri vanno bene, respirando sempre e senza trattenere il fiato durante lo sforzo.",
    "Se la pressione non è ancora sotto controllo, il primo passo è parlarne con il medico prima di aumentare l'intensità.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché aiuta",
      titolo: "Vasi più elastici, cuore che lavora meglio",
      blocchi: [
        {
          p: "Durante lo sforzo la pressione sale, ed è previsto. Ma nelle ore dopo una camminata svelta scende un poco sotto il livello di partenza, e con settimane di movimento regolare i vasi diventano più elastici e il cuore lavora con meno fatica. Per questo il movimento compare in tutte le linee guida sulla pressione alta, insieme a meno sale, peso nella fascia giusta per sé e poco alcol. Non sostituisce i farmaci quando servono, e i farmaci non si cambiano da soli: si decide sempre con il medico, guardando le misure fatte a casa.",
        },
      ],
    },
    {
      id: "che-cosa",
      kicker: "Che cosa scegliere",
      titolo: "Fiato prima di tutto, forza leggera",
      blocchi: [
        {
          tabella: {
            colonne: ["Tipo", "Esempi", "Attenzioni"],
            righe: [
              ["Aerobico moderato", "Camminare svelto, bici in piano, nuoto, ballo", "Il cuore della settimana: quasi ogni giorno"],
              ["Forza", "Sedia, elastico, pesi leggeri, molte ripetizioni", "Respira sempre, non trattenere il fiato"],
              ["Isometrico", "Tenere una posizione, come la sedia al muro", "Utile per alcuni, ma solo se il medico è d'accordo"],
              ["Sforzi massimi", "Sollevare carichi pesanti, sprint", "Da evitare finché la pressione non è controllata"],
            ],
          },
          nota: "Le scelte sono generali. Con la pressione molto alta, o con danni a cuore, reni o occhi, il tipo e l'intensità li indica il medico.",
        },
        {
          p: "Trattenere il fiato mentre si spinge o si solleva un peso, come si fa d'istinto, fa salire molto la pressione per qualche secondo. Per questo negli esercizi di forza si espira durante lo sforzo e si inspira tornando indietro, con pesi che si riescono a sollevare almeno dieci o quindici volte di fila.",
        },
      ],
    },
    {
      id: "misurare",
      kicker: "Misurare",
      titolo: "Il diario della pressione e quello del movimento",
      blocchi: [
        {
          p: "Il modo migliore per vedere l'effetto del movimento è misurare la pressione a casa, sempre nelle stesse condizioni: seduti, dopo cinque minuti di riposo, la mattina prima dei farmaci e la sera, non subito dopo l'attività. Il diario della pressione calcola le medie e prepara il foglio per il medico; il diario del movimento, accanto, mostra le settimane più attive. Messi insieme, aiutano il medico a capire che cosa sta funzionando.",
        },
        { vai: { href: "/area-personale/diari/pressione", titolo: "Il diario della pressione", testo: "Le misure di casa, le medie e il foglio per il medico." } },
        { vai: { href: "/malattie/pressione-alta", titolo: "La pressione alta, spiegata", testo: "Che cosa vuol dire, come si misura, le domande per il medico." } },
      ],
    },
    {
      id: "attenzioni",
      kicker: "Attenzioni",
      titolo: "Farmaci, caldo, capogiri",
      blocchi: [
        {
          punti: [
            "Alcuni farmaci per la pressione rallentano il battito: il test del parlare è una guida migliore delle pulsazioni.",
            "Altri possono dare capogiri quando ci si alza o dopo lo sforzo: finisci sempre con qualche minuto più lento.",
            "Con il caldo la pressione può scendere: bevi e scegli le ore fresche.",
            "Se la pressione misurata a riposo è molto alta, rimanda l'attività e chiedi al medico.",
          ],
          stile: "segni",
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Dolore al petto, mal di testa fortissimo e improvviso, disturbi della vista o della parola, debolezza a un lato del corpo: chiama il 112."],
    presto: ["Le misure a casa restano alte nonostante cura e movimento.", "Hai capogiri frequenti quando ti alzi o dopo l'attività."],
  },
  autovalutazione: "autovalutazione-da-dove-parti",
  domande: [
    "Con la mia pressione posso fare attività intensa o esercizi con i pesi?",
    "I miei farmaci cambiano qualcosa nel modo di fare movimento?",
    "Quando è meglio misurare la pressione rispetto all'attività?",
    "C'è un valore oltre il quale rimandare l'attività quel giorno?",
  ],
  faq: [
    { d: "Il movimento può farmi smettere i farmaci?", r: "Qualche volta, con il tempo, il medico può rivedere la cura se le misure scendono. Ma è una decisione sua, presa guardando le misure: i farmaci non si cambiano da soli." },
    { d: "Posso andare in palestra con la pressione alta?", r: "Spesso sì, se la pressione è controllata e il medico è d'accordo: si preferiscono pesi leggeri con molte ripetizioni, respirando sempre, e attività aerobiche moderate." },
  ],
  correlate: ["quanto-e-intenso", "con-il-diabete", "dopo-un-problema-al-cuore"],
  ricerche: ["attività fisica pressione alta", "sport e ipertensione", "camminare abbassa la pressione", "pesi con la pressione alta", "esercizi per la pressione"],
  fonti: [WHO_LINEE_GUIDA, NHS_PRESSIONE, SALUTE_LINEE_PATOLOGIE],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const CON_IL_DIABETE: MovimentoPagina = {
  slug: "con-il-diabete",
  tipo: "condizione",
  porta: "Con il diabete",
  icona: "mo-glicemia",
  riga: "Il movimento aiuta la glicemia anche nelle ore dopo: che cosa fare, quando misurare, come evitare le ipoglicemie.",
  seoTitle: "Attività fisica con il diabete di tipo 2",
  metaDescription: "Attività fisica e diabete di tipo 2: perché aiuta la glicemia, la camminata dopo i pasti, gli esercizi di forza, le ipoglicemie e la cura dei piedi.",
  titolo: "Diabete di tipo 2:",
  em: "muscoli che usano lo zucchero.",
  inBreve: [
    "Quando i muscoli lavorano usano lo zucchero del sangue, e l'effetto continua per ore: il movimento è parte della cura del diabete di tipo 2.",
    "Una camminata di dieci o quindici minuti dopo i pasti e due o tre giorni di esercizi di forza sono tra le scelte più studiate.",
    "Con insulina o alcune compresse c'è il rischio di ipoglicemia: come prevenirla lo decide il medico con te.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché aiuta",
      titolo: "Lo zucchero entra nei muscoli",
      blocchi: [
        {
          p: "Nel diabete di tipo 2 l'insulina funziona meno bene e lo zucchero resta più a lungo nel sangue. I muscoli in movimento riescono a usare lo zucchero anche con poca insulina, e dopo settimane di attività regolare diventano più sensibili all'insulina anche a riposo. Per questo tutte le linee guida sul diabete mettono il movimento accanto all'alimentazione e ai farmaci. Il beneficio si vede nell'emoglobina glicata, nel peso, nella pressione e nel cuore, che nel diabete è l'organo da proteggere di più.",
        },
      ],
    },
    {
      id: "che-cosa",
      kicker: "Che cosa fare",
      titolo: "La camminata dopo i pasti e la forza",
      blocchi: [
        {
          punti: [
            "Dieci o quindici minuti di cammino dopo pranzo e dopo cena aiutano ad abbassare il picco di glicemia del pasto.",
            "Centocinquanta minuti a settimana di attività moderata, senza stare fermi più di due giorni di fila.",
            "Due o tre giorni di esercizi di forza: sedia, elastico, pesi leggeri. I muscoli più grandi consumano più zucchero.",
            "Interrompere spesso il tempo seduti: alzarsi ogni mezz'ora aiuta anche la glicemia.",
          ],
          stile: "segni",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/esercizi-di-forza-a-casa", titolo: "Sei esercizi di forza a casa", testo: "Disegnati, senza attrezzi, con la versione più facile." } },
      ],
    },
    {
      id: "ipoglicemia",
      kicker: "Ipoglicemia",
      titolo: "Con insulina o sulfoniluree, qualche attenzione in più",
      blocchi: [
        {
          p: "Chi prende insulina o alcune compresse, come le sulfoniluree, può avere un calo della glicemia durante o nelle ore dopo l'attività, anche la notte. Con il medico o il diabetologo si decide se misurare la glicemia prima e dopo, se adattare i farmaci nei giorni di attività e che cosa tenere in tasca. I segnali dell'ipoglicemia sono sudore freddo, tremore, fame improvvisa, confusione e batticuore: ci si ferma e si prende subito lo zucchero indicato dal medico. Chi prende solo metformina o altri farmaci che non danno ipoglicemia di solito ha meno rischi, ma conviene chiedere.",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "In tasca, sempre",
            testo: "Se la tua cura può dare ipoglicemia, porta con te lo zucchero che il medico ti ha indicato e un foglietto o un braccialetto con scritto il diabete e la cura. Avvisa chi cammina con te.",
          },
        },
        { vai: { href: "/area-personale/diari/glicemia", titolo: "Il diario della glicemia", testo: "Le misure, le medie per momento della giornata e il foglio per il medico." } },
      ],
    },
    {
      id: "piedi",
      kicker: "I piedi",
      titolo: "Scarpe giuste e un'occhiata ogni sera",
      blocchi: [
        {
          p: "Il diabete può ridurre la sensibilità dei piedi, e una vescica che non si sente può diventare una ferita difficile. Scarpe comode, già provate, con calze senza cuciture; un controllo dei piedi ogni sera, anche con uno specchio; e se c'è una ferita, un'unghia arrossata o un piede gonfio, si sente il medico prima di camminare ancora. Chi ha già una neuropatia o problemi alla retina chiede al medico quali attività sono adatte: il nuoto e la bici, per esempio, caricano meno i piedi.",
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Confusione, sonnolenza o svenimento con il diabete: se la persona non riesce a mangiare o bere, chiama il 112."],
    presto: ["Hai avuto ipoglicemie durante o dopo l'attività.", "Hai una ferita al piede che non si chiude o un piede gonfio e caldo."],
  },
  autovalutazione: "autovalutazione-da-dove-parti",
  domande: [
    "Con la mia cura rischio l'ipoglicemia quando faccio attività?",
    "Devo misurare la glicemia prima e dopo? Che cosa porto con me?",
    "Ci sono attività da evitare per i miei piedi o i miei occhi?",
    "Posso fare esercizi con i pesi?",
  ],
  faq: [
    { d: "Meglio camminare prima o dopo i pasti?", r: "Molti studi hanno visto un effetto utile della camminata dopo il pasto sul picco di glicemia. Con insulina o farmaci che danno ipoglicemia, l'orario si decide con il medico." },
    { d: "Il movimento può sostituire i farmaci?", r: "In alcune persone, insieme all'alimentazione e al calo di peso, il medico può ridurre o rivedere la cura. È una decisione sua, presa guardando gli esami." },
  ],
  correlate: ["con-la-pressione-alta", "esercizi-di-forza-a-casa", "lavoro-seduto"],
  ricerche: ["attività fisica diabete", "diabete tipo 2 sport", "camminare dopo mangiato glicemia", "esercizi per il diabete", "ipoglicemia sport"],
  fonti: [WHO_LINEE_GUIDA, NHS_DIABETE, SALUTE_LINEE_PATOLOGIE],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const CON_IL_MAL_DI_SCHIENA: MovimentoPagina = {
  slug: "con-il-mal-di-schiena",
  tipo: "condizione",
  porta: "Con il mal di schiena",
  icona: "mo-schiena",
  riga: "Il riposo a letto non aiuta: restare attivi, quali movimenti scegliere e i segnali per cui sentire subito il medico.",
  seoTitle: "Mal di schiena: muoversi invece di riposare",
  metaDescription: "Mal di schiena e movimento: perché restare attivi aiuta più del riposo a letto, gli esercizi che le guide propongono e i segnali per chiamare subito il medico.",
  titolo: "Mal di schiena:",
  em: "restare in movimento, con calma.",
  inBreve: [
    "Nella maggior parte dei casi il mal di schiena non dipende da un danno grave e migliora in qualche settimana: restare attivi aiuta a guarire prima.",
    "Il riposo a letto per giorni non è più consigliato: si continua a camminare e a fare le cose di tutti i giorni, adattandole al dolore.",
    "Pochi segnali, come perdita di forza o di controllo della vescica, richiedono subito il medico o il pronto soccorso.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Che cosa sappiamo",
      titolo: "La schiena è fatta per muoversi",
      blocchi: [
        {
          p: "Il mal di schiena comune, quello che arriva dopo un movimento brusco o senza un motivo chiaro, nella grande maggioranza dei casi non nasce da un danno grave. Le linee guida dei servizi sanitari dicono oggi una cosa diversa da quella che si sentiva un tempo: stare a letto per giorni rallenta la ripresa, mentre restare attivi, anche con un po' di dolore, aiuta. Il dolore non è sempre un segnale di danno: spesso è una schiena sensibile e contratta, che si scioglie muovendosi. Camminare, nuotare, fare stretching dolce e gli esercizi che rinforzano il tronco sono tra le attività più indicate.",
        },
      ],
    },
    {
      id: "che-cosa",
      kicker: "Nei giorni di dolore",
      titolo: "Che cosa aiuta",
      blocchi: [
        {
          punti: [
            "Continua a camminare, anche a tratti brevi, e cambia spesso posizione.",
            "Il caldo, con una borsa dell'acqua calda o una doccia, scioglie i muscoli contratti.",
            "Movimenti dolci: le ginocchia al petto da sdraiati, la rotazione del bacino, il gatto e la mucca a quattro zampe.",
            "Torna al lavoro e alle attività appena riesci, adattandole: non serve aspettare che il dolore sparisca del tutto.",
            "Per gli antidolorifici, chiedi al medico o al farmacista quale è adatto a te.",
          ],
          stile: "segni",
        },
        {
          p: "Il servizio sanitario inglese propone una serie di esercizi semplici per la parte bassa della schiena, da fare ogni giorno con movimenti lenti e senza forzare. Quando il dolore acuto si calma, gli esercizi per i muscoli delle gambe e dei glutei, come il ponte e l'alzarsi dalla sedia, aiutano a prevenire le ricadute.",
        },
      ],
    },
    {
      id: "lungo",
      kicker: "Quando dura",
      titolo: "Mal di schiena che torna o non passa",
      blocchi: [
        {
          p: "Se il mal di schiena dura più di sei settimane o torna spesso, il movimento resta la base della cura, ma conviene farsi seguire. Il medico può proporre un fisioterapista, un programma di esercizi di gruppo o un corso di attività fisica adattata (AFA), che molte ASL organizzano proprio per la schiena. Le radiografie e la risonanza servono in casi precisi: spesso mostrano alterazioni presenti anche in chi non ha dolore, e non cambiano la cura. Stress, sonno scarso e paura del movimento possono far durare il dolore: anche di questo si può parlare con il medico.",
        },
        { vai: { href: "/vicino-a-te#muoversi", titolo: "Corsi AFA vicino a te", testo: "Attività fisica adattata per la schiena: come trovarla nella tua Regione." } },
      ],
    },
  ],
  quandoChiamare: {
    subito: [
      "Mal di schiena con perdita di controllo della vescica o dell'intestino, o formicolio nella zona dei genitali: vai subito in pronto soccorso o chiama il 112.",
      "Debolezza improvvisa di una o di entrambe le gambe.",
    ],
    presto: ["Mal di schiena con febbre, calo di peso senza motivo o una storia di tumore.", "Dolore dopo una caduta o un trauma, soprattutto con l'osteoporosi.", "Dolore che non migliora in sei settimane o che scende lungo la gamba con formicolii."],
  },
  domande: [
    "Il mio mal di schiena ha qualche segnale che richiede esami?",
    "Quali esercizi posso fare adesso, e quali evitare?",
    "Mi può indirizzare a un fisioterapista o a un corso di attività fisica adattata?",
  ],
  faq: [
    { d: "Devo fare una risonanza?", r: "Nella maggior parte dei casi di mal di schiena comune no: le linee guida riservano gli esami a chi ha segnali d'allarme o non migliora. Lo valuta il medico." },
    { d: "Sollevare pesi fa male alla schiena?", r: "Una schiena allenata sopporta bene i carichi di tutti i giorni. Quando il dolore è forte si riducono i pesi; poi la forza va ricostruita gradualmente, anche con gli esercizi." },
    { d: "Il pilates o lo yoga servono?", r: "Sono tra le attività che possono aiutare, come altre forme di esercizio. Conta la regolarità e scegliere un istruttore che adatti gli esercizi al dolore." },
  ],
  correlate: ["lavoro-seduto", "esercizi-di-forza-a-casa", "con-l-artrosi-del-ginocchio"],
  ricerche: ["mal di schiena esercizi", "lombalgia movimento", "mal di schiena camminare", "esercizi schiena a casa", "mal di schiena riposo o movimento"],
  fonti: [NHS_SCHIENA, NICE_ARTROSI, SALUTE_LINEE_PATOLOGIE],
  aggiornato: AGG,
  revisione: BOZZA,
  esercizi: ["ponte", "sedia", "marcia"],
};

export const CON_L_ARTROSI_DEL_GINOCCHIO: MovimentoPagina = {
  slug: "con-l-artrosi-del-ginocchio",
  tipo: "condizione",
  porta: "Con l'artrosi al ginocchio",
  icona: "mo-ginocchio",
  riga: "L'esercizio è la prima cura indicata per l'artrosi: rinforzare la coscia, camminare, scegliere lo sport giusto.",
  seoTitle: "Artrosi del ginocchio: gli esercizi che aiutano",
  metaDescription: "Artrosi del ginocchio e movimento: perché l'esercizio è la prima cura nelle linee guida, come rinforzare la coscia, quali sport scegliere, il dolore.",
  titolo: "Artrosi del ginocchio:",
  em: "muoversi protegge l'articolazione.",
  inBreve: [
    "Le linee guida inglesi del NICE mettono l'esercizio, con l'informazione e il peso, al primo posto nella cura dell'artrosi.",
    "Rinforzare i muscoli della coscia toglie carico al ginocchio; camminare, la bici e l'acqua mantengono l'articolazione mobile.",
    "Un po' di dolore durante l'esercizio è previsto; il dolore che dura molte ore dopo dice di ridurre, non di smettere.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché aiuta",
      titolo: "Muscoli forti, ginocchio più leggero",
      blocchi: [
        {
          p: "L'artrosi consuma piano la cartilagine che riveste l'articolazione. Per anni si è pensato che muoversi la consumasse di più; oggi le linee guida dicono il contrario. La cartilagine si nutre con il movimento, e i muscoli della coscia, soprattutto il quadricipite davanti, fanno da ammortizzatore: più sono forti, meno carico arriva al ginocchio. Le linee guida del NICE del 2022 indicano esercizi su misura per la persona, scelti con un professionista, come cura di base per tutti, prima e insieme ai farmaci. Per chi è in sovrappeso, anche un calo modesto riduce il carico sull'articolazione.",
        },
      ],
    },
    {
      id: "che-cosa",
      kicker: "Che cosa scegliere",
      titolo: "Forza, cammino, acqua",
      blocchi: [
        {
          punti: [
            "Esercizi per la coscia: alzarsi dalla sedia, stendere la gamba da seduti, il ponte. Due o tre volte a settimana.",
            "Camminare su terreno piano, con scarpe ammortizzate, aumentando piano i minuti.",
            "La bici, anche da camera, muove il ginocchio con poco carico.",
            "Il nuoto e la ginnastica in acqua, soprattutto nei periodi di dolore più forte.",
            "Meno indicati all'inizio: corsa su asfalto, salti, sport con cambi di direzione bruschi.",
          ],
          stile: "segni",
        },
        {
          p: "Un fisioterapista può costruire un programma adatto al tuo ginocchio e insegnarti a dosare il carico. Molte ASL e ATS hanno corsi di attività fisica adattata pensati proprio per l'artrosi.",
        },
      ],
    },
    {
      id: "dolore",
      kicker: "Il dolore",
      titolo: "La regola delle 24 ore",
      blocchi: [
        {
          p: "Con l'artrosi un po' di dolore durante l'esercizio è previsto e non vuol dire che si stia facendo danno. Una regola usata dai fisioterapisti: un dolore leggero durante, che torna come prima entro il giorno dopo, va bene. Se il ginocchio è più dolente e gonfio il giorno dopo, nella seduta seguente si riducono le ripetizioni o la fatica, senza smettere. Un ginocchio che si blocca, cede di colpo, o è caldo, arrossato e molto gonfio è invece un motivo per sentire il medico.",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Il diario aiuta",
            testo: "Segnare nel diario del movimento la fatica e, nella nota, il dolore del giorno dopo mostra in poche settimane qual è la dose giusta per il tuo ginocchio.",
          },
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Ginocchio caldo, arrossato e molto gonfio con febbre: senti il medico oggi stesso o la guardia medica."],
    presto: ["Il ginocchio si blocca o cede all'improvviso.", "Il dolore ti sveglia la notte o peggiora nonostante esercizi e cure."],
  },
  domande: [
    "Quali esercizi per la coscia sono adatti al mio ginocchio?",
    "Mi può indirizzare a un fisioterapista o a un corso AFA?",
    "Quanto dolore durante l'esercizio è accettabile nel mio caso?",
  ],
  faq: [
    { d: "Correre fa venire l'artrosi?", r: "Gli studi su chi corre per piacere non mostrano più artrosi del ginocchio rispetto a chi non corre. Con un'artrosi già presente, però, si preferiscono attività con meno impatto, decise con il medico o il fisioterapista." },
    { d: "Le ginocchiere servono?", r: "Alcune persone si sentono più stabili; non sostituiscono gli esercizi. Chiedi al fisioterapista se nel tuo caso possono aiutare." },
  ],
  correlate: ["esercizi-di-forza-a-casa", "con-il-mal-di-schiena", "ho-piu-di-65-anni"],
  ricerche: ["artrosi ginocchio esercizi", "gonartrosi movimento", "esercizi per il ginocchio", "artrosi camminare", "bici artrosi ginocchio"],
  fonti: [NICE_ARTROSI, SALUTE_LINEE_PATOLOGIE, WHO_LINEE_GUIDA],
  aggiornato: AGG,
  revisione: BOZZA,
  esercizi: ["sedia", "ponte", "gamba-laterale"],
};

export const DOPO_UN_PROBLEMA_AL_CUORE: MovimentoPagina = {
  slug: "dopo-un-problema-al-cuore",
  tipo: "condizione",
  porta: "Dopo un problema al cuore",
  icona: "mo-cuore",
  riga: "Dopo un infarto, uno stent o uno scompenso si riparte con la riabilitazione cardiologica: che cos'è e che cosa chiedere.",
  seoTitle: "Movimento dopo un infarto o con il cuore",
  metaDescription: "Muoversi dopo un infarto, uno stent, un intervento o con lo scompenso: la riabilitazione cardiologica, i segnali per fermarsi e le domande per il cardiologo.",
  titolo: "Dopo un problema al cuore,",
  em: "si riparte insieme al cardiologo.",
  inBreve: [
    "Dopo un infarto, uno stent, un intervento o con lo scompenso il movimento aiuta il cuore, ma il come e il quanto li decide il cardiologo.",
    "La strada più sicura è la riabilitazione cardiologica: un programma di esercizio controllato, con medici e fisioterapisti.",
    "Questa pagina non indica esercizi: spiega che cosa aspettarsi, i segnali per fermarsi e che cosa chiedere.",
  ],
  sezioni: [
    {
      id: "riabilitazione",
      kicker: "Riabilitazione cardiologica",
      titolo: "Un programma con medici e fisioterapisti",
      blocchi: [
        {
          p: "Dopo un evento al cuore il servizio sanitario offre di solito un percorso di riabilitazione cardiologica: settimane di esercizio fisico controllato, spesso con il cuore monitorato, insieme a consigli su alimentazione, fumo, farmaci e ritorno alla vita di tutti i giorni. Gli studi mostrano che chi completa la riabilitazione ha meno ricoveri e vive meglio. Se all'uscita dall'ospedale non ti è stata proposta, chiedila al cardiologo o al medico di famiglia: in Italia è prevista in molte strutture, in ospedale o in ambulatorio.",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Prima il cardiologo",
            testo: "Con una malattia del cuore il tipo di attività, l'intensità e i segnali da tenere d'occhio li decide il cardiologo, spesso dopo un test da sforzo. I consigli generali delle altre pagine valgono solo dopo il suo via libera.",
          },
        },
      ],
    },
    {
      id: "a-casa",
      kicker: "Dopo la riabilitazione",
      titolo: "Continuare a casa",
      blocchi: [
        {
          p: "Finito il programma, il cardiologo indica che cosa continuare a casa: spesso camminate quasi ogni giorno a un'intensità precisa, misurata con il test del parlare o con la scala della fatica, ed esercizi leggeri per i muscoli. Con il tempo molte persone tornano alle attività di prima, compresi lo sport e la vita sessuale. Il diario del movimento aiuta a portare al controllo un quadro chiaro: minuti, fatica percepita, sintomi. Chi ha uno scompenso cardiaco tiene anche il diario del peso, perché un aumento rapido può essere il primo segnale da riferire.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/quanto-e-intenso", titolo: "La scala della fatica", testo: "Da 0 a 10: il modo più semplice per tenere l'intensità che indica il cardiologo." } },
        { vai: { href: "/area-personale/diari/peso", titolo: "Il diario del peso", testo: "Per chi ha uno scompenso: il peso del mattino e il foglio per il medico." } },
      ],
    },
    {
      id: "segnali",
      kicker: "Segnali",
      titolo: "Quando fermarsi",
      blocchi: [
        {
          punti: [
            "Dolore, peso o costrizione al petto, al braccio, alla mandibola o allo stomaco.",
            "Fiato corto molto più del solito, o che non torna con il riposo.",
            "Battito molto veloce, irregolare o che salta.",
            "Capogiro, sudore freddo, nausea durante lo sforzo.",
            "Stanchezza insolita nei giorni dopo l'attività.",
          ],
          stile: "segni",
        },
        {
          p: "Se compaiono, ti fermi subito. Se ti è stata prescritta la nitroglicerina, segui le istruzioni del cardiologo; se il dolore al petto non passa in pochi minuti, chiami il 112 senza aspettare.",
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Dolore al petto che non passa in pochi minuti di riposo, svenimento, fiato che manca all'improvviso: chiama il 112."],
    presto: ["Fiato corto, gonfiore alle caviglie o aumento di peso rapido nei giorni.", "Sintomi nuovi durante l'attività, anche se passano."],
  },
  domande: [
    "Posso partecipare a un programma di riabilitazione cardiologica? Dove?",
    "A che intensità posso camminare, e come la misuro?",
    "Quali sintomi mi devono far fermare, e quali chiamare il 112?",
    "Quando posso tornare allo sport, al lavoro, alla guida?",
  ],
  faq: [
    { d: "Il movimento può far tornare l'infarto?", r: "Un'attività adatta, decisa con il cardiologo, protegge il cuore. Il rischio aumenta con sforzi intensi e improvvisi in chi non è allenato: per questo si riparte con un programma controllato." },
    { d: "Posso usare l'orologio per il battito?", r: "Può aiutare, ma alcuni farmaci per il cuore rallentano il battito e lo rendono una guida meno affidabile. Il cardiologo ti dice se usarlo, o se usare la scala della fatica." },
  ],
  correlate: ["quanto-e-intenso", "con-la-pressione-alta", "prima-di-cominciare"],
  ricerche: ["sport dopo infarto", "riabilitazione cardiologica", "camminare dopo infarto", "attività fisica scompenso", "esercizi cardiopatici"],
  fonti: [NHS_INFARTO, BHF_RIABILITAZIONE, SALUTE_LINEE_PATOLOGIE],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const CON_L_OSTEOPOROSI: MovimentoPagina = {
  slug: "con-l-osteoporosi",
  tipo: "condizione",
  porta: "Con le ossa fragili",
  icona: "mo-ossa",
  riga: "Ossa più forti con il carico e i muscoli, meno cadute con l'equilibrio: i movimenti utili e quelli da evitare.",
  seoTitle: "Osteoporosi: quale movimento fa bene alle ossa",
  metaDescription: "Osteoporosi e attività fisica: perché il carico e la forza aiutano le ossa, gli esercizi di equilibrio contro le cadute e i movimenti da evitare con la schiena.",
  titolo: "Ossa fragili:",
  em: "carico, forza ed equilibrio.",
  inBreve: [
    "Le ossa si rinforzano quando ricevono carico: camminare, salire le scale, gli esercizi di forza.",
    "Con l'osteoporosi il pericolo più grande è cadere: l'equilibrio va allenato quanto la forza.",
    "Alcuni movimenti, come piegare molto la schiena in avanti con un peso, sono da evitare o da fare con un fisioterapista.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché aiuta",
      titolo: "Le ossa rispondono al carico",
      blocchi: [
        {
          p: "L'osso è un tessuto vivo che si rinnova sempre. Quando riceve un carico, come il peso del corpo che cammina o i muscoli che tirano durante un esercizio, si adatta diventando un po' più forte; quando resta a riposo si indebolisce. Con l'osteoporosi le ossa sono più fragili e si rompono più facilmente, soprattutto al polso, all'anca e alle vertebre. Il movimento non sostituisce le cure che il medico prescrive, ma aiuta a mantenere le ossa, rinforza i muscoli che le proteggono e, soprattutto, riduce il rischio di cadere.",
        },
      ],
    },
    {
      id: "che-cosa",
      kicker: "Che cosa fare",
      titolo: "Tre ingredienti",
      blocchi: [
        {
          tabella: {
            colonne: ["Ingrediente", "Esempi", "Quanto"],
            righe: [
              ["Carico", "Camminare svelto, scale, ballo; piccoli saltelli solo se il medico è d'accordo", "Quasi ogni giorno"],
              ["Forza", "Sedia, elastico, punte, pesi leggeri", "2–3 volte a settimana"],
              ["Equilibrio", "Su un piede appoggiati, tallone-punta, tai chi", "Almeno 3 volte a settimana"],
            ],
          },
          nota: "Indicazioni generali, ispirate alle guide della Royal Osteoporosis Society e del servizio sanitario inglese. Dopo una frattura vertebrale si comincia con un fisioterapista.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/equilibrio-e-cadute", titolo: "Equilibrio e cadute", testo: "Le prove semplici, gli esercizi disegnati, la casa più sicura." } },
      ],
    },
    {
      id: "evitare",
      kicker: "Con attenzione",
      titolo: "I movimenti da evitare o da imparare bene",
      blocchi: [
        {
          punti: [
            "Piegarsi molto in avanti con la schiena tonda, soprattutto con un peso: si piegano le ginocchia e si tiene la schiena dritta.",
            "Torsioni forti del tronco, come in alcuni sport con la racchetta o certe posizioni dello yoga.",
            "Gli addominali classici, con il busto che si arrotola: meglio esercizi per il tronco fatti con la schiena neutra.",
            "Sport con alto rischio di caduta, se l'equilibrio non è buono.",
          ],
          stile: "segni",
        },
        {
          p: "Non vuol dire avere paura di muoversi: vuol dire imparare il modo giusto. Un fisioterapista può insegnare in poche sedute come sollevare, piegarsi e allenarsi senza caricare troppo le vertebre.",
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Dopo una caduta, dolore forte all'anca o impossibilità di stare in piedi: chiama il 112."],
    presto: ["Un mal di schiena improvviso dopo uno sforzo piccolo, come sollevare una borsa.", "Sei caduto nell'ultimo anno o hai paura di cadere."],
  },
  autovalutazione: "autovalutazione-equilibrio",
  domande: [
    "Con le mie ossa, quali esercizi posso fare e quali evitare?",
    "Mi serve un fisioterapista per imparare a muovermi in sicurezza?",
    "Ho bisogno di un controllo del rischio di caduta o della vista?",
  ],
  faq: [
    { d: "Il nuoto fa bene alle ossa?", r: "Il nuoto è ottimo per il fiato e le articolazioni, ma dà poco carico alle ossa. Si affianca a camminate ed esercizi di forza." },
    { d: "Posso fare pilates o yoga?", r: "Possono aiutare equilibrio e forza, ma alcune posizioni con la schiena molto piegata o in torsione vanno evitate. Avvisa l'istruttore dell'osteoporosi." },
  ],
  correlate: ["equilibrio-e-cadute", "ho-piu-di-65-anni", "esercizi-di-forza-a-casa"],
  ricerche: ["osteoporosi esercizi", "attività fisica osteoporosi", "ginnastica per le ossa", "osteoporosi cosa evitare", "rinforzare le ossa"],
  fonti: [ROS_ESERCIZIO, NHS_OSTEOPOROSI, NHS_OSSA_65],
  aggiornato: AGG,
  revisione: BOZZA,
  esercizi: ["punte", "un-piede", "tallone-punta", "rematore"],
};

export const IN_GRAVIDANZA: MovimentoPagina = {
  slug: "in-gravidanza",
  tipo: "condizione",
  porta: "In gravidanza",
  icona: "mo-gravidanza",
  riga: "Se la gravidanza procede bene, muoversi fa bene a te e al bambino: che cosa scegliere, che cosa evitare, quando fermarsi.",
  seoTitle: "Attività fisica in gravidanza",
  metaDescription: "Attività fisica in gravidanza: quanto muoversi secondo l'OMS, le attività indicate, quelle da evitare, gli esercizi del pavimento pelvico e quando fermarsi.",
  titolo: "In gravidanza,",
  em: "muoversi con il via della ginecologa.",
  inBreve: [
    "Per l'OMS, se la gravidanza procede senza complicazioni, valgono 150 minuti di attività moderata a settimana, adattati a come ti senti.",
    "Camminare, nuotare, la bici da camera e la ginnastica per la gravidanza sono tra le attività più indicate.",
    "Gli sport con rischio di cadute o colpi alla pancia sono da evitare; con alcune condizioni il movimento si decide con la ginecologa.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché aiuta",
      titolo: "Un beneficio per due",
      blocchi: [
        {
          p: "Le linee guida dell'Organizzazione mondiale della sanità del 2020 hanno una parte dedicata alla gravidanza e al dopo parto. Muoversi con regolarità aiuta a prendere il peso giusto, riduce il rischio di diabete gestazionale e di pressione alta in gravidanza, migliora l'umore e il sonno e prepara il corpo al parto. Chi già faceva attività prima può in genere continuare, adattandola; chi non la faceva può cominciare piano, con la camminata. In ogni caso è bene parlarne alla prima visita con la ginecologa o l'ostetrica.",
        },
      ],
    },
    {
      id: "che-cosa",
      kicker: "Che cosa scegliere",
      titolo: "Attività indicate e da evitare",
      blocchi: [
        {
          tabella: {
            colonne: ["Indicate", "Con attenzione", "Da evitare"],
            righe: [
              ["Camminare", "Corsa, se la facevi già", "Sport di contatto"],
              ["Nuoto, acquagym", "Pesi leggeri, respirando", "Sport con rischio di caduta: sci, equitazione"],
              ["Bici da camera", "Yoga e pilates per la gravidanza", "Immersioni subacquee"],
              ["Ginnastica per la gravidanza", "Esercizi sdraiate sulla schiena dopo il quarto mese", "Sforzi in alta quota o al gran caldo"],
            ],
          },
          nota: "Indicazioni generali tratte dall'OMS e dal servizio sanitario inglese. La ginecologa o l'ostetrica possono indicare altro per la tua gravidanza.",
        },
        {
          p: "Gli esercizi del pavimento pelvico, che rinforzano i muscoli che sostengono vescica, utero e intestino, sono utili in gravidanza e dopo il parto. L'ostetrica può insegnarli nei corsi di accompagnamento alla nascita.",
        },
      ],
    },
    {
      id: "dopo-il-parto",
      kicker: "Dopo il parto",
      titolo: "Ripartire con calma",
      blocchi: [
        {
          p: "Dopo il parto si può ricominciare a camminare appena ci si sente, e gli esercizi del pavimento pelvico si riprendono presto. Per attività più impegnative, come la corsa o gli addominali, si aspetta in genere il controllo dopo il parto, e dopo un cesareo i tempi sono più lunghi. Muoversi aiuta anche l'umore nelle prime settimane; se la tristezza o l'ansia pesano molto, parlane con l'ostetrica o con il medico.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento/riprendo-dopo-una-pausa", titolo: "Riprendere dopo una pausa", testo: "Ripartire da metà, aumentare poco alla volta." } },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Perdite di sangue o di liquido, contrazioni dolorose regolari, dolore al petto, fiato che manca prima dello sforzo: fermati e chiama il 112 o vai in pronto soccorso."],
    presto: ["Capogiri, mal di testa forte, dolore o gonfiore a un polpaccio.", "Il bambino si muove meno del solito."],
  },
  domande: [
    "Nella mia gravidanza ci sono motivi per limitare il movimento?",
    "Posso continuare lo sport che facevo prima?",
    "Mi insegna gli esercizi del pavimento pelvico?",
    "Dopo il parto, quando posso riprendere?",
  ],
  faq: [
    { d: "Posso cominciare a muovermi se prima non facevo niente?", r: "Sì, in genere si comincia con la camminata, pochi minuti al giorno, aumentando piano. Ne parli prima con la ginecologa o l'ostetrica." },
    { d: "Il battito non deve superare un certo numero?", r: "Le linee guida attuali non fissano un limite di battiti: usano il test del parlare. Se riesci a parlare mentre ti muovi, l'intensità va bene." },
  ],
  correlate: ["quanto-e-intenso", "riprendo-dopo-una-pausa", "prima-di-cominciare"],
  ricerche: ["attività fisica in gravidanza", "sport in gravidanza", "camminare in gravidanza", "esercizi gravidanza", "pavimento pelvico"],
  fonti: [WHO_LINEE_GUIDA, NHS_GRAVIDANZA, SALUTE_LINEE_PATOLOGIE],
  aggiornato: AGG,
  revisione: BOZZA,
};
