import type { StressPagina } from "./schema";
import { NHS_ALLEVIARE, NHS_ANSIA, NHS_INFORM_RILASSAMENTO, NHS_RESPIRO, NHS_SEGNI_ANSIA, NHS_STRESS, NICE_CAREGIVER, WHO_BURNOUT, WHO_GUIDA, WHO_STRESS } from "./fonti";

/**
 * Sezione stress, le sei porte «per problema» (11/12/2026). Si entra da quello che si vive, non da un'etichetta.
 * Bozze: le rilegge e le firma uno psicologo o uno psichiatra prima dell'indicizzazione.
 */

const BOZZA = { stato: "bozza" } as const;
const OGGI = "2026-12-11";

export const NON_RIESCO_A_STACCARE: StressPagina = {
  slug: "non-riesco-a-staccare",
  tipo: "problema",
  porta: "Non riesco a staccare",
  icona: "st-staccare",
  riga: "Il lavoro che ti segue a casa, il telefono che vibra a cena. Perché la testa non si spegne e come fare spazio al recupero.",
  seoTitle: "Non riesco a staccare dal lavoro: cosa fare",
  metaDescription: "Il lavoro ti segue a casa e la testa non si spegne? Perché succede, che cosa aiuta a recuperare davvero e quando parlarne con il medico o uno psicologo.",
  titolo: "Non riesco a staccare:",
  em: "quando la giornata non finisce mai.",
  inBreve: [
    "Staccare non vuol dire smettere di pensare al lavoro: vuol dire dare al corpo e alla mente qualche ora in cui non sono «in servizio».",
    "Il recupero non arriva da solo a fine giornata. Si costruisce con piccoli confini: un orario, un gesto di chiusura, il telefono lontano.",
    "Se da settimane non riesci più a riposare, dormi male o ti senti svuotato, è il momento di parlarne con il medico.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Per capire",
      titolo: "Perché la testa resta accesa",
      blocchi: [
        {
          p: "Lo stress è la risposta del corpo a una richiesta: una scadenza, un problema, una persona difficile. Per affrontarla il corpo si attiva, il cuore accelera, l'attenzione si stringe. È una risposta utile, pensata per durare poco. Il problema nasce quando la richiesta non finisce mai: messaggi la sera, mail nel fine settimana, la lista delle cose da fare che gira in testa anche a letto.",
        },
        {
          p: "Chi studia il lavoro e la salute parla di «recupero»: il tempo in cui l'attivazione scende e le energie si ricaricano. Il recupero ha bisogno di quattro ingredienti, che le ricerche ritrovano spesso: staccare con la testa dal lavoro, rilassarsi, fare qualcosa che piace e che dà soddisfazione, e decidere da soli come usare quel tempo. Quando mancano tutti e quattro per settimane, la stanchezza si accumula.",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Non è una questione di carattere",
            testo: "Non riuscire a staccare non significa essere deboli o poco organizzati. Spesso è il segno che le richieste sono troppe, o che mancano i confini tra il tempo del lavoro e il resto. Riconoscerlo è già un primo passo.",
          },
        },
      ],
    },
    {
      id: "segnali",
      kicker: "I segnali",
      titolo: "Come si riconosce",
      blocchi: [
        {
          punti: [
            "Controlli la posta o i messaggi di lavoro la sera, nel letto o appena sveglio, anche quando non serve.",
            "Ripassi in testa conversazioni e problemi della giornata, senza arrivare a una decisione.",
            "Il fine settimana passa a «recuperare» le cose arretrate, e il lunedì arriva già stanco.",
            "Ti irriti per poco con le persone di casa, o non hai voglia di vedere nessuno.",
            "Mal di testa, collo rigido, stomaco chiuso o sonno leggero si fanno più frequenti nei periodi pieni.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "cosa-aiuta",
      kicker: "Che cosa aiuta",
      titolo: "Costruire una fine della giornata",
      blocchi: [
        {
          punti: [
            "Un gesto di chiusura: scrivi su un foglio le tre cose da fare domani, poi chiudi il computer. La lista tiene il pensiero al posto tuo.",
            "Un orario oltre il quale le notifiche di lavoro tacciono. La maggior parte dei telefoni ha una modalità «non disturbare» programmabile.",
            "Un passaggio fisico tra lavoro e casa, anche se lavori da casa: dieci minuti a piedi, una doccia, cambiarsi i vestiti.",
            "Venti minuti al giorno per qualcosa che non ha uno scopo: un hobby, una telefonata, cucinare con calma, leggere.",
            "Movimento: anche una camminata a passo svelto abbassa la tensione e aiuta a dormire meglio.",
            "Due minuti di respiro lento quando senti la tensione salire: espirazione più lunga dell'inspirazione.",
          ],
          stile: "numeri",
        },
        {
          p: "Non serve fare tutto. Le guide dell'Organizzazione mondiale della sanità e del servizio sanitario inglese suggeriscono di partire da un solo cambiamento piccolo, provarlo per una o due settimane e poi aggiungerne un altro. Il percorso di due settimane di questa sezione segue la stessa idea: un gesto al giorno, da spuntare.",
        },
        { vai: { href: "/prenditi-cura-di-te/stress/percorso-due-settimane", titolo: "Il percorso di due settimane", testo: "Un gesto al giorno, un minuto di diario la sera, un foglio per il medico alla fine." } },
      ],
    },
    {
      id: "lavoro",
      kicker: "Se il problema è il lavoro",
      titolo: "Quando la fatica viene dall'organizzazione",
      blocchi: [
        {
          p: "A volte i confini personali non bastano, perché il problema sta nel carico o nel modo in cui il lavoro è organizzato. In Italia il datore di lavoro è tenuto a valutare anche lo stress lavoro-correlato, come gli altri rischi per la salute. Parlarne con il medico competente dell'azienda, con il rappresentante dei lavoratori per la sicurezza o con il responsabile può aprire strade che da soli non si vedono.",
        },
        { vai: { href: "/prenditi-cura-di-te/stress/sempre-stanco-e-svuotato", titolo: "Ti senti svuotato dal lavoro?", testo: "Che cosa intende l'Organizzazione mondiale della sanità per burnout, e che cosa si può fare." } },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Se pensi di farti del male o di non farcela più, chiama subito il 112."],
    presto: [
      "Da più di due settimane dormi male, sei sempre stanco o non provi più piacere nelle cose di sempre.",
      "Compaiono attacchi improvvisi di paura, con il cuore che batte forte e il fiato corto.",
      "Per reggere la giornata ti accorgi di usare più alcol, fumo o farmaci di prima.",
    ],
  },
  autovalutazione: "autovalutazione-lavoro",
  domande: [
    "La stanchezza e il sonno leggero possono dipendere dallo stress, o conviene fare qualche controllo?",
    "Che cosa posso fare per recuperare, oltre alle ferie?",
    "Mi può indicare uno psicologo del servizio pubblico, o come funziona il contributo per la psicoterapia?",
    "Ha senso parlarne con il medico competente dell'azienda?",
    "Quali segnali mi devono far tornare da lei prima del previsto?",
  ],
  faq: [
    {
      d: "Il fine settimana basta per recuperare?",
      r: "Aiuta, ma le ricerche sul recupero dicono che conta di più quello che succede ogni sera: poche ore davvero libere, tutti i giorni, pesano più di due giorni di riposo dopo cinque giorni senza pause.",
    },
    {
      d: "Lavoro da casa: come faccio a staccare?",
      r: "Aiutano un angolo usato solo per lavorare, un orario di fine stabilito in anticipo e un piccolo rito di chiusura: spegnere il computer, uscire a fare due passi, cambiarsi. Il cervello impara presto questi segnali.",
    },
    {
      d: "Disattivare le notifiche mi fa sentire in colpa. È un problema?",
      r: "È una sensazione comune. Può aiutare concordare con chi lavora con te quando sei raggiungibile e per che cosa: quasi sempre le urgenze vere sono molte meno di quelle che temiamo.",
    },
  ],
  correlate: ["sempre-stanco-e-svuotato", "penso-troppo-la-sera", "tensione-nel-corpo"],
  ricerche: ["non riesco a staccare dal lavoro", "stress lavoro", "staccare la testa", "lavoro da casa stress", "pensare sempre al lavoro", "stress da lavoro cosa fare"],
  fonti: [WHO_STRESS, WHO_GUIDA, NHS_ALLEVIARE, WHO_BURNOUT],
  aggiornato: OGGI,
  revisione: BOZZA,
};

export const PENSO_TROPPO_LA_SERA: StressPagina = {
  slug: "penso-troppo-la-sera",
  tipo: "problema",
  porta: "Penso troppo la sera",
  icona: "st-pensieri",
  riga: "Appena spegni la luce i pensieri si accendono. Perché succede di sera e tre modi pratici per dar loro un posto.",
  seoTitle: "Troppi pensieri la sera: perché e come calmarli",
  metaDescription: "Quando spegni la luce i pensieri si accendono? Perché la sera si rimugina di più, tre tecniche pratiche e quando parlarne con il medico o uno psicologo.",
  titolo: "Penso troppo la sera:",
  em: "quando il silenzio dà voce ai pensieri.",
  inBreve: [
    "Di giorno le cose da fare tengono occupata la mente; la sera, nel silenzio, i pensieri rimasti in sospeso tornano tutti insieme.",
    "Rimuginare dà l'impressione di risolvere, ma di solito gira in tondo e tiene il corpo in allerta, proprio quando servirebbe calma.",
    "Aiutano tre cose semplici: un tempo per le preoccupazioni prima di cena, scrivere, e un respiro lento a letto.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Per capire",
      titolo: "Perché succede proprio di sera",
      blocchi: [
        {
          p: "Durante il giorno l'attenzione è presa dalle cose da fare. Quando arriva la sera, e soprattutto a letto al buio, non c'è più niente che occupi la mente: i pensieri lasciati in sospeso trovano spazio. Il cervello, che è fatto per cercare problemi da risolvere, li riprende in mano proprio nel momento meno adatto.",
        },
        {
          p: "Gli psicologi distinguono due modi di pensare a un problema. Il primo è concreto: «che cosa posso fare domani?», e porta a una decisione. Il secondo è il rimuginio: «e se andasse male? perché è successo a me?», e gira in tondo senza arrivare da nessuna parte. È il secondo a tenere svegli, perché mantiene il corpo in allerta, con il cuore un po' più veloce e i muscoli tesi.",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Non si spengono a comando",
            testo: "Dirsi «smetti di pensarci» di solito non funziona: più si cerca di scacciare un pensiero, più torna. Funziona meglio dargli un tempo e un posto, fuori dal letto.",
          },
        },
      ],
    },
    {
      id: "tre-modi",
      kicker: "Che cosa aiuta",
      titolo: "Tre modi per dare un posto ai pensieri",
      blocchi: [
        {
          punti: [
            "Il quarto d'ora delle preoccupazioni. Ogni giorno alla stessa ora, lontano dal letto, scrivi su un foglio che cosa ti preoccupa e, accanto, il primo passo concreto. Se un pensiero torna a letto: «ci penso domani, nel mio quarto d'ora».",
            "Svuotare la testa sulla carta. Prima di andare a letto, cinque minuti per scrivere tutto quello che gira in testa, anche in disordine. Non serve rileggerlo: serve toglierlo dalla mente.",
            "Il respiro lento a letto. Inspira dal naso contando fino a quattro, espira piano contando fino a sei, per qualche minuto. Contare dà alla mente qualcosa da fare e l'espirazione lunga aiuta il corpo a rallentare.",
          ],
          stile: "numeri",
        },
        {
          p: "Se dopo venti minuti circa sei ancora sveglio e agitato, le linee guida sul sonno suggeriscono di alzarsi, andare in un'altra stanza con luce bassa e fare qualcosa di tranquillo finché arriva la sonnolenza. Restare a letto a combattere con i pensieri insegna al cervello che il letto è il posto della veglia.",
        },
        { vai: { href: "/prenditi-cura-di-te/sonno/non-mi-addormento", titolo: "Se il problema è addormentarsi", testo: "La pagina del sonno su chi fatica ad addormentarsi, con il percorso che indicano le linee guida europee." } },
      ],
    },
    {
      id: "da-evitare",
      kicker: "Che cosa peggiora",
      titolo: "Le abitudini che tengono accesa la mente",
      blocchi: [
        {
          punti: [
            "Leggere notizie o messaggi di lavoro a letto: ogni nuova informazione è un altro pensiero da elaborare.",
            "Caffè e bevande con caffeina nel pomeriggio: l'effetto dura molte ore.",
            "Un bicchiere di alcol per «rilassarsi»: fa addormentare prima, ma rende il sonno più leggero e frammentato nella seconda metà della notte.",
            "Guardare l'ora durante la notte: ogni controllo riaccende l'allerta e il conto delle ore perse.",
          ],
          stile: "segni",
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Se i pensieri della notte riguardano farti del male, chiama subito il 112: c'è qualcuno che può aiutarti adesso."],
    presto: [
      "I pensieri ti tolgono il sonno quasi tutte le notti da più di qualche settimana.",
      "Ti preoccupi di molte cose diverse per gran parte della giornata e non riesci a fermarti.",
      "Di giorno sei così stanco che fai fatica a lavorare, guidare o badare alla casa.",
    ],
  },
  autovalutazione: "autovalutazione-stress",
  domande: [
    "Rimugino quasi ogni sera da settimane: può essere solo stress o vale la pena approfondire?",
    "Esiste un percorso con uno psicologo che lavori proprio sui pensieri della sera?",
    "Il mio sonno leggero può dipendere da questo, o da altro?",
    "C'è un farmaco che sto prendendo che può rendere il sonno più leggero?",
  ],
  faq: [
    {
      d: "Scrivere i pensieri non li rende più grandi?",
      r: "Per molte persone succede il contrario: sulla carta un problema ha dei confini e si vede un primo passo. Se scrivere ti agita, prova a tenere solo la colonna «che cosa posso fare domani».",
    },
    {
      d: "Ascoltare qualcosa per addormentarmi va bene?",
      r: "Un audio tranquillo, con il telefono lontano dal letto e lo schermo spento, può aiutare a non seguire i pensieri. Meglio evitare contenuti che stimolano, come notizie o serie con colpi di scena.",
    },
    {
      d: "Il rimuginio è un segno di ansia?",
      r: "Il rimuginio fa parte dell'esperienza di tutti. Quando è quasi continuo, riguarda molte cose diverse e dura da mesi, è uno dei segnali di cui parlare con il medico, che saprà valutare.",
    },
  ],
  correlate: ["non-riesco-a-staccare", "aspettare-un-referto", "stress-ansia-burnout"],
  ricerche: ["troppi pensieri la sera", "rimuginare", "non riesco a smettere di pensare", "pensieri notturni", "ansia la sera", "mente che non si spegne"],
  fonti: [NHS_STRESS, NHS_SEGNI_ANSIA, NHS_RESPIRO, WHO_GUIDA],
  aggiornato: OGGI,
  revisione: BOZZA,
};

export const ASPETTARE_UN_REFERTO: StressPagina = {
  slug: "aspettare-un-referto",
  tipo: "problema",
  porta: "Aspetto un referto e ho paura",
  icona: "st-attesa",
  riga: "I giorni tra l'esame e il risultato sono spesso i più difficili. Come attraversarli e come leggere l'esito con calma.",
  seoTitle: "Ansia in attesa di un referto: come gestirla",
  metaDescription: "Aspetti l'esito di un esame e la paura cresce? Perché l'attesa pesa tanto, che cosa fare nei giorni che mancano e come leggere il referto con calma.",
  titolo: "Aspetto un referto:",
  em: "i giorni più lunghi sono quelli dell'attesa.",
  inBreve: [
    "L'attesa di un risultato è una delle situazioni che mettono più in tensione: non si può fare niente, e la mente riempie il vuoto con le ipotesi peggiori.",
    "Cercare i sintomi in rete di solito aumenta la paura, perché le pagine raccontano tutte le possibilità, comprese le più rare.",
    "Aiutano una data certa, una persona con cui parlarne, giornate con un ritmo e un piano per il momento in cui arriverà il referto.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Per capire",
      titolo: "Perché l'attesa pesa così tanto",
      blocchi: [
        {
          p: "Di fronte a un pericolo il corpo si prepara ad agire. Ma durante l'attesa di un referto non c'è niente da fare: il risultato esiste già, e non dipende più da noi. È proprio questa combinazione, allerta alta e nessuna azione possibile, che rende l'attesa così faticosa. La mente cerca di riempire il vuoto con ipotesi, e tende a scegliere quelle peggiori.",
        },
        {
          p: "È una reazione molto comune, anche in chi di solito è sereno. Non dice niente su che cosa conterrà il referto. La grande maggioranza degli esami di controllo dà risultati che non cambiano nulla, o che richiedono solo un altro passo con il medico.",
        },
      ],
    },
    {
      id: "nei-giorni",
      kicker: "Che cosa aiuta",
      titolo: "Che cosa fare nei giorni che mancano",
      blocchi: [
        {
          punti: [
            "Chiedi una data. Sapere quando e come arriverà il referto (online, ritiro allo sportello, telefonata) toglie una parte dell'incertezza.",
            "Scegli una persona con cui parlarne. Dirlo ad alta voce a qualcuno di fiducia alleggerisce più di quanto sembri.",
            "Metti un limite alle ricerche in rete. Se vuoi informarti, scegli una fonte affidabile, una volta, e poi chiudi. Le pagine con le storie degli altri alimentano la paura.",
            "Dai un ritmo alle giornate: lavoro, pasti, una camminata, qualcosa di piacevole la sera. Le ore vuote sono quelle in cui l'ansia cresce.",
            "Quando la tensione sale, due minuti di respiro lento: inspira contando fino a quattro, espira contando fino a sei.",
            "Prepara le domande per il medico, così il pensiero ha un posto dove andare.",
          ],
          stile: "numeri",
        },
        { vai: { href: "/strumenti/domande-per-il-medico", titolo: "Prepara le domande per il medico", testo: "Uno strumento gratis per scrivere i tuoi dubbi e portarli alla visita." } },
        { vai: { href: "/prevenzione/screening/mi-hanno-richiamato", titolo: "Ti hanno richiamato dopo uno screening?", testo: "Che cosa vuol dire un richiamo, i numeri a pallini e che cosa succede dopo." } },
      ],
    },
    {
      id: "quando-arriva",
      kicker: "Quando arriva",
      titolo: "Leggere il referto con calma",
      blocchi: [
        {
          p: "Il referto arriva spesso prima della visita, a volte di sera o nel fine settimana. Un asterisco o un valore fuori dall'intervallo di riferimento fa paura, ma da solo non dice che c'è un problema: gli intervalli sono costruiti in modo che anche una parte delle persone sane ne resti fuori. A interpretarlo, insieme alla tua storia, è il medico.",
        },
        {
          punti: [
            "Leggilo quando hai un po' di tempo e, se puoi, con qualcuno accanto.",
            "Segna le parole che non capisci invece di cercarle una per una in rete.",
            "Fissa subito l'appuntamento con il medico che ha chiesto l'esame.",
            "Se vuoi capire meglio prima della visita, una spiegazione in parole semplici può aiutarti a preparare le domande.",
          ],
          stile: "segni",
        },
        { vai: { href: "/lettura-referti", titolo: "Il referto spiegato in parole semplici", testo: "Carichi il referto e ricevi una spiegazione chiara di che cosa contiene, da portare al medico." } },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Se il referto dice di contattare subito il medico",
            testo: "Alcuni laboratori segnalano i valori che richiedono attenzione rapida e chiamano direttamente. Se il referto o il laboratorio indicano di contattare subito il medico, fallo; se non riesci a raggiungerlo e ti senti male, chiama la guardia medica al 116117 o il 112.",
          },
        },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Se l'angoscia è tale da farti pensare di farti del male, chiama subito il 112."],
    presto: [
      "L'attesa ti toglie il sonno e l'appetito per giorni.",
      "Hai attacchi improvvisi di paura con il cuore che batte forte, il fiato corto o la sensazione di svenire.",
    ],
  },
  autovalutazione: "autovalutazione-stress",
  domande: [
    "Quando e come mi arriverà il risultato?",
    "Che cosa succede se c'è un valore fuori dall'intervallo?",
    "Chi posso chiamare se ho un dubbio leggendo il referto prima della visita?",
    "Se servono altri esami, quanto dovrò aspettare?",
  ],
  faq: [
    {
      d: "Ho un valore con l'asterisco: devo preoccuparmi?",
      r: "Non per forza. L'asterisco segnala un valore fuori dall'intervallo di riferimento del laboratorio, che comprende circa il 95 per cento delle persone sane: anche un 5 per cento di persone in salute ne resta fuori. A dire che cosa significa per te è il medico.",
    },
    {
      d: "Mi fa bene cercare in rete mentre aspetto?",
      r: "Raramente. Le ricerche mostrano tutte le possibilità, comprese le più rare e gravi, e non conoscono la tua storia. Se vuoi informarti, scegli una fonte istituzionale, una volta sola.",
    },
    {
      d: "Come lo dico ai familiari?",
      r: "Con le parole che hai: «ho fatto un esame, aspetto il risultato e sono un po' in ansia». Non serve spiegare tutto. Spesso basta che qualcuno sappia, e chieda come stai.",
    },
  ],
  correlate: ["penso-troppo-la-sera", "cosa-succede-nel-corpo", "quando-chiedere-aiuto"],
  ricerche: ["ansia attesa referto", "paura risultato esame", "aspettare esito esame", "ansia esami del sangue", "paura della biopsia", "attesa risultati ansia"],
  fonti: [WHO_GUIDA, NHS_STRESS, NHS_RESPIRO, NHS_SEGNI_ANSIA],
  aggiornato: OGGI,
  revisione: BOZZA,
};

export const MI_OCCUPO_DI_UN_FAMILIARE: StressPagina = {
  slug: "mi-occupo-di-un-familiare",
  tipo: "problema",
  porta: "Mi occupo di un familiare",
  icona: "st-cura",
  riga: "Prendersi cura di un genitore, di un figlio o del partner che sta male è un lavoro. Come non restare senza forze.",
  seoTitle: "Stress di chi assiste un familiare (caregiver)",
  metaDescription: "Ti occupi di un familiare malato o anziano? I segnali della fatica di chi assiste, come chiedere sollievo, i servizi che esistono e quando parlarne al medico.",
  titolo: "Mi occupo di un familiare:",
  em: "anche chi cura ha bisogno di cura.",
  inBreve: [
    "In Italia milioni di persone assistono un familiare: un lavoro spesso invisibile, senza orari e senza ferie.",
    "La fatica di chi assiste si accumula piano: sonno interrotto, tempo per sé che sparisce, senso di colpa quando ci si ferma.",
    "Chiedere aiuto e prendersi delle pause non toglie niente alla persona assistita: aiuta a continuare a starle accanto.",
  ],
  sezioni: [
    {
      id: "segnali",
      kicker: "I segnali",
      titolo: "Quando la fatica si accumula",
      blocchi: [
        {
          p: "Chi assiste un familiare (in inglese si dice «caregiver») vive spesso uno stress che dura mesi o anni. Non c'è una scadenza dopo la quale tutto finisce, e le richieste possono arrivare di giorno e di notte. Le linee guida inglesi sul sostegno a chi assiste lo riconoscono come un rischio per la salute di chi assiste, non solo di chi è assistito.",
        },
        {
          punti: [
            "Dormi poco o male, perché ti svegli per controllare o perché i pensieri non ti lasciano.",
            "Hai smesso di vedere amici e di fare le cose che ti piacevano.",
            "Rimandi le tue visite e i tuoi controlli perché «non c'è tempo».",
            "Ti senti irritabile, in colpa o triste per gran parte del tempo.",
            "Ti ammali più spesso, hai mal di testa, mal di schiena o stomaco chiuso.",
          ],
          stile: "segni",
        },
      ],
    },
    {
      id: "cosa-aiuta",
      kicker: "Che cosa aiuta",
      titolo: "Piccole pause, chieste in anticipo",
      blocchi: [
        {
          punti: [
            "Fai la lista di quello che fai in una settimana. Vederlo scritto aiuta a capire che cosa si può delegare, anche solo in parte.",
            "Chiedi un aiuto preciso: «puoi stare con la mamma giovedì dalle 15 alle 17?» funziona meglio di «se serve qualcosa, dimmelo».",
            "Proteggi un momento tuo ogni giorno, anche breve: una camminata, una telefonata, mezz'ora senza compiti.",
            "Non rimandare i tuoi controlli: la tua salute è anche quella della persona che assisti.",
            "Parla con altri che vivono la stessa situazione: le associazioni dei familiari esistono per molte malattie.",
          ],
          stile: "numeri",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Il senso di colpa",
            testo: "Molti caregiver si sentono in colpa quando si concedono una pausa, o quando provano rabbia o stanchezza verso la persona che amano. Sono sentimenti comuni e umani. Prendersi delle pause è il modo per continuare a esserci.",
          },
        },
      ],
    },
    {
      id: "servizi",
      kicker: "I servizi",
      titolo: "A chi chiedere sostegno",
      blocchi: [
        {
          punti: [
            "Il medico di famiglia, tuo e della persona assistita: conosce i servizi del territorio e può attivare l'assistenza domiciliare.",
            "I servizi sociali del Comune e l'ASL: assistenza domiciliare, centri diurni, ricoveri di sollievo per qualche giorno o settimana.",
            "Il patronato o i CAF, per l'indennità di accompagnamento, i permessi della legge 104 e il congedo straordinario per chi lavora.",
            "Le associazioni di familiari della malattia specifica: gruppi di auto-aiuto, informazioni pratiche, ascolto.",
          ],
          stile: "segni",
        },
        { vai: { href: "/famiglia", titolo: "Tenere in ordine i referti di tutta la famiglia", testo: "Una cartella per ogni familiare, i promemoria dei controlli e i numeri nel tempo, in un posto solo." } },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Se ti senti al limite e pensi di farti del male, chiama subito il 112."],
    presto: [
      "Sei esausto da settimane e non riesci più a riposare neanche quando potresti.",
      "Ti accorgi di perdere la pazienza in modo che ti spaventa, con te o con la persona che assisti.",
      "La tua salute peggiora e hai smesso di curarti.",
    ],
  },
  autovalutazione: "autovalutazione-stress",
  domande: [
    "Quali servizi esistono nel nostro distretto per l'assistenza a casa o per qualche giorno di sollievo?",
    "Come si chiedono l'indennità di accompagnamento e i permessi della legge 104?",
    "Mi può fare un controllo anche a me? Non mi curo da tempo.",
    "C'è un gruppo di sostegno per familiari che mi consiglia?",
  ],
  faq: [
    {
      d: "Che cos'è un ricovero di sollievo?",
      r: "È un periodo breve, di solito da qualche giorno a qualche settimana, in cui la persona assistita è accolta in una struttura per dare riposo a chi la assiste. Si chiede tramite il medico, l'ASL o i servizi sociali, con regole diverse da Regione a Regione.",
    },
    {
      d: "Lavoro e assisto un genitore: che diritti ho?",
      r: "Per chi assiste un familiare con disabilità grave riconosciuta esistono i permessi mensili della legge 104 e, in alcuni casi, un congedo straordinario retribuito. Un patronato può verificare gratuitamente la tua situazione.",
    },
    {
      d: "Mi sento in colpa quando mi arrabbio. È grave?",
      r: "È un'esperienza molto comune tra chi assiste. Parlarne con qualcuno, anche con il medico o in un gruppo di familiari, aiuta a reggerla. Se la rabbia diventa difficile da controllare, chiedi aiuto presto.",
    },
  ],
  correlate: ["sempre-stanco-e-svuotato", "quando-chiedere-aiuto", "tensione-nel-corpo"],
  ricerche: ["caregiver stress", "assistere un genitore anziano", "stanco di assistere", "familiare malato stress", "ricovero di sollievo", "legge 104 permessi"],
  fonti: [NICE_CAREGIVER, WHO_STRESS, NHS_STRESS, WHO_GUIDA],
  aggiornato: OGGI,
  revisione: BOZZA,
};

export const TENSIONE_NEL_CORPO: StressPagina = {
  slug: "tensione-nel-corpo",
  tipo: "problema",
  porta: "Lo sento nel corpo",
  icona: "st-corpo",
  riga: "Collo rigido, mascella serrata, stomaco chiuso, mal di testa: come lo stress passa dal corpo e che cosa lo scioglie.",
  seoTitle: "Stress e corpo: collo, mascella, stomaco",
  metaDescription: "Collo rigido, mascella serrata, stomaco chiuso o mal di testa nei periodi pieni? Come lo stress passa nel corpo, che cosa aiuta e quando sentire il medico.",
  titolo: "Lo sento nel corpo:",
  em: "collo, mascella, stomaco, testa.",
  inBreve: [
    "Lo stress non è solo nella testa: tende i muscoli, cambia il respiro e il ritmo dell'intestino, rende il sonno più leggero.",
    "Collo e spalle rigidi, denti serrati, mal di testa da tensione e stomaco chiuso sono tra i segnali più comuni.",
    "Gli stessi disturbi possono avere altre cause: se sono nuovi, forti o non passano, è il medico a capire da dove vengono.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Per capire",
      titolo: "Come lo stress arriva nel corpo",
      blocchi: [
        {
          p: "Quando siamo sotto pressione il corpo si prepara ad agire: i muscoli si tendono, il respiro si fa più corto e alto, il cuore accelera, la digestione rallenta. Se la tensione dura poco, tutto torna come prima. Se dura settimane, i muscoli restano contratti e i segnali diventano fastidi che conosciamo bene.",
        },
        {
          tabella: {
            colonne: ["Dove", "Che cosa si sente spesso"],
            righe: [
              ["Collo e spalle", "Rigidità, spalle che salgono verso le orecchie, dolore a fine giornata"],
              ["Mascella", "Denti stretti di giorno o digrignati di notte, dolore vicino all'orecchio al risveglio"],
              ["Testa", "Mal di testa «a fascia», come una pressione intorno alla fronte e alle tempie"],
              ["Stomaco e pancia", "Stomaco chiuso, bruciore, pancia gonfia, intestino più veloce o più lento"],
              ["Respiro e cuore", "Respiro corto, sospiri frequenti, cuore che si fa sentire"],
            ],
          },
          nota: "Sono esempi frequenti, non un elenco per riconoscere una causa: gli stessi disturbi possono dipendere da altro.",
        },
      ],
    },
    {
      id: "cosa-aiuta",
      kicker: "Che cosa aiuta",
      titolo: "Sciogliere la tensione, un pezzo alla volta",
      blocchi: [
        {
          punti: [
            "Il rilassamento muscolare progressivo: tendere per qualche secondo un gruppo di muscoli e poi lasciarlo andare, dalla testa ai piedi. Insegna al corpo la differenza tra teso e sciolto.",
            "Controlli durante la giornata: ogni volta che guardi il telefono, chiediti «le spalle sono su? i denti sono stretti?» e lascia andare.",
            "Movimento regolare: camminare, nuotare, andare in bici. Il movimento consuma la tensione accumulata.",
            "Respiro lento con la pancia: una mano sul petto e una sulla pancia, fai in modo che si muova soprattutto la seconda.",
            "Pause dallo schermo: ogni ora alzati, muovi le spalle in cerchio, guarda lontano per qualche secondo.",
          ],
          stile: "numeri",
        },
        { vai: { href: "/prenditi-cura-di-te/stress#rilassamento", titolo: "Prova il rilassamento muscolare guidato", testo: "Circa quattro minuti, passo passo, con il tempo che scorre da solo. Gratis, senza registrarti." } },
      ],
    },
    {
      id: "da-non-trascurare",
      kicker: "Attenzione",
      titolo: "Quando non dare la colpa allo stress",
      blocchi: [
        {
          p: "È facile attribuire tutto allo stress, ma alcuni disturbi meritano una valutazione anche quando la vita è piena di tensioni. Dolore al petto, mal di testa improvviso e fortissimo, perdita di peso senza motivo, sangue nelle feci o nel vomito, febbre, dolore che sveglia di notte non vanno spiegati con lo stress senza aver sentito il medico.",
        },
        { vai: { href: "/malattie/mal-di-testa", titolo: "Il mal di testa spiegato bene", testo: "I tipi più comuni, gli esami, i segnali da non aspettare e il diario per il medico." } },
        { vai: { href: "/prevenzione/intestino-e-microbiota", titolo: "Intestino e microbiota", testo: "Che cosa aiuta la pancia ogni giorno, e il diario dell'intestino." } },
      ],
    },
  ],
  quandoChiamare: {
    subito: [
      "Dolore o peso al petto, soprattutto se va verso il braccio, la mascella o la schiena, o con sudore e fiato corto.",
      "Il mal di testa più forte della tua vita, comparso all'improvviso, o con difficoltà a parlare, a muovere un lato del corpo o a vedere.",
    ],
    presto: [
      "I disturbi sono nuovi, peggiorano o non passano dopo qualche settimana.",
      "Perdi peso senza volerlo, hai febbre o il dolore ti sveglia di notte.",
      "Al risveglio hai spesso dolore alla mascella o i denti consumati: ne parli anche con il dentista.",
    ],
  },
  autovalutazione: "autovalutazione-stress",
  domande: [
    "Questi disturbi possono dipendere dalla tensione, o conviene fare qualche esame?",
    "Il mio mal di testa è di tipo tensivo? Mi conviene tenere un diario?",
    "La fisioterapia o un percorso di rilassamento possono servirmi?",
    "Di notte stringo i denti: devo vedere il dentista?",
  ],
  faq: [
    {
      d: "Il mal di testa da tensione è pericoloso?",
      r: "Il mal di testa di tipo tensivo è il più comune e di solito non è legato a malattie gravi. Se però cambia carattere, compare all'improvviso o con altri segni, va valutato subito. Il diario del mal di testa aiuta il medico a capire.",
    },
    {
      d: "Il bite serve per lo stress?",
      r: "Il bite protegge i denti di chi li digrigna di notte; lo prescrive e lo adatta il dentista. Non toglie lo stress, ma può ridurre il danno ai denti e il dolore al mattino.",
    },
    {
      d: "Lo stomaco chiuso nei periodi pieni è un problema?",
      r: "Lo stress può rallentare la digestione e cambiare il ritmo dell'intestino. Se i disturbi durano, peggiorano o si accompagnano a perdita di peso o sangue, è il medico a dover capire la causa.",
    },
  ],
  correlate: ["cosa-succede-nel-corpo", "non-riesco-a-staccare", "penso-troppo-la-sera"],
  ricerche: ["stress sintomi fisici", "collo rigido stress", "mascella serrata", "digrignare i denti", "stomaco chiuso stress", "mal di testa da tensione", "tensione muscolare"],
  fonti: [NHS_STRESS, NHS_INFORM_RILASSAMENTO, NHS_ALLEVIARE, WHO_STRESS],
  aggiornato: OGGI,
  revisione: BOZZA,
};

export const SEMPRE_STANCO_E_SVUOTATO: StressPagina = {
  slug: "sempre-stanco-e-svuotato",
  tipo: "problema",
  porta: "Mi sento svuotato dal lavoro",
  icona: "st-batteria",
  riga: "Esausto, distante dal lavoro, con la sensazione di non farcela più: che cosa intende l'OMS per burnout e che cosa si può fare.",
  seoTitle: "Burnout: segnali e cosa fare",
  metaDescription: "Ti senti esausto, distaccato dal lavoro e meno efficace? Che cos'è il burnout secondo l'OMS, i segnali, che cosa aiuta e quando parlarne con il medico.",
  titolo: "Mi sento svuotato:",
  em: "quando il lavoro si prende tutte le energie.",
  inBreve: [
    "L'Organizzazione mondiale della sanità descrive il burnout come l'effetto di uno stress da lavoro cronico non gestito, con tre segni: esaurimento, distacco o cinismo verso il lavoro, meno efficacia.",
    "Non è una malattia nella classificazione dell'OMS ma un «fenomeno legato al lavoro»: riguarda il contesto, non solo la persona.",
    "La stanchezza continua può avere anche altre cause, fisiche o dell'umore: per questo conviene parlarne con il medico.",
  ],
  sezioni: [
    {
      id: "che-cosa",
      kicker: "Per capire",
      titolo: "Che cosa intende l'OMS per burnout",
      blocchi: [
        {
          p: "Nel 2019 l'Organizzazione mondiale della sanità ha inserito il burnout nella sua classificazione internazionale (ICD-11) come «fenomeno occupazionale», cioè legato al lavoro. Lo descrive come una sindrome che nasce da uno stress cronico sul posto di lavoro che non è stato gestito con successo, e riguarda solo il lavoro, non altri ambiti della vita.",
        },
        {
          tabella: {
            colonne: ["I tre segni", "Come si vive di solito"],
            righe: [
              ["Esaurimento", "Ti senti senza energie già al mattino; il riposo non basta più a ricaricarti."],
              ["Distacco", "Il lavoro ti sembra lontano, provi fastidio o cinismo verso colleghi, clienti o pazienti."],
              ["Meno efficacia", "Fai più fatica a concentrarti, sbagli di più, hai la sensazione di non combinare niente."],
            ],
          },
          nota: "Avere uno o più di questi segni non significa avere il burnout: è il medico, magari con uno psicologo, a valutare la situazione e a escludere altre cause.",
        },
      ],
    },
    {
      id: "altre-cause",
      kicker: "Da non trascurare",
      titolo: "Quando la stanchezza ha altre cause",
      blocchi: [
        {
          p: "Sentirsi sempre stanchi può dipendere da molte cose diverse dal lavoro: un'anemia, la tiroide, il diabete, le apnee notturne, alcuni farmaci, ma anche un periodo di umore molto basso. Per questo, prima di dare la colpa al lavoro, conviene parlarne con il medico, che può proporre qualche esame semplice.",
        },
        { vai: { href: "/malattie/anemia", titolo: "Anemia: quando la stanchezza viene dal sangue", testo: "Che cos'è, gli esami che il medico può proporre e cosa chiedergli." } },
        { vai: { href: "/malattie/tiroide", titolo: "Tiroide", testo: "Quando la tiroide lavora troppo o troppo poco, e gli esami di cui si parla." } },
      ],
    },
    {
      id: "cosa-aiuta",
      kicker: "Che cosa aiuta",
      titolo: "Recuperare, e cambiare quello che si può",
      blocchi: [
        {
          punti: [
            "Proteggere il sonno: orari regolari, telefono lontano dal letto. Il sonno è il primo a peggiorare e il primo da difendere.",
            "Recuperare ogni giorno, non solo in vacanza: qualche ora davvero libera dal lavoro, ogni sera.",
            "Muoversi: il movimento regolare migliora l'umore e l'energia, anche a piccole dosi.",
            "Parlare del carico di lavoro con il responsabile, il medico competente o il rappresentante per la sicurezza: lo stress da lavoro è un rischio che l'azienda deve valutare.",
            "Chiedere un sostegno psicologico: un percorso breve aiuta a rimettere ordine tra priorità, limiti e richieste.",
          ],
          stile: "numeri",
        },
        { vai: { href: "/prenditi-cura-di-te/stress/autovalutazione-lavoro", titolo: "Autovalutazione: quanto ti pesa il lavoro", testo: "Sei domande scritte da noi, con le fonti. Il risultato resta sul tuo telefono e puoi portarlo al medico." } },
      ],
    },
  ],
  quandoChiamare: {
    subito: ["Se pensi che sarebbe meglio non esserci o di farti del male, chiama subito il 112."],
    presto: [
      "Da più di due settimane sei giù di morale quasi ogni giorno o non provi più interesse per niente.",
      "La stanchezza è comparsa insieme a perdita di peso, febbre, fiato corto o altri disturbi nuovi.",
      "Non riesci più ad andare al lavoro o a svolgere le attività di sempre.",
    ],
  },
  autovalutazione: "autovalutazione-lavoro",
  domande: [
    "La mia stanchezza può avere una causa fisica? Quali esami mi propone?",
    "Mi può indicare uno psicologo del servizio pubblico?",
    "Ha senso un periodo di riposo dal lavoro?",
    "Come ne parlo con il medico competente dell'azienda?",
    "Quali segnali mi devono far tornare da lei prima?",
  ],
  faq: [
    {
      d: "Il burnout è una malattia?",
      r: "Per l'Organizzazione mondiale della sanità no: è un fenomeno legato al lavoro, descritto nella classificazione internazionale per aiutare a riconoscerlo. Può però accompagnarsi a disturbi del sonno, dell'umore o dell'ansia, che il medico può valutare.",
    },
    {
      d: "Una vacanza risolve il problema?",
      r: "Spesso aiuta per qualche settimana, ma se al rientro le condizioni di lavoro sono le stesse la fatica torna. Per questo conta anche cambiare qualcosa nel modo di lavorare, quando è possibile.",
    },
    {
      d: "Posso parlarne al lavoro senza conseguenze?",
      r: "Il medico competente è tenuto al segreto professionale. Il rappresentante dei lavoratori per la sicurezza può portare il tema all'azienda senza fare il tuo nome, se lo chiedi.",
    },
  ],
  correlate: ["non-riesco-a-staccare", "stress-ansia-burnout", "quando-chiedere-aiuto"],
  ricerche: ["burnout", "burnout sintomi", "esaurimento da lavoro", "sempre stanco", "svuotato dal lavoro", "stress lavoro correlato", "non ce la faccio più al lavoro"],
  fonti: [WHO_BURNOUT, WHO_STRESS, NHS_STRESS, NHS_ANSIA],
  aggiornato: OGGI,
  revisione: BOZZA,
};
