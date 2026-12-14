import type { ScreeningPagina } from "./schema";
import {
  ISS_SCREENING,
  ISS_SCREENING_2023,
  LOMBARDIA_HCV,
  LOMBARDIA_PROSTATA,
  LOMBARDIA_SCREENING,
  ONS,
  PIEMONTE_HCV,
  RISP,
  UE_2022,
  UK_COLON,
  UK_COLONSCOPIA,
  UK_RADIAZIONI,
  UK_SENO,
} from "./fonti";
import { NUMERI_COLONSCOPIA, NUMERI_FIT, NUMERI_RICHIAMO_SENO, NUMERI_SENO_BENEFICI } from "./numeri";

/**
 * Un programma di screening per pagina (12/12/2026): seno, collo dell'utero, colon retto, prostata, polmone, epatite C.
 * Età e intervalli: nazionali (ISS) e Lombardia (Regione Lombardia, letti il 12/12/2026); per le altre Regioni si
 * rimanda al centro screening. Ogni pagina ha il disegno dell'esame e, dove le fonti li danno, i numeri a pallini.
 */

const AGG = "2026-12-12";
const BOZZA = { stato: "bozza" } as const;

export const SENO_MAMMOGRAFIA: ScreeningPagina = {
  slug: "seno-mammografia",
  tipo: "programma",
  porta: "Seno: la mammografia",
  icona: "sc-seno",
  riga: "A che età arriva l'invito, com'è la mammografia passo per passo, che cosa può succedere dopo e quali sono i limiti.",
  seoTitle: "Screening del seno: la mammografia gratuita",
  metaDescription: "Screening mammografico: a che età arriva l'invito, ogni quanto, com'è l'esame, quanto fa male, cosa vuol dire un richiamo e quali sono benefici e limiti.",
  titolo: "La mammografia",
  em: "ogni due anni, con una lettera.",
  inBreve: [
    "In tutta Italia le donne dai 50 ai 69 anni ricevono ogni due anni l'invito per una mammografia gratuita; molte Regioni, come la Lombardia, l'hanno allargato dai 45 ai 74 anni.",
    "L'esame dura pochi minuti: il seno viene schiacciato tra due lastre per qualche secondo, può dare fastidio ma passa subito. Le immagini le leggono due radiologi.",
    "Su 100 donne, circa 4 vengono richiamate per un controllo in più e in 3 di loro non si trova un tumore. Lo screening ha anche un limite, la sovradiagnosi: lo spieghiamo con i numeri.",
  ],
  sezioni: [
    {
      id: "chi-e-quando",
      kicker: "L'invito",
      titolo: "Chi viene invitata, e ogni quanto",
      blocchi: [
        {
          p: "Lo screening mammografico è nei Livelli essenziali di assistenza dal 2017: vuol dire che ogni Regione deve offrirlo gratis, senza ricetta, alle donne dai 50 ai 69 anni, con una mammografia ogni due anni. Molte Regioni hanno allargato le età, seguendo anche la raccomandazione europea del 2022 che indica dai 45 ai 74 anni. In Lombardia, per esempio, l'invito arriva ogni anno dai 45 ai 49 anni e ogni due anni dai 50 ai 74. Nelle altre Regioni conviene chiedere al centro screening della propria ASL, perché le età cambiano.",
        },
        {
          tabella: {
            colonne: ["Età", "In tutta Italia", "In Lombardia"],
            righe: [
              ["45–49 anni", "Dipende dalla Regione", "Ogni anno"],
              ["50–69 anni", "Ogni 2 anni", "Ogni 2 anni"],
              ["70–74 anni", "Dipende dalla Regione", "Ogni 2 anni"],
              ["Dopo i 74 anni", "Fuori dal programma, si decide col medico", "Fuori dal programma, si decide col medico"],
            ],
          },
          nota: "Le donne con una storia familiare importante o una variante genetica nota seguono controlli diversi, decisi con il medico o un centro specializzato.",
        },
      ],
    },
    {
      id: "come-e-l-esame",
      kicker: "L'esame",
      titolo: "Com'è la mammografia, passo per passo",
      blocchi: [
        {
          punti: [
            "Ti spogli dalla vita in su in una cabina: per questo aiuta venire con gonna o pantaloni invece che con un vestito intero.",
            "La tecnica di radiologia ti fa appoggiare un seno alla volta su un ripiano e lo schiaccia piano con una lastra trasparente.",
            "Per ogni seno si fanno di solito due immagini, una dall'alto e una di lato. La compressione dura pochi secondi per immagine.",
            "Lo schiacciamento serve a vedere meglio con meno raggi. Se fa troppo male, dillo: la tecnica può aggiustare la pressione.",
            "In tutto sono pochi minuti. Non incontri il medico: le immagini le leggono dopo, separatamente, due radiologi.",
          ],
          stile: "numeri",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Da dire alla tecnica prima di cominciare",
            testo: "Se hai protesi al seno, un pacemaker, se sei in gravidanza o allatti, se hai avuto interventi al seno o se noti un nodulo o un cambiamento proprio in questi giorni. Sono informazioni che cambiano il modo di fare l'esame o il percorso.",
          },
        },
      ],
    },
    {
      id: "raggi",
      kicker: "I raggi",
      titolo: "E i raggi X?",
      blocchi: [
        {
          p: "La mammografia usa una dose bassa di raggi X. I programmi di screening l'hanno misurata con cura: il rischio che i raggi causino un tumore esiste in teoria, ma è molto più piccolo del numero di tumori che lo screening trova in tempo. Per questo le età di invito partono intorno ai 45–50 anni e non prima: nelle donne giovani il seno è più sensibile ai raggi e più denso, e il bilancio sarebbe meno favorevole. Una mammografia ogni uno o due anni dentro il programma non è un motivo per rinunciare.",
        },
      ],
    },
    {
      id: "i-numeri",
      kicker: "I numeri",
      titolo: "Che cosa può succedere dopo, su 100 e su 1.000 donne",
      blocchi: [
        {
          p: "La gran parte delle donne riceve una lettera con scritto che non c'è niente da approfondire, e il prossimo invito alla scadenza. Una piccola parte viene richiamata per un'ecografia, altre immagini o a volte un piccolo prelievo con l'ago: il richiamo chiarisce quasi sempre che si trattava di una zona più fitta o di una cisti. Lo screening salva vite, ma ha anche un limite che è giusto conoscere: trova anche tumori piccoli che non avrebbero mai dato problemi, e che oggi si curano lo stesso perché nessuno sa distinguerli.",
        },
        { vai: { href: "/prevenzione/screening/mi-hanno-richiamato", titolo: "Se ti richiamano", testo: "Che cosa vuol dire, quali esami seguono e come affrontare l'attesa." } },
      ],
    },
    {
      id: "seno-denso",
      kicker: "Nel referto",
      titolo: "Seno denso, e le altre parole del referto",
      blocchi: [
        {
          p: "Nel referto a volte compare la «densità» del seno, indicata con lettere o numeri. Un seno denso ha più ghiandola e meno grasso: è frequente, soprattutto prima della menopausa, e rende la mammografia un po' meno facile da leggere. Non è una malattia. Se nel referto è segnalato, è una buona domanda da portare al medico di famiglia, che valuta insieme alla tua storia se serve qualcosa in più, come un'ecografia. Le altre parole del referto le trovi spiegate nella guida alla mammografia.",
        },
        { vai: { href: "/guide/mammografia", titolo: "Guida al referto della mammografia", testo: "Le parole del referto, una per una: densità, BI-RADS, calcificazioni, noduli." } },
      ],
    },
  ],
  domande: [
    "Con la mia storia familiare, lo screening della Regione basta o servono controlli diversi?",
    "Nel referto c'è scritto «seno denso»: serve un'ecografia in più?",
    "Ho le protesi: come si fa la mammografia nel mio caso?",
    "Ho più di 74 anni: ha senso continuare a farla?",
  ],
  faq: [
    {
      d: "La mammografia fa male?",
      r: "Molte donne la trovano fastidiosa, alcune dolorosa, per pochi secondi per immagine. Aiuta prenotarla lontano dai giorni prima del ciclo, quando il seno è più sensibile, e dire alla tecnica se fa troppo male.",
    },
    {
      d: "L'ecografia non basta al posto della mammografia?",
      r: "Nello screening no: la mammografia è l'esame che ha dimostrato di ridurre i morti per tumore al seno. L'ecografia si aggiunge in casi precisi, per esempio dopo un richiamo o con un seno molto denso, su indicazione del medico.",
    },
    {
      d: "Ho trovato un nodulo, aspetto l'invito?",
      r: "No. Lo screening è per chi non ha disturbi. Un nodulo nuovo, una retrazione del capezzolo, una secrezione con sangue o un cambiamento della pelle si raccontano subito al medico di famiglia, che prescrive gli esami con la ricetta.",
    },
  ],
  correlate: ["mi-hanno-richiamato", "numeri-onesti", "un-familiare-ha-avuto-un-tumore", "ho-piu-di-70-anni"],
  ricerche: ["mammografia", "screening mammografico", "mammografia gratuita", "mammografia età", "mammografia fa male", "seno denso", "tumore al seno prevenzione", "mammografia ogni quanto"],
  fonti: [ISS_SCREENING, LOMBARDIA_SCREENING, UE_2022, UK_SENO, UK_RADIAZIONI, ONS],
  aggiornato: AGG,
  revisione: BOZZA,
  autovalutazione: "che-cosa-mi-spetta",
  esame: "mammografia",
  numeri: [NUMERI_RICHIAMO_SENO, NUMERI_SENO_BENEFICI],
};

