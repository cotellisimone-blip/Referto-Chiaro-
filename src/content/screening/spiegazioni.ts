import type { ScreeningPagina } from "./schema";
import {
  ISS_SCREENING,
  ISS_SCREENING_2023,
  LOMBARDIA_HPV_VACCINO,
  LOMBARDIA_PROSTATA,
  LOMBARDIA_SCREENING,
  ONS,
  RISP,
  UE_2022,
  UK_COLON,
  UK_COLONSCOPIA,
  UK_RADIAZIONI,
  UK_SENO,
  UK_SENO_71,
} from "./fonti";
import { NUMERI_FIT, NUMERI_SENO_BENEFICI } from "./numeri";

/** Le pagine «per capire» della sezione screening (12/12/2026). */

const AGG = "2026-12-12";
const BOZZA = { stato: "bozza" } as const;

export const NUMERI_ONESTI: ScreeningPagina = {
  slug: "numeri-onesti",
  tipo: "spiegazione",
  porta: "I numeri, senza giri di parole",
  icona: "sc-numeri",
  riga: "Benefici e limiti degli screening a pallini, su 100 o 1.000 persone: richiami, falsi allarmi, tumori trovati, sovradiagnosi.",
  seoTitle: "Screening: benefici e limiti in numeri",
  metaDescription: "Benefici e limiti degli screening dei tumori, con figure a pallini: quante persone vengono richiamate, quanti tumori si trovano, che cos'è la sovradiagnosi.",
  titolo: "I numeri onesti",
  em: "che cosa può succedere, su 100 persone.",
  inBreve: [
    "Gli screening salvano vite, ma nessun esame è perfetto: ci sono falsi allarmi, tumori che sfuggono e tumori trovati che non avrebbero dato problemi.",
    "Qui li mostriamo con i pallini, su 100 o 1.000 persone, con i numeri delle fonti ufficiali che li pubblicano per i cittadini.",
    "Non servono a convincerti né a spaventarti: servono a scegliere sapendo, e a non leggere un richiamo come una sentenza.",
  ],
  sezioni: [
    {
      id: "perche-i-pallini",
      kicker: "Perché i pallini",
      titolo: "Perché contare le persone e non le percentuali",
      blocchi: [
        {
          p: "«Riduce i morti del 20%» e «salva 1 donna su 200» possono dire la stessa cosa, ma fanno un effetto molto diverso. Le percentuali relative fanno sembrare tutto più grande; i numeri assoluti, cioè quante persone su 100 o su 1.000, si capiscono meglio e aiutano a vedere anche quello che non succede. Per questo i servizi sanitari che informano bene, come quello inglese, usano disegni con le persone. Noi facciamo lo stesso: ogni pallino è una persona, i colori dicono che cosa le succede, e sotto ogni figura c'è la fonte.",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "Da dove vengono questi numeri",
            testo: "Le figure usano i dati che il servizio sanitario inglese pubblica per i cittadini, gli unici in questa forma. In Italia gli intervalli e le età cambiano un poco e al primo esame le richiamate sono di più, ma l'ordine di grandezza è simile. Ogni figura dice la sua fonte.",
          },
        },
      ],
    },
    {
      id: "quattro-cose",
      kicker: "Le quattro cose",
      titolo: "Le quattro cose che possono succedere",
      blocchi: [
        {
          punti: [
            "Esame senza niente da approfondire: è quello che succede alla grande maggioranza. Si torna alla scadenza.",
            "Falso allarme: l'esame segnala qualcosa, il controllo in più chiarisce che non c'è niente da curare. Costa ansia e qualche esame in più.",
            "Tumore trovato presto: è il motivo per cui lo screening esiste. Cure più leggere, più possibilità di cavarsela.",
            "Tumore che sfugge: un esame negativo non è una garanzia per sempre. Per questo i disturbi nuovi si raccontano al medico anche dopo un esame negativo.",
            "Sovradiagnosi: si trova un tumore che non avrebbe mai dato problemi nella vita di quella persona, e che si cura lo stesso perché nessuno sa distinguerlo.",
          ],
          stile: "numeri",
        },
      ],
    },
    {
      id: "i-numeri",
      kicker: "Le figure",
      titolo: "Seno e colon, a pallini",
      blocchi: [
        {
          p: "Per la mammografia, su 1.000 donne che la fanno con regolarità dai 50 ai 71 anni, circa 5 evitano di morire di tumore al seno e circa 15 scoprono un tumore che non avrebbe mai dato problemi. Per il colon, su 100 persone che fanno il test del sangue occulto, 2 o 3 sono positive e fanno la colonscopia; di queste, la maggior parte ha polipi o altri disturbi, e circa una su dieci ha un tumore, spesso in una fase iniziale. Le figure qui sotto mostrano questi numeri uno per uno.",
        },
        {
          p: "Per il test HPV e per il PSA le fonti ufficiali che abbiamo letto non pubblicano figure di questo tipo per i cittadini italiani: per questo non le disegniamo. Ne parliamo a parole nelle loro pagine, e per il PSA il limite principale resta la sovradiagnosi, più alta che per il seno.",
        },
      ],
    },
    {
      id: "come-leggerli",
      kicker: "Per scegliere",
      titolo: "Come usare questi numeri",
      blocchi: [
        {
          p: "Per seno, collo dell'utero e colon retto i programmi italiani ed europei concludono che, nelle età dell'invito, i benefici superano i limiti: per questo sono gratuiti e organizzati. Questo non obbliga nessuno: la partecipazione è libera, e conoscere i limiti fa parte di una scelta consapevole. Per il PSA e per la TAC del polmone il bilancio dipende molto dalla persona, per questo si offrono solo a gruppi precisi o si decidono con il medico. Se hai una storia familiare importante, questi numeri non valgono per te allo stesso modo: i controlli si decidono a parte.",
        },
        { vai: { href: "/prevenzione/screening/esami-da-decidere-col-medico", titolo: "Gli esami da decidere col medico", testo: "PSA, TAC, ecografie, marcatori: quando hanno senso e quando no." } },
      ],
    },
  ],
  domande: [
    "Con la mia storia, i benefici dello screening sono più grandi o più piccoli di questi numeri?",
    "Se mi trovano un tumore piccolo, ci sono scelte diverse dall'operare subito?",
    "Quanto spesso, nel nostro programma, le persone vengono richiamate?",
  ],
  faq: [
    {
      d: "Se esiste la sovradiagnosi, allora lo screening fa male?",
      r: "No. Per seno, collo dell'utero e colon retto, nelle età dell'invito, i tumori trovati in tempo e i morti evitati superano i danni. La sovradiagnosi è un limite vero, che è giusto conoscere, ma non cambia il bilancio complessivo di questi programmi.",
    },
    {
      d: "Perché usate dati inglesi?",
      r: "Perché il servizio sanitario inglese pubblica per i cittadini numeri chiari, su 100 o 1.000 persone, con il metodo dichiarato. I programmi italiani pubblicano soprattutto indicatori tecnici. L'ordine di grandezza è simile; lo diciamo sotto ogni figura.",
    },
  ],
  correlate: ["mi-hanno-richiamato", "seno-mammografia", "colon-retto-sangue-occulto", "esami-da-decidere-col-medico"],
  ricerche: ["sovradiagnosi", "falsi positivi screening", "benefici screening", "rischi screening", "screening serve davvero", "mammografia rischi"],
  fonti: [UK_SENO, UK_COLON, UK_COLONSCOPIA, ONS, ISS_SCREENING, UE_2022],
  aggiornato: AGG,
  revisione: BOZZA,
  numeri: [NUMERI_SENO_BENEFICI, NUMERI_FIT],
};

