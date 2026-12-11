import type { StressPagina } from "./schema";
import {
  EMA_RODIOLA,
  INPS_BONUS,
  LIVERTOX_ASHWAGANDHA,
  LOMBARDIA_SALUTE_MENTALE,
  NHS_ALLEVIARE,
  NHS_ANSIA,
  NHS_INFORM_RESPIRO,
  NHS_RESPIRO,
  NHS_SEGNI_ANSIA,
  NHS_STRESS,
  NICE_ANSIA,
  ODS_ASHWAGANDHA,
  TELEFONO_AMICO,
  WHO_BURNOUT,
  WHO_GUIDA,
  WHO_STRESS,
} from "./fonti";

/** Sezione stress, le pagine «per capire» (11/12/2026). Bozze da far firmare a uno psicologo o a uno psichiatra. */

const BOZZA = { stato: "bozza" } as const;
const OGGI = "2026-12-11";

export const STRESS_ANSIA_BURNOUT: StressPagina = {
  slug: "stress-ansia-burnout",
  tipo: "spiegazione",
  porta: "Stress, ansia e burnout",
  icona: "st-tre",
  riga: "Tre parole che si usano come sinonimi ma non lo sono. Le differenze, spiegate semplici, e perché contano.",
  seoTitle: "Stress, ansia e burnout: le differenze",
  metaDescription: "Stress, ansia e burnout si somigliano ma non sono la stessa cosa. Le differenze in parole semplici, i segnali di ciascuno e quando parlarne con il medico.",
  titolo: "Stress, ansia e burnout:",
  em: "tre parole, tre cose diverse.",
  inBreve: [
    "Lo stress è una risposta a una richiesta che arriva da fuori: passa quando la richiesta finisce o quando la si affronta.",
    "L'ansia è una preoccupazione che può restare anche senza una causa chiara, o essere molto più grande del motivo che la accende.",
    "Il burnout, per l'Organizzazione mondiale della sanità, è l'effetto di uno stress da lavoro cronico non gestito.",
  ],
  sezioni: [
    {
      id: "differenze",
      kicker: "A colpo d'occhio",
      titolo: "Le differenze in una tabella",
      blocchi: [
        {
          tabella: {
            colonne: ["Parola", "Da dove nasce", "Quanto dura", "Che cosa si prova"],
            righe: [
              ["Stress", "Una richiesta precisa: lavoro, famiglia, soldi, salute", "Di solito finché dura la richiesta", "Tensione, fretta, irritabilità, stanchezza"],
              ["Ansia", "Anche senza una causa chiara, o sproporzionata rispetto alla causa", "Può durare a lungo, anche quando la causa è passata", "Paura, preoccupazione che non si ferma, agitazione, disturbi fisici"],
              ["Burnout", "Solo il lavoro, quando lo stress è cronico e non gestito", "Mesi", "Esaurimento, distacco dal lavoro, meno efficacia"],
            ],
          },
          nota: "Sono descrizioni generali, per orientarsi. Le tre condizioni possono sovrapporsi, e solo un professionista può fare una valutazione.",
        },
      ],
    },
    {
      id: "stress",
      kicker: "Lo stress",
      titolo: "Una risposta utile, se non dura troppo",
      blocchi: [
        {
          p: "L'Organizzazione mondiale della sanità definisce lo stress come uno stato di preoccupazione o di tensione mentale causato da una situazione difficile. È una risposta naturale, che ci aiuta ad affrontare sfide e minacce: tutti la provano, in misura diversa. Diventa un problema quando è troppo forte o dura troppo a lungo, e comincia a pesare sul sonno, sull'umore, sui rapporti e sul corpo.",
        },
      ],
    },
    {
      id: "ansia",
      kicker: "L'ansia",
      titolo: "Quando la preoccupazione si stacca dalla causa",
      blocchi: [
        {
          p: "Anche l'ansia è un'esperienza comune: prima di un esame, di un colloquio, di una visita. Il servizio sanitario inglese descrive come disturbo d'ansia quella che è forte, frequente e dura a lungo, tanto da interferire con la vita di tutti i giorni: per esempio una preoccupazione per molte cose diverse, quasi tutti i giorni, per almeno sei mesi, o attacchi improvvisi di paura intensa.",
        },
        {
          punti: [
            "Preoccupazione difficile da controllare, che salta da un tema all'altro.",
            "Irrequietezza, fatica a concentrarsi, irritabilità.",
            "Disturbi fisici: cuore che batte forte, sudore, tremore, fiato corto, stomaco sottosopra.",
            "Evitare situazioni, luoghi o persone per paura di stare male.",
          ],
          stile: "segni",
        },
        {
          riquadro: {
            tono: "fonte",
            titolo: "Che cosa propongono le linee guida",
            testo: "Le linee guida inglesi del NICE indicano, per il disturbo d'ansia generalizzata, un percorso a gradini: prima informazione e strumenti di auto-aiuto guidato, poi una psicoterapia, come la terapia cognitivo-comportamentale, e solo in alcuni casi i farmaci. Le scelte le fa il medico con te.",
          },
        },
      ],
    },
    {
      id: "burnout",
      kicker: "Il burnout",
      titolo: "Una fatica che nasce dal lavoro",
      blocchi: [
        {
          p: "Il burnout, secondo la classificazione internazionale dell'OMS (ICD-11), è legato solo al lavoro. Ha tre dimensioni: la sensazione di essere senza energie, il distacco mentale o il cinismo verso il proprio lavoro, e la riduzione dell'efficacia. Non è classificato come malattia, ma come fenomeno occupazionale: un segnale che riguarda anche l'organizzazione, non solo la persona.",
        },
        { vai: { href: "/prenditi-cura-di-te/stress/sempre-stanco-e-svuotato", titolo: "Mi sento svuotato dal lavoro", testo: "I segnali, le altre cause della stanchezza da escludere e che cosa aiuta." } },
      ],
    },
    {
      id: "perche-conta",
      kicker: "Perché conta",
      titolo: "Dare il nome giusto aiuta a trovare l'aiuto giusto",
      blocchi: [
        {
          p: "Lo stress spesso migliora con qualche cambiamento nelle giornate e con il tempo. L'ansia che dura, o che porta ad attacchi di panico, risponde bene a percorsi specifici con uno psicologo. Il burnout chiede anche un cambiamento nel modo di lavorare. Anche un umore molto basso che dura settimane, con perdita di interesse per tutto, merita una valutazione: per questo, quando i segnali durano, il primo passo è il medico di famiglia.",
        },
        { vai: { href: "/prenditi-cura-di-te/stress/autovalutazione-stress", titolo: "Autovalutazione: quanto pesa lo stress", testo: "Otto domande scritte da noi, per raccontarlo meglio al medico. Non è una diagnosi." } },
      ],
    },
  ],
  domande: [
    "Quello che provo è stress, ansia o qualcos'altro?",
    "Che cosa mi consiglia di provare per primo?",
    "Mi può indicare uno psicologo, anche del servizio pubblico?",
    "Ci sono esami da fare per escludere cause fisiche?",
  ],
  faq: [
    {
      d: "Un attacco di panico è pericoloso?",
      r: "Un attacco di panico fa molta paura, con cuore che batte forte, fiato corto e la sensazione di morire, ma di per sé passa in qualche minuto. Se succede la prima volta, o se c'è dolore al petto, chiama il 112: solo un medico può escludere un problema di cuore.",
    },
    {
      d: "Lo stress può far ammalare?",
      r: "Lo stress che dura a lungo pesa sul sonno, sull'umore e sulle abitudini, e le ricerche lo collegano a diversi problemi di salute. Per questo vale la pena occuparsene presto.",
    },
    {
      d: "La psicoterapia è solo per chi sta molto male?",
      r: "No. Molte persone si rivolgono a uno psicologo per periodi difficili, scelte, stress da lavoro o lutti. Anche pochi incontri possono aiutare.",
    },
  ],
  correlate: ["cosa-succede-nel-corpo", "quando-chiedere-aiuto", "sempre-stanco-e-svuotato"],
  ricerche: ["differenza tra stress e ansia", "ansia cosa fare", "ansia sintomi", "burnout cos'è", "attacco di panico", "stress o ansia", "ansia generalizzata"],
  fonti: [WHO_STRESS, WHO_BURNOUT, NHS_ANSIA, NHS_SEGNI_ANSIA, NICE_ANSIA],
  aggiornato: OGGI,
  revisione: BOZZA,
};

