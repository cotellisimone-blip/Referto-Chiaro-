import type { EsamiPagina } from "./schema";
import { CW_PERIODICI, FDA_BIOTINA, ISS_ANEMIA, ISS_CARTA_DOMANDE, ISS_CARTA_RISCHIO, ISS_DIABETE, ISS_TIROIDE, LTO_INTERVALLI, NHS_HEALTH_CHECK, NHS_STANCHEZZA, SALUTE_RICETTA, USPSTF_DIABETE } from "./fonti";

/**
 * Le porte «per situazione» della sezione Esami di base (14/12/2026). Si entra da quello che si vive. Ogni pagina dice
 * quali esami si chiedono più spesso in quella situazione e che cosa chiedere al medico; nessuna dice quali esami fare.
 */

const AGG = "2026-12-14";
const BOZZA = { stato: "bozza" } as const;

export const NON_FACCIO_ESAMI_DA_ANNI: EsamiPagina = {
  slug: "non-faccio-esami-da-anni",
  tipo: "problema",
  porta: "Non faccio esami da anni",
  icona: "ea-anni",
  riga: "Da dove ripartire senza fare tutto: il medico di famiglia, pochi esami di base, la pressione, gli screening gratuiti.",
  seoTitle: "Non faccio esami del sangue da anni: da dove",
  metaDescription: "Non fai esami da anni? Da dove ripartire con calma: il medico di famiglia, pochi esami di base, la pressione e gli screening gratuiti per la tua età.",
  titolo: "Non faccio esami da anni",
  em: "e non so da dove ripartire",
  inBreve: [
    "Capita a moltissime persone, soprattutto quando si sta bene: non è una colpa e non serve recuperare tutto in una volta.",
    "Il punto di partenza più utile è una visita dal medico di famiglia, con la pressione misurata e pochi esami di base scelti insieme.",
    "Gli screening gratuiti per la tua età (seno, collo dell'utero, colon) contano quanto gli esami del sangue: controlla se ti spettano.",
  ],
  sezioni: [
    {
      id: "da-dove",
      kicker: "Il primo passo",
      titolo: "Una visita, prima degli esami",
      blocchi: [
        {
          p: "Quando non si fanno controlli da anni viene la tentazione di prenotare un «check-up completo» con decine di voci. Funziona meglio il contrario: prima una visita dal medico di famiglia, che ti conosce o che ti conoscerà, poi pochi esami scelti per te. Il medico misura la pressione, chiede della tua famiglia, delle medicine che prendi, di fumo, alcol, peso e movimento. Sono domande semplici, ma decidono quali esami hanno senso e quali no.",
        },
        {
          p: "Se non ricordi nemmeno chi è il tuo medico di famiglia, lo trovi nel Fascicolo sanitario elettronico o chiedendo alla tua ASL. Se l'hai cambiato o non l'hai mai scelto, puoi sceglierlo allo sportello o online: è gratuito.",
        },
        { vai: { href: "/vicino-a-te#regione", titolo: "Medico di famiglia, CUP e Fascicolo nella tua Regione", testo: "I recapiti e i servizi online della tua Regione, in un posto solo." } },
      ],
    },
    {
      id: "gli-esami",
      kicker: "Gli esami di base",
      titolo: "Quelli che si chiedono più spesso",
      blocchi: [
        {
          p: "In un primo controllo da adulti, i medici chiedono spesso un gruppo piccolo di esami del sangue e delle urine. Non è una lista obbligatoria: è quella da cui di solito si parte, e il medico toglie o aggiunge in base a te.",
        },
        {
          punti: [
            "Emocromo: globuli rossi, bianchi e piastrine.",
            "Glicemia: lo zucchero nel sangue, a digiuno.",
            "Colesterolo e trigliceridi: i grassi nel sangue, per stimare il rischio di cuore e vasi.",
            "Creatinina: come lavorano i reni.",
            "Transaminasi: un'idea di come sta il fegato.",
            "Esame delle urine: reni e vie urinarie.",
          ],
          stile: "segni",
        },
        { vai: { href: "/prevenzione/esami-di-base#i-tuoi-esami", titolo: "I tuoi esami di base, per la tua età", testo: "Scrivi l'anno di nascita: vedi gli esami di cui parlare con il medico e gli screening che ti spettano." } },
      ],
    },
    {
      id: "non-solo-sangue",
      kicker: "Non solo sangue",
      titolo: "La pressione e gli screening contano di più",
      blocchi: [
        {
          p: "La pressione alta non dà disturbi per anni ed è uno dei fattori di rischio più importanti per cuore, cervello e reni. Misurarla costa poco: dal medico, in farmacia, o a casa con un apparecchio da braccio. Allo stesso modo gli screening del Servizio sanitario (mammografia, Pap test o HPV, sangue occulto nelle feci) sono gratuiti e hanno prove solide di beneficio: se hai saltato gli inviti, puoi chiedere alla tua ASL di rientrare nel programma.",
        },
        {
          tabella: {
            colonne: ["Che cosa", "Perché conta", "Dove"],
            righe: [
              ["Pressione", "Alta per anni senza sintomi", "Medico, farmacia, a casa"],
              ["Screening gratuiti", "Prove solide di beneficio", "Lettera della ASL o centro screening"],
              ["Esami di base", "Una fotografia di partenza", "Laboratorio, con o senza ricetta"],
            ],
          },
        },
        { vai: { href: "/prevenzione/calendario", titolo: "Il calendario degli screening", testo: "Scrivi l'anno di nascita: ti diciamo quali screening gratuiti ti spettano adesso." } },
      ],
    },
    {
      id: "dopo",
      kicker: "E poi",
      titolo: "Una fotografia di partenza, da tenere",
      blocchi: [
        {
          p: "Il primo giro di esami dopo tanti anni vale soprattutto come punto di partenza: la prossima volta il medico potrà confrontare i valori e vedere se qualcosa si muove. Per questo conviene conservarli in ordine, con la data. Se un valore esce dall'intervallo stampato dal laboratorio, non è per forza un problema: lo guardi con il medico, insieme agli altri.",
        },
        { vai: { href: "/lettura-referti", titolo: "Quando arriva il referto", testo: "Lo capisci riga per riga, in parole semplici, con le domande da portare al medico." } },
      ],
    },
  ],
  domande: [
    "Quali esami di base ha senso fare per me, adesso?",
    "Con la mia età e la mia famiglia, c'è qualcosa da aggiungere o da togliere?",
    "Mi misura la pressione? Ogni quanto la controllo?",
    "Quali screening gratuiti mi spettano e come rientro se ho perso gli inviti?",
    "Fra quanto ripetiamo gli esami, se escono bene?",
  ],
  faq: [
    { d: "Posso fare gli esami senza passare dal medico?", r: "Sì: molti laboratori privati li fanno a pagamento anche senza ricetta. Il risultato però va letto da qualcuno che conosce te: portalo comunque al medico di famiglia, che lo mette insieme alla tua storia." },
    { d: "Un check-up completo non è meglio?", r: "Più esami non vuol dire più salute. Con tante voci aumenta la probabilità che qualcuna esca fuori intervallo per caso, e ogni valore strano porta ad altri esami. Pochi esami scelti con il medico danno più informazioni utili." },
  ],
  correlate: ["dopo-i-40-anni", "come-si-prenota", "troppi-esami-falsi-allarmi"],
  ricerche: ["non faccio esami da anni", "primo check up", "esami del sangue di routine", "esami da fare ogni anno", "check up completo"],
  fonti: [CW_PERIODICI, NHS_HEALTH_CHECK, LTO_INTERVALLI, SALUTE_RICETTA],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const DOPO_I_40_ANNI: EsamiPagina = {
  slug: "dopo-i-40-anni",
  tipo: "problema",
  porta: "Ho compiuto 40 anni",
  icona: "ea-40",
  riga: "Che cosa cambia dopo i 40: il rischio di cuore e vasi, la glicemia, la pressione, gli screening che cominciano.",
  seoTitle: "Esami dopo i 40 anni: che cosa cambia",
  metaDescription: "Dopo i 40 anni che cosa cambia negli esami: rischio cardiovascolare con la carta dell'ISS, colesterolo, glicemia, pressione e gli screening in arrivo.",
  titolo: "Ho compiuto 40 anni",
  em: "che cosa cambia negli esami",
  inBreve: [
    "Dopo i 40 anni il medico comincia a guardare il rischio di infarto e ictus nei prossimi dieci anni: servono colesterolo, pressione, glicemia, fumo.",
    "Molti sistemi sanitari propongono un controllo proprio in questa età: in Inghilterra, per esempio, dai 40 ai 74 anni ogni cinque anni.",
    "Nei prossimi anni arrivano anche gli inviti agli screening gratuiti: la mammografia dai 45 o 50, il sangue occulto dai 50.",
  ],
  sezioni: [
    {
      id: "il-rischio",
      kicker: "Il cuore",
      titolo: "Il rischio cardiovascolare, in un numero",
      blocchi: [
        {
          p: "L'Istituto superiore di sanità ha costruito con il Progetto Cuore una carta del rischio: con età, sesso, pressione, colesterolo, fumo e diabete il medico stima la probabilità di avere un infarto o un ictus nei dieci anni successivi. La carta vale per le persone dai 40 ai 69 anni che non hanno già avuto un evento. È il motivo per cui, dopo i 40, colesterolo e glicemia diventano più importanti: non da soli, ma dentro questo calcolo.",
        },
        {
          riquadro: { tono: "nota", titolo: "Un numero da chiedere", testo: "Puoi chiedere al tuo medico di calcolare il tuo rischio con la carta o con il punteggio del Progetto Cuore. Se è basso, va bene così; se è più alto, si parte dalle abitudini e, quando serve, dalle cure. Lo decide lui con te." },
        },
      ],
    },
    {
      id: "gli-esami",
      kicker: "Gli esami",
      titolo: "Quelli che di solito entrano nel controllo",
      blocchi: [
        {
          tabella: {
            colonne: ["Esame o misura", "Perché dopo i 40", "Ogni quanto, di solito"],
            righe: [
              ["Pressione", "Entra nel calcolo del rischio", "Almeno ogni anno o due"],
              ["Colesterolo e trigliceridi", "Entrano nel calcolo del rischio", "Ogni qualche anno, deciso col medico"],
              ["Glicemia, a volte glicata", "Il diabete di tipo 2 cresce con l'età", "In base al rischio"],
              ["Creatinina", "Reni, con pressione e farmaci", "In un controllo generale"],
              ["Peso e girovita", "Legati a pressione e glicemia", "Quando vai dal medico"],
            ],
          },
          nota: "Le frequenze sono indicazioni generali, non una regola: il medico le stringe o le allarga in base a te.",
        },
        {
          p: "Il servizio inglese NHS Health Check, per esempio, propone a tutti dai 40 ai 74 anni un controllo ogni cinque anni con pressione, colesterolo, a volte la glicata, peso e domande su abitudini e famiglia. In Italia non esiste un programma uguale per tutti: lo fa il medico di famiglia, ed è utile chiederlo.",
        },
      ],
    },
    {
      id: "gli-screening",
      kicker: "In arrivo",
      titolo: "Gli screening che cominciano",
      blocchi: [
        {
          p: "Fra i 45 e i 50 anni cominciano a arrivare gli inviti agli screening del Servizio sanitario: la mammografia per le donne (dai 45 in alcune Regioni, come la Lombardia, dai 50 nelle altre), il sangue occulto nelle feci per tutti dai 50, il Pap test o il test HPV per le donne continua fino ai 64. Sono gratuiti e non serve la ricetta: arriva una lettera della ASL.",
        },
        { vai: { href: "/prevenzione/calendario", titolo: "Quali screening ti spettano", testo: "Scrivi l'anno di nascita e la Regione: vedi gli screening di adesso e quelli in arrivo." } },
      ],
    },
    {
      id: "abitudini",
      kicker: "Quello che conta di più",
      titolo: "Gli esami misurano, le abitudini cambiano",
      blocchi: [
        {
          p: "Un esame dice dove sei, non cambia niente da solo. Dopo i 40 anni le cose che spostano davvero il rischio sono note: non fumare, muoversi ogni settimana, mangiare più verdura e meno cibi molto lavorati, dormire abbastanza, tenere d'occhio la pressione. Nelle sezioni Movimento e Alimentazione trovi percorsi a tappe, gratuiti.",
        },
        { vai: { href: "/prenditi-cura-di-te/movimento", titolo: "Il movimento, a tappe", testo: "Da dove partire anche se non fai sport da anni, con il test del parlare." } },
      ],
    },
  ],
  domande: [
    "Può calcolare il mio rischio cardiovascolare con la carta del Progetto Cuore?",
    "Con i miei valori, ogni quanto ripetiamo colesterolo e glicemia?",
    "La glicata ha senso per me?",
    "Quando mi arriveranno gli inviti agli screening?",
    "C'è qualcosa nella mia famiglia che cambia i controlli?",
  ],
  faq: [
    { d: "A 40 anni devo fare più esami di prima?", r: "Non per forza di più: cambiano quelli che contano. Colesterolo, glicemia e pressione entrano nel calcolo del rischio di cuore e vasi, che dopo i 40 il medico può fare. Il resto dipende da te e dalla tua famiglia." },
    { d: "Che cos'è la carta del rischio?", r: "È uno strumento dell'Istituto superiore di sanità che stima la probabilità di infarto o ictus nei dieci anni successivi, per persone dai 40 ai 69 anni. Lo usa il medico, con i tuoi valori: non è un esame in più." },
  ],
  correlate: ["diabete-o-colesterolo-in-famiglia", "non-faccio-esami-da-anni", "esami-che-non-servono-a-tutti"],
  ricerche: ["esami dopo i 40 anni", "check up 40 anni", "rischio cardiovascolare", "carta del rischio", "esami a 45 anni", "esami a 50 anni"],
  fonti: [ISS_CARTA_RISCHIO, ISS_CARTA_DOMANDE, NHS_HEALTH_CHECK, USPSTF_DIABETE],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const DIABETE_O_COLESTEROLO_IN_FAMIGLIA: EsamiPagina = {
  slug: "diabete-o-colesterolo-in-famiglia",
  tipo: "problema",
  porta: "Diabete o colesterolo in famiglia",
  icona: "ea-famiglia",
  riga: "Perché la famiglia conta, quali esami si chiedono prima, che cosa dire al medico su genitori, fratelli e sorelle.",
  seoTitle: "Diabete o colesterolo in famiglia: esami",
  metaDescription: "Diabete, colesterolo alto o infarto in famiglia: perché conta, quali esami il medico chiede prima e che cosa raccontargli su genitori, fratelli e sorelle.",
  titolo: "Diabete o colesterolo",
  em: "in famiglia",
  inBreve: [
    "Un genitore, un fratello o una sorella con diabete di tipo 2, colesterolo molto alto o un infarto giovane cambiano il modo in cui il medico guarda i tuoi esami.",
    "Non vuol dire che succederà anche a te: vuol dire che vale la pena controllare prima e con più attenzione.",
    "La cosa più utile da portare al medico è una storia precisa: chi, che cosa, a che età.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché conta",
      titolo: "Geni e abitudini, entrambi in famiglia",
      blocchi: [
        {
          p: "In una famiglia si condividono i geni ma anche la tavola, i ritmi, il modo di muoversi. Per questo il diabete di tipo 2 e il colesterolo alto tendono a ripetersi. Ci sono poi forme ereditarie, come l'ipercolesterolemia familiare, in cui il colesterolo LDL è molto alto già da giovani: si sospettano quando in famiglia ci sono infarti prima dei 55 anni negli uomini o prima dei 65 nelle donne.",
        },
        {
          punti: [
            "Diabete di tipo 2 in un genitore, un fratello o una sorella.",
            "Colesterolo molto alto, soprattutto se scoperto da giovani.",
            "Infarto, ictus o un intervento al cuore prima dei 55 anni negli uomini o dei 65 nelle donne.",
            "Diabete in gravidanza avuto in passato (per le donne).",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "gli-esami",
      kicker: "Gli esami",
      titolo: "Quelli che di solito si chiedono prima",
      blocchi: [
        {
          tabella: {
            colonne: ["In famiglia", "Esami di cui parlare", "Perché"],
            righe: [
              ["Diabete di tipo 2", "Glicemia a digiuno, a volte glicata", "Vedere presto uno zucchero che sale"],
              ["Colesterolo alto", "Colesterolo totale, HDL, LDL, trigliceridi", "Capire se è una forma familiare"],
              ["Infarto giovane", "Colesterolo, pressione, glicemia", "Calcolare il rischio con il medico"],
            ],
          },
          nota: "Il medico può proporli prima dei 40 anni e ripeterli più spesso: lo decide in base alla tua storia.",
        },
        {
          p: "Negli Stati Uniti, per esempio, la Task Force per la prevenzione propone di controllare glicemia o glicata nelle persone dai 35 ai 70 anni in sovrappeso, e di farlo anche prima quando c'è il diabete in famiglia. In Italia lo valuta il medico di famiglia.",
        },
        { vai: { href: "/prevenzione/esami-di-base#i-tuoi-esami", titolo: "I tuoi esami, con la famiglia", testo: "Segna «diabete o colesterolo in famiglia»: l'elenco aggiunge gli esami di cui parlare con il medico." } },
      ],
    },
    {
      id: "la-storia",
      kicker: "Da raccontare",
      titolo: "Una storia di famiglia precisa",
      blocchi: [
        {
          p: "«In famiglia c'è il diabete» dice poco. Al medico serve sapere chi (genitore, fratello, nonno), che cosa (diabete di tipo 1 o 2, colesterolo, infarto) e a che età è comparso. Se puoi, chiedilo ai tuoi familiari prima della visita e scrivilo. Il foglio «Esami da chiedere al mio medico» ha uno spazio apposta.",
        },
        { vai: { href: "/prevenzione/esami-di-base#i-tuoi-esami", titolo: "Il foglio per il medico", testo: "Gli esami di cui parlare, le tue domande e la storia della famiglia, in una pagina da stampare." } },
      ],
    },
    {
      id: "che-fare",
      kicker: "Nel frattempo",
      titolo: "Quello che dipende da te",
      blocchi: [
        {
          p: "Il rischio di famiglia non si cancella, ma si sposta. Per il diabete di tipo 2 contano molto il peso, il movimento e il cibo: perdere anche pochi chili quando il peso è alto e muoversi ogni settimana riducono il rischio in modo misurabile. Per il colesterolo contano il cibo e il movimento, e nelle forme familiari spesso servono anche le cure che il medico valuta.",
        },
        { vai: { href: "/prevenzione/alimentazione", titolo: "Il percorso alimentazione", testo: "Dodici tappe settimanali, senza diete su misura e senza calorie da contare." } },
      ],
    },
  ],
  domande: [
    "Con la mia storia di famiglia, quando comincio a controllare glicemia e colesterolo?",
    "Ha senso la glicata, oltre alla glicemia?",
    "Il colesterolo dei miei genitori può essere una forma familiare? Come si capisce?",
    "Ogni quanto ripetiamo gli esami?",
    "Che cosa posso fare io, adesso, per abbassare il rischio?",
  ],
  faq: [
    { d: "Se mio padre ha il diabete, lo avrò anch'io?", r: "Non per forza. Il rischio è più alto, ed è un buon motivo per controllare prima e muoversi presto con le abitudini. Molte persone con diabete in famiglia non lo sviluppano mai." },
    { d: "Il diabete di tipo 1 in famiglia conta allo stesso modo?", r: "No, è una malattia diversa, con altri meccanismi. Dillo al medico precisando il tipo: decide lui se e quali controlli fare." },
  ],
  correlate: ["dopo-i-40-anni", "troppi-esami-falsi-allarmi", "il-giorno-del-prelievo"],
  ricerche: ["diabete in famiglia esami", "colesterolo familiare", "familiarità diabete", "ipercolesterolemia familiare", "glicata", "padre diabetico"],
  fonti: [ISS_DIABETE, USPSTF_DIABETE, ISS_CARTA_RISCHIO, NHS_HEALTH_CHECK],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const SEMPRE_STANCO: EsamiPagina = {
  slug: "sempre-stanco",
  tipo: "problema",
  porta: "Mi sento sempre stanco",
  icona: "ea-stanco",
  riga: "La stanchezza ha tante cause, spesso non nel sangue: che cosa raccontare al medico e quali esami chiede di solito.",
  seoTitle: "Sempre stanco: quali esami del sangue",
  metaDescription: "Sempre stanco da settimane? Le cause più comuni, spesso fuori dal sangue, che cosa dire al medico e gli esami che chiede di solito: emocromo, ferro, tiroide.",
  titolo: "Mi sento sempre stanco",
  em: "da settimane",
  inBreve: [
    "La stanchezza che dura settimane è uno dei motivi più comuni per cui si va dal medico, e spesso la causa non sta in un esame del sangue.",
    "Sonno, stress, umore, ritmi di lavoro, alcol e alcune medicine sono le cause più frequenti; anemia e tiroide vengono dopo, ma vanno guardate.",
    "Gli esami che il medico chiede di solito sono pochi: emocromo, ferritina, glicemia, TSH, a volte altri in base al racconto.",
  ],
  sezioni: [
    {
      id: "le-cause",
      kicker: "Da dove viene",
      titolo: "Le cause più comuni, spesso fuori dal sangue",
      blocchi: [
        {
          p: "Il servizio sanitario inglese elenca le cause più frequenti di stanchezza: dormire poco o male, lo stress, un periodo difficile, l'umore basso, troppo lavoro o turni, l'alcol, alcune medicine. Solo dopo vengono l'anemia, la tiroide che lavora poco, il diabete, le apnee nel sonno. Per questo il medico, prima degli esami, ti farà molte domande: sono il pezzo più importante.",
        },
        {
          tabella: {
            colonne: ["Possibile causa", "Che cosa aiuta a vederla"],
            righe: [
              ["Sonno poco o disturbato", "Un diario del sonno di due settimane"],
              ["Stress, umore basso", "Il racconto, un'autovalutazione"],
              ["Anemia, ferro basso", "Emocromo e ferritina"],
              ["Tiroide che lavora poco", "TSH"],
              ["Zucchero alto", "Glicemia, a volte glicata"],
              ["Russare e pause nel respiro", "Il racconto di chi dorme accanto"],
            ],
          },
        },
      ],
    },
    {
      id: "da-raccontare",
      kicker: "Prima della visita",
      titolo: "Che cosa raccontare al medico",
      blocchi: [
        {
          punti: [
            "Da quando è cominciata, e se è arrivata piano o all'improvviso.",
            "Se passa dormendo, o ti svegli già stanco.",
            "Come dormi: ore, risvegli, russare.",
            "Come va l'umore, se ci sono preoccupazioni o un periodo difficile.",
            "Ciclo abbondante, perdite di sangue, cambi di peso, sete o pipì frequente.",
            "Le medicine e gli integratori che prendi.",
          ],
          stile: "segni",
        },
        { vai: { href: "/prenditi-cura-di-te/sonno", titolo: "Il diario del sonno", testo: "Due settimane di sonno in un foglio da portare al medico: spesso dice più di un esame." } },
      ],
    },
    {
      id: "gli-esami",
      kicker: "Gli esami",
      titolo: "Quelli che si chiedono di solito",
      blocchi: [
        {
          p: "Se il racconto lo suggerisce, il medico chiede di solito un gruppo piccolo di esami: emocromo (per l'anemia), ferritina (le scorte di ferro), glicemia, TSH (la tiroide), a volte creatinina, transaminasi e altri in base a quello che hai detto. Se escono nell'intervallo del laboratorio, è comunque un'informazione utile: sposta l'attenzione su sonno, stress e ritmi.",
        },
        {
          riquadro: { tono: "attenzione", titolo: "Se c'è anche altro", testo: "Stanchezza con perdita di peso senza motivo, febbre che non passa, sudori di notte, sangue nelle feci o fiato corto per sforzi piccoli: senti il medico in pochi giorni, senza aspettare." },
        },
      ],
    },
    {
      id: "intanto",
      kicker: "Nel frattempo",
      titolo: "Piccole prove che dicono molto",
      blocchi: [
        {
          p: "Mentre aspetti la visita, due settimane di osservazione aiutano: ore di sonno, caffè e alcol, movimento, momenti della giornata in cui la stanchezza è peggiore. Anche la sezione Stress ha un percorso di gesti piccoli e un'autovalutazione nostra, non ufficiale, per capire quanto pesa la tensione.",
        },
        { vai: { href: "/prenditi-cura-di-te/stress", titolo: "Stress e tensione", testo: "Porte per situazione, un respiro guidato e un percorso di gesti piccoli." } },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Dolore al petto, fiato corto a riposo, svenimento.", "Stanchezza improvvisa con debolezza di un lato del corpo o difficoltà a parlare."],
    presto: ["Stanchezza che dura più di qualche settimana.", "Stanchezza con perdita di peso, febbre o sudori notturni.", "Ciclo molto abbondante o sangue nelle feci."],
  },
  domande: [
    "Dal mio racconto, quali esami ha senso fare?",
    "Possono c'entrare il sonno, lo stress o le medicine che prendo?",
    "Se gli esami escono bene, che cosa facciamo dopo?",
    "Ha senso controllare ferro e tiroide?",
    "Fra quanto ci rivediamo se non migliora?",
  ],
  faq: [
    { d: "Posso fare io gli esami per la stanchezza?", r: "Puoi, ma rischi di farne troppi o quelli sbagliati. La stanchezza ha tante cause e il racconto al medico è la parte più utile: gli esami vengono dopo, scelti su di te." },
    { d: "Integratori di ferro o vitamine, intanto?", r: "Meglio di no senza aver parlato con il medico: il ferro preso a caso può coprire un'anemia da capire, e alcune vitamine, come la biotina, falsano gli esami della tiroide." },
  ],
  correlate: ["il-giorno-del-prelievo", "esami-che-non-servono-a-tutti", "non-faccio-esami-da-anni"],
  ricerche: ["sempre stanco esami", "stanchezza cronica esami del sangue", "stanchezza cause", "ferritina bassa stanchezza", "tiroide stanchezza", "esami per la stanchezza"],
  fonti: [NHS_STANCHEZZA, ISS_ANEMIA, ISS_TIROIDE, FDA_BIOTINA],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const PRENDO_FARMACI_OGNI_GIORNO: EsamiPagina = {
  slug: "prendo-farmaci-ogni-giorno",
  tipo: "problema",
  porta: "Prendo farmaci ogni giorno",
  icona: "ea-farmaci",
  riga: "Alcune medicine si controllano con gli esami: come chiedere al medico quali, ogni quanto, e come prepararsi al prelievo.",
  seoTitle: "Farmaci ogni giorno: gli esami di controllo",
  metaDescription: "Prendi farmaci ogni giorno? Alcuni si controllano con gli esami del sangue: come chiedere al medico quali e ogni quanto, e come prepararti al prelievo.",
  titolo: "Prendo farmaci ogni giorno",
  em: "e gli esami di controllo",
  inBreve: [
    "Alcune medicine prese a lungo si controllano con esami del sangue a intervalli: per vedere se funzionano o se pesano su reni, fegato o sali.",
    "Quali esami e ogni quanto lo decide chi le prescrive: la cosa più utile è chiederlo e scriverlo.",
    "Il giorno del prelievo le medicine non si cambiano di testa propria: si chiede prima al medico o al laboratorio.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché",
      titolo: "Esami per vedere se la cura va bene",
      blocchi: [
        {
          p: "Molte medicine di tutti i giorni (per la pressione, il colesterolo, il diabete, la tiroide, il cuore) funzionano meglio se ogni tanto si controllano con un esame. A volte serve per regolare la cura, a volte per vedere che non pesi su un organo. Per esempio, alcune medicine per la pressione cambiano il potassio e la creatinina, la terapia per la tiroide si regola guardando il TSH, alcuni anticoagulanti si seguono con l'INR.",
        },
        {
          tabella: {
            colonne: ["Tipo di medicina (esempi)", "Esami che spesso si guardano"],
            righe: [
              ["Per la pressione (alcune)", "Creatinina, potassio, sodio"],
              ["Per il colesterolo", "Colesterolo, a volte transaminasi"],
              ["Per il diabete", "Glicata, creatinina"],
              ["Per la tiroide", "TSH"],
              ["Anticoagulanti come il warfarin", "INR, a intervalli stretti"],
            ],
          },
          nota: "Sono esempi generali, non una lista per te: gli esami e gli intervalli li decide il medico che ti segue.",
        },
      ],
    },
    {
      id: "chiedere",
      kicker: "Da chiedere",
      titolo: "Tre domande per ogni medicina",
      blocchi: [
        {
          punti: [
            "Questa medicina ha bisogno di esami di controllo?",
            "Quali, e ogni quanto?",
            "C'è qualcosa da fare o non fare il giorno del prelievo?",
          ],
          stile: "numeri",
        },
        {
          p: "Scrivi le risposte accanto alla medicina: nel foglio delle medicine della sezione Segui un genitore c'è una colonna apposta, e vale anche per te. Poi segna le date nel tuo piano esami: la pagina ti ricorda quando è il momento.",
        },
        { vai: { href: "/famiglia/segui-un-genitore/prende-molte-medicine#strumento", titolo: "Il foglio delle medicine", testo: "Nome, a che serve, quando si prende, chi l'ha prescritta: si stampa in una pagina." } },
      ],
    },
    {
      id: "il-prelievo",
      kicker: "Il giorno del prelievo",
      titolo: "Le medicine e il prelievo",
      blocchi: [
        {
          p: "Per la maggior parte degli esami le medicine si prendono come sempre. Ci sono eccezioni: per il TSH a volte si chiede di prendere la pastiglia della tiroide dopo il prelievo; per alcuni esami dei farmaci conta l'ora dell'ultima presa. Gli integratori con biotina (spesso per capelli e unghie) possono falsare alcuni esami, come il TSH: dillo al laboratorio. In ogni caso, niente cambi di testa propria: si chiede prima.",
        },
        { vai: { href: "/prevenzione/esami-di-base/il-giorno-del-prelievo#strumento", titolo: "Prima del prelievo, la tua lista", testo: "Scegli gli esami: ti diciamo digiuno, acqua, caffè e che cosa chiedere su medicine e integratori." } },
      ],
    },
    {
      id: "esenzione",
      kicker: "I costi",
      titolo: "Con una malattia cronica, spesso c'è l'esenzione",
      blocchi: [
        {
          p: "Per molte malattie croniche (come l'ipertensione con danno d'organo, il diabete, l'ipotiroidismo) il Servizio sanitario prevede un'esenzione dal ticket per gli esami di controllo collegati. Il codice di esenzione si chiede alla ASL con il documento del medico che indica la malattia, e va scritto sulla ricetta.",
        },
        { vai: { href: "/prevenzione/esami-di-base/quanto-costano", titolo: "Quanto costano gli esami", testo: "Ticket, prezzo senza ricetta ed esenzioni, spiegati con le fonti." } },
      ],
    },
  ],
  domande: [
    "Le medicine che prendo hanno bisogno di esami di controllo?",
    "Quali esami, e ogni quanto?",
    "Il giorno del prelievo prendo le medicine come sempre?",
    "Gli integratori che uso possono falsare qualche esame?",
    "Ho diritto a un'esenzione per gli esami di controllo?",
  ],
  faq: [
    { d: "Posso saltare la pastiglia la mattina del prelievo?", r: "Non di tua iniziativa. Quasi sempre le medicine si prendono come al solito; se per un esame serve cambiare l'orario, te lo dice il medico o il laboratorio." },
    { d: "Chi decide ogni quanto controllare?", r: "Chi ti prescrive la medicina. Se ne prendi tante da medici diversi, il medico di famiglia è la persona giusta per mettere insieme tutti i controlli." },
  ],
  correlate: ["il-giorno-del-prelievo", "quanto-costano", "come-si-prenota"],
  ricerche: ["esami di controllo farmaci", "esami per chi prende farmaci", "esenzione ticket malattia cronica", "biotina esami", "pastiglia tiroide prelievo"],
  fonti: [FDA_BIOTINA, SALUTE_RICETTA, ISS_TIROIDE, ISS_DIABETE],
  aggiornato: AGG,
  revisione: BOZZA,
};