export const VACCINO_HPV: ScreeningPagina = {
  slug: "vaccino-hpv",
  tipo: "spiegazione",
  porta: "Il vaccino anti-HPV",
  icona: "sc-vaccino",
  riga: "A chi si offre, fino a che età è gratuito, perché anche ai ragazzi, e perché da vaccinate lo screening serve lo stesso.",
  seoTitle: "Vaccino HPV: a chi, fino a che età, gratis",
  metaDescription: "Vaccino anti-HPV: offerto a ragazze e ragazzi a 11–12 anni, gratuito in Lombardia fino ai 30 anni e per alcune persone a rischio. Perché lo screening resta.",
  titolo: "Il vaccino anti-HPV",
  em: "prevenzione prima dello screening.",
  inBreve: [
    "Il vaccino protegge dai tipi di papilloma virus che causano la maggior parte dei tumori del collo dell'utero, e anche di altri tumori in donne e uomini.",
    "Si offre gratis a ragazze e ragazzi a 11–12 anni. In Lombardia resta gratuito fino ai 30 anni e per alcune persone con un rischio più alto.",
    "Chi è vaccinata continua lo screening: il vaccino non copre tutti i tipi di virus. In alcune Regioni lo screening per le vaccinate comincia più tardi.",
  ],
  sezioni: [
    {
      id: "perche",
      kicker: "Perché",
      titolo: "Perché un vaccino contro un tumore",
      blocchi: [
        {
          p: "Il papilloma virus umano, HPV, si trasmette con i rapporti sessuali, anche senza penetrazione, ed è così comune che la maggior parte delle persone lo incontra nella vita. Quasi sempre il corpo lo elimina da solo. Alcuni tipi però, quando restano, possono causare negli anni tumori del collo dell'utero e, meno spesso, di ano, gola, pene, vulva e vagina. Il vaccino insegna al corpo a riconoscere questi tipi prima di incontrarli. Funziona meglio se fatto prima dei primi rapporti, per questo si offre ai ragazzi e alle ragazze a 11–12 anni.",
        },
      ],
    },
    {
      id: "a-chi",
      kicker: "A chi",
      titolo: "A chi si offre gratis, in Lombardia",
      blocchi: [
        {
          tabella: {
            colonne: ["Chi", "Come"],
            righe: [
              ["Ragazze e ragazzi di 11–12 anni", "Chiamata attiva della ATS, gratuito"],
              ["Fino a 30 anni e 364 giorni", "Gratuito, su richiesta"],
              ["Donne all'invito per lo screening dei 25 anni", "Il vaccino viene proposto insieme all'invito"],
              ["Dopo un trattamento per lesioni di alto grado del collo dell'utero", "Gratuito, per ridurre il rischio che tornino"],
              ["Persone con HIV, uomini che hanno rapporti con uomini, chi è seguito per infezioni sessuali", "Gratuito, a qualunque età indicata dal centro"],
            ],
          },
          nota: "Regole di Regione Lombardia lette il 12/12/2026. Nelle altre Regioni le età di gratuità cambiano: chiedi al centro vaccinale della tua ASL o al medico.",
        },
        {
          p: "Il numero di dosi dipende dall'età in cui si comincia: due dosi per i più giovani, tre per chi comincia più grande o ha difese immunitarie più deboli. Lo decide il centro vaccinale. Gli effetti più comuni sono dolore e rossore nel punto dell'iniezione, a volte mal di testa o qualche linea di febbre, che passano in pochi giorni. Svenire subito dopo un'iniezione capita soprattutto agli adolescenti: per questo si resta seduti un quarto d'ora.",
        },
      ],
    },
    {
      id: "e-lo-screening",
      kicker: "E lo screening?",
      titolo: "Vaccinata? Lo screening serve lo stesso",
      blocchi: [
        {
          p: "Il vaccino protegge dai tipi di HPV più pericolosi, ma non da tutti, e non elimina un'infezione già presa. Per questo chi è vaccinata continua lo screening. In Lombardia le ragazze vaccinate entro i 15 anni cominciano di solito lo screening a 30 anni con il test HPV, saltando il Pap test dei 25–29 anni: la lettera dice che cosa ti spetta. Con sempre più donne vaccinate, nei prossimi anni gli screening potrebbero diventare meno frequenti per loro.",
        },
        { vai: { href: "/prevenzione/screening/collo-dell-utero-test-hpv", titolo: "Lo screening del collo dell'utero", testo: "Pap test, test HPV, che cosa vuol dire un risultato positivo." } },
      ],
    },
  ],
  domande: [
    "Ho 27 anni e non sono vaccinata: ha ancora senso farlo?",
    "Mio figlio maschio deve vaccinarsi?",
    "Sono stata trattata per una lesione al collo dell'utero: il vaccino mi aiuta?",
    "Quante dosi mi servono alla mia età?",
  ],
  faq: [
    {
      d: "Il vaccino fa iniziare prima la vita sessuale?",
      r: "No. Gli studi che l'hanno guardato non hanno trovato differenze nell'età dei primi rapporti tra ragazze vaccinate e non vaccinate.",
    },
    {
      d: "Ha senso farlo dopo aver avuto rapporti?",
      r: "Sì, può proteggere dai tipi di virus che non si sono ancora incontrati, anche se il beneficio è più grande prima dei primi rapporti. Per questo in Lombardia è gratuito fino ai 30 anni.",
    },
    {
      d: "Il vaccino è sicuro?",
      r: "È stato dato a centinaia di milioni di persone nel mondo e le agenzie del farmaco lo controllano di continuo. Gli effetti più frequenti sono lievi e passano in pochi giorni.",
    },
  ],
  correlate: ["collo-dell-utero-test-hpv", "miti-e-paure", "situazioni-particolari"],
  ricerche: ["vaccino hpv", "vaccino papilloma", "vaccino hpv maschi", "vaccino hpv gratuito", "vaccino hpv adulti", "gardasil", "vaccino hpv età"],
  fonti: [LOMBARDIA_HPV_VACCINO, ISS_SCREENING, UE_2022],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const MITI_E_PAURE: ScreeningPagina = {
  slug: "miti-e-paure",
  tipo: "spiegazione",
  porta: "Miti e paure",
  icona: "sc-miti",
  riga: "«Sto bene, non mi serve», «i raggi fanno male», «preferisco non saperlo»: le paure vere, prese sul serio una per una.",
  seoTitle: "Screening: miti e paure più comuni",
  metaDescription: "Le paure più comuni sugli screening dei tumori prese sul serio: stare bene, raggi, dolore, imbarazzo, paura del risultato, tempo. Che cosa dicono i dati.",
  titolo: "Miti e paure",
  em: "prese sul serio, una per una.",
  inBreve: [
    "Quasi una persona su tre, in Italia, non fa gli screening a cui è invitata. Spesso non per pigrizia, ma per una paura o un'idea sbagliata.",
    "Qui trovi le paure più comuni, con quello che dicono i dati e qualche modo pratico per affrontarle.",
    "Partecipare resta una scelta libera: l'importante è che sia presa sapendo, e non per un timore che si può sciogliere.",
  ],
  sezioni: [
    {
      id: "sto-bene",
      kicker: "«Sto bene»",
      titolo: "«Sto bene, non mi serve»",
      blocchi: [
        {
          p: "È proprio il motivo per cui esiste lo screening. I tumori del seno, del collo dell'utero e del colon, all'inizio, non danno quasi mai disturbi: quando arrivano i sintomi, spesso sono passati anni. Lo screening cerca quello che ancora non si sente. Allo stesso modo, «in famiglia nessuno ha avuto tumori» è un buon segno, ma la maggior parte dei tumori compare in persone senza una storia familiare.",
        },
      ],
    },
    {
      id: "paure",
      kicker: "Le altre paure",
      titolo: "Raggi, dolore, imbarazzo, risultato",
      blocchi: [
        {
          tabella: {
            colonne: ["La paura", "Che cosa dicono i dati, e che cosa aiuta"],
            righe: [
              ["«I raggi della mammografia fanno venire il tumore»", "La dose è bassa: il rischio teorico è molto più piccolo dei tumori trovati in tempo. Per questo si comincia dai 45–50 anni."],
              ["«Fa male»", "La compressione del seno dura pochi secondi; il prelievo del collo dell'utero dà fastidio, di rado dolore. Dirlo aiuta: si può fare più piano."],
              ["«Mi imbarazza»", "Chi fa l'esame lo fa ogni giorno. Puoi chiedere una persona del tuo stesso sesso, portare qualcuno con te, chiedere di fermarti."],
              ["«Se trovano qualcosa preferisco non saperlo»", "Un tumore trovato presto si cura con interventi più piccoli e più possibilità. Non saperlo non lo ferma."],
              ["«Non ho tempo»", "La mammografia richiede mezz'ora, il test del colon un minuto a casa. La data si può spostare."],
              ["«Ho fatto tutto in privato»", "Va bene, ma portalo al centro screening: eviti esami doppi e resti dentro il percorso gratuito."],
            ],
          },
        },
      ],
    },
    {
      id: "falsi-amici",
      kicker: "Falsi amici",
      titolo: "Idee che rassicurano troppo",
      blocchi: [
        {
          punti: [
            "«Ho fatto gli esami del sangue e sono tutti a posto»: gli esami del sangue di routine non trovano i tumori di seno, utero o colon.",
            "«Faccio un'ecografia ogni anno, basta quella»: nello screening del seno l'ecografia non sostituisce la mammografia.",
            "«Ho fatto i marcatori tumorali»: i marcatori non servono come screening nelle persone sane, danno falsi allarmi e falsa sicurezza.",
            "«Il test era negativo, sono a posto per sempre»: un test negativo vale fino al prossimo invito, e i disturbi nuovi vanno raccontati.",
          ],
          stile: "segni",
        },
        { vai: { href: "/prevenzione/screening/esami-da-decidere-col-medico", titolo: "Gli esami da decidere col medico", testo: "Marcatori, ecografie, TAC, check-up: quando hanno senso e quando no." } },
      ],
    },
    {
      id: "aiuti",
      kicker: "Che cosa aiuta",
      titolo: "Che cosa aiuta, in pratica",
      blocchi: [
        {
          p: "Andare in coppia con un'amica, una sorella o un familiare che ha lo stesso invito. Prenotare il primo orario della mattina, per non pensarci tutto il giorno. Scrivere su un foglio le domande da fare. Ricordarsi che l'ansia prima di un esame è comune e passa, e che si può chiedere di fermarsi in qualunque momento. Se la paura è forte e ti blocca da tempo, parlarne con il medico di famiglia è un buon primo passo: è un tema che conosce bene.",
        },
        { vai: { href: "/prenditi-cura-di-te/stress/aspettare-un-referto", titolo: "Aspettare un referto", testo: "Che cosa aiuta nei giorni tra un esame e il risultato." } },
      ],
    },
  ],
  domande: [
    "Ho paura dell'esame: c'è un modo per farlo con meno ansia?",
    "Gli esami che faccio di solito bastano al posto dello screening?",
    "Non ho mai fatto uno screening: da quale comincio?",
  ],
  faq: [
    {
      d: "Se non partecipo, perdo il diritto a essere invitato?",
      r: "No. Di solito l'invito arriva di nuovo al giro successivo, e puoi sempre chiamare il centro screening per rientrare.",
    },
    {
      d: "È vero che dopo la menopausa la mammografia non serve più?",
      r: "No. Il rischio di tumore al seno cresce con l'età, e infatti l'invito continua fino ai 69 anni in tutta Italia e fino ai 74 in molte Regioni.",
    },
  ],
  correlate: ["numeri-onesti", "esami-da-decidere-col-medico", "mi-e-arrivata-la-lettera"],
  ricerche: ["paura mammografia", "screening paura", "mammografia raggi", "pap test fa male", "imbarazzo visita ginecologica", "marcatori tumorali"],
  fonti: [ISS_SCREENING_2023, ISS_SCREENING, UK_RADIAZIONI, UK_SENO],
  aggiornato: AGG,
  revisione: BOZZA,
  autovalutazione: "che-cosa-mi-spetta",
};

export const SITUAZIONI_PARTICOLARI: ScreeningPagina = {
  slug: "situazioni-particolari",
  tipo: "spiegazione",
  porta: "Situazioni particolari",
  icona: "sc-particolari",
  riga: "Gravidanza, protesi, isterectomia, disabilità, persone trans, chi vive in un'altra Regione o non ha la residenza: come funziona.",
  seoTitle: "Screening in situazioni particolari",
  metaDescription: "Screening dei tumori in situazioni particolari: gravidanza, protesi al seno, isterectomia, disabilità, persone trans, domicilio in un'altra Regione.",
  titolo: "Situazioni particolari",
  em: "quando la lettera non basta.",
  inBreve: [
    "Le lettere sono pensate per la maggior parte delle persone. Alcune situazioni cambiano il modo di fare l'esame o il percorso: vale la pena dirlo prima.",
    "In quasi tutti i casi lo screening si fa lo stesso, con qualche attenzione. In pochi casi non serve, per esempio senza collo dell'utero dopo un'isterectomia totale.",
    "Il riferimento è sempre il centro screening della tua ATS o ASL: il numero è nella lettera.",
  ],
  sezioni: [
    {
      id: "corpo",
      kicker: "Il corpo",
      titolo: "Gravidanza, protesi, interventi",
      blocchi: [
        {
          tabella: {
            colonne: ["Situazione", "Che cosa cambia"],
            righe: [
              ["Gravidanza", "Mammografia di solito rimandata; il prelievo del collo dell'utero si può fare, si decide quando con chi segue la gravidanza."],
              ["Allattamento", "Il seno è più denso: la mammografia si fa, ma meglio dirlo prima. Spesso si rimanda di qualche mese."],
              ["Protesi al seno", "La mammografia si fa con tecniche apposite: dillo quando prenoti, perché serve più tempo."],
              ["Isterectomia totale per una causa benigna", "Senza collo dell'utero lo screening cervicale di solito non serve più: porta il referto dell'intervento al centro."],
              ["Isterectomia parziale o per lesioni", "Il collo dell'utero o i controlli restano: si decide con il ginecologo."],
              ["Stomia o intervento all'intestino", "Il test del colon può non essere adatto: ne parli con chi ti segue."],
            ],
          },
        },
      ],
    },
    {
      id: "accesso",
      kicker: "L'accesso",
      titolo: "Disabilità e difficoltà a muoversi",
      blocchi: [
        {
          p: "Chi usa la carrozzina, non riesce a stare in piedi o ha difficoltà a capire o comunicare ha diritto allo screening come tutti. Chiamando il centro prima si può chiedere un appuntamento più lungo, un ambulatorio accessibile, la presenza di un accompagnatore o, per la mammografia, un apparecchio adatto a chi resta seduto. Per il test del colon il kit si può fare a casa anche con l'aiuto di un familiare. Se una persona è allettata o molto fragile, il medico di famiglia aiuta a capire se e come ha senso partecipare.",
        },
        { vai: { href: "/famiglia/segui-un-genitore", titolo: "Seguire un genitore anziano", testo: "Inviti, referti e appuntamenti di un familiare, tenuti in ordine." } },
      ],
    },
    {
      id: "persone-trans",
      kicker: "Genere",
      titolo: "Persone trans e non binarie",
      blocchi: [
        {
          p: "Gli inviti partono dal sesso registrato all'anagrafe sanitaria, che non sempre corrisponde agli organi presenti. Conta il corpo: chi ha un collo dell'utero ha bisogno dello screening cervicale, chi ha tessuto mammario può avere bisogno della mammografia, chi ha la prostata può valutare il PSA con il medico. Se non ricevi un invito che ti servirebbe, o ne ricevi uno che non ti serve, chiama il centro screening o parlane con il medico di famiglia: è una domanda che sempre più servizi sanno gestire con rispetto.",
        },
      ],
    },
    {
      id: "residenza",
      kicker: "Dove vivi",
      titolo: "Un'altra Regione, nessuna residenza",
      blocchi: [
        {
          punti: [
            "Gli inviti arrivano dalla ATS o ASL dove hai il medico di famiglia. Se vivi altrove per lavoro o studio, puoi chiedere il domicilio sanitario e il medico lì.",
            "Se ti trasferisci, il nuovo centro screening non sa quando hai fatto l'ultimo esame: porta i referti al primo invito.",
            "Le persone straniere iscritte al servizio sanitario ricevono gli inviti come tutti; chi ha il codice STP o ENI può chiedere ai consultori e agli ambulatori dedicati.",
          ],
          stile: "segni",
        },
        { vai: { href: "/vicino-a-te#regione", titolo: "Il centro screening della tua Regione", testo: "Dove chiamare e come entrare nel programma, Regione per Regione." } },
      ],
    },
  ],
  domande: [
    "Con la mia situazione, quali screening mi servono davvero?",
    "Dopo l'isterectomia devo continuare il Pap test o il test HPV?",
    "Mia madre è in carrozzina: come può fare la mammografia?",
    "Ho cambiato Regione: chi mi manda gli inviti adesso?",
  ],
  faq: [
    {
      d: "Ho le protesi al seno: la mammografia le rompe?",
      r: "È molto raro. Con le protesi la mammografia si fa con tecniche apposite, con una compressione più attenta e immagini in più. Per questo è importante dirlo quando si prenota.",
    },
    {
      d: "Ho avuto un tumore: ricevo ancora gli inviti?",
      r: "Chi ha avuto un tumore dell'organo controllato di solito esce dallo screening ed è seguito con controlli propri dal centro che l'ha curato. Per gli altri screening resta nel programma come tutti.",
    },
  ],
  correlate: ["l-invito-non-arriva", "ho-piu-di-70-anni", "seno-mammografia", "collo-dell-utero-test-hpv"],
  ricerche: ["screening gravidanza", "mammografia protesi", "isterectomia pap test", "screening disabili", "screening persone trans", "screening altra regione", "mammografia allattamento"],
  fonti: [ISS_SCREENING, LOMBARDIA_SCREENING, UK_SENO, UK_SENO_71],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const QUANDO_NON_ASPETTARE: ScreeningPagina = {
  slug: "quando-non-aspettare",
  tipo: "spiegazione",
  porta: "Quando non aspettare l'invito",
  icona: "sc-subito",
  riga: "Lo screening è per chi sta bene. Questi segnali si raccontano al medico subito, anche con un esame negativo recente.",
  seoTitle: "Segnali da non aspettare: seno, colon, utero",
  metaDescription: "Lo screening è per chi non ha disturbi. I segnali di seno, collo dell'utero, colon, prostata, polmone e pelle da raccontare al medico senza aspettare l'invito.",
  titolo: "Quando non aspettare",
  em: "lo screening è per chi sta bene.",
  inBreve: [
    "Lo screening serve a trovare quello che non dà disturbi. Se un disturbo c'è, non è più una domanda di screening: è una visita dal medico.",
    "I segnali qui sotto sono quasi sempre dovuti a cause innocue, ma vanno raccontati presto al medico di famiglia, anche con un esame negativo recente.",
    "Non serve aspettare la lettera, né andare in pronto soccorso: serve una visita, che il medico organizza con la ricetta e la giusta urgenza.",
  ],
  sezioni: [
    {
      id: "segnali",
      kicker: "I segnali",
      titolo: "Organo per organo",
      blocchi: [
        {
          tabella: {
            colonne: ["Dove", "Segnali da raccontare presto"],
            righe: [
              ["Seno", "Un nodulo nuovo, la pelle che si ritira o sembra buccia d'arancia, un capezzolo che rientra, una secrezione con sangue, un rigonfiamento sotto l'ascella"],
              ["Collo dell'utero", "Perdite di sangue dopo i rapporti, tra un ciclo e l'altro o dopo la menopausa; perdite insolite che non passano"],
              ["Colon retto", "Sangue nelle feci, un cambiamento delle abitudini intestinali che dura più di qualche settimana, anemia senza motivo, dolore alla pancia che non passa"],
              ["Prostata", "Sangue nelle urine o nello sperma, dolore alle ossa senza motivo; i disturbi a urinare sono quasi sempre benigni ma si raccontano"],
              ["Polmone", "Tosse nuova o diversa che non passa da settimane, sangue nel catarro, fiato corto che peggiora"],
              ["Pelle", "Un neo che cambia forma, colore o dimensione, che sanguina o prude; una ferita che non si chiude"],
            ],
          },
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "E un calo di peso senza motivo",
            testo: "Perdere peso senza aver cambiato abitudini, una stanchezza nuova che non passa, febbricola o sudori notturni per settimane: non dicono dove guardare, ma sono un buon motivo per una visita dal medico di famiglia.",
          },
        },
      ],
    },
    {
      id: "come-parlarne",
      kicker: "Dal medico",
      titolo: "Come parlarne con il medico",
      blocchi: [
        {
          punti: [
            "Da quando c'è il disturbo, e se è cambiato nel tempo.",
            "Se va e viene o è sempre presente.",
            "Gli ultimi screening fatti, con la data e il risultato.",
            "Se in famiglia ci sono stati tumori, chi e a che età.",
            "I farmaci che prendi, compresi quelli per il sangue.",
          ],
          stile: "numeri",
        },
        { vai: { href: "/prevenzione/screening#che-cosa-mi-spetta", titolo: "Il registro dei tuoi screening", testo: "Date e risultati in un foglio da stampare o mostrare al medico." } },
      ],
    },
    {
      id: "esame-negativo",
      kicker: "Un esame recente",
      titolo: "«Ma ho fatto lo screening pochi mesi fa»",
      blocchi: [
        {
          p: "Un esame di screening negativo è una buona notizia, ma vale per quel momento e per quello che quell'esame può vedere. Una piccola parte dei tumori compare tra un invito e l'altro, o sfugge all'esame. Per questo un disturbo nuovo si racconta anche se lo screening era negativo, senza sentirsi in colpa o esagerati: è proprio quello che i programmi chiedono di fare. Dillo al medico, porta il referto dello screening, e lascia che sia lui a decidere se e quali esami servono.",
        },
      ],
    },
  ],
  domande: [
    "Questo disturbo può aspettare lo screening o serve un controllo prima?",
    "Con quale urgenza conviene fare l'esame che mi prescrive?",
    "Il mio screening recente era negativo: cambia qualcosa?",
  ],
  faq: [
    {
      d: "Devo andare in pronto soccorso?",
      r: "Per questi segnali di solito no: serve una visita presto dal medico di famiglia, che decide gli esami e la loro urgenza. In pronto soccorso si va per un sanguinamento abbondante, un dolore forte o un malessere improvviso.",
    },
    {
      d: "Ho paura di disturbare per niente.",
      r: "Non è disturbare. Quasi sempre questi segnali hanno cause innocue, e sentirselo dire dal medico è una buona notizia. Quando non lo sono, averli raccontati presto fa la differenza.",
    },
  ],
  correlate: ["seno-mammografia", "colon-retto-sangue-occulto", "collo-dell-utero-test-hpv", "miti-e-paure"],
  ricerche: ["sangue nelle feci", "nodulo al seno", "perdite di sangue dopo rapporto", "sintomi tumore colon", "neo che cambia", "segnali tumore", "tosse che non passa"],
  fonti: [ISS_SCREENING, UK_SENO, UK_COLON, LOMBARDIA_SCREENING],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const ESAMI_DA_DECIDERE_COL_MEDICO: ScreeningPagina = {
  slug: "esami-da-decidere-col-medico",
  tipo: "spiegazione",
  porta: "Gli esami da decidere col medico",
  icona: "sc-decidere",
  riga: "PSA fuori programma, TAC, ecografie, marcatori tumorali, check-up completi, test genetici: quando hanno senso e quando creano solo ansia.",
  seoTitle: "Check-up e marcatori: quando hanno senso",
  metaDescription: "Esami per la prevenzione fuori dai programmi: PSA, TAC, ecografie, marcatori tumorali, check-up, test genetici. Quando hanno senso e quando creano solo ansia.",
  titolo: "Gli esami da decidere",
  em: "insieme al medico, non da soli.",
  inBreve: [
    "Fuori dai programmi organizzati ci sono tanti esami venduti come «prevenzione». Alcuni hanno senso per alcune persone, altri danno solo falsi allarmi.",
    "La regola generale: un esame utile ha una domanda precisa, un percorso chiaro se è positivo e un beneficio dimostrato per chi lo fa.",
    "Con il medico di famiglia si decide in base a età, storia familiare, fumo e disturbi. Qui trovi le domande per quella conversazione.",
  ],
  sezioni: [
    {
      id: "la-regola",
      kicker: "La regola",
      titolo: "Che cosa rende utile un esame di prevenzione",
      blocchi: [
        {
          p: "Più esami non vuol dire più salute. Un esame fatto a una persona senza disturbi ha senso se cerca una malattia frequente in quella persona, se la trova prima che dia sintomi, se trovarla prima cambia davvero la cura, e se i falsi allarmi sono pochi. Gli screening organizzati sono stati scelti proprio perché soddisfano queste condizioni nelle età dell'invito. Molti check-up commerciali no: costano, danno risultati «da approfondire» che portano ad altri esami, e a volte rassicurano senza motivo.",
        },
      ],
    },
    {
      id: "esami",
      kicker: "Gli esami",
      titolo: "Esame per esame",
      blocchi: [
        {
          tabella: {
            colonne: ["Esame", "Quando può avere senso", "Quando di solito no"],
            righe: [
              ["PSA fuori dalla Lombardia", "Dopo i 50 anni, o prima con familiari colpiti, scegliendolo col medico", "Ripetuto ogni anno senza un percorso, o dopo i 70 senza motivo"],
              ["TAC del torace", "Forti fumatori ed ex fumatori, dentro un programma come RISP", "Chi non ha mai fumato, senza disturbi"],
              ["Ecografia del seno", "Dopo un richiamo, con un seno molto denso, sotto i 40 anni con un nodulo", "Al posto della mammografia, ogni anno, senza indicazione"],
              ["Marcatori tumorali (CEA, CA 125, CA 19-9…)", "Per seguire un tumore già curato", "Come screening in persone sane: falsi allarmi e falsa sicurezza"],
              ["Colonscopia diretta", "Familiari stretti con tumore del colon, polipi già trovati, malattie dell'intestino", "Al posto del test del sangue occulto, senza motivi particolari"],
              ["Test genetici (BRCA, Lynch)", "Dopo una consulenza genetica, partendo da una storia familiare importante", "Kit venduti online, senza consulenza"],
              ["Controllo dei nei", "Molti nei, nei atipici, familiari con melanoma, pelle che si scotta facilmente", "Visite ripetute senza fattori di rischio; meglio guardarsi la pelle ogni tanto"],
            ],
          },
        },
      ],
    },
    {
      id: "nuovi-programmi",
      kicker: "In arrivo",
      titolo: "I programmi nuovi, in prova",
      blocchi: [
        {
          p: "Nel 2022 l'Unione europea ha raccomandato di provare, con programmi organizzati e studiati, tre screening nuovi: il polmone con la TAC a bassa dose per i forti fumatori, la prostata con il PSA e la risonanza fino ai 70 anni, e lo stomaco nelle zone dove il tumore è più frequente, cercando il batterio Helicobacter pylori. In Italia ci sono progetti su polmone e prostata, come la Rete italiana screening polmonare e il programma lombardo per la prostata. Sono buone notizie, ma ancora in costruzione: per ora l'accesso è limitato a gruppi precisi.",
        },
        { vai: { href: "/prevenzione/screening/prostata-psa", titolo: "Il PSA e il programma lombardo", testo: "Come funziona, le soglie, che cosa succede dopo." } },
        { vai: { href: "/prevenzione/screening/polmone-tac", titolo: "La TAC del polmone per i fumatori", testo: "Chi può entrare, com'è l'esame, perché va con lo smettere di fumare." } },
      ],
    },
    {
      id: "check-up",
      kicker: "I pacchetti",
      titolo: "I check-up «completi»",
      blocchi: [
        {
          p: "I pacchetti con decine di esami del sangue, ecografie di tutto il corpo e marcatori sembrano il massimo della prudenza. Il problema è che, facendo tanti esami a una persona sana, è quasi certo che qualcosa esca fuori dai valori di riferimento per caso: ne seguono altri esami, a volte procedure invasive, e settimane di ansia per niente. Se vuoi fare un punto sulla tua salute, è più utile una visita dal medico di famiglia con pressione, peso, qualche esame mirato e gli screening dell'età. Se hai già un referto in mano e non lo capisci, possiamo aiutarti a leggerlo.",
        },
        { vai: { href: "/lettura-referti", titolo: "Capire un referto", testo: "Carichi il referto e ricevi una spiegazione in parole semplici, da portare al medico." } },
      ],
    },
  ],
  domande: [
    "Con la mia età e la mia storia, quali esami di prevenzione hanno senso per me?",
    "Questo esame, se viene positivo, che cosa cambia nella mia cura?",
    "In famiglia ci sono stati più tumori: ha senso una consulenza genetica?",
    "Il check-up che mi hanno proposto aggiunge qualcosa agli screening?",
  ],
  faq: [
    {
      d: "Ho fatto i marcatori e uno è un po' alto. Ho un problema?",
      r: "Non per forza. I marcatori salgono anche per infiammazioni, fumo, malattie del fegato e altre cause innocue, e da soli non permettono di dire niente. Porta il referto al medico, che lo legge insieme alla tua storia.",
    },
    {
      d: "Posso fare il test genetico BRCA in un laboratorio privato?",
      r: "Si può, ma senza consulenza genetica il risultato è difficile da interpretare: una variante «di significato incerto» può spaventare senza motivo. Il percorso giusto parte da una consulenza, di solito su richiesta del medico.",
    },
  ],
  correlate: ["prostata-psa", "polmone-tac", "un-familiare-ha-avuto-un-tumore", "numeri-onesti"],
  ricerche: ["check up completo", "esami prevenzione tumori", "test brca", "controllo nei", "ecografia seno", "marcatori tumorali"],
  fonti: [UE_2022, LOMBARDIA_PROSTATA, RISP, ISS_SCREENING],
  aggiornato: AGG,
  revisione: BOZZA,
  autovalutazione: "che-cosa-mi-spetta",
};