export const COSA_SUCCEDE_NEL_CORPO: StressPagina = {
  slug: "cosa-succede-nel-corpo",
  tipo: "spiegazione",
  porta: "Che cosa fa lo stress al corpo",
  icona: "st-onda",
  riga: "La risposta allo stress passo per passo: che cosa succede in pochi secondi, in qualche ora e dopo settimane.",
  seoTitle: "Che cosa fa lo stress al corpo",
  metaDescription: "Cuore, respiro, muscoli, sonno, digestione: che cosa succede nel corpo sotto stress, perché il respiro lento aiuta e perché lo stress lungo pesa sulla salute.",
  titolo: "Che cosa fa lo stress al corpo:",
  em: "un allarme pensato per durare poco.",
  inBreve: [
    "In pochi secondi il corpo si prepara all'azione: adrenalina, cuore più veloce, respiro corto, muscoli tesi.",
    "Quando la richiesta finisce, un altro sistema riporta tutto alla calma: è quello che si può aiutare con il respiro lento e il movimento.",
    "Se l'allarme resta acceso per settimane, si sente sul sonno, sulla digestione, sui muscoli e sull'umore.",
  ],
  sezioni: [
    {
      id: "allarme",
      kicker: "In pochi secondi",
      titolo: "L'allarme si accende",
      blocchi: [
        {
          p: "Quando il cervello percepisce una minaccia, reale o immaginata, attiva in pochi istanti il sistema nervoso simpatico. Le ghiandole surrenali liberano adrenalina: il cuore accelera, la pressione sale, il respiro si fa più rapido, i muscoli si tendono, la digestione rallenta. È la risposta «combatti o fuggi», utilissima per scappare da un pericolo.",
        },
        {
          p: "Poco dopo entra in gioco un secondo sistema, più lento, che porta alla produzione di cortisolo. Il cortisolo mette a disposizione energia e tiene alta l'attenzione per qualche ora. Anche questo è utile, per affrontare una giornata impegnativa.",
        },
      ],
    },
    {
      id: "calma",
      kicker: "Dopo",
      titolo: "Il freno: come il corpo torna alla calma",
      blocchi: [
        {
          p: "Quando la richiesta finisce, il sistema nervoso parasimpatico fa da freno: il cuore rallenta, i muscoli si sciolgono, la digestione riparte. Questo freno si può aiutare. L'espirazione lenta è uno dei modi più semplici: durante l'espirazione il cuore rallenta un poco, e un respiro con l'espirazione più lunga dell'inspirazione sposta l'equilibrio verso la calma.",
        },
        {
          punti: [
            "Respiro lento: per esempio quattro secondi dentro e sei fuori, per qualche minuto.",
            "Movimento: consuma l'energia mobilitata dall'allarme e aiuta il sonno.",
            "Rilassamento muscolare: insegna ai muscoli a lasciare andare la tensione.",
            "Contatto con persone di fiducia: parlare e sentirsi ascoltati abbassa la tensione.",
          ],
          stile: "segni",
        },
        { vai: { href: "/prenditi-cura-di-te/stress#respiro", titolo: "Respira con il cerchio", testo: "Il respiro guidato, con tre ritmi, la durata che scegli e la vibrazione per farlo a occhi chiusi." } },
      ],
    },
    {
      id: "settimane",
      kicker: "Dopo settimane",
      titolo: "Quando l'allarme non si spegne",
      blocchi: [
        {
          p: "Il sistema dello stress è fatto per accendersi e spegnersi. Se resta acceso a lungo, il corpo non ha il tempo di recuperare. Le persone lo descrivono in tanti modi: sonno leggero, stanchezza al risveglio, mal di testa, collo rigido, stomaco sottosopra, raffreddori più frequenti, voglia di cibi dolci o di alcol, irritabilità.",
        },
        {
          tabella: {
            colonne: ["Dove si sente", "Che cosa si nota spesso"],
            righe: [
              ["Sonno", "Fatica ad addormentarsi, risvegli, sonno che non ristora"],
              ["Muscoli", "Collo, spalle e mascella tesi, mal di testa da tensione"],
              ["Pancia", "Digestione lenta, bruciore, intestino irregolare"],
              ["Umore", "Irritabilità, nervosismo, fatica a concentrarsi"],
              ["Abitudini", "Più caffè, alcol, fumo, cibo; meno movimento"],
            ],
          },
          nota: "Sono esempi. Gli stessi disturbi possono avere altre cause: se sono nuovi o forti, ne parli con il medico.",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Misurare il cortisolo serve?",
            testo: "Il cortisolo varia molto nel corso della giornata e da un giorno all'altro: un esame fatto per «misurare lo stress» di solito non aiuta. Il medico lo chiede quando sospetta malattie precise delle ghiandole surrenali.",
          },
        },
      ],
    },
  ],
  domande: [
    "I disturbi che ho possono essere legati allo stress?",
    "Ci sono esami che vale la pena fare per escludere altre cause?",
    "La mia pressione o il mio battito sono influenzati dallo stress?",
    "Che tipo di movimento mi consiglia, con la mia salute?",
  ],
  faq: [
    {
      d: "Lo stress fa alzare la pressione?",
      r: "Nel momento dello stress la pressione sale, poi di solito torna giù. Per questo le misure a casa si fanno a riposo, seduti da qualche minuto. Se la pressione è spesso alta, il medico valuta con le misure ripetute, non con una sola.",
    },
    {
      d: "Perché sotto stress mangio di più?",
      r: "Lo stress e il sonno scarso cambiano gli ormoni della fame e la voglia di cibi dolci e grassi. Notarlo è già utile: un pasto con orari regolari e la spesa fatta a stomaco pieno aiutano.",
    },
    {
      d: "Il respiro lento funziona per tutti?",
      r: "Per molte persone aiuta a calmare il corpo nel momento. Se ti gira la testa o ti agita, torna a respirare normalmente. Con malattie del respiro o del cuore, chiedi al medico quali esercizi sono adatti.",
    },
  ],
  correlate: ["tensione-nel-corpo", "stress-ansia-burnout", "penso-troppo-la-sera"],
  ricerche: ["stress effetti sul corpo", "cortisolo stress", "adrenalina", "stress pressione alta", "stress e sistema nervoso", "sintomi fisici dello stress"],
  fonti: [WHO_STRESS, NHS_STRESS, NHS_RESPIRO, NHS_INFORM_RESPIRO],
  aggiornato: OGGI,
  revisione: BOZZA,
};