export const COLLO_DELL_UTERO_TEST_HPV: ScreeningPagina = {
  slug: "collo-dell-utero-test-hpv",
  tipo: "programma",
  porta: "Collo dell'utero: HPV e Pap test",
  icona: "sc-utero",
  riga: "Pap test fino a 29 anni, test HPV dai 30 ai 64: come funziona, che cosa vuol dire un risultato positivo e che cosa succede dopo.",
  seoTitle: "Test HPV e Pap test: lo screening gratuito",
  metaDescription: "Screening del collo dell'utero: Pap test ogni 3 anni dai 25 ai 29, test HPV ogni 5 anni dai 30 ai 64. Com'è l'esame e che cosa vuol dire un HPV positivo.",
  titolo: "HPV e Pap test",
  em: "lo stesso prelievo, due modi di leggerlo.",
  inBreve: [
    "Le donne dai 25 ai 64 anni ricevono l'invito gratuito: dai 25 ai 29 anni il Pap test ogni 3 anni, dai 30 ai 64 il test HPV ogni 5 anni.",
    "L'esame è lo stesso: un piccolo prelievo dal collo dell'utero, con lo speculum, che dura pochi minuti. Cambia che cosa si cerca nel campione.",
    "Un test HPV positivo dice che il virus c'è, non che ci sono lesioni: sullo stesso campione si fa il Pap test e solo se serve si passa alla colposcopia.",
  ],
  sezioni: [
    {
      id: "chi-e-quando",
      kicker: "L'invito",
      titolo: "Chi viene invitata, e con quale esame",
      blocchi: [
        {
          p: "Quasi tutti i tumori del collo dell'utero sono causati da un'infezione persistente da alcuni tipi di papilloma virus umano, l'HPV. Il virus è molto comune e nella maggior parte delle persone se ne va da solo in uno o due anni. Quando resta, in anni può causare cambiamenti nelle cellule, che lo screening trova e che si curano prima che diventino un tumore. Per questo lo screening del collo dell'utero è uno dei più efficaci che esistano.",
        },
        {
          tabella: {
            colonne: ["Età", "Esame", "Ogni quanto"],
            righe: [
              ["25–29 anni", "Pap test (si guardano le cellule)", "Ogni 3 anni"],
              ["30–64 anni", "Test HPV (si cerca il virus)", "Ogni 5 anni"],
            ],
          },
          nota: "In Lombardia il Pap test dai 25 ai 29 anni è per chi non ha fatto il vaccino anti-HPV entro i 15 anni; chi l'ha fatto in tempo comincia di solito a 30 anni con il test HPV. La tua lettera dice quale esame ti spetta.",
        },
        {
          p: "Prima dei 30 anni si usa il Pap test perché le infezioni da HPV sono molto frequenti e quasi sempre passano da sole: cercare il virus porterebbe a tanti controlli inutili. Dopo i 30 anni il test HPV è più sensibile del Pap test, e un risultato negativo protegge così a lungo da permettere di ripeterlo ogni cinque anni invece che ogni tre.",
        },
      ],
    },
    {
      id: "come-e-l-esame",
      kicker: "L'esame",
      titolo: "Com'è il prelievo",
      blocchi: [
        {
          punti: [
            "Lo fa un'ostetrica o una ginecologa, in un ambulatorio o in un consultorio. Ti spogli dalla vita in giù e ti stendi sul lettino.",
            "Si inserisce lo speculum, uno strumento che apre un poco la vagina per vedere il collo dell'utero. Può dare fastidio, di solito non fa male.",
            "Con una piccola spatola e uno spazzolino si raccolgono alcune cellule. Dura pochi secondi.",
            "Il campione va in laboratorio: si cerca il virus, o si guardano le cellule al microscopio, a seconda dell'età.",
          ],
          stile: "numeri",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Nei due giorni prima, se possibile",
            testo: "Niente rapporti, lavande, ovuli o creme vaginali, che possono disturbare la lettura. Meglio evitare i giorni del ciclo: se arriva proprio il giorno dell'appuntamento, chiama per spostarlo. Se sei in gravidanza dillo prima: l'esame si può fare, ma si decide insieme quando.",
          },
        },
      ],
    },
    {
      id: "se-e-positivo",
      kicker: "Il risultato",
      titolo: "Se il test HPV è positivo",
      blocchi: [
        {
          p: "Un test HPV positivo è frequente e nella maggior parte dei casi l'infezione se ne va da sola. Per sapere se ha già cambiato qualcosa nelle cellule, il laboratorio fa il Pap test sullo stesso campione, senza un nuovo prelievo. Da lì il percorso è uno dei due che trovi qui sotto, ed è sempre gratuito dentro il programma.",
        },
        {
          punti: [
            "HPV positivo e Pap test senza alterazioni: si ripete il test HPV dopo un anno, per vedere se il virus se n'è andato.",
            "HPV positivo e Pap test con alterazioni: si fa la colposcopia, cioè la ginecologa guarda il collo dell'utero con una lente e, se serve, preleva un pezzetto di tessuto.",
            "Se la colposcopia trova lesioni di alto grado, si tolgono con un piccolo intervento ambulatoriale. Dopo, i controlli sono più frequenti per qualche anno.",
          ],
          stile: "segni",
        },
        { vai: { href: "/guide/pap-test-e-hpv-test", titolo: "Guida al referto del Pap test e del test HPV", testo: "ASC-US, L-SIL, H-SIL, tipi di HPV: che cosa vogliono dire le sigle." } },
      ],
    },
    {
      id: "vaccino",
      kicker: "Il vaccino",
      titolo: "Vaccinata contro l'HPV? Lo screening serve lo stesso",
      blocchi: [
        {
          p: "Il vaccino protegge dai tipi di HPV che causano la maggior parte dei tumori, ma non da tutti. Chi è vaccinata continua lo screening, anche se in alcune Regioni comincia più tardi. In Lombardia il vaccino è offerto gratis anche alle donne fino a 30 anni e viene proposto all'invito per lo screening dei 25 anni.",
        },
        { vai: { href: "/prevenzione/screening/vaccino-hpv", titolo: "Il vaccino anti-HPV", testo: "A chi si offre, fino a che età è gratuito, ragazzi compresi." } },
      ],
    },
  ],
  domande: [
    "Il mio test HPV è positivo ma il Pap test no: che cosa vuol dire per me?",
    "Ho fatto il vaccino anti-HPV: a che età comincio lo screening?",
    "Dopo un intervento al collo dell'utero, come cambiano i controlli?",
    "Ho più di 64 anni e non ho mai fatto lo screening: ha senso farlo ora?",
  ],
  faq: [
    {
      d: "L'HPV positivo vuol dire che il mio partner mi ha tradita?",
      r: "No. L'infezione può restare silenziosa per anni prima di essere trovata, quindi un test positivo oggi non dice quando né da chi è arrivata. È un virus comunissimo: la maggior parte delle persone lo incontra almeno una volta nella vita.",
    },
    {
      d: "Ogni 5 anni non è troppo poco?",
      r: "No, per chi ha un test HPV negativo. Il virus impiega molti anni a causare lesioni importanti, e un test negativo protegge più a lungo di un Pap test negativo. Ripeterlo più spesso aggiungerebbe controlli inutili, non sicurezza.",
    },
    {
      d: "Ho perdite di sangue dopo i rapporti. Aspetto l'invito?",
      r: "No. Perdite di sangue dopo i rapporti, tra un ciclo e l'altro o dopo la menopausa vanno raccontate al medico o alla ginecologa, senza aspettare lo screening.",
    },
  ],
  correlate: ["vaccino-hpv", "mi-hanno-richiamato", "quando-non-aspettare"],
  ricerche: ["pap test", "test hpv", "hpv positivo", "screening cervicale", "collo dell'utero", "colposcopia", "pap test ogni quanto", "papilloma virus"],
  fonti: [ISS_SCREENING, LOMBARDIA_SCREENING, UE_2022, ISS_SCREENING_2023],
  aggiornato: AGG,
  revisione: BOZZA,
  autovalutazione: "che-cosa-mi-spetta",
  esame: "hpv",
};

