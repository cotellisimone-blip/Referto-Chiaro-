import type { Dieta } from "./schema";
import { F } from "./fonti";

/**
 * Le schede delle diete e dei regimi alimentari (11/12/2026). Tutte con la stessa scheda a colpo d'occhio
 * (in una riga, prove, quanto è facile, che cosa c'è nel piatto, che cosa si toglie, a chi serve attenzione), così si
 * confrontano nella tabella della pagina principale. Spiegano, non prescrivono: niente calorie, niente chili, niente
 * menu su misura. Bozza: la firma un medico.
 */

const BOZZA = { stato: "bozza" } as const;
const AGG = "2026-12-11";

export const MEDITERRANEA: Dieta = {
  slug: "dieta-mediterranea",
  tipo: "dieta",
  porta: "Mediterranea",
  icona: "a-foglia",
  riga: "Verdura, legumi, cereali integrali, pesce e olio extravergine: il modello con le prove più solide.",
  seoTitle: "Dieta mediterranea: che cos'è davvero",
  metaDescription: "La dieta mediterranea spiegata: che cosa si mangia, che cosa dicono gli studi su cuore e diabete, e perché quella vera non è pasta e pizza.",
  titolo: "Mediterranea,",
  em: "quella vera.",
  inBreve: [
    "È un modo di mangiare, non un regime: molta verdura, frutta, legumi, cereali integrali, pesce, olio extravergine e poca carne rossa.",
    "È il modello alimentare con più prove a favore per il cuore, il diabete di tipo 2 e una vita lunga in buona salute.",
    "Quella vera è diversa dalla cucina italiana di oggi: meno pasta bianca, salumi e dolci, molti più legumi e verdure.",
  ],
  scheda: {
    inUnaRiga: "Tanti vegetali, legumi, cereali integrali, pesce e olio extravergine; poca carne rossa e pochi dolci.",
    prove: "solide",
    perche: "Grandi studi, tra cui il trial spagnolo PREDIMED, hanno osservato meno infarti e ictus in chi la seguiva con olio extravergine o frutta secca. È il modello di riferimento delle linee guida italiane.",
    facile: "facile",
    nelPiatto: "Verdura e frutta ogni giorno, legumi spesso, cereali integrali, pesce, olio extravergine, frutta secca, latticini con moderazione.",
    tolti: "Nessun gruppo: si limitano carne rossa, salumi, dolci e bevande zuccherate.",
    attenzione: ["Chi ha indicazioni particolari per una malattia (reni, intestino, diabete in terapia) adatta il modello con il medico."],
  },
  sezioni: [
    {
      id: "che-cosa",
      kicker: "Che cos'è",
      titolo: "Un modo di mangiare, prima che una dieta",
      blocchi: [
        {
          p: "Il nome viene dagli studi degli anni Cinquanta e Sessanta di Ancel Keys, che osservò come nel Sud Italia e in Grecia ci fossero molti meno infarti che negli Stati Uniti. Quelle persone mangiavano soprattutto pane e cereali poco raffinati, legumi, verdure dell'orto, frutta, olio d'oliva, poco pesce e pochissima carne, e camminavano molto. Oggi l'UNESCO la riconosce come patrimonio culturale: è fatta anche di convivialità, stagionalità e pasti condivisi.",
        },
        {
          tabella: {
            colonne: ["Quanto spesso", "Che cosa"],
            righe: [
              ["Ogni giorno", "Verdura, frutta, cereali integrali, olio extravergine, acqua"],
              ["Più volte a settimana", "Legumi, pesce, frutta secca, uova, latticini"],
              ["Ogni tanto", "Carne bianca, formaggi stagionati"],
              ["Raramente", "Carne rossa, salumi, dolci"],
            ],
          },
        },
      ],
    },
    {
      id: "prove",
      kicker: "Che cosa dicono gli studi",
      titolo: "Perché è il riferimento",
      blocchi: [
        {
          p: "La dieta mediterranea è tra i modelli alimentari più studiati al mondo. Gli studi osservazionali la collegano a meno malattie del cuore, meno diabete di tipo 2, meno declino cognitivo e una vita più lunga. Il trial PREDIMED, uno studio controllato su migliaia di persone ad alto rischio, ha visto meno eventi cardiovascolari in chi seguiva una dieta mediterranea arricchita di olio extravergine o frutta secca rispetto a una dieta povera di grassi. Non è una dieta per dimagrire in fretta: per il peso funziona come le altre se si mangiano porzioni adeguate, ma si mantiene più facilmente.",
        },
      ],
    },
    {
      id: "oggi",
      kicker: "Oggi, in Italia",
      titolo: "Quello che non è mediterraneo",
      blocchi: [
        {
          punti: [
            "Pasta bianca due volte al giorno, con poca verdura.",
            "Pizza, salumi e formaggi come pasto di tutti i giorni.",
            "Dolci a colazione e merendine nel pomeriggio.",
            "Legumi quasi mai: erano la carne dei nostri nonni.",
          ],
        },
        { vai: { href: "/prevenzione/alimentazione/il-piatto", titolo: "Tappa 2: il piatto", testo: "Come comporre un piatto mediterraneo con le porzioni misurate con la mano." } },
      ],
    },
  ],
  domande: [
    "Con il mio colesterolo e la mia pressione, quanto può aiutare la dieta mediterranea?",
    "Ci sono alimenti del modello mediterraneo che con le mie condizioni è meglio limitare?",
  ],
  faq: [
    { d: "Il vino rosso fa parte della dieta mediterranea?", r: "Nella tradizione sì, ma oggi l'Organizzazione mondiale della sanità ricorda che non esiste una quantità di alcol senza rischi. I benefici della dieta mediterranea non dipendono dal vino: chi non beve non deve cominciare." },
  ],
  correlate: ["dieta-dash", "dieta-flessitariana", "il-piatto"],
  ricerche: ["dieta mediterranea", "piramide mediterranea", "predimed", "mangiare mediterraneo"],
  fonti: [F.hMed, F.crea, F.oms],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const DASH: Dieta = {
  slug: "dieta-dash",
  tipo: "dieta",
  porta: "DASH",
  icona: "a-cuore-piatto",
  riga: "Nata per la pressione alta: verdura, frutta, latticini magri, cereali integrali e poco sale.",
  seoTitle: "Dieta DASH per la pressione: cos'è",
  metaDescription: "La dieta DASH, studiata negli Stati Uniti per abbassare la pressione: che cosa si mangia, che cosa dicono gli studi, come si avvicina alla dieta mediterranea.",
  titolo: "DASH:",
  em: "pensata per la pressione.",
  inBreve: [
    "DASH sta per «approcci alimentari per fermare l'ipertensione»: è nata negli Stati Uniti negli anni Novanta.",
    "Ricca di verdura, frutta, latticini magri, cereali integrali, legumi e frutta secca; povera di sale, carni rosse e zuccheri.",
    "Negli studi controllati ha abbassato la pressione in poche settimane, di più se unita alla riduzione del sale.",
  ],
  scheda: {
    inUnaRiga: "Verdura, frutta, latticini magri, cereali integrali e legumi; poco sale, poca carne rossa, pochi zuccheri.",
    prove: "solide",
    perche: "Studi controllati finanziati dall'istituto americano NHLBI hanno mostrato un calo della pressione in poche settimane, maggiore se si riduceva anche il sale.",
    facile: "media",
    nelPiatto: "Molta verdura e frutta, latticini magri, cereali integrali, legumi, frutta secca, pesce e carne bianca.",
    tolti: "Nessun gruppo: si limitano sale, carni rosse, dolci e bevande zuccherate.",
    attenzione: [
      "Chi ha una malattia renale avanzata: la DASH è ricca di potassio e fosforo, serve il parere del nefrologo.",
      "Chi prende farmaci per la pressione: i valori possono scendere, e la cura va rivista solo dal medico.",
    ],
  },
  sezioni: [
    {
      id: "che-cosa",
      kicker: "Che cos'è",
      titolo: "Una dieta nata in laboratorio",
      blocchi: [
        {
          p: "A differenza della dieta mediterranea, che viene da una tradizione, la DASH è stata progettata dai ricercatori dell'istituto americano per il cuore, i polmoni e il sangue (NHLBI) per verificare se il cibo da solo potesse abbassare la pressione. Mette insieme gli alimenti ricchi di potassio, calcio, magnesio e fibre e riduce quelli ricchi di sale e grassi saturi. Nella pratica assomiglia molto a una dieta mediterranea con più latticini magri.",
        },
      ],
    },
    {
      id: "prove",
      kicker: "Che cosa dicono gli studi",
      titolo: "Pressione, colesterolo, cuore",
      blocchi: [
        {
          p: "Nei primi studi controllati, chi seguiva la DASH ha visto scendere la pressione in circa due settimane, sia chi l'aveva alta sia chi l'aveva nei limiti. Lo studio successivo ha mostrato che l'effetto era più forte riducendo anche il sale. Altri studi la collegano a un colesterolo LDL più basso e a meno malattie cardiovascolari. Funziona solo finché la si segue: non è una cura che si fa per un periodo e poi si smette.",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Non sostituisce i farmaci",
            testo: "Se prendi farmaci per la pressione, la DASH può aiutare, ma non vanno cambiati o sospesi di tua iniziativa. Se misurandola a casa la pressione scende molto, porta i valori al medico.",
          },
        },
      ],
    },
    {
      id: "pratica",
      kicker: "In pratica",
      titolo: "Una giornata in stile DASH",
      blocchi: [
        {
          tabella: {
            colonne: ["Pasto", "Idea"],
            righe: [
              ["Colazione", "Yogurt magro, fiocchi d'avena e un frutto"],
              ["Pranzo", "Insalata di farro con verdure e ceci, un frutto"],
              ["Spuntino", "Una manciata di frutta secca senza sale"],
              ["Cena", "Pesce al forno, verdure, pane integrale"],
            ],
          },
          nota: "Solo un esempio di come si compone: non è un menu da seguire e non indica quantità.",
        },
        { vai: { href: "/diari/pressione", titolo: "Il diario della pressione", testo: "Annota le misure a casa e porta al medico un foglio ordinato." } },
      ],
    },
  ],
  domande: [
    "Con la mia pressione e i farmaci che prendo, la DASH può aiutarmi?",
    "Con i miei reni, posso aumentare frutta, verdura e latticini come prevede la DASH?",
  ],
  faq: [
    { d: "La DASH serve solo a chi ha la pressione alta?", r: "No: negli studi ha abbassato un po' la pressione anche in chi l'aveva nei limiti, ed è un modo di mangiare sano per quasi tutti. Chi ha malattie dei reni ne parla prima con il medico." },
  ],
  correlate: ["dieta-mediterranea", "zuccheri-sale-e-cibi-pronti", "grassi"],
  ricerche: ["dieta dash", "dieta per pressione alta", "ipertensione alimentazione", "potassio"],
  fonti: [F.nhlbiDash, F.hDash, F.omsSale],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const CHETOGENICA: Dieta = {
  slug: "dieta-chetogenica",
  tipo: "dieta",
  porta: "Chetogenica",
  icona: "a-fiamma",
  riga: "Pochissimi carboidrati perché il corpo usi i grassi e produca chetoni: una terapia nata per l'epilessia.",
  seoTitle: "Dieta chetogenica: cos'è, rischi e prove",
  metaDescription: "La dieta chetogenica spiegata: come funziona la chetosi, l'uso nell'epilessia, che cosa dicono gli studi sul peso, i rischi, chi deve evitarla.",
  titolo: "Chetogenica:",
  em: "che cosa sappiamo, e che cosa no.",
  inBreve: [
    "Riduce i carboidrati a pochissimo, di solito meno di 50 grammi al giorno, così il corpo brucia grassi e produce chetoni.",
    "È nata cento anni fa come terapia per l'epilessia, dove si usa ancora sotto controllo medico; in Italia si usa anche per l'obesità, in protocolli seguiti da medici.",
    "Fa perdere peso in fretta all'inizio, ma dopo un anno i risultati sono simili alle altre diete, ed è difficile da mantenere.",
  ],
  scheda: {
    inUnaRiga: "Pochissimi carboidrati, molti grassi, proteine moderate: il corpo passa a usare grassi e chetoni.",
    prove: "limitate",
    perche: "Funziona come terapia per alcune epilessie. Per il peso dà risultati rapidi nei primi mesi, ma nel lungo periodo gli studi non mostrano vantaggi chiari rispetto ad altre diete, e mancano dati sulla sicurezza oltre i due anni.",
    facile: "impegnativa",
    nelPiatto: "Carne, pesce, uova, formaggi, olio, burro, avocado, frutta secca, verdure a foglia.",
    tolti: "Pane, pasta, riso, cereali, patate, legumi, quasi tutta la frutta, dolci.",
    attenzione: [
      "Diabete curato con insulina o con altri farmaci, in particolare le gliflozine: rischio di cali di zucchero e di chetoacidosi.",
      "Malattie dei reni, del fegato, del pancreas o della cistifellea.",
      "Gravidanza e allattamento.",
      "Disturbi alimentari, ora o in passato.",
      "Bambini e ragazzi, se non dentro un programma medico.",
      "Colesterolo alto o malattie del cuore: il colesterolo LDL può salire.",
    ],
  },
  sezioni: [
    {
      id: "come-funziona",
      kicker: "Come funziona",
      titolo: "La chetosi, spiegata",
      blocchi: [
        {
          p: "Di solito il corpo usa come carburante principale il glucosio, che arriva dai carboidrati. Se i carboidrati scendono molto, dopo qualche giorno il fegato comincia a trasformare i grassi in sostanze chiamate corpi chetonici, che diventano il carburante alternativo anche per il cervello. Questo stato si chiama chetosi. Non va confuso con la chetoacidosi, una situazione grave e pericolosa che può capitare soprattutto a chi ha il diabete.",
        },
        {
          tabella: {
            colonne: ["Parte del cibo", "In una dieta abituale", "Nella chetogenica"],
            righe: [
              ["Carboidrati", "Circa metà dell'energia", "Pochissimi, spesso meno del 10%"],
              ["Grassi", "Circa un terzo", "La maggior parte, spesso oltre il 70%"],
              ["Proteine", "Circa il 15%", "Moderate"],
            ],
          },
          nota: "Proporzioni indicative, citate dalla scheda della Harvard T.H. Chan School of Public Health. Non sono indicazioni da seguire.",
        },
      ],
    },
    {
      id: "usi",
      kicker: "Dove serve davvero",
      titolo: "Epilessia e obesità, sotto controllo medico",
      blocchi: [
        {
          p: "La dieta chetogenica nasce negli anni Venti come cura per l'epilessia, prima che esistessero molti farmaci. Ancora oggi è una terapia riconosciuta per alcune forme di epilessia che non rispondono ai farmaci, soprattutto nei bambini, e si segue in centri specializzati con un neurologo e un dietista. In Italia esistono anche protocolli chetogenici molto ipocalorici per l'obesità, che si seguono per periodi brevi e con controlli medici e degli esami del sangue. In questi casi non è una dieta fai da te, ma una terapia.",
        },
      ],
    },
    {
      id: "prove-e-rischi",
      kicker: "Peso, prove e rischi",
      titolo: "Che cosa dicono gli studi",
      blocchi: [
        {
          p: "Nelle prime settimane si perde peso in fretta, in parte perché si perde acqua. Molte persone sentono meno fame. Dopo un anno, però, gli studi mostrano risultati simili a quelli di altre diete con le stesse calorie, e molti smettono perché la dieta è difficile da tenere in famiglia, al lavoro e fuori casa. Mancano dati su che cosa succede seguendola per molti anni.",
        },
        {
          punti: [
            "Nei primi giorni: stanchezza, mal di testa, nausea, irritabilità (la cosiddetta «influenza chetogenica»).",
            "Stitichezza, per la mancanza di fibre da cereali, legumi e frutta.",
            "Aumento del colesterolo LDL in alcune persone.",
            "Calcoli renali e carenze di vitamine e minerali, se seguita a lungo.",
            "Rapporto difficile con il cibo, per le molte regole e i divieti.",
          ],
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Con il diabete, mai da soli",
            testo: "Chi prende insulina, sulfaniluree o gliflozine e riduce molto i carboidrati può avere cali di zucchero pericolosi o una chetoacidosi anche con la glicemia non altissima. Prima di provare, parlane con il diabetologo: i farmaci vanno rivisti da lui.",
          },
        },
      ],
    },
  ],
  domande: [
    "Con i miei esami e i farmaci che prendo, una dieta chetogenica è sicura per me?",
    "Se volessi provarla, quali esami servono prima e durante?",
    "Esiste un centro o un ambulatorio che segue diete chetogeniche con controlli medici?",
  ],
  faq: [
    { d: "I chetoni si misurano con le strisce delle urine?", r: "Esistono strisce e apparecchi per misurarli, ma per chi non ha il diabete non servono a stabilire se la dieta «funziona». Chi ha il diabete segue le indicazioni del diabetologo su come e quando misurarli." },
    { d: "E i prodotti e gli integratori «keto»?", r: "Barrette, chetoni in polvere e prodotti «keto» non sono necessari e spesso costano molto. Non ci sono prove che aiutino a stare meglio o a perdere peso più degli alimenti semplici." },
  ],
  correlate: ["dieta-low-carb", "digiuno-intermittente", "diete-di-moda"],
  ricerche: ["dieta chetogenica", "dieta keto", "chetosi", "keto flu", "dieta chetogenica rischi", "vlckd"],
  fonti: [F.hKeto, F.epilessia, F.crea],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const DIGIUNO: Dieta = {
  slug: "digiuno-intermittente",
  tipo: "dieta",
  porta: "Digiuno intermittente",
  icona: "a-orologio",
  riga: "Mangiare solo in alcune ore del giorno o in alcuni giorni: aiuta alcuni, ma non fa miracoli.",
  seoTitle: "Digiuno intermittente: cosa dicono gli studi",
  metaDescription: "Il digiuno intermittente spiegato: 16:8, 5:2, a giorni alterni. Che cosa dicono gli studi su peso e glicemia, e chi deve evitarlo.",
  titolo: "Digiuno intermittente:",
  em: "conta l'orologio?",
  inBreve: [
    "Non dice che cosa mangiare, ma quando: per esempio in una finestra di 8 ore (16:8), o mangiando molto poco due giorni a settimana (5:2).",
    "Negli studi fa perdere peso più o meno come una dieta classica: aiuta soprattutto perché, mangiando meno ore, si mangia un po' meno.",
    "Non è adatto a tutti: con il diabete in terapia, in gravidanza, da ragazzi o con disturbi alimentari va evitato o deciso con il medico.",
  ],
  scheda: {
    inUnaRiga: "Si mangia solo in alcune ore della giornata, o si mangia pochissimo in alcuni giorni della settimana.",
    prove: "buone",
    perche: "Molti studi controllati: per il peso risultati simili alle diete classiche con le stesse calorie. Alcuni segnali su glicemia e insulina, ma servono studi più lunghi.",
    facile: "media",
    nelPiatto: "Qualunque cibo, ma conta che cosa si mangia nella finestra: con i cibi pronti i benefici spariscono.",
    tolti: "Nessun alimento: si tolgono ore o giorni di pasti.",
    attenzione: [
      "Diabete curato con insulina o farmaci che abbassano la glicemia: rischio di cali di zucchero.",
      "Gravidanza e allattamento.",
      "Ragazzi e anziani fragili o con poco appetito.",
      "Disturbi alimentari, ora o in passato.",
      "Farmaci da prendere a stomaco pieno: gli orari vanno decisi con il medico.",
    ],
  },
  sezioni: [
    {
      id: "tipi",
      kicker: "I tipi",
      titolo: "Tre modi di digiunare",
      blocchi: [
        {
          tabella: {
            colonne: ["Schema", "Come funziona"],
            righe: [
              ["16:8 (alimentazione a tempo)", "Si mangia in una finestra di 8 ore, per esempio dalle 10 alle 18"],
              ["5:2", "Cinque giorni normali e due giorni, non di seguito, con pochissimo cibo"],
              ["A giorni alterni", "Un giorno normale e un giorno di digiuno o quasi, a rotazione"],
            ],
          },
          nota: "Gli schemi sono descritti per spiegare di che cosa si parla. Non sono indicazioni da seguire.",
        },
      ],
    },
    {
      id: "prove",
      kicker: "Che cosa dicono gli studi",
      titolo: "Peso, glicemia, longevità",
      blocchi: [
        {
          p: "Gli studi sugli animali hanno creato molto entusiasmo, con risultati su longevità e metabolismo. Negli studi sulle persone il quadro è più tranquillo: il digiuno intermittente fa perdere peso più o meno quanto una dieta tradizionale con le stesse calorie. Alcuni studi osservano piccoli miglioramenti della glicemia e della sensibilità all'insulina, soprattutto quando la finestra è nelle ore del giorno e non la sera tardi. Mancano studi lunghi e grandi. Per alcune persone è più facile che contare le porzioni; per altre aumenta la fame e le abbuffate nella finestra.",
        },
      ],
    },
    {
      id: "pratica",
      kicker: "Se ci stai pensando",
      titolo: "Che cosa tenere a mente",
      blocchi: [
        {
          punti: [
            "Nelle ore senza cibo si beve: acqua, tè e caffè senza zucchero.",
            "Nella finestra contano i pasti: verdura, legumi, cereali integrali e proteine, non solo cibi pronti.",
            "Una finestra che finisce presto la sera sembra più favorevole di una che inizia a mezzogiorno e finisce a mezzanotte.",
            "Se compaiono giramenti di testa, debolezza forte o pensieri fissi sul cibo, è un segnale per smettere e parlarne con il medico.",
          ],
        },
        { vai: { href: "/prevenzione/alimentazione/fame-e-sazieta", titolo: "Tappa 3: fame e sazietà", testo: "Orari, fame vera e fame di abitudine: la base prima di qualunque schema." } },
      ],
    },
  ],
  domande: [
    "Con i farmaci che prendo, posso stare molte ore senza mangiare?",
    "Con la mia glicemia, il digiuno intermittente potrebbe avere senso o essere un rischio?",
  ],
  faq: [
    { d: "Saltare la colazione è digiuno intermittente?", r: "In un certo senso sì, ma conta l'insieme: se la colazione saltata diventa una fame fortissima a pranzo e spuntini fino a sera, non aiuta. Il digiuno funziona solo se nella finestra si mangia bene e senza esagerare." },
  ],
  correlate: ["dieta-chetogenica", "fame-e-sazieta", "diete-di-moda"],
  ricerche: ["digiuno intermittente", "16 8", "dieta 5 2", "time restricted eating", "digiuno"],
  fonti: [F.hDigiuno, F.crea, F.oms],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const LOW_CARB: Dieta = {
  slug: "dieta-low-carb",
  tipo: "dieta",
  porta: "Low-carb",
  icona: "bilancia",
  riga: "Meno carboidrati, ma non pochissimi: conta molto quali carboidrati togli e con che cosa li sostituisci.",
  seoTitle: "Dieta low-carb: pochi carboidrati, cosa sapere",
  metaDescription: "La dieta a pochi carboidrati spiegata: differenza con la chetogenica, che cosa dicono gli studi su peso e glicemia, perché conta la qualità.",
  titolo: "Low-carb:",
  em: "meno, ma quali?",
  inBreve: [
    "Riduce i carboidrati più della dieta abituale, ma meno della chetogenica: non si entra di solito in chetosi.",
    "Per il peso e la glicemia può aiutare nel breve periodo; nel lungo periodo conta di più la qualità di quello che si mangia.",
    "Togliere pane bianco, dolci e bibite è utile; togliere legumi, frutta e cereali integrali no.",
  ],
  scheda: {
    inUnaRiga: "Carboidrati ridotti rispetto al solito, più verdure, proteine e grassi, senza arrivare alla chetosi.",
    prove: "buone",
    perche: "Studi controllati mostrano risultati simili o un po' migliori di altre diete nei primi mesi, e a volte una glicemia migliore. Grandi studi osservazionali indicano che conta se si sostituiscono i carboidrati con cibi vegetali o con carne e burro.",
    facile: "media",
    nelPiatto: "Verdure, legumi, pesce, uova, latticini, frutta secca, olio, porzioni più piccole di cereali integrali.",
    tolti: "Si riducono pane e pasta bianchi, dolci, bibite, succhi, patatine.",
    attenzione: [
      "Diabete curato con insulina o farmaci che abbassano la glicemia: la cura va rivista con il diabetologo.",
      "Malattie dei reni, se aumentano molto le proteine.",
      "Gravidanza e allattamento.",
    ],
  },
  sezioni: [
    {
      id: "che-cosa",
      kicker: "Che cos'è",
      titolo: "Meno carboidrati, senza arrivare alla chetogenica",
      blocchi: [
        {
          p: "Con «low-carb» si indicano molte diete diverse, dalla dieta Atkins a versioni più moderate. In comune hanno meno carboidrati del solito: meno pasta, pane, riso, dolci e bevande zuccherate, e più verdure, proteine e grassi. Rispetto alla chetogenica sono meno rigide e lasciano spazio a legumi, frutta e piccole porzioni di cereali integrali.",
        },
      ],
    },
    {
      id: "qualita",
      kicker: "La qualità conta",
      titolo: "Low-carb vegetale e low-carb animale",
      blocchi: [
        {
          p: "Una ricerca dell'Università di Harvard su decine di migliaia di persone ha distinto chi riduceva i carboidrati sostituendoli con alimenti vegetali (olio, frutta secca, legumi) da chi li sostituiva con carne e grassi animali. Nel primo gruppo il rischio di morte nei decenni successivi era più basso, nel secondo più alto. È uno studio osservazionale, quindi non dimostra causa ed effetto, ma va nella stessa direzione delle linee guida.",
        },
        {
          tabella: {
            colonne: ["Carboidrati da ridurre", "Carboidrati da tenere"],
            righe: [
              ["Bibite e succhi", "Frutta intera"],
              ["Pane e pasta bianchi", "Cereali integrali, in porzioni adatte"],
              ["Dolci e merendine", "Legumi"],
              ["Patatine e snack", "Verdure di ogni tipo"],
            ],
          },
        },
      ],
    },
    {
      id: "pratica",
      kicker: "In pratica",
      titolo: "Che cosa tenere a mente",
      blocchi: [
        {
          punti: [
            "Ridurre i carboidrati raffinati è la parte con più benefici e meno rischi.",
            "Più verdura e legumi aiutano a non perdere le fibre.",
            "Le proteine possono salire, ma senza riempire il piatto di carne rossa e salumi.",
            "Con il diabete, cambiare molto i carboidrati cambia la glicemia: va fatto con il diabetologo.",
          ],
        },
        { vai: { href: "/guide/emoglobina-glicata", titolo: "La guida all'emoglobina glicata", testo: "Che cosa misura il valore del referto sulla glicemia degli ultimi mesi." } },
      ],
    },
  ],
  domande: [
    "Con la mia glicemia o il mio diabete, ridurre i carboidrati può aiutarmi?",
    "Se riduco i carboidrati, i miei farmaci vanno cambiati?",
  ],
  faq: [
    { d: "I carboidrati fanno ingrassare?", r: "Non da soli: si ingrassa quando si mangia più energia di quanta se ne usa, da qualunque fonte. Però i carboidrati raffinati e le bevande zuccherate saziano poco e si mangiano facilmente in eccesso." },
  ],
  correlate: ["dieta-chetogenica", "dieta-mediterranea", "fibre-legumi-e-cereali"],
  ricerche: ["dieta low carb", "pochi carboidrati", "dieta atkins", "carboidrati e glicemia"],
  fonti: [F.hLowCarb, F.crea, F.oms],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const VEGETARIANA: Dieta = {
  slug: "dieta-vegetariana",
  tipo: "dieta",
  porta: "Vegetariana",
  icona: "a-foglia",
  riga: "Niente carne né pesce, sì a uova e latticini: ben costruita, va bene in tutte le età.",
  seoTitle: "Dieta vegetariana: come farla bene",
  metaDescription: "La dieta vegetariana spiegata: che cosa si mangia, che cosa dicono gli studi, e a quali nutrienti fare attenzione: ferro, vitamina B12, omega-3.",
  titolo: "Vegetariana,",
  em: "ben costruita.",
  inBreve: [
    "Esclude carne e pesce; di solito comprende uova e latticini.",
    "Ben pianificata, è adeguata in tutte le età secondo le principali società di nutrizione; gli studi la collegano a meno malattie del cuore e meno diabete.",
    "Servono attenzione a ferro, vitamina B12, zinco, iodio e omega-3, e proteine da legumi, uova e latticini ogni giorno.",
  ],
  scheda: {
    inUnaRiga: "Niente carne né pesce; uova, latticini, legumi, cereali, verdura, frutta e frutta secca.",
    prove: "buone",
    perche: "Grandi studi osservazionali collegano le diete vegetariane a meno malattie del cuore, meno diabete di tipo 2 e un peso più basso. Le prove dipendono dalla qualità: anche una dieta vegetariana può essere fatta di cibi pronti.",
    facile: "media",
    nelPiatto: "Legumi, uova, latticini, cereali integrali, verdura, frutta, frutta secca, semi, olio extravergine.",
    tolti: "Carne e pesce.",
    attenzione: [
      "Gravidanza, allattamento, bambini e anziani: meglio una verifica con il medico o con il dietista.",
      "Chi ha già un ferro basso o un'anemia.",
    ],
  },
  sezioni: [
    {
      id: "che-cosa",
      kicker: "Che cos'è",
      titolo: "Le varianti",
      blocchi: [
        {
          tabella: {
            colonne: ["Variante", "Che cosa comprende"],
            righe: [
              ["Latto-ovo-vegetariana", "Uova e latticini: la più diffusa"],
              ["Latto-vegetariana", "Latticini, niente uova"],
              ["Ovo-vegetariana", "Uova, niente latticini"],
              ["Pesco-vegetariana", "Pesce, niente carne (non è vegetariana in senso stretto)"],
            ],
          },
        },
      ],
    },
    {
      id: "nutrienti",
      kicker: "I nutrienti da curare",
      titolo: "Dove trovarli senza carne e pesce",
      blocchi: [
        {
          tabella: {
            colonne: ["Nutriente", "Dove si trova"],
            righe: [
              ["Proteine", "Legumi, uova, latticini, tofu, cereali, frutta secca"],
              ["Ferro", "Legumi, verdure a foglia verde, cereali integrali; con vitamina C (agrumi, peperoni) si assorbe meglio"],
              ["Vitamina B12", "Uova e latticini; se se ne mangiano pochi, parlane con il medico"],
              ["Omega-3", "Noci, semi di lino e di chia, olio di colza"],
              ["Iodio", "Sale iodato (poco), latticini"],
            ],
          },
          nota: "Il ferro dei vegetali si assorbe meno di quello della carne: aiuta abbinarlo a cibi ricchi di vitamina C e non bere tè o caffè subito ai pasti.",
        },
      ],
    },
    {
      id: "pratica",
      kicker: "In pratica",
      titolo: "Errori frequenti",
      blocchi: [
        {
          punti: [
            "Togliere la carne senza aggiungere legumi: il piatto resta povero di proteine.",
            "Sostituire tutto con formaggio: troppi grassi saturi e sale.",
            "Affidarsi a prodotti pronti «veg»: spesso sono ricchi di sale e di ingredienti industriali.",
          ],
        },
        { vai: { href: "/guide/ferritina", titolo: "La guida alla ferritina", testo: "Il valore del referto che dice quanto ferro di scorta c'è nel corpo." } },
      ],
    },
  ],
  domande: [
    "Con la mia dieta vegetariana, quali esami del sangue ha senso controllare ogni tanto?",
    "Ho bisogno di un integratore di vitamina B12 o di ferro?",
  ],
  faq: [
    { d: "Un bambino può essere vegetariano?", r: "Sì, se la dieta è ben pianificata, con uova, latticini e legumi ogni giorno. È utile parlarne con il pediatra per controllare crescita, ferro e vitamina B12." },
  ],
  correlate: ["dieta-vegana", "dieta-flessitariana", "proteine"],
  ricerche: ["dieta vegetariana", "vegetariano proteine", "ferro vegetariani", "vitamina b12 vegetariani"],
  fonti: [F.vegetariano, F.crea, F.piatto],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const VEGANA: Dieta = {
  slug: "dieta-vegana",
  tipo: "dieta",
  porta: "Vegana",
  icona: "a-germoglio",
  riga: "Solo alimenti vegetali: possibile e salutare se ben pianificata, con la vitamina B12 da integrare.",
  seoTitle: "Dieta vegana: nutrienti e attenzioni",
  metaDescription: "La dieta vegana spiegata: perché serve la vitamina B12, gli altri nutrienti da curare (calcio, iodio, omega-3, ferro) e a chi serve un controllo.",
  titolo: "Vegana:",
  em: "solo vegetali, con attenzione.",
  inBreve: [
    "Esclude tutti gli alimenti di origine animale: carne, pesce, uova, latticini, miele.",
    "Ben pianificata può essere salutare; gli studi la collegano a colesterolo e peso più bassi.",
    "La vitamina B12 non si trova nei vegetali: chi è vegano ne ha bisogno da alimenti arricchiti o integratori, da concordare con il medico.",
  ],
  scheda: {
    inUnaRiga: "Solo alimenti vegetali: legumi, cereali, verdura, frutta, frutta secca, semi, tofu e alimenti arricchiti.",
    prove: "buone",
    perche: "Studi osservazionali e alcuni studi controllati mostrano colesterolo LDL e peso più bassi. Senza vitamina B12 da fonti arricchite o integratori ci sono rischi seri, ben documentati.",
    facile: "impegnativa",
    nelPiatto: "Legumi e derivati (tofu, tempeh), cereali integrali, verdura, frutta, frutta secca, semi, bevande vegetali arricchite di calcio.",
    tolti: "Carne, pesce, uova, latticini, miele e ogni prodotto di origine animale.",
    attenzione: [
      "Vitamina B12: va presa da alimenti arricchiti o integratori, su indicazione del medico.",
      "Gravidanza, allattamento, bambini e ragazzi: serve un controllo con il pediatra, il medico o il dietista.",
      "Anziani con poco appetito, per il rischio di mangiare poche proteine.",
      "Disturbi alimentari, ora o in passato: le esclusioni possono nascondere il problema.",
    ],
  },
  sezioni: [
    {
      id: "nutrienti",
      kicker: "I nutrienti da curare",
      titolo: "Quello che serve sapere",
      blocchi: [
        {
          tabella: {
            colonne: ["Nutriente", "Dove si trova in una dieta vegana"],
            righe: [
              ["Vitamina B12", "Solo alimenti arricchiti o integratori"],
              ["Calcio", "Bevande vegetali arricchite, tofu con calcio, verdure come cavoli e rucola, acque ricche di calcio"],
              ["Iodio", "Sale iodato in piccole quantità, alghe con cautela"],
              ["Omega-3", "Noci, semi di lino e di chia, olio di colza"],
              ["Ferro e zinco", "Legumi, cereali integrali, semi; con vitamina C si assorbe meglio il ferro"],
              ["Vitamina D", "Sole; in inverno se ne può parlare con il medico"],
            ],
          },
          nota: "Il servizio sanitario britannico (NHS) indica questi nutrienti come quelli a cui fare attenzione in una dieta vegana.",
        },
      ],
    },
    {
      id: "prove",
      kicker: "Che cosa dicono gli studi",
      titolo: "Benefici e rischi",
      blocchi: [
        {
          p: "Chi segue una dieta vegana ha in media colesterolo LDL, pressione e peso più bassi. Alcuni studi osservano meno diabete di tipo 2 e meno malattie del cuore. Ci sono però segnali di un rischio di fratture un po' più alto, probabilmente legato a poco calcio e poche proteine, e di carenze di vitamina B12, che può dare anemia e danni ai nervi anche permanenti. Per questo una dieta vegana va costruita con cura, non improvvisata.",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "La vitamina B12 non è facoltativa",
            testo: "La carenza di vitamina B12 si sviluppa lentamente, anche in anni, e può dare stanchezza, formicolii e problemi di memoria. Chi è vegano ne parla con il medico, che può consigliare un esame del sangue e il modo giusto per prenderla.",
          },
        },
      ],
    },
    {
      id: "pratica",
      kicker: "In pratica",
      titolo: "Un piatto vegano completo",
      blocchi: [
        {
          punti: [
            "Ogni pasto con una fonte di proteine: legumi, tofu, tempeh, seitan.",
            "Cereali integrali e legumi insieme nella giornata.",
            "Una manciata di frutta secca o semi ogni giorno.",
            "Bevande vegetali e yogurt vegetali arricchiti di calcio, senza zuccheri aggiunti.",
          ],
        },
        { vai: { href: "/guide/vitamina-b12", titolo: "La guida alla vitamina B12", testo: "Che cosa misura il valore del referto e quando parlarne con il medico." } },
      ],
    },
  ],
  domande: [
    "Quale forma di vitamina B12 è indicata per me, e ogni quanto controllarla?",
    "Con la mia dieta vegana, quali esami del sangue ha senso fare ogni anno?",
    "In gravidanza o per mio figlio, come adattare la dieta vegana?",
  ],
  faq: [
    { d: "Una dieta vegana va bene per chi fa sport?", r: "Sì, se porta abbastanza energia e proteine, distribuite nei pasti. Gli sportivi vegani possono trarre beneficio da un controllo con un dietista o un nutrizionista sportivo." },
  ],
  correlate: ["dieta-vegetariana", "dieta-flessitariana", "proteine"],
  ricerche: ["dieta vegana", "vegano b12", "proteine vegane", "calcio vegani", "veganismo salute"],
  fonti: [F.vegano, F.crea, F.piatto],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const FLESSITARIANA: Dieta = {
  slug: "dieta-flessitariana",
  tipo: "dieta",
  porta: "Flessitariana",
  icona: "a-germoglio",
  riga: "Soprattutto vegetale, con carne e pesce ogni tanto: un modo facile di avvicinarsi alle linee guida.",
  seoTitle: "Dieta flessitariana: cos'è e come farla",
  metaDescription: "La dieta flessitariana: soprattutto vegetali, carne e pesce ogni tanto. Perché è vicina alle linee guida e alla dieta planetaria, come cominciare.",
  titolo: "Flessitariana:",
  em: "vegetale, con flessibilità.",
  inBreve: [
    "È una dieta soprattutto vegetale, con carne, pesce e prodotti animali in quantità ridotte.",
    "È molto vicina alla dieta mediterranea tradizionale e alla «dieta della salute planetaria» proposta dalla commissione EAT-Lancet.",
    "Non toglie niente del tutto: per molti è il modo più facile per mangiare più legumi e meno carne.",
  ],
  scheda: {
    inUnaRiga: "Soprattutto legumi, cereali, verdura e frutta; carne e pesce in piccole quantità, qualche volta a settimana.",
    prove: "buone",
    perche: "Non ci sono molti studi sulla parola «flessitariana», ma le diete ricche di vegetali e povere di carne rossa sono collegate in molti studi a meno malattie del cuore e meno diabete.",
    facile: "facile",
    nelPiatto: "Legumi, cereali integrali, verdura, frutta, frutta secca; pesce, uova e latticini; carne ogni tanto.",
    tolti: "Nessun gruppo: si riducono carne, soprattutto rossa, e salumi.",
    attenzione: ["Chi ha già un ferro basso: con meno carne, serve curare le fonti vegetali di ferro."],
  },
  sezioni: [
    {
      id: "che-cosa",
      kicker: "Che cos'è",
      titolo: "Flessibile, non vegetariana",
      blocchi: [
        {
          p: "La parola unisce «flessibile» e «vegetariano». Non ha regole fisse: chi la segue mangia prevalentemente vegetali e lascia alla carne e al pesce un ruolo di contorno, qualche volta a settimana. Nel 2019 la commissione EAT-Lancet, un gruppo internazionale di scienziati, ha proposto una «dieta della salute planetaria» molto simile, pensata per fare bene alle persone e al pianeta: più legumi e frutta secca, meno carne rossa e zuccheri.",
        },
      ],
    },
    {
      id: "settimana",
      kicker: "La settimana",
      titolo: "Un esempio di equilibrio",
      blocchi: [
        {
          tabella: {
            colonne: ["Fonte di proteine", "Quante volte, indicativamente"],
            righe: [
              ["Legumi", "Quasi ogni giorno"],
              ["Pesce", "Due volte a settimana"],
              ["Uova e latticini", "Più volte a settimana, porzioni piccole"],
              ["Carne bianca", "Una o due volte"],
              ["Carne rossa e salumi", "Raramente"],
            ],
          },
          nota: "Un esempio per spiegare il modello, non un piano da seguire.",
        },
      ],
    },
    {
      id: "cominciare",
      kicker: "Come cominciare",
      titolo: "Un giorno alla volta",
      blocchi: [
        {
          punti: [
            "Un giorno a settimana senza carne, poi due.",
            "Piatti della tradizione che sono già vegetali: pasta e fagioli, minestrone, farinata, panzanella.",
            "La carne come condimento, non come piatto principale: un ragù con metà carne e metà lenticchie.",
          ],
        },
        { vai: { href: "/prevenzione/alimentazione/proteine", titolo: "Tappa 7: proteine", testo: "Come alternare le fonti di proteine nella settimana." } },
      ],
    },
  ],
  domande: [
    "Riducendo la carne, ho bisogno di controllare ferro o vitamina B12?",
    "Con il mio colesterolo, ridurre la carne rossa può aiutare?",
  ],
  faq: [
    { d: "È davvero meglio per l'ambiente?", r: "Gli studi sull'impatto ambientale indicano che produrre legumi e cereali richiede molta meno terra, acqua ed emissioni che produrre carne, soprattutto bovina. Ridurre la carne è uno dei cambiamenti con più effetto anche per il pianeta." },
  ],
  correlate: ["dieta-mediterranea", "dieta-vegetariana", "spesa-e-cucina"],
  ricerche: ["dieta flexitariana", "flessitariano", "meno carne", "dieta planetaria", "eat lancet"],
  fonti: [F.piatto, F.crea, F.oms],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const IPERPROTEICA: Dieta = {
  slug: "dieta-iperproteica",
  tipo: "dieta",
  porta: "Iperproteica",
  icona: "a-uovo",
  riga: "Più proteine per saziare e mantenere i muscoli: utile in alcuni casi, ma non per tutti e non senza limiti.",
  seoTitle: "Dieta iperproteica: quando ha senso",
  metaDescription: "La dieta iperproteica spiegata: perché sazia, quando può avere senso (anziani, sport, perdita di peso), quando è un rischio (reni) e perché le fonti contano.",
  titolo: "Iperproteica:",
  em: "quando, e per chi.",
  inBreve: [
    "Aumenta le proteine oltre il solito, spesso riducendo i carboidrati.",
    "Le proteine saziano e aiutano a mantenere i muscoli, soprattutto con l'età e con l'allenamento.",
    "Con una malattia dei reni può essere un rischio; e se le proteine arrivano da carne rossa e salumi, i rischi superano i benefici.",
  ],
  scheda: {
    inUnaRiga: "Più proteine del solito, da carne, pesce, uova, latticini o legumi, spesso con meno carboidrati.",
    prove: "limitate",
    perche: "Gli studi mostrano che può aiutare la sazietà e a mantenere i muscoli durante una perdita di peso. Nel lungo periodo i risultati sul peso sono simili ad altre diete, e i rischi dipendono molto dalle fonti scelte.",
    facile: "media",
    nelPiatto: "Pesce, uova, latticini, carne bianca, legumi, tofu; verdure; carboidrati ridotti.",
    tolti: "Di solito si riducono pasta, pane, riso e dolci.",
    attenzione: [
      "Malattie dei reni, anche lievi: le proteine vanno decise con il medico.",
      "Gotta o acido urico alto, se aumentano carne e pesce.",
      "Gravidanza e allattamento.",
    ],
  },
  sezioni: [
    {
      id: "quando",
      kicker: "Quando ha senso",
      titolo: "Chi può trarne beneficio",
      blocchi: [
        {
          punti: [
            "Persone anziane che perdono muscoli e mangiano poco: le indicazioni per loro sono già più alte di quelle degli adulti giovani.",
            "Chi si allena molto, soprattutto con i pesi.",
            "Chi perde peso, per aiutare a non perdere muscoli insieme al grasso.",
            "Dopo una malattia o un intervento, su indicazione del medico.",
          ],
        },
      ],
    },
    {
      id: "rischi",
      kicker: "I rischi",
      titolo: "Quando fa più male che bene",
      blocchi: [
        {
          p: "Per una persona sana, mangiare un po' più proteine del necessario di solito non crea problemi. I rischi aumentano quando le proteine diventano moltissime per molto tempo, quando arrivano soprattutto da carne rossa e salumi, legati a più tumori del colon e malattie del cuore, e quando ci sono malattie dei reni, che fanno più fatica a smaltire i prodotti di scarto delle proteine. Spesso le diete molto proteiche sono anche povere di fibre.",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Reni e proteine",
            testo: "Una malattia renale può non dare sintomi per anni e si vede dagli esami (creatinina, filtrato, proteine nelle urine). Se hai questi valori alterati, o il diabete o la pressione alta da tempo, parla con il medico prima di aumentare le proteine.",
          },
        },
      ],
    },
    {
      id: "fonti",
      kicker: "Le fonti",
      titolo: "Proteine sì, ma quali",
      blocchi: [
        {
          punti: [
            "Legumi, pesce, uova, yogurt, latticini magri: le fonti da preferire.",
            "Carne bianca con moderazione; carne rossa e salumi raramente.",
            "Integratori proteici solo se il cibo non basta, dopo averne parlato con il medico o il dietista.",
          ],
        },
        { vai: { href: "/guide/creatinina", titolo: "La guida alla creatinina", testo: "Il valore del referto che il medico guarda per i reni." } },
      ],
    },
  ],
  domande: [
    "Con i miei reni e i miei esami, posso aumentare le proteine?",
    "Per mantenere i muscoli con l'età, è più utile cambiare la dieta o fare movimento? O entrambi?",
  ],
  faq: [
    { d: "Le proteine in polvere sono pericolose?", r: "Per un adulto sano, in quantità ragionevoli, di solito no, ma raramente servono: il cibo basta quasi sempre. Con malattie dei reni o del fegato vanno usate solo su indicazione del medico." },
  ],
  correlate: ["proteine", "dieta-low-carb", "dieta-chetogenica"],
  ricerche: ["dieta iperproteica", "dieta proteica", "proteine e reni", "proteine muscoli"],
  fonti: [F.crea, F.hLowCarb, F.oms],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const SENZA_GLUTINE: Dieta = {
  slug: "dieta-senza-glutine",
  tipo: "dieta",
  porta: "Senza glutine",
  icona: "a-spiga",
  riga: "Indispensabile per chi ha la celiachia, da diagnosticare prima di togliere il glutine; per gli altri non serve.",
  seoTitle: "Dieta senza glutine: per chi serve",
  metaDescription: "La dieta senza glutine: indispensabile per la celiachia, perché gli esami vanno fatti prima di toglierlo, e perché per gli altri non serve.",
  titolo: "Senza glutine:",
  em: "una cura, non una moda.",
  inBreve: [
    "Per chi ha la celiachia è l'unica cura, ed è per tutta la vita: anche piccole quantità di glutine fanno danno.",
    "Gli esami per la celiachia si fanno mentre si mangia glutine: toglierlo prima può far risultare gli esami negativi per errore.",
    "Per chi non ha celiachia né altre condizioni diagnosticate, togliere il glutine non porta benefici dimostrati.",
  ],
  scheda: {
    inUnaRiga: "Si eliminano grano, orzo, segale e i loro derivati; si usano riso, mais, grano saraceno, quinoa, patate e prodotti con la spiga barrata.",
    prove: "solide",
    perche: "Per la celiachia è la cura con prove solidissime. Per chi non è celiaco gli studi non mostrano benefici su peso, energia o intestino, salvo casi di sensibilità al glutine valutati dal medico.",
    facile: "impegnativa",
    nelPiatto: "Riso, mais, grano saraceno, miglio, quinoa, patate, legumi, verdura, frutta, carne, pesce, uova, latticini.",
    tolti: "Grano (anche farro e kamut), orzo, segale e tutti i prodotti che li contengono.",
    attenzione: [
      "Chi pensa di essere celiaco: gli esami vanno fatti prima di togliere il glutine.",
      "Prodotti confezionati senza glutine: spesso con più zuccheri, grassi e sale.",
    ],
  },
  sezioni: [
    {
      id: "celiachia",
      kicker: "La celiachia",
      titolo: "Una malattia autoimmune, non un'intolleranza",
      blocchi: [
        {
          p: "Nella celiachia il sistema immunitario reagisce al glutine danneggiando l'intestino tenue. Può dare diarrea, gonfiore, perdita di peso, ma anche solo anemia, stanchezza, afte, problemi di fertilità o nessun sintomo evidente. In Italia ne soffre circa una persona su cento, molte senza saperlo. La cura è una dieta senza glutine rigorosa e per sempre; in Italia il Servizio sanitario dà un contributo per gli alimenti senza glutine a chi ha la diagnosi.",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Prima gli esami, poi la dieta",
            testo: "Se togli il glutine prima degli esami, gli anticorpi possono scendere e la biopsia può risultare normale anche se la celiachia c'è. Se sospetti la celiachia, parlane con il medico e continua a mangiare glutine finché non hai fatto gli esami.",
          },
        },
        { vai: { href: "/guide/esami-per-la-celiachia", titolo: "La guida agli esami per la celiachia", testo: "Quali esami si fanno, come si leggono e perché vanno fatti mangiando glutine." } },
      ],
    },
    {
      id: "sensibilita",
      kicker: "Senza celiachia",
      titolo: "Sensibilità al glutine e mode",
      blocchi: [
        {
          p: "Alcune persone senza celiachia né allergia al grano riferiscono di stare meglio senza glutine. Si parla di sensibilità al glutine non celiaca: esiste, ma è difficile da diagnosticare, e spesso il disturbo è legato ad altre sostanze del grano, come i FODMAP. Per tutti gli altri, togliere il glutine non fa dimagrire né dà più energia: se ci si sente meglio, spesso è perché si sono tolti dolci, merendine e pane bianco.",
        },
      ],
    },
    {
      id: "pratica",
      kicker: "In pratica",
      titolo: "Mangiare senza glutine, bene",
      blocchi: [
        {
          punti: [
            "Preferire cereali naturalmente senza glutine: riso, mais, grano saraceno, miglio, quinoa.",
            "Cercare il simbolo della spiga barrata o la scritta «senza glutine» sui prodotti confezionati.",
            "Attenzione alla contaminazione in cucina: taglieri, tostapane, acqua della pasta.",
            "Non dimenticare le fibre: legumi, verdura e frutta.",
          ],
        },
      ],
    },
  ],
  domande: [
    "Ho disturbi che potrebbero far pensare alla celiachia: quali esami sono indicati?",
    "Ho tolto il glutine da tempo: come posso fare gli esami adesso?",
  ],
  faq: [
    { d: "Senza glutine fa dimagrire?", r: "No. I prodotti senza glutine non hanno meno calorie, anzi spesso hanno più grassi e zuccheri. Chi dimagrisce togliendo il glutine di solito ha tolto anche molti prodotti da forno e dolci." },
  ],
  correlate: ["dieta-low-fodmap", "leggere-l-etichetta", "diete-di-moda"],
  ricerche: ["dieta senza glutine", "celiachia", "sensibilità al glutine", "gluten free", "spiga barrata"],
  fonti: [F.celiachia, F.crea, F.oms],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const LOW_FODMAP: Dieta = {
  slug: "dieta-low-fodmap",
  tipo: "dieta",
  porta: "Low-FODMAP",
  icona: "a-quaderno",
  riga: "Per il colon irritabile: si tolgono per poche settimane alcuni zuccheri fermentabili, poi si reintroducono.",
  seoTitle: "Dieta low-FODMAP per il colon irritabile",
  metaDescription: "La dieta low-FODMAP per il colon irritabile: che cosa sono i FODMAP, le tre fasi, perché dura poche settimane e va seguita con un professionista.",
  titolo: "Low-FODMAP:",
  em: "togliere per capire.",
  inBreve: [
    "I FODMAP sono zuccheri che fermentano nell'intestino: in chi ha il colon irritabile possono dare gonfiore, dolore e diarrea.",
    "La dieta ha tre fasi: si tolgono per 2–6 settimane, si reintroducono uno alla volta, si tiene solo quello che serve.",
    "È uno strumento per capire, non una dieta per sempre: va seguita con il medico o con un dietista.",
  ],
  scheda: {
    inUnaRiga: "Si riducono per poche settimane alcuni alimenti fermentabili, poi si reintroducono per capire quali danno fastidio.",
    prove: "buone",
    perche: "Studi controllati mostrano un miglioramento dei sintomi in circa la metà o più delle persone con colon irritabile. È raccomandata dalle linee guida britanniche, seguita da un dietista.",
    facile: "impegnativa",
    nelPiatto: "Riso, avena, patate, carne, pesce, uova, alcune verdure (zucchine, carote, spinaci), alcuni frutti (agrumi, kiwi), latticini senza lattosio.",
    tolti: "Per un periodo: cipolla, aglio, alcuni legumi, grano in quantità, mele, pere, latte, miele e altri.",
    attenzione: [
      "Va fatta dopo una diagnosi: gli stessi sintomi possono avere altre cause, da escludere prima.",
      "Disturbi alimentari, ora o in passato.",
      "Non va seguita a lungo nella fase stretta: riduce le fibre e i batteri buoni.",
    ],
  },
  sezioni: [
    {
      id: "che-cosa",
      kicker: "Che cosa sono",
      titolo: "Un nome lungo per zuccheri comuni",
      blocchi: [
        {
          p: "FODMAP è una sigla inglese che riunisce alcuni zuccheri e fibre che l'intestino tenue assorbe male: arrivano nel colon, dove i batteri li fermentano producendo gas e richiamando acqua. In tutti succede un po'; in chi ha un intestino più sensibile, come nella sindrome dell'intestino irritabile, questo può dare gonfiore, dolore, diarrea o stitichezza. Si trovano in alimenti sanissimi, come cipolla, aglio, legumi, mele, pere e latte.",
        },
      ],
    },
    {
      id: "fasi",
      kicker: "Le tre fasi",
      titolo: "Togliere, reintrodurre, personalizzare",
      blocchi: [
        {
          tabella: {
            colonne: ["Fase", "Quanto dura", "Che cosa si fa"],
            righe: [
              ["1. Riduzione", "2–6 settimane", "Si riducono gli alimenti ricchi di FODMAP"],
              ["2. Reintroduzione", "Alcune settimane", "Si riprovano i gruppi uno alla volta, per capire quali danno fastidio"],
              ["3. Personalizzazione", "Nel tempo", "Si torna a mangiare in modo vario, limitando solo quello che serve"],
            ],
          },
          nota: "La fase 1 non è pensata per durare: tenerla a lungo impoverisce la dieta e il microbiota.",
        },
        {
          riquadro: {
            tono: "attenzione",
            titolo: "Prima, una diagnosi",
            testo: "Sangue nelle feci, perdita di peso, febbre, sintomi che svegliano di notte, anemia o sintomi comparsi dopo i 50 anni non sono tipici del colon irritabile: vanno visti dal medico prima di qualunque dieta.",
          },
        },
      ],
    },
    {
      id: "pratica",
      kicker: "In pratica",
      titolo: "Con chi farla",
      blocchi: [
        {
          p: "Le linee guida consigliano di seguire la dieta con un dietista esperto, perché gli elenchi degli alimenti sono lunghi e cambiano con le quantità. Un diario dell'intestino aiuta molto nella fase di reintroduzione: si annotano che cosa si è mangiato e come si sta, per capire i collegamenti.",
        },
        { vai: { href: "/prevenzione/intestino-e-microbiota", titolo: "Intestino e microbiota", testo: "La pagina sull'intestino, con il diario delle feci da portare al medico." } },
      ],
    },
  ],
  domande: [
    "I miei disturbi intestinali possono essere colon irritabile, o servono esami per escludere altro?",
    "Esiste un dietista nella mia ASL che segue la dieta low-FODMAP?",
  ],
  faq: [
    { d: "Si può fare la dieta low-FODMAP da soli?", r: "Si può, ma è facile sbagliare: togliere troppo, per troppo tempo, o non reintrodurre mai. Con un dietista i risultati sono migliori e la dieta resta varia." },
  ],
  correlate: ["fibre-legumi-e-cereali", "dieta-senza-glutine", "diete-di-moda"],
  ricerche: ["dieta fodmap", "colon irritabile dieta", "gonfiore addominale", "intestino irritabile", "fodmap"],
  fonti: [F.colon, F.fibre, F.crea],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const PALEO: Dieta = {
  slug: "dieta-paleo",
  tipo: "dieta",
  porta: "Paleo",
  icona: "a-fiamma",
  riga: "Mangiare «come nella preistoria»: buona l'idea di togliere i cibi industriali, meno quella di togliere legumi e cereali.",
  seoTitle: "Dieta paleo: cosa dicono gli studi",
  metaDescription: "La dieta paleo spiegata: che cosa si mangia, che cosa dicono gli studi, perché togliere i cibi industriali aiuta e togliere i legumi no.",
  titolo: "Paleo:",
  em: "un'idea in parte giusta.",
  inBreve: [
    "Propone di mangiare come i cacciatori-raccoglitori: carne, pesce, uova, verdure, frutta, frutta secca.",
    "Toglie cereali, legumi, latticini, zucchero e cibi industriali.",
    "Togliere i cibi industriali aiuta; togliere legumi e cereali integrali non ha basi scientifiche e fa perdere fibre preziose.",
  ],
  scheda: {
    inUnaRiga: "Carne, pesce, uova, verdure, frutta, frutta secca; niente cereali, legumi, latticini né cibi industriali.",
    prove: "limitate",
    perche: "Pochi studi, piccoli e brevi: qualche miglioramento di peso e glicemia nel breve periodo, probabilmente perché si tolgono zuccheri e cibi pronti. Mancano studi lunghi.",
    facile: "impegnativa",
    nelPiatto: "Carne, pesce, uova, verdure, frutta, frutta secca, semi, olio.",
    tolti: "Cereali, legumi, latticini, zucchero, sale aggiunto, cibi pronti.",
    attenzione: [
      "Malattie dei reni, se aumenta molto la carne.",
      "Colesterolo alto o malattie del cuore, se aumentano carne rossa e grassi saturi.",
      "Rischio di poco calcio senza latticini.",
    ],
  },
  sezioni: [
    {
      id: "idea",
      kicker: "L'idea",
      titolo: "Il nostro corpo è rimasto nella preistoria?",
      blocchi: [
        {
          p: "L'idea di partenza è che il nostro corpo si sia evoluto in milioni di anni di caccia e raccolta, e che l'agricoltura, arrivata circa diecimila anni fa, abbia portato cibi a cui non siamo adatti. Gli antropologi ricordano però che i cacciatori-raccoglitori mangiavano cose molto diverse a seconda dei luoghi, spesso anche semi e legumi selvatici, e che nel frattempo il nostro corpo è cambiato: per esempio molti adulti digeriscono il latte.",
        },
      ],
    },
    {
      id: "prove",
      kicker: "Che cosa dicono gli studi",
      titolo: "Che cosa funziona e che cosa no",
      blocchi: [
        {
          tabella: {
            colonne: ["Della paleo", "Che cosa dicono le prove"],
            righe: [
              ["Togliere zuccheri e cibi industriali", "Utile: va nella stessa direzione delle linee guida"],
              ["Più verdura e frutta", "Utile"],
              ["Togliere legumi e cereali integrali", "Non giustificato: sono legati a meno malattie del cuore e del colon"],
              ["Togliere i latticini", "Possibile, ma il calcio va trovato altrove"],
              ["Più carne", "Dipende: la carne rossa e lavorata va limitata"],
            ],
          },
        },
      ],
    },
    {
      id: "pratica",
      kicker: "Se ti piace l'idea",
      titolo: "Il buono della paleo, senza le esclusioni",
      blocchi: [
        {
          p: "Si può prendere il meglio della paleo senza i suoi limiti: cucinare con ingredienti semplici, togliere bibite, dolci e cibi pronti, mangiare molta verdura e frutta. E tenere legumi e cereali integrali, che nella dieta mediterranea sono la base. Il risultato assomiglia molto a una dieta mediterranea attenta.",
        },
        { vai: { href: "/prevenzione/alimentazione/dieta-mediterranea", titolo: "La dieta mediterranea", testo: "Il modello con le prove più solide, che tiene il buono della paleo." } },
      ],
    },
  ],
  domande: [
    "Con il mio colesterolo e i miei reni, aumentare la carne è un rischio per me?",
    "Senza latticini, come posso mantenere abbastanza calcio?",
  ],
  faq: [
    { d: "La paleo è adatta agli sportivi?", r: "Alcuni sportivi la seguono, ma togliendo cereali e legumi può mancare energia per gli allenamenti lunghi. Chi fa sport intenso trae beneficio da un confronto con un nutrizionista sportivo." },
  ],
  correlate: ["dieta-low-carb", "dieta-mediterranea", "diete-di-moda"],
  ricerche: ["dieta paleo", "dieta paleolitica", "paleo diet", "dieta dei cavernicoli"],
  fonti: [F.hPaleo, F.crea, F.oms],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const DIETE_DI_MODA: Dieta = {
  slug: "diete-di-moda",
  tipo: "dieta",
  porta: "Diete di moda e miti",
  icona: "a-lente",
  riga: "Detox, alcalina, gruppo sanguigno, dissociata, monodieta: che cosa promettono e che cosa dicono gli studi.",
  seoTitle: "Diete di moda: detox, alcalina e altri miti",
  metaDescription: "Le diete di moda alla prova: detox, alcalina, del gruppo sanguigno, dissociata, monodieta. Come riconoscere una dieta che promette troppo.",
  titolo: "Diete di moda:",
  em: "come riconoscerle.",
  inBreve: [
    "Molte diete famose promettono risultati rapidi con spiegazioni che suonano scientifiche ma non lo sono.",
    "Fegato e reni fanno già da sé il lavoro che le diete «detox» dicono di fare.",
    "Cinque segnali aiutano a riconoscere una dieta che promette troppo: li trovi qui sotto.",
  ],
  scheda: {
    inUnaRiga: "Diete con promesse forti e spiegazioni senza basi: detox, alcalina, gruppo sanguigno, dissociata, monodiete.",
    prove: "scarse",
    perche: "Gli studi non trovano gli effetti promessi. Quando si perde peso, succede perché si mangia meno, e di solito i chili tornano.",
    facile: "impegnativa",
    nelPiatto: "Dipende dalla dieta: spesso pochi alimenti, a volte beveroni, succhi o prodotti da comprare.",
    tolti: "Spesso interi gruppi di alimenti, senza un motivo dimostrato.",
    attenzione: [
      "Disturbi alimentari, ora o in passato: le diete restrittive possono riaccenderli.",
      "Ragazzi, gravidanza, anziani, chi ha malattie croniche o prende farmaci.",
    ],
  },
  sezioni: [
    {
      id: "miti",
      kicker: "Le più note",
      titolo: "Che cosa promettono, che cosa dicono gli studi",
      blocchi: [
        {
          tabella: {
            colonne: ["Dieta", "Che cosa promette", "Che cosa dicono gli studi"],
            righe: [
              ["Detox, succhi, tisane", "Eliminare le «tossine»", "Fegato e reni le eliminano già; nessuna prova di un effetto in più"],
              ["Alcalina", "Cambiare l'acidità del sangue con il cibo", "Il sangue resta nello stesso intervallo di acidità comunque; il cibo cambia solo le urine"],
              ["Del gruppo sanguigno", "Cibi giusti per ogni gruppo", "Una revisione degli studi non ha trovato prove a favore"],
              ["Dissociata", "Non mescolare carboidrati e proteine", "Nessuna prova: l'intestino digerisce i pasti misti senza problemi"],
              ["Monodieta (solo un cibo)", "Perdere molti chili in pochi giorni", "Si perde soprattutto acqua; rischio di carenze e di riprendere peso"],
            ],
          },
        },
      ],
    },
    {
      id: "segnali",
      kicker: "I cinque segnali",
      titolo: "Come riconoscere una dieta che promette troppo",
      blocchi: [
        {
          punti: [
            "Promette molti chili in poche settimane, o risultati «senza fatica».",
            "Toglie interi gruppi di alimenti senza una malattia che lo richieda.",
            "Si basa su un singolo «colpevole» (glutine, latte, carboidrati, acidità) per tutti i problemi.",
            "Vende prodotti, beveroni, integratori o test da comprare.",
            "Si appoggia a testimonianze e foto prima e dopo, non a studi.",
          ],
          stile: "numeri",
        },
        {
          riquadro: {
            tono: "nota",
            titolo: "I test delle intolleranze",
            testo: "Test del capello, test kinesiologici, test citotossici e analisi degli anticorpi IgG venduti per scoprire le intolleranze non sono validati, secondo le società scientifiche di allergologia. Per allergie, celiachia e intolleranza al lattosio esistono esami veri, da fare con il medico.",
          },
        },
      ],
    },
    {
      id: "effetto-yo-yo",
      kicker: "L'effetto yo-yo",
      titolo: "Perché i chili tornano",
      blocchi: [
        {
          p: "Le diete molto restrittive fanno perdere peso in fretta, in parte acqua e muscoli. Quando finiscono, si torna alle abitudini di prima e spesso si riprende tutto, a volte di più. Ripetere questo ciclo è faticoso, anche per l'umore e il rapporto con il cibo. Per questo il percorso di Cura Privata non propone diete lampo: lavora su abitudini piccole che restano.",
        },
        { vai: { href: "/prevenzione/alimentazione/da-dove-parti", titolo: "Comincia il percorso", testo: "Tappa 1: tre giorni per guardare come mangi, senza contare calorie." } },
      ],
    },
  ],
  domande: [
    "Ho visto una dieta che promette molto: con le mie condizioni, potrebbe essere un rischio?",
    "Il test delle intolleranze che ho fatto ha valore? Quali esami sarebbero più utili?",
  ],
  faq: [
    { d: "Le diete detox fanno male?", r: "Per qualche giorno, in una persona sana, di solito non fanno danni, ma non portano i benefici promessi. Alcuni succhi e tisane possono interferire con i farmaci, e per chi ha diabete o malattie dei reni possono essere un rischio." },
  ],
  correlate: ["dieta-mediterranea", "tenere-nel-tempo", "dieta-senza-glutine"],
  ricerche: ["dieta detox", "dieta alcalina", "dieta gruppo sanguigno", "dieta dissociata", "test intolleranze", "diete miracolose"],
  fonti: [F.crea, F.oms, F.dna],
  aggiornato: AGG,
  revisione: BOZZA,
};

export const DIETE: Dieta[] = [MEDITERRANEA, DASH, CHETOGENICA, DIGIUNO, LOW_CARB, VEGETARIANA, VEGANA, FLESSITARIANA, IPERPROTEICA, SENZA_GLUTINE, LOW_FODMAP, PALEO, DIETE_DI_MODA];