export const INTEGRATORI_CONTRO_LO_STRESS: StressPagina = {
  slug: "integratori-contro-lo-stress",
  tipo: "spiegazione",
  porta: "Integratori contro lo stress",
  icona: "st-vasetto",
  riga: "Magnesio, ashwagandha, rodiola, melatonina: che cosa dicono gli studi, che cosa autorizza l'Europa e con quali farmaci interferiscono.",
  seoTitle: "Integratori per lo stress: cosa dicono gli studi",
  metaDescription: "Magnesio, ashwagandha, rodiola, valeriana: che cosa dicono gli studi sugli integratori contro lo stress, le frasi autorizzate in Europa e i rischi da conoscere.",
  titolo: "Integratori contro lo stress:",
  em: "che cosa dicono davvero gli studi.",
  inBreve: [
    "Per le piante vendute contro lo stress l'Unione europea non ha autorizzato frasi sulla salute; le uniche frasi permesse riguardano alcune vitamine e minerali.",
    "Gli studi sull'ashwagandha sono piccoli e brevi; sono segnalati casi di danno al fegato, effetti sulla tiroide e interazioni con farmaci.",
    "Prima di prendere qualunque integratore, chiedi al medico o al farmacista, soprattutto se prendi farmaci o sei in gravidanza.",
  ],
  sezioni: [
    {
      id: "regole",
      kicker: "Le regole",
      titolo: "Che cosa può dire un'etichetta",
      blocchi: [
        {
          p: "In Europa un integratore può vantare un effetto sulla salute solo se la frase è stata autorizzata dalla Commissione europea, dopo il parere dell'Autorità europea per la sicurezza alimentare (EFSA). Per lo stress e l'ansia non c'è nessuna frase autorizzata per le piante. Alcune vitamine e minerali hanno frasi sulla «riduzione della stanchezza e dell'affaticamento» o sulla «normale funzione psicologica», ma valgono per chi ne assume abbastanza con la dieta, e non dicono che curano lo stress.",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Diffida delle promesse",
            testo: "Frasi come «elimina l'ansia», «antistress naturale sicuro al cento per cento» o «rilassa senza effetti collaterali» non sono autorizzate. «Naturale» non vuol dire senza rischi: molte piante hanno effetti veri, e per questo possono anche fare danni o interferire con i farmaci.",
          },
        },
      ],
    },
    {
      id: "uno-per-uno",
      kicker: "Uno per uno",
      titolo: "I più venduti, con le prove",
      blocchi: [
        {
          tabella: {
            colonne: ["Integratore", "Che cosa dicono gli studi", "Da sapere"],
            righe: [
              ["Magnesio", "Utile a chi ne ha poco. Gli studi sullo stress in chi non è carente sono pochi e di qualità bassa.", "Può dare diarrea; con malattie dei reni serve il parere del medico."],
              ["Ashwagandha", "Alcuni studi brevi, di 6-8 settimane, riportano meno stress percepito; prove ancora limitate.", "Segnalati danni al fegato; può agire sulla tiroide; interazioni con farmaci per diabete, pressione, sedativi. Non in gravidanza."],
              ["Rodiola", "L'EMA la riconosce come medicinale tradizionale per i sintomi di stress, sulla base del solo uso tradizionale.", "Prove cliniche deboli; interazioni possibili con altri farmaci; non per i minori."],
              ["Valeriana e passiflora", "Usate per il sonno e l'agitazione lieve; risultati degli studi contrastanti.", "Possono dare sonnolenza: attenzione alla guida e con altri sedativi."],
              ["Melatonina", "Studiata per il sonno e il jet lag, non per lo stress.", "È un ormone: va chiesto al medico, soprattutto con altri farmaci."],
            ],
          },
          nota: "Le informazioni vengono dalle schede dei National Institutes of Health americani e dalle monografie dell'Agenzia europea per i medicinali. Non sono un consiglio d'uso.",
        },
        { vai: { href: "/integratori", titolo: "Tutte le schede degli integratori", testo: "Che cosa sono, che cosa dicono gli studi, che cosa chiedere al medico. Senza dosi." } },
      ],
    },
    {
      id: "interazioni",
      kicker: "Attenzione",
      titolo: "Con i farmaci, chiedi sempre",
      blocchi: [
        {
          punti: [
            "Antidepressivi, ansiolitici e sonniferi: alcune piante ne sommano o ne cambiano l'effetto.",
            "Farmaci per la tiroide, il diabete e la pressione: l'ashwagandha può interferire.",
            "Anticoagulanti e farmaci che si metabolizzano nel fegato: varie piante possono cambiarne i livelli nel sangue.",
            "Gravidanza e allattamento: per la maggior parte di queste piante mancano dati di sicurezza.",
          ],
          stile: "segni",
        },
        {
          p: "Porta al medico o al farmacista la confezione dell'integratore, con l'elenco degli ingredienti: le miscele «antistress» contengono spesso più piante insieme. E se dopo l'inizio di un integratore compaiono stanchezza insolita, nausea, urine scure o pelle e occhi gialli, smetti e chiama il medico: possono essere segni di sofferenza del fegato.",
        },
      ],
    },
    {
      id: "che-cosa-funziona",
      kicker: "Che cosa ha più prove",
      titolo: "Quello che aiuta di più costa poco",
      blocchi: [
        {
          p: "Le prove più solide contro lo stress di tutti i giorni riguardano cose che non si comprano: il movimento regolare, un sonno protetto, il contatto con le persone, le tecniche di respiro e di rilassamento, e quando serve un percorso con uno psicologo. Per questo in questa pagina non vendiamo nessun prodotto: preferiamo indicarti il percorso di due settimane.",
        },
        { vai: { href: "/prenditi-cura-di-te/stress/percorso-due-settimane", titolo: "Il percorso di due settimane", testo: "Un gesto al giorno, gratis, con il diario e il foglio per il medico." } },
      ],
    },
  ],
  domande: [
    "Questo integratore può interferire con i farmaci che prendo?",
    "Ha senso controllare il magnesio o altre vitamine nel sangue?",
    "Che cosa mi consiglia, invece, per lo stress di questo periodo?",
    "Ho notato questi effetti da quando prendo l'integratore: possono dipendere da quello?",
  ],
  faq: [
    {
      d: "Il magnesio fa bene allo stress?",
      r: "Il magnesio contribuisce alla normale funzione psicologica e alla riduzione della stanchezza: sono frasi autorizzate in Europa, valide se se ne assume poco. Per chi ne ha abbastanza non ci sono prove solide che ridurre lo stress dipenda dal magnesio.",
    },
    {
      d: "L'ashwagandha è sicura?",
      r: "Negli studi fino a circa tre mesi gli effetti indesiderati sono stati per lo più lievi. Sono però segnalati casi di danno al fegato, e la pianta può agire sulla tiroide e interferire con alcuni farmaci. Alcuni Paesi europei ne hanno limitato la vendita. Chiedi al medico prima di prenderla.",
    },
    {
      d: "Perché non vendete integratori in questa pagina?",
      r: "Perché le prove non bastano per consigliarne uno contro lo stress, e preferiamo che tu ne parli con il medico o il farmacista. Le schede degli integratori del sito spiegano che cosa dicono gli studi, senza dosi.",
    },
  ],
  correlate: ["quando-chiedere-aiuto", "stress-ansia-burnout", "cosa-succede-nel-corpo"],
  ricerche: ["integratori stress", "integratori ansia", "ashwagandha", "magnesio stress", "rodiola", "valeriana", "antistress naturale", "integratore per rilassarsi"],
  fonti: [ODS_ASHWAGANDHA, LIVERTOX_ASHWAGANDHA, EMA_RODIOLA, WHO_STRESS],
  aggiornato: OGGI,
  revisione: BOZZA,
};