export const COLON_RETTO_SANGUE_OCCULTO: ScreeningPagina = {
  slug: "colon-retto-sangue-occulto",
  tipo: "programma",
  porta: "Colon retto: il sangue occulto",
  icona: "sc-colon",
  riga: "Un kit da ritirare in farmacia ogni due anni: come si usa, che cosa vuol dire un risultato positivo e com'è la colonscopia.",
  seoTitle: "Sangue occulto nelle feci: lo screening",
  metaDescription: "Screening del colon retto: test del sangue occulto ogni 2 anni dai 50 ai 69 anni, fino a 74 in molte Regioni. Come si usa il kit e cosa succede se è positivo.",
  titolo: "Il sangue occulto",
  em: "un kit, a casa, ogni due anni.",
  inBreve: [
    "Donne e uomini dai 50 ai 69 anni, in molte Regioni fino ai 74, ricevono ogni due anni l'invito a fare il test del sangue occulto nelle feci, gratis.",
    "Il kit si ritira in farmacia e si usa a casa in un minuto, senza diete. In Lombardia lo si può chiedere in farmacia anche senza la lettera.",
    "Su 100 persone, 2 o 3 hanno un risultato positivo e fanno la colonscopia. Quasi sempre la causa sono polipi o altro, che si tolgono o si curano.",
  ],
  sezioni: [
    {
      id: "chi-e-quando",
      kicker: "L'invito",
      titolo: "Chi viene invitato, e perché ogni due anni",
      blocchi: [
        {
          p: "La maggior parte dei tumori del colon retto nasce da un polipo, una piccola escrescenza della parete dell'intestino che cresce in molti anni senza dare disturbi. Polipi e tumori iniziali possono perdere piccole quantità di sangue, invisibili a occhio nudo: il test le cerca nelle feci. Se il test è positivo, la colonscopia trova la causa e spesso toglie i polipi nello stesso esame, prima che diventino un tumore. Per questo lo screening del colon non solo trova i tumori presto, ma ne evita una parte.",
        },
        {
          tabella: {
            colonne: ["Chi", "In tutta Italia", "In Lombardia"],
            righe: [
              ["Donne e uomini 50–69 anni", "Test ogni 2 anni", "Test ogni 2 anni"],
              ["70–74 anni", "Dipende dalla Regione", "Test ogni 2 anni"],
              ["Dove si ritira il kit", "Farmacia o centro indicato nella lettera", "In farmacia, anche senza lettera"],
            ],
          },
          nota: "Chi ha avuto un tumore del colon, polipi importanti, una malattia infiammatoria intestinale o familiari stretti con un tumore del colon segue di solito controlli diversi, con la colonscopia.",
        },
      ],
    },
    {
      id: "come-si-usa",
      kicker: "Il kit",
      titolo: "Come si usa il kit, in un minuto",
      blocchi: [
        {
          punti: [
            "Scrivi sull'etichetta nome e data, se il kit lo chiede.",
            "Raccogli le feci in modo che non tocchino l'acqua del water: aiuta un foglio di carta igienica steso sull'acqua, o un contenitore pulito.",
            "Apri la provetta, gratta la superficie delle feci con il bastoncino in più punti e richiudi bene. Non serve riempirlo.",
            "Riporta la provetta in farmacia o al centro indicato entro i giorni scritti nelle istruzioni, tenendola al fresco se richiesto.",
          ],
          stile: "numeri",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Niente dieta, qualche attenzione",
            testo: "Il test di oggi è immunochimico: cerca solo sangue umano, quindi carne e verdure non lo disturbano. Se hai il ciclo, emorroidi che sanguinano o sangue nelle urine, aspetta qualche giorno che passino. Chi prende farmaci per il sangue fa il test come tutti, senza toccare la cura.",
          },
        },
      ],
    },
    {
      id: "i-numeri",
      kicker: "I numeri",
      titolo: "Se il risultato è positivo",
      blocchi: [
        {
          p: "Positivo vuol dire che nelle feci c'è una traccia di sangue, non che c'è un tumore. Il centro screening ti chiama per proporti la colonscopia, gratuita e dentro il programma, con un colloquio prima per spiegarti la preparazione e chiederti dei farmaci che prendi. La colonscopia è l'esame in cui un tubicino sottile con una telecamera percorre l'intestino: si fa di solito con un sedativo, dura circa mezz'ora e permette di togliere i polipi subito. Nei giorni prima si segue una dieta leggera e si beve un lassativo che pulisce l'intestino: è la parte che i più trovano faticosa.",
        },
        { vai: { href: "/guide/colonscopia", titolo: "Guida al referto della colonscopia", testo: "Polipi, adenomi, displasia, diverticoli: le parole del referto spiegate." } },
      ],
    },
    {
      id: "se-e-negativo",
      kicker: "Il negativo",
      titolo: "Se il risultato è negativo",
      blocchi: [
        {
          p: "Ricevi la lettera o il referto sul Fascicolo sanitario, e il prossimo invito arriva dopo due anni. Il test va ripetuto proprio perché un polipo non sanguina sempre: farlo con regolarità aumenta le probabilità di trovarlo. Un test negativo non è una garanzia per i disturbi che compaiono dopo: sangue rosso nelle feci, un cambiamento delle abitudini intestinali che dura settimane, una stanchezza o un dimagrimento senza motivo si raccontano al medico, anche con un test negativo recente.",
        },
      ],
    },
  ],
  domande: [
    "Con i miei familiari, il sangue occulto basta o serve la colonscopia?",
    "Prendo farmaci che fluidificano il sangue: come mi preparo alla colonscopia?",
    "Mi hanno tolto dei polipi: quando devo rifare la colonscopia?",
    "Ho emorroidi che sanguinano spesso: quando è meglio fare il test?",
  ],
  faq: [
    {
      d: "Posso comprare il test in farmacia e farlo da solo?",
      r: "Dentro il programma il kit è gratuito e il risultato è seguito dal centro screening, che organizza la colonscopia se serve. I test venduti liberamente non hanno questo percorso: un risultato positivo va comunque portato al medico.",
    },
    {
      d: "Perché non fanno subito la colonscopia a tutti?",
      r: "Perché è un esame più impegnativo, con una preparazione faticosa e rischi piccoli ma presenti. Il test del sangue occulto permette di proporla solo alle poche persone che ne hanno bisogno.",
    },
    {
      d: "La colonscopia è pericolosa?",
      r: "I rischi sono piccoli: nei dati inglesi una trasfusione per sanguinamento circa ogni 2.500 esami e una perforazione circa ogni 1.700. Prima dell'esame te ne parlano e ti chiedono il consenso.",
    },
  ],
  correlate: ["mi-hanno-richiamato", "numeri-onesti", "un-familiare-ha-avuto-un-tumore", "quando-non-aspettare"],
  ricerche: ["sangue occulto", "sangue occulto feci", "kit sangue occulto", "screening colon retto", "tumore colon prevenzione", "colonscopia", "sof positivo", "test fit"],
  fonti: [ISS_SCREENING, LOMBARDIA_SCREENING, UE_2022, UK_COLON, UK_COLONSCOPIA],
  aggiornato: AGG,
  revisione: BOZZA,
  autovalutazione: "che-cosa-mi-spetta",
  esame: "fit",
  numeri: [NUMERI_FIT, NUMERI_COLONSCOPIA],
};

export const PROSTATA_PSA: ScreeningPagina = {
  slug: "prostata-psa",
  tipo: "programma",
  porta: "Prostata: il PSA",
  icona: "sc-prostata",
  riga: "In Lombardia c'è un programma organizzato per gli uomini dai 50 ai 69 anni. Altrove si decide col medico: pro e contro, senza fretta.",
  seoTitle: "Screening della prostata con il PSA",
  metaDescription: "Screening della prostata: il programma lombardo per gli uomini dai 50 ai 69 anni, come funziona il PSA gratuito, cosa succede dopo e i limiti del test.",
  titolo: "Il PSA",
  em: "un esame da scegliere sapendo.",
  inBreve: [
    "Il PSA è un esame del sangue. Non è uno screening nazionale: in Lombardia, dal 2025, c'è un programma organizzato per gli uomini dai 50 ai 69 anni.",
    "Un PSA alto non vuol dire tumore: sale anche con l'ingrossamento benigno della prostata, un'infiammazione o un'infezione. Per questo i programmi nuovi aggiungono la risonanza.",
    "Il limite più grande è la sovradiagnosi: il PSA trova anche tumori lenti che non avrebbero mai dato problemi. Fuori dai programmi si decide con il medico.",
  ],
  sezioni: [
    {
      id: "perche-diverso",
      kicker: "Perché è diverso",
      titolo: "Perché il PSA non è come la mammografia",
      blocchi: [
        {
          p: "Il PSA è una proteina prodotta dalla prostata, che si misura con un normale prelievo di sangue. Sale con il tumore della prostata, ma anche con l'età, con l'ingrossamento benigno della prostata che hanno molti uomini dopo i 50 anni, con un'infiammazione, un'infezione, dopo un giro in bicicletta o un'eiaculazione nei giorni prima. Molti tumori della prostata, poi, crescono così piano che non avrebbero mai dato disturbi nella vita di un uomo. Usare il PSA a tappeto, da solo, porta quindi a molti esami e a cure non necessarie. Per questo per anni non è stato offerto come screening organizzato.",
        },
        {
          p: "Le cose stanno cambiando. Nel 2022 l'Unione europea ha raccomandato di provare programmi organizzati che uniscono il PSA e la risonanza magnetica, fino ai 70 anni, per ridurre biopsie e cure inutili. La Lombardia è partita con uno di questi programmi.",
        },
      ],
    },
    {
      id: "in-lombardia",
      kicker: "In Lombardia",
      titolo: "Come funziona il programma lombardo",
      blocchi: [
        {
          punti: [
            "È per gli uomini residenti dai 50 ai 69 anni: si comincia dal compleanno dei 50 e si può entrare fino ai 70.",
            "Si compila un questionario sul Fascicolo sanitario elettronico. Se si rientra nel programma, si riceve un voucher.",
            "Con il voucher si fa il prelievo del PSA in un punto prelievi entro 30 giorni: gratis, senza ricetta.",
            "Non si entra se si è fatto un PSA negli ultimi due anni o se si è già seguiti per la prostata.",
          ],
          stile: "numeri",
        },
        {
          tabella: {
            colonne: ["Risultato del PSA", "Che cosa succede dopo"],
            righe: [
              ["Sotto 1, senza familiari con tumore della prostata", "Nuovo PSA dopo 5 anni"],
              ["Tra 1 e 3", "Nuovo PSA dopo 2 anni"],
              ["3 o più, oppure un padre o un fratello con tumore della prostata", "Visita urologica prenotata dalla ATS; se serve risonanza e, solo dopo, biopsia"],
            ],
          },
          nota: "Soglie del programma di Regione Lombardia, lette il 12/12/2026. Non sono soglie per leggere un PSA fatto fuori dal programma: quello lo legge il medico con la tua storia.",
        },
      ],
    },
    {
      id: "fuori-lombardia",
      kicker: "Nelle altre Regioni",
      titolo: "Se vivi fuori dalla Lombardia",
      blocchi: [
        {
          p: "Nella maggior parte delle Regioni il PSA non arriva con una lettera. Si può fare su richiesta del medico di famiglia, ed è una scelta da prendere insieme, sapendo che cosa può succedere dopo: se il PSA è alto, si passa a una visita urologica, spesso a una risonanza, a volte a una biopsia; se si trova un tumore lento, si può scegliere di tenerlo sotto controllo invece di operare. Ha più senso parlarne se in famiglia un padre o un fratello hanno avuto un tumore della prostata, soprattutto da giovani, o se in famiglia ci sono varianti genetiche come BRCA2.",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "I disturbi a urinare non sono screening",
            testo: "Urinare spesso, di notte, con un getto debole, è molto comune dopo i 50 anni e il più delle volte dipende dall'ingrossamento benigno. Sangue nelle urine o nello sperma, dolore alle ossa o un calo di peso senza motivo invece vanno raccontati al medico senza aspettare.",
          },
        },
        { vai: { href: "/guide/psa", titolo: "Guida al referto del PSA", testo: "PSA totale, libero, rapporto: che cosa vogliono dire, con le domande per il medico." } },
      ],
    },
  ],
  domande: [
    "Con la mia storia familiare, ha senso che io faccia il PSA, e da che età?",
    "Se il PSA è alto, quali sono i passi dopo e quanto tempo passa?",
    "Se trovano un tumore piccolo e lento, posso scegliere di tenerlo solo sotto controllo?",
    "I miei disturbi a urinare c'entrano con il PSA?",
  ],
  faq: [
    {
      d: "Il PSA alto vuol dire tumore?",
      r: "No. Il PSA sale anche con l'età, con l'ingrossamento benigno della prostata, con infiammazioni e infezioni. Un valore alto porta a una visita e a volte a una risonanza; la diagnosi viene solo dalla biopsia, che oggi si fa meno spesso grazie alla risonanza.",
    },
    {
      d: "Prima del prelievo devo fare attenzione a qualcosa?",
      r: "Di solito si evitano nei due giorni prima l'eiaculazione e i giri lunghi in bicicletta o moto, che possono alzare un poco il valore. Se hai un'infezione urinaria in corso, meglio rimandare.",
    },
    {
      d: "Il programma lombardo è a pagamento?",
      r: "No. Dentro il programma il prelievo del PSA con il voucher è gratuito e non serve la ricetta; anche la visita urologica e gli esami che seguono sono organizzati dalla ATS.",
    },
  ],
  correlate: ["esami-da-decidere-col-medico", "un-familiare-ha-avuto-un-tumore", "numeri-onesti"],
  ricerche: ["psa", "screening prostata", "psa gratuito", "psa lombardia", "tumore prostata prevenzione", "psa alto", "esame prostata", "voucher psa"],
  fonti: [LOMBARDIA_PROSTATA, UE_2022, ISS_SCREENING],
  aggiornato: AGG,
  revisione: BOZZA,
  autovalutazione: "che-cosa-mi-spetta",
  esame: "psa",
};