export const QUANDO_CHIEDERE_AIUTO: StressPagina = {
  slug: "quando-chiedere-aiuto",
  tipo: "spiegazione",
  porta: "Quando e a chi chiedere aiuto",
  icona: "st-mano",
  riga: "I segnali per cui parlarne, il medico di famiglia, lo psicologo pubblico e privato, il contributo INPS, chi ascolta di notte.",
  seoTitle: "Stress e ansia: quando e a chi chiedere aiuto",
  metaDescription: "Quando lo stress va oltre: i segnali per cui chiedere aiuto, il medico di famiglia, i servizi pubblici per la salute mentale, il bonus psicologo, il 112.",
  titolo: "Quando chiedere aiuto,",
  em: "e a chi rivolgersi.",
  inBreve: [
    "Se pensi di farti del male o sei in pericolo adesso, chiama il 112: risponde sempre, gratis.",
    "Se lo stress dura da settimane e toglie sonno, appetito o voglia di fare, il primo passo è il medico di famiglia.",
    "Esistono servizi pubblici per la salute mentale, consultori e un contributo INPS per la psicoterapia: non serve cavarsela da soli.",
  ],
  sezioni: [
    {
      id: "segnali",
      kicker: "I segnali",
      titolo: "Quando è il momento di parlarne",
      blocchi: [
        {
          punti: [
            "Da più di due settimane ti senti giù, vuoto o senza speranza quasi ogni giorno.",
            "Non provi più piacere o interesse per le cose che di solito ti piacciono.",
            "Il sonno, l'appetito o il peso sono cambiati molto.",
            "Hai attacchi improvvisi di paura, con cuore che batte forte e fiato corto.",
            "Eviti persone, luoghi o situazioni per paura di stare male.",
            "Per reggere usi più alcol, fumo, farmaci o altre sostanze.",
            "Fai fatica a lavorare, studiare o badare alla casa e alle persone che dipendono da te.",
          ],
          stile: "segni",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Se pensi di farti del male",
            testo: "Se hai pensieri di farti del male o di toglierti la vita, non aspettare: chiama il 112 o fatti accompagnare al pronto soccorso. Puoi anche dirlo a una persona di cui ti fidi e chiederle di restare con te. Questi pensieri si possono curare, e chiedere aiuto è il passo più importante.",
          },
        },
      ],
    },
    {
      id: "a-chi",
      kicker: "A chi rivolgersi",
      titolo: "Le porte, dalla più vicina",
      blocchi: [
        {
          tabella: {
            colonne: ["Chi", "Quando", "Come si accede"],
            righe: [
              ["112", "Pericolo adesso, pensieri di farsi del male, crisi", "Sempre, gratis, da ogni telefono"],
              ["Guardia medica", "Di notte e nei festivi, quando il medico di famiglia non c'è", "116117 in Lombardia e in molte Regioni, altrove il numero dell'ASL"],
              ["Medico di famiglia", "Il primo passo per quasi tutto: valuta, propone esami, indirizza", "Con l'appuntamento abituale"],
              ["Consultorio familiare", "Sostegno psicologico per coppie, famiglie, gravidanza, adolescenti", "Spesso accesso diretto, senza impegnativa"],
              ["Centro di salute mentale (CSM)", "Disturbi che durano o pesano molto", "Pubblico; in genere tramite il medico, in alcune ASL anche diretto"],
              ["Psicologo o psicoterapeuta privato", "Percorsi per stress, ansia, periodi difficili", "A pagamento; verifica l'iscrizione all'Albo degli psicologi"],
            ],
          },
          nota: "L'organizzazione cambia da Regione a Regione: il medico di famiglia o il sito dell'ASL dicono come funziona dove abiti.",
        },
      ],
    },
    {
      id: "costi",
      kicker: "I costi",
      titolo: "Il contributo per la psicoterapia",
      blocchi: [
        {
          p: "Il contributo per le sedute di psicoterapia (il cosiddetto «bonus psicologo») è gestito dall'INPS. Negli ultimi anni è arrivato fino a 1.500 euro per chi ha un ISEE sotto i 15.000 euro, con importi più bassi fino a 50.000 euro di ISEE e un massimo di 50 euro a seduta. La domanda si fa solo quando l'INPS apre il bando, con SPID, CIE o CNS, e le graduatorie danno la precedenza agli ISEE più bassi.",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Controlla le date sul sito dell'INPS",
            testo: "Importi, requisiti e date cambiano di anno in anno: per sapere se il bando è aperto e fino a quando, guarda la scheda ufficiale dell'INPS. Le spese per lo psicologo sono anche detraibili nella dichiarazione dei redditi, come le altre spese sanitarie.",
          },
        },
      ],
    },
    {
      id: "ascolto",
      kicker: "Per parlare con qualcuno",
      titolo: "Chi ascolta, anche di sera",
      blocchi: [
        {
          p: "A volte serve solo qualcuno che ascolti. Telefono Amico Italia è un servizio di ascolto con volontari formati, per telefono e in chat, gratuito e anonimo. Numero e orari sono sul suo sito, che li tiene aggiornati. Non sostituisce il medico né il 112 in caso di pericolo.",
        },
        {
          p: "Parlarne con una persona di fiducia, un familiare, un amico, un collega, è spesso il primo modo per alleggerire. Non serve avere le parole giuste: «non sto bene da un po', posso parlartene?» basta per cominciare.",
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: [
      "Pensieri di farti del male o di toglierti la vita, o paura di non riuscire a controllarti.",
      "Dolore al petto, fiato corto forte o la sensazione di svenire, soprattutto la prima volta.",
    ],
    presto: [
      "Segnali che durano da più di due settimane e pesano sulle giornate.",
      "Attacchi di panico che si ripetono.",
      "Uso crescente di alcol, farmaci o altre sostanze per reggere.",
    ],
  },
  domande: [
    "Mi può indicare il centro di salute mentale o il consultorio della mia zona?",
    "Serve l'impegnativa per lo psicologo del servizio pubblico?",
    "Quanto tempo di attesa c'è, e che cosa posso fare nel frattempo?",
    "Posso fare domanda per il contributo INPS per la psicoterapia?",
    "Quando devo tornare da lei, se non migliora?",
  ],
  faq: [
    {
      d: "Psicologo, psicoterapeuta, psichiatra: che differenza c'è?",
      r: "Lo psicologo è laureato in psicologia e iscritto all'Albo; lo psicoterapeuta (psicologo o medico) ha una specializzazione in psicoterapia di almeno quattro anni. Lo psichiatra è un medico specialista: può prescrivere farmaci e si occupa dei disturbi più impegnativi.",
    },
    {
      d: "Come capisco se uno psicologo è iscritto all'Albo?",
      r: "Gli Ordini degli psicologi hanno un elenco pubblico consultabile online: basta il nome e cognome. È un controllo semplice e utile, anche per i servizi online.",
    },
    {
      d: "Il mio medico può aiutarmi anche se è «solo stress»?",
      r: "Sì. Il medico di famiglia può valutare, escludere altre cause, seguirti nel tempo e indirizzarti ai servizi giusti. Non serve aspettare di stare molto male.",
    },
  ],
  correlate: ["stress-ansia-burnout", "mi-occupo-di-un-familiare", "sempre-stanco-e-svuotato"],
  ricerche: ["bonus psicologo", "psicologo gratis", "centro di salute mentale", "consultorio psicologo", "chi chiamare ansia", "telefono amico", "aiuto psicologico", "psicologo asl"],
  fonti: [INPS_BONUS, LOMBARDIA_SALUTE_MENTALE, TELEFONO_AMICO, WHO_STRESS, NHS_ALLEVIARE],
  aggiornato: OGGI,
  revisione: BOZZA,
};

/** Usato dalla pagina del respiro per le fonti dell'esercizio. */
export const FONTI_STRUMENTI = [NHS_RESPIRO, NHS_INFORM_RESPIRO, WHO_GUIDA];