export const POLMONE_TAC: ScreeningPagina = {
  slug: "polmone-tac",
  tipo: "programma",
  porta: "Polmone: la TAC per i fumatori",
  icona: "sc-polmone",
  riga: "Una TAC a bassa dose per forti fumatori ed ex fumatori: chi può accedere, com'è l'esame e perché va insieme allo smettere di fumare.",
  seoTitle: "Screening del polmone con TAC a bassa dose",
  metaDescription: "Screening del tumore del polmone: la TAC a bassa dose gratuita per forti fumatori ed ex fumatori con la Rete italiana screening polmonare. Chi, come e dove.",
  titolo: "La TAC del polmone",
  em: "per chi ha fumato tanto.",
  inBreve: [
    "Non è uno screening per tutti: è per forti fumatori ed ex fumatori, di solito dai 55 ai 74 anni. In Italia lo offre gratis la Rete italiana screening polmonare (RISP).",
    "L'esame è una TAC a bassa dose, senza mezzo di contrasto, che dura pochi secondi. Va sempre insieme a un aiuto per smettere di fumare.",
    "È un programma ancora in fase di studio e i posti sono nei centri della rete: ci si iscrive sul sito del programma o si chiede al centro screening della propria ATS.",
  ],
  sezioni: [
    {
      id: "per-chi",
      kicker: "Per chi",
      titolo: "Per chi è pensato",
      blocchi: [
        {
          p: "Il tumore del polmone si scopre spesso tardi, perché all'inizio non dà disturbi. Gli studi hanno mostrato che nei forti fumatori una TAC a bassa dose fatta con regolarità trova tumori piccoli, quando si possono ancora operare, e riduce i morti. Nelle persone che non hanno mai fumato o che hanno fumato poco il bilancio non è favorevole: il rischio di tumore è più basso e i falsi allarmi pesano di più. Per questo l'accesso è riservato a chi ha fumato tanto e a lungo, anche se ha smesso da qualche anno. I criteri precisi, età, quante sigarette per quanti anni, da quanto si è smesso, li verifica il centro con un questionario.",
        },
        {
          punti: [
            "Si entra dal sito del programma RISP, compilando il questionario e scegliendo il centro più vicino.",
            "In Lombardia si può chiedere anche al centro screening della propria ATS, che indica i centri della Regione.",
            "Dentro il programma la TAC e il percorso per smettere di fumare sono gratuiti.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "come-e-l-esame",
      kicker: "L'esame",
      titolo: "Com'è la TAC a bassa dose",
      blocchi: [
        {
          p: "Ti stendi su un lettino che scorre dentro un grande anello aperto. Ti chiedono di trattenere il respiro per qualche secondo mentre l'apparecchio gira intorno al torace. Non ci sono aghi né mezzo di contrasto e non serve essere a digiuno. I raggi usati sono molto meno di quella di una TAC normale. Le immagini le legge un radiologo esperto, e se compare un piccolo nodulo, cosa frequente e quasi sempre innocua, di solito si ripete la TAC dopo alcuni mesi per vedere se cambia, invece di fare subito altri esami.",
        },
        { vai: { href: "/guide/tac-tomografia-computerizzata", titolo: "Guida al referto della TAC", testo: "Noduli, millimetri, «da rivalutare»: le parole del referto spiegate." } },
      ],
    },
    {
      id: "smettere",
      kicker: "Il fumo",
      titolo: "Lo screening va insieme allo smettere di fumare",
      blocchi: [
        {
          p: "Smettere di fumare resta la cosa che fa più differenza per i polmoni, a qualunque età. Per questo i programmi di screening del polmone offrono sempre, insieme alla TAC, un percorso con i centri antifumo: colloqui, a volte farmaci prescritti dal medico, il sostegno di un gruppo. Una TAC senza niente da segnalare non vuol dire che il fumo non abbia fatto danni: è un buon momento per provare a smettere, non un motivo per continuare.",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Questi disturbi non aspettano lo screening",
            testo: "Una tosse che cambia o non passa da settimane, sangue nel catarro, fiato corto che peggiora, dolore al torace o un dimagrimento senza motivo: chi fuma o ha fumato ne parla subito con il medico di famiglia.",
          },
        },
      ],
    },
  ],
  domande: [
    "Con quanto ho fumato, rientro nei criteri del programma?",
    "Ho smesso da anni: ha ancora senso per me la TAC?",
    "Se trovano un piccolo nodulo, che cosa succede dopo?",
    "Quali aiuti ci sono vicino a me per smettere di fumare?",
  ],
  faq: [
    {
      d: "Posso fare la TAC al polmone in privato ogni anno?",
      r: "Fuori da un programma è una scelta da fare con il medico: senza un percorso organizzato, un piccolo nodulo innocuo può portare a esami ripetuti e ansia. Nei programmi la lettura e i passi dopo seguono regole precise.",
    },
    {
      d: "Non ho mai fumato ma ho paura del tumore al polmone. Posso entrare?",
      r: "No, i programmi sono per chi ha fumato tanto. Per le altre persone il bilancio tra benefici e falsi allarmi non è favorevole. Se hai disturbi o sei stato esposto a lungo a sostanze come l'amianto, parlane con il medico.",
    },
    {
      d: "Quanto costa?",
      r: "Dentro la Rete italiana screening polmonare la TAC e il percorso per smettere di fumare sono gratuiti.",
    },
  ],
  correlate: ["esami-da-decidere-col-medico", "quando-non-aspettare", "numeri-onesti"],
  ricerche: ["screening polmone", "tac polmone fumatori", "tac bassa dose", "risp", "tumore polmone prevenzione", "programma risp", "smettere di fumare"],
  fonti: [RISP, UE_2022, LOMBARDIA_SCREENING, ISS_SCREENING],
  aggiornato: AGG,
  revisione: BOZZA,
  autovalutazione: "che-cosa-mi-spetta",
  esame: "tac",
};

export const EPATITE_C: ScreeningPagina = {
  slug: "epatite-c",
  tipo: "programma",
  porta: "Epatite C: un prelievo, una volta",
  icona: "sc-fegato",
  riga: "Per i nati dal 1969 al 1989: un esame del sangue gratuito, una volta, per un virus che oggi si elimina con alcune settimane di pastiglie.",
  seoTitle: "Screening gratuito dell'epatite C",
  metaDescription: "Screening dell'epatite C: un esame del sangue gratuito, senza ricetta, per chi è nato tra il 1969 e il 1989. Perché farlo, dove, e cosa succede se è positivo.",
  titolo: "L'epatite C",
  em: "un prelievo, una volta nella vita.",
  inBreve: [
    "Il virus dell'epatite C può restare silenzioso per decenni mentre danneggia il fegato. Oggi ci sono cure in pastiglie che lo eliminano nella grande maggioranza delle persone.",
    "Per questo c'è uno screening gratuito, una sola volta, per chi è nato tra il 1969 e il 1989 e non è mai stato curato per l'epatite C.",
    "In Lombardia e in Piemonte si fa con un prelievo di sangue, ad accesso diretto, senza ricetta. Se è positivo, si cerca il virus e si viene indirizzati a un centro.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché",
      titolo: "Perché uno screening per un virus",
      blocchi: [
        {
          p: "L'epatite C si trasmette con il sangue: in passato con trasfusioni, siringhe e strumenti non sterilizzati, tatuaggi e piercing fatti senza attenzione, più raramente con i rapporti sessuali. Molte persone l'hanno presa anni fa senza accorgersene. Il virus può restare nel fegato per decenni senza disturbi, mentre lentamente lo infiamma fino alla cirrosi o a un tumore del fegato. Trovarlo presto permette di curarlo prima che faccia danni, e di evitare di trasmetterlo. Le cure di oggi sono pastiglie da prendere per alcune settimane, ben tollerate, prescritte dai centri specialistici del servizio sanitario.",
        },
      ],
    },
    {
      id: "chi-e-dove",
      kicker: "Chi e dove",
      titolo: "Chi può farlo, e dove",
      blocchi: [
        {
          punti: [
            "Le persone nate tra il 1969 e il 1989 iscritte al servizio sanitario, che non sono mai state curate per l'epatite C.",
            "Le persone seguite dai servizi per le dipendenze e quelle in carcere, a qualunque età, con percorsi dedicati.",
            "In Lombardia si va direttamente a un punto prelievi che aderisce, con la tessera sanitaria, senza ricetta e senza pagare.",
            "In Piemonte e nelle altre Regioni le modalità cambiano: il medico di famiglia o il sito della Regione dicono dove andare.",
          ],
          stile: "segni",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Si può fare insieme ad altri esami",
            testo: "Se hai già in programma un prelievo per altri motivi, puoi chiedere al punto prelievi di aggiungere l'esame per l'epatite C dello screening: in molte Regioni si fa sullo stesso prelievo, senza una seconda puntura.",
          },
        },
      ],
    },
    {
      id: "il-risultato",
      kicker: "Il risultato",
      titolo: "Che cosa vuol dire il risultato",
      blocchi: [
        {
          tabella: {
            colonne: ["Risultato", "Che cosa vuol dire", "Che cosa succede dopo"],
            righe: [
              ["Anticorpi assenti", "Il virus non è stato incontrato", "Niente: lo screening non va ripetuto"],
              ["Anticorpi presenti, virus assente", "Il virus è stato incontrato in passato e il corpo l'ha eliminato", "Di solito niente; ne parli con il medico"],
              ["Anticorpi presenti, virus presente", "L'infezione è in corso", "Il medico ti indirizza a un centro per la cura"],
            ],
          },
          nota: "Il primo esame cerca gli anticorpi. Se ci sono, si cerca il virus con un secondo esame, spesso sullo stesso campione di sangue.",
        },
        {
          p: "Un'infezione in corso si cura gratuitamente, con pastiglie per alcune settimane, nei centri specialistici di epatologia o malattie infettive. Dopo la cura si controlla che il virus non ci sia più e, se il fegato era già danneggiato, si continuano i controlli. Avere eliminato il virus non protegge da una nuova infezione: le attenzioni con siringhe, rasoi e tatuaggi restano.",
        },
      ],
    },
  ],
  domande: [
    "Sono nato in quegli anni: dove faccio il prelievo vicino a casa?",
    "Ho gli anticorpi ma non il virus: serve qualche controllo?",
    "Il mio partner deve fare l'esame anche lui?",
    "Dopo la cura, quali controlli del fegato servono?",
  ],
  faq: [
    {
      d: "Sono nato nel 1965. Posso farlo lo stesso?",
      r: "Il programma gratuito senza ricetta è per i nati dal 1969 al 1989. Se sei nato prima o dopo e hai avuto trasfusioni prima degli anni '90, interventi, tatuaggi in ambienti non sicuri o altri motivi di rischio, chiedi al medico di famiglia: l'esame si può prescrivere.",
    },
    {
      d: "Ho fatto l'esame anni fa ed era negativo. Lo rifaccio?",
      r: "Se nel frattempo non hai avuto occasioni di rischio, di solito no. Dillo al punto prelievi o al medico, che valuta se ha senso ripeterlo.",
    },
    {
      d: "Esiste un vaccino per l'epatite C?",
      r: "No. Esiste per l'epatite B, non per la C. Per questo conta trovare e curare le infezioni nascoste.",
    },
  ],
  correlate: ["esami-da-decidere-col-medico", "miti-e-paure", "l-invito-non-arriva"],
  ricerche: ["epatite c", "screening epatite c", "hcv", "test epatite c gratuito", "nati 1969 1989", "anticorpi hcv", "epatite c cura"],
  fonti: [LOMBARDIA_HCV, PIEMONTE_HCV, ISS_SCREENING],
  aggiornato: AGG,
  revisione: BOZZA,
  autovalutazione: "che-cosa-mi-spetta",
  esame: "hcv",
};
