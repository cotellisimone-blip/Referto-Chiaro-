import type { ProdottoScaffale } from "./scaffale";

/**
 * Il Market di Cura Privata (3/12/2026, Simone: «affiliazione: ogni scheda integratore avrà 1 prodotto consigliato da
 * Cura Privata e 2 concorrenti, e avremo un market diviso per sezioni dove poter acquistare, fantastico e premium»;
 * poi: «il market deve avere tutto: le fasi dell'integrazione probiotica, le vitamine, gli integratori specifici, le
 * innovazioni del settore, ognuno spiegato bene e che invogli a comprarlo, senza aggiungerlo dopo i referti»).
 *
 * Regole che non cambiano (tests/unit/market.test.ts):
 *  - per ogni categoria tre prodotti: la scelta Cura Privata e due alternative di altre marche (o altre forme);
 *  - le frasi sulla salute sono SOLO quelle autorizzate dall'Unione europea (Reg. UE 432/2012 e successivi), scritte
 *    per la sostanza e con la condizione «se il prodotto ne contiene abbastanza»; dove non ce ne sono, lo diciamo;
 *  - la «scelta» si motiva con fatti del prodotto (forma, confezione, etichetta), mai con un effetto su di te;
 *  - nessun prezzo scritto da noi: cambia ogni giorno, si vede nella farmacia;
 *  - mai un prodotto accanto ai valori del referto, nel report o nella guida personale.
 *
 * Tutti i prodotti stanno nella farmacia online Redcare (www.redcare.it), proposta nella lista di lancio: finché il
 * contratto di affiliazione non è firmato (src/content/affiliazione.ts) restano «esempio» e il collegamento porta alla
 * pagina pulita del prodotto, senza commissione. Pagine verificate il 3/12/2026.
 */

export type SezioneMarketId = "intestino" | "vitamine" | "minerali" | "specifici" | "novita";

export interface SezioneMarket {
  id: SezioneMarketId;
  numero: string;
  titolo: string;
  em: string;
  lead: string;
}

export const SEZIONI_MARKET: SezioneMarket[] = [
  {
    id: "intestino",
    numero: "01",
    titolo: "L'intestino,",
    em: "in quattro fasi.",
    lead: "Dalla fibra che nutre ai postbiotici, la novità di questi anni. Quattro famiglie di prodotti che si incontrano spesso insieme: quali e in che ordine lo decidi con il medico o il farmacista.",
  },
  {
    id: "vitamine",
    numero: "02",
    titolo: "Le vitamine,",
    em: "una per una.",
    lead: "Le vitamine di cui si parla di più, ognuna con la frase sulla salute che l'Unione europea ha autorizzato. Niente promesse in più.",
  },
  {
    id: "minerali",
    numero: "03",
    titolo: "I minerali,",
    em: "quelli che contano.",
    lead: "Ferro, magnesio, zinco, potassio: sali minerali comuni, in compresse, bustine o polvere. Scegli la forma che prendi più volentieri.",
  },
  {
    id: "specifici",
    numero: "04",
    titolo: "Integratori",
    em: "specifici.",
    lead: "Omega 3, coenzima Q10, melatonina, collagene, multivitaminici: prodotti con una storia propria, spiegati senza esagerare.",
  },
  {
    id: "novita",
    numero: "05",
    titolo: "Le novità",
    em: "del settore.",
    lead: "Le forme nuove: vitamine liposomiali, film che si sciolgono in bocca, caramelle gommose. Che cosa sono davvero, e che cosa dicono gli studi.",
  },
];

export interface CategoriaMarket {
  id: string;
  sezione: SezioneMarketId;
  /** Per l'intestino: «Fase 1» … «Fase 4». */
  fase?: string;
  nome: string;
  /** Una riga che fa venire voglia di leggere il resto. */
  invito: string;
  /** Che cos'è, in parole semplici. */
  cosE: string;
  /** Le frasi autorizzate dall'Unione europea per la sostanza; vuoto = non ce ne sono, e lo diciamo. */
  frasiUE: string[];
  /** Come si trova: forme e confezioni. */
  forme: string;
  /** L'avvertenza che conta di più. */
  attenzione: string;
  /** La scheda dei nostri integratori, quando c'è (src/content/integratori.ts). */
  scheda?: string;
  /** Colori del barattolo disegnato [riempimento, bordo]. */
  colori: [string, string];
}

const UE_NESSUNA = "Per questa sostanza l'Unione europea non ha autorizzato frasi sulla salute: diffida di chi le promette.";

export const CATEGORIE_MARKET: CategoriaMarket[] = [
  // ——— 01 Intestino, in quattro fasi ———
  {
    id: "prebiotici",
    sezione: "intestino",
    fase: "Fase 1 · Nutrire",
    nome: "Prebiotici e fibre",
    invito: "Il cibo dei batteri buoni: si comincia spesso da qui.",
    cosE: "I prebiotici sono fibre che noi non digeriamo, ma che i batteri dell'intestino usano come cibo. La più conosciuta è l'inulina, estratta di solito dalla radice di cicoria. Si sciolgono in acqua, yogurt o spremute.",
    frasiUE: ["L'inulina nativa di cicoria contribuisce alla normale funzione intestinale aumentando la frequenza delle evacuazioni (con 12 grammi al giorno)."],
    forme: "Polvere da sciogliere, bustine monodose, capsule.",
    attenzione: "All'inizio possono dare gonfiore: di solito si parte piano. Con l'intestino irritabile chiedi prima al medico.",
    colori: ["#E8DDB5", "#6E5A1E"],
  },
  {
    id: "probiotici",
    sezione: "intestino",
    fase: "Fase 2 · Popolare",
    nome: "Probiotici",
    invito: "I fermenti lattici vivi: il prodotto più cercato in farmacia.",
    cosE: "I probiotici sono microrganismi vivi, soprattutto lattobacilli e bifidobatteri. Ogni ceppo ha un nome preciso sull'etichetta e una sua storia di studi: due prodotti con lo stesso numero di «miliardi» possono essere molto diversi.",
    frasiUE: [],
    forme: "Capsule, bustine, flaconcini. Alcuni vanno tenuti in frigorifero: lo dice la confezione.",
    attenzione: "Con le difese immunitarie basse, un catetere venoso o una malattia grave, si prendono solo con il parere del medico.",
    scheda: "probiotici",
    colori: ["#EBD9F2", "#6E4A80"],
  },
  {
    id: "simbiotici",
    sezione: "intestino",
    fase: "Fase 3 · Insieme",
    nome: "Simbiotici",
    invito: "Fibra e fermenti nella stessa bustina.",
    cosE: "Un simbiotico mette insieme un probiotico e un prebiotico, di solito inulina o frutto-oligosaccaridi. L'idea è dare ai fermenti anche il loro nutrimento, in un solo gesto.",
    frasiUE: [],
    forme: "Bustine, capsule.",
    attenzione: "Valgono le avvertenze dei probiotici e quelle delle fibre: con l'intestino delicato, meglio parlarne prima.",
    colori: ["#D9E8F2", "#2E5E80"],
  },
  {
    id: "postbiotici",
    sezione: "intestino",
    fase: "Fase 4 · Il nuovo",
    nome: "Postbiotici",
    invito: "La frontiera: non batteri vivi, ma ciò che producono.",
    cosE: "I postbiotici sono batteri non più vivi, o le sostanze che i batteri producono. Sono più stabili dei probiotici e non hanno bisogno del freddo. È un campo nuovo: gli studi sull'uomo sono ancora pochi.",
    frasiUE: [],
    forme: "Bustine e stick da sciogliere.",
    attenzione: "Sono prodotti recenti: chiedi al farmacista che cosa contiene esattamente quello che hai in mano.",
    colori: ["#F2E3D9", "#80502E"],
  },

  // ——— 02 Vitamine ———
  {
    id: "vitamina-d",
    sezione: "vitamine",
    nome: "Vitamina D",
    invito: "La vitamina del sole, per i mesi in cui il sole manca.",
    cosE: "La vitamina D si forma soprattutto nella pelle esposta al sole. Negli integratori c'è di solito come vitamina D3 (colecalciferolo), in gocce o capsule. È tra gli integratori più usati in Italia.",
    frasiUE: ["Contribuisce al normale assorbimento e utilizzo del calcio e del fosforo.", "Contribuisce al mantenimento di ossa normali.", "Contribuisce alla normale funzione del sistema immunitario."],
    forme: "Gocce, capsule molli, compresse, spray.",
    attenzione: "Si accumula: più non vuol dire meglio. Non sommare più prodotti che la contengono.",
    scheda: "vitamina-d",
    colori: ["#F1D27A", "#8A6A10"],
  },
  {
    id: "vitamina-b12",
    sezione: "vitamine",
    nome: "Vitamina B12",
    invito: "La vitamina che chi mangia vegetale conosce bene.",
    cosE: "La vitamina B12 si trova quasi solo negli alimenti di origine animale. Negli integratori c'è come cianocobalamina o metilcobalamina, in compresse da sciogliere sotto la lingua, gocce o film orali.",
    frasiUE: ["Contribuisce alla riduzione della stanchezza e dell'affaticamento.", "Contribuisce alla normale formazione dei globuli rossi."],
    forme: "Compresse sublinguali, flaconcini, film orali, bustine orosolubili.",
    attenzione: "Alcuni farmaci per lo stomaco e la metformina ne riducono l'assorbimento: dillo al medico.",
    scheda: "vitamina-b12",
    colori: ["#F6B98E", "#A4471F"],
  },
  {
    id: "acido-folico",
    sezione: "vitamine",
    nome: "Acido folico",
    invito: "La vitamina di chi cerca una gravidanza.",
    cosE: "L'acido folico è la forma sintetica dei folati, vitamine del gruppo B presenti nelle verdure a foglia verde. Si trova anche nella forma già «attiva», il metilfolato.",
    frasiUE: ["Contribuisce alla crescita dei tessuti materni durante la gravidanza.", "Contribuisce alla normale emopoiesi.", "Contribuisce alla riduzione della stanchezza e dell'affaticamento."],
    forme: "Compresse, spesso in confezioni da tre mesi.",
    attenzione: "In gravidanza o se la cerchi, quantità e durata le decide il medico o il ginecologo.",
    scheda: "acido-folico",
    colori: ["#B9E3A8", "#3D7A2A"],
  },
  {
    id: "vitamina-c",
    sezione: "vitamine",
    nome: "Vitamina C",
    invito: "La più famosa, e una delle più studiate.",
    cosE: "La vitamina C (acido ascorbico) si trova in agrumi, kiwi, peperoni. Il corpo non la produce e non la accumula a lungo: quella in più si elimina con le urine.",
    frasiUE: ["Contribuisce alla normale funzione del sistema immunitario.", "Contribuisce alla riduzione della stanchezza e dell'affaticamento.", "Accresce l'assorbimento del ferro."],
    forme: "Compresse, effervescenti, a rilascio prolungato, liposomiale.",
    attenzione: "Le effervescenti contengono spesso sodio. Chi ha avuto calcoli renali ne parli con il medico.",
    colori: ["#FFD59A", "#A86A00"],
  },
  {
    id: "complesso-b",
    sezione: "vitamine",
    nome: "Vitamine del gruppo B",
    invito: "Otto vitamine che lavorano in squadra.",
    cosE: "Il «complesso B» riunisce B1, B2, B3, B5, B6, B8 (biotina), B9 (folati) e B12. Sono vitamine che si sciolgono in acqua e si trovano in cereali integrali, legumi, carne, uova.",
    frasiUE: ["Le vitamine B1, B2, B3, B6 e B12 contribuiscono al normale metabolismo energetico.", "Le vitamine B2, B3, B5, B6, B9 e B12 contribuiscono alla riduzione della stanchezza e dell'affaticamento."],
    forme: "Compresse, capsule, gocce, caramelle gommose.",
    attenzione: "La vitamina B6 presa a lungo in quantità alte può dare formicolii: guarda quanta ne contiene l'etichetta.",
    colori: ["#F7C9A9", "#9A4A1E"],
  },

  // ——— 03 Minerali ———
  {
    id: "ferro",
    sezione: "minerali",
    nome: "Ferro",
    invito: "Il minerale che si controlla con un esame del sangue.",
    cosE: "Il ferro serve a formare l'emoglobina, che porta l'ossigeno nel sangue. Negli integratori c'è in forme diverse: il bisglicinato è tra le più diffuse.",
    frasiUE: ["Contribuisce alla normale formazione dei globuli rossi e dell'emoglobina.", "Contribuisce alla riduzione della stanchezza e dell'affaticamento."],
    forme: "Compresse, capsule, gocce, bustine.",
    attenzione: "Il ferro in eccesso fa male: si prende quando il medico lo ha indicato, dopo gli esami.",
    scheda: "ferro",
    colori: ["#E89A7C", "#A4471F"],
  },
  {
    id: "magnesio",
    sezione: "minerali",
    nome: "Magnesio",
    invito: "Il minerale dell'estate, e non solo.",
    cosE: "Il magnesio è un minerale presente in verdure a foglia, frutta secca, cereali integrali. Negli integratori lo trovi come citrato, pidolato, bisglicinato o in miscele.",
    frasiUE: ["Contribuisce alla riduzione della stanchezza e dell'affaticamento.", "Contribuisce alla normale funzione muscolare."],
    forme: "Polvere da sciogliere, bustine, compresse, compresse effervescenti.",
    attenzione: "Con una malattia dei reni chiedi prima al medico. In quantità alte può sciogliere l'intestino.",
    scheda: "magnesio",
    colori: ["#C9D4F2", "#3B4F8F"],
  },
  {
    id: "zinco",
    sezione: "minerali",
    nome: "Zinco",
    invito: "Un minerale piccolo, che c'entra con molte cose.",
    cosE: "Lo zinco si trova in carne, pesce, legumi e semi. Negli integratori c'è come gluconato, picolinato o bisglicinato.",
    frasiUE: ["Contribuisce alla normale funzione del sistema immunitario.", "Contribuisce al mantenimento di capelli, unghie e pelle normali."],
    forme: "Compresse, capsule.",
    attenzione: "Preso a lungo in quantità alte riduce l'assorbimento del rame. Si somma a quello dei multivitaminici.",
    colori: ["#D4D9DE", "#4A5563"],
  },
  {
    id: "magnesio-potassio",
    sezione: "minerali",
    nome: "Magnesio e potassio",
    invito: "La coppia dei mesi caldi e dello sport.",
    cosE: "Bustine che mettono insieme magnesio e potassio, i due sali minerali che si perdono di più con il sudore. Spesso sono effervescenti, da sciogliere in acqua.",
    frasiUE: ["Il magnesio contribuisce alla riduzione della stanchezza e dell'affaticamento.", "Il potassio contribuisce alla normale funzione muscolare."],
    forme: "Bustine, spesso effervescenti.",
    attenzione: "Con i reni che funzionano poco, o con farmaci per la pressione che trattengono il potassio, chiedi prima al medico.",
    colori: ["#B8E0E8", "#1E6E80"],
  },

  // ——— 04 Specifici ———
  {
    id: "omega-3",
    sezione: "specifici",
    nome: "Omega 3",
    invito: "I grassi buoni del pesce, in capsula.",
    cosE: "Gli omega 3 EPA e DHA sono grassi che si trovano soprattutto nel pesce azzurro e nel salmone. Negli integratori arrivano dall'olio di pesce o, per chi mangia vegetale, dalle alghe.",
    frasiUE: ["EPA e DHA contribuiscono alla normale funzione cardiaca (con 250 milligrammi al giorno).", "Il DHA contribuisce al mantenimento della normale funzione cerebrale e della capacità visiva normale."],
    forme: "Capsule molli, liquido.",
    attenzione: "Con farmaci che rendono il sangue più fluido, o prima di un intervento, dillo al medico.",
    scheda: "omega-3",
    colori: ["#7BE0D2", "#00756F"],
  },
  {
    id: "coenzima-q10",
    sezione: "specifici",
    nome: "Coenzima Q10",
    invito: "Una sostanza che il corpo produce da sé, e che si studia molto.",
    cosE: "Il coenzima Q10 è una sostanza che le cellule producono e usano per ricavare energia. Se ne parla spesso per chi prende le statine, ma gli studi danno risultati diversi.",
    frasiUE: [],
    forme: "Capsule, compresse, anche in forma «ubichinolo».",
    attenzione: "Può interferire con il warfarin e con alcuni farmaci per la pressione: dillo al medico.",
    colori: ["#F6D7A1", "#8C5A0A"],
  },
  {
    id: "melatonina",
    sezione: "specifici",
    nome: "Melatonina",
    invito: "L'ormone del buio, per chi fatica ad addormentarsi.",
    cosE: "La melatonina è l'ormone che il corpo produce quando fa buio. Negli integratori si trova in compresse normali, a rilascio prolungato, gommose o film che si sciolgono in bocca.",
    frasiUE: ["Contribuisce alla riduzione del tempo richiesto per prendere sonno (con 1 milligrammo poco prima di coricarsi).", "Contribuisce ad alleviare gli effetti del jet lag."],
    forme: "Compresse, compresse a rilascio prolungato, gommose, film orali.",
    attenzione: "Se l'insonnia dura da settimane, prima di un integratore serve il medico. Può dare sonnolenza il giorno dopo.",
    colori: ["#C8C2F0", "#463B8F"],
  },
  {
    id: "collagene",
    sezione: "specifici",
    nome: "Collagene",
    invito: "Il più chiacchierato degli ultimi anni.",
    cosE: "Il collagene è la proteina più abbondante del corpo, nella pelle, nei tendini e nelle ossa. Negli integratori c'è «idrolizzato», cioè spezzato in piccoli pezzi (peptidi), da origine bovina o marina.",
    frasiUE: [UE_NESSUNA],
    forme: "Polvere, flaconcini da bere, compresse.",
    attenzione: "Chi è allergico al pesce controlli l'origine: il collagene marino viene dal pesce.",
    colori: ["#F5D0D6", "#8F3A4A"],
  },
  {
    id: "multivitaminici",
    sezione: "specifici",
    nome: "Multivitaminici",
    invito: "Tante vitamine e minerali, una compressa.",
    cosE: "Un multivitaminico mette insieme vitamine e minerali in un solo prodotto. È comodo, ma conta che cosa contiene davvero e in che quantità: l'etichetta lo dice in percentuale del fabbisogno.",
    frasiUE: ["Ogni vitamina e minerale ha le sue frasi autorizzate: le trovi sull'etichetta del prodotto."],
    forme: "Compresse, effervescenti, caramelle gommose.",
    attenzione: "Non sommarlo ad altri integratori con le stesse vitamine, soprattutto D, A e ferro.",
    scheda: "multivitaminici",
    colori: ["#FFD2B8", "#A4471F"],
  },

  // ——— 05 Novità ———
  {
    id: "liposomiali",
    sezione: "novita",
    nome: "Vitamine liposomiali",
    invito: "La vitamina avvolta in una bolla di grasso.",
    cosE: "Nei prodotti liposomiali la vitamina è chiusa in minuscole sfere di fosfolipidi, gli stessi grassi delle membrane delle cellule. L'idea è proteggerla e aiutarla a passare: i primi studi sono interessanti, ma ancora piccoli.",
    frasiUE: ["La frase autorizzata è quella della vitamina contenuta, non della forma liposomiale."],
    forme: "Compresse, capsule, liquido, stick.",
    attenzione: "Costano di più: chiedi al farmacista se nel tuo caso la forma normale basta.",
    colori: ["#F9E3A3", "#8A6A10"],
  },
  {
    id: "film-orali",
    sezione: "novita",
    nome: "Film e orosolubili",
    invito: "Niente acqua, niente compresse da ingoiare.",
    cosE: "Sottili pellicole o polveri che si sciolgono sulla lingua in pochi secondi. Sono pensati per chi fa fatica a deglutire o vuole un integratore da tenere in tasca.",
    frasiUE: ["Valgono le frasi della sostanza contenuta (per esempio la vitamina B12 o la melatonina)."],
    forme: "Film orali, bustine orosolubili.",
    attenzione: "Le avvertenze sono quelle della sostanza: leggi l'etichetta come per una compressa.",
    colori: ["#CDEFE6", "#1E7A63"],
  },
  {
    id: "gommose",
    sezione: "novita",
    nome: "Caramelle gommose",
    invito: "L'integratore che si mastica.",
    cosE: "Vitamine e minerali in caramelle gommose alla frutta. Sono piacevoli da prendere, ma contengono zuccheri o dolcificanti e di solito meno sostanza di una compressa.",
    frasiUE: ["Valgono le frasi delle vitamine contenute, se ce ne sono abbastanza."],
    forme: "Caramelle gommose.",
    attenzione: "Tienile lontano dai bambini: sembrano caramelle, ma non lo sono.",
    colori: ["#FFC2D1", "#A3294F"],
  },
];

const RC = "Redcare";

/** Un prodotto della farmacia partner. La pagina è anche la «partnerUrl»: con il contratto passa dall'affiliazione. */
function p(
  categoria: string,
  ruolo: "scelta" | "alternativa",
  id: string,
  marca: string,
  nome: string,
  formato: string,
  url: string,
  perche?: string,
): ProdottoScaffale {
  const scheda = CATEGORIE_MARKET.find((c) => c.id === categoria)?.scheda;
  return { id, categoria, scheda, ruolo, marca, nome, formato, perche, negozi: [{ nome: RC, url, affiliateUrl: null }], partnerUrl: url, esempio: true };
}

const R = "https://www.redcare.it";

export const PRODOTTI_MARKET: ProdottoScaffale[] = [
  // Prebiotici
  p("prebiotici", "scelta", "2in-inulina-bustine", "Biocure", "2In Inulina", "20 bustine", `${R}/benessere/IT907002998/2in-fibra-solubile-20bust.htm`, "Inulina in bustine monodose: la quantità è già pronta, si scioglie in un bicchiere."),
  p("prebiotici", "alternativa", "now-inulina-227", "NOW Foods", "Inulina prebiotico puro", "polvere, 227 g", `${R}/benessere/upmFRLM9L/now-foods-inulina-prebiotico-puro.htm`),
  p("prebiotici", "alternativa", "nu3-prebiolin-300", "nu3", "Prebiolin", "polvere, 300 g", `${R}/dieta-alimentazione/8106181/nu3-prebiolin-premium.htm`),
  // Probiotici
  p("probiotici", "scelta", "enterolactis-plus-30", "Alfasigma", "Enterolactis Plus", "30 capsule", `${R}/benessere/IT986130363/alfasigma-enterolactis-plus-capsule.htm`, "Di un'azienda farmaceutica italiana, tra i fermenti lattici più venduti in farmacia."),
  p("probiotici", "alternativa", "enterelle-plus-24", "Bromatech", "Enterelle Plus", "24 capsule", `${R}/benessere/IT974373159/bromatech-enterelle-plus.htm`),
  p("probiotici", "alternativa", "yovis-caps", "Yovis", "Yovis Caps 50 miliardi", "capsule, 14 g", `${R}/benessere/IT988925475/yovis-caps-50-miliardi-capsule.htm`),
  // Simbiotici
  p("simbiotici", "scelta", "redcare-probio4-inulina-30", "Redcare", "Probio 4 + Inulina", "30 capsule", `${R}/integratori/18239948/redcare-probio-4-inulina.htm`, "Fermenti e inulina nella stessa capsula: un solo gesto al giorno."),
  p("simbiotici", "alternativa", "simbiflor-plus-10", "Simbiflor", "Simbiflor Plus", "10 bustine", `${R}/benessere/IT905324808/simbiflor-plus-bustine.htm`),
  p("simbiotici", "alternativa", "xflor-bustine-12", "Xflor", "Probiotici, prebiotici e lattoferrina", "12 bustine", `${R}/benessere/IT939580647/xflor-probiotici-prebiotici-lattoferrina-bustine.htm`),
  // Postbiotici
  p("postbiotici", "scelta", "postbiotix-restore-20", "Postbiotix", "Restore", "20 bustine", `${R}/dieta-alimentazione/IT984561821/postbiotix-restore-20-bustine.htm`, "Una delle prime linee di postbiotici che trovi in farmacia, in bustine da sciogliere."),
  p("postbiotici", "alternativa", "postbiotix-comfort-20", "Postbiotix", "Comfort", "20 bustine", `${R}/dieta-alimentazione/IT984701742/postbiotix-comfort-20-bustine-da-4-g.htm`),
  p("postbiotici", "alternativa", "postbiotix-motility-14", "Postbiotix", "Motility", "14 stick", `${R}/dieta-alimentazione/IT984561845/postbiotix-motility-14-stickpack.htm`),
  // Vitamina D
  p("vitamina-d", "scelta", "vitabenditre-d3-gocce", "Vitabenditre", "D3 Gocce", "gocce, 15 ml", `${R}/integratori/IT927493395/vitabenditre-d3-gocce.htm`, "Vitamina D3 in gocce: la quantità si regola goccia per goccia, come indica il medico."),
  p("vitamina-d", "alternativa", "buonavit-d3-gocce", "Buonavit", "D3 Gocce", "gocce, 12 ml", `${R}/integratori/IT932252618/buonavit-d3-gocce.htm`),
  p("vitamina-d", "alternativa", "oti-d-vitamina-d3", "OTI", "D Vitamina D3", "50 ml", `${R}/integratori/IT881506341/oti-d-vitamina-d3.htm`),
  // Vitamina B12
  p("vitamina-b12", "scelta", "longlife-b12-1000", "LongLife", "B-12 1000 mcg", "60 tavolette sublinguali", `${R}/integratori/IT941181568/longlife-b-12-1000-mcg.htm`, "Tavolette da sciogliere sotto la lingua, con la quantità scritta in chiaro sul nome."),
  p("vitamina-b12", "alternativa", "be-total-advance-b12", "Be-Total", "Advance B12", "15 flaconcini", `${R}/integratori/IT941963528/be-total-integratore-alimentare-di-vitamina-b12.htm`),
  p("vitamina-b12", "alternativa", "solgar-vita-metab12", "Solgar", "Vita MetaB12", "3,5 g", `${R}/integratori/IT945085429/solgar-vita-metab12.htm`),
  // Acido folico
  p("acido-folico", "scelta", "erbamea-acido-folico-90", "Erbamea", "Acido Folico", "90 compresse", `${R}/integratori/IT923384515/acido-folico-90cpr.htm`, "Acido folico in compresse, in una confezione che copre tre mesi."),
  p("acido-folico", "alternativa", "longlife-folic-100", "LongLife", "Folic", "100 compresse", `${R}/integratori/IT908919196/longlife-folic.htm`),
  p("acido-folico", "alternativa", "folico-3-mesi-90", "Folico", "Folico 3 Mesi", "90 compresse", `${R}/bambino-mamma/IT904804198/folico-3-mesi-compresse.htm`),
  // Vitamina C
  p("vitamina-c", "scelta", "named-vitamina-c-1000", "Named", "Vitamina C 1000", "compresse, 48 g", `${R}/dieta-alimentazione/IT986580468/named-vitamina-c-1000-compresse.htm`, "Compresse da ingoiare, senza le bollicine e il sodio delle effervescenti."),
  p("vitamina-c", "alternativa", "pharmalife-vitamina-c-1000", "Pharmalife", "Vitamina C 1000", "2 confezioni", `${R}/dieta-alimentazione/IT200032923/pharmalife-vitamina-c-1000-in-compresse.htm`),
  p("vitamina-c", "alternativa", "maxmedix-vitamina-c-liposomiale", "maxmedix", "Vitamina C liposomiale", "180 capsule", `${R}/integratori/upmD7GEYF/maxmedix-vitamina-c-liposomiale.htm`),
  // Complesso B
  p("complesso-b", "scelta", "redcare-complesso-b-forte-60", "Redcare", "Vita Complesso Vitaminico B Forte", "60 compresse", `${R}/integratori/IT200012984/redcare-vita-complesso-vitaminico-b-forte.htm`, "Le vitamine del gruppo B in una sola compressa, con l'elenco in etichetta."),
  p("complesso-b", "alternativa", "be-total-vitamina-b-40", "Be-Total", "Vitamina B, B12, acido folico", "40 compresse", `${R}/integratori/IT933151209/be-total-integratore-alimentare-vitamina-b.htm`),
  p("complesso-b", "alternativa", "vitativ-b-complex-gocce", "VITATIV", "B Complex", "gocce, 50 ml", `${R}/medicinali/upmL9L3WP/vitativ-b-complex-vitamine-gruppo-b-integratore-in-gocce-con-vitamina-b1-b3-b5-b6-e-b12.htm`),
  // Ferro
  p("ferro", "scelta", "stardea-ferro-bisglicinato-14", "Stardea", "Ferro Bisglicinato 14 mg", "compresse", `${R}/dieta-alimentazione/IT988672212/stardea-ferro-bisglicinato-14-mg-compresse-integratore-alimentare.htm`, "Ferro bisglicinato, con la quantità per compressa scritta sul nome."),
  p("ferro", "alternativa", "health-aid-ferro-bisglicinato-30", "Health Aid", "Ferro Bisglicinato", "30 compresse", `${R}/dieta-alimentazione/IT920965528/health-aid-ferro-bisglicinato-compresse.htm`),
  p("ferro", "alternativa", "winter-ferro-capsule", "Winter", "Ferro", "capsule vegetali", `${R}/dieta-alimentazione/IT935788240/winter-ferro-capsule-vegetali.htm`),
  // Magnesio
  p("magnesio", "scelta", "magnesio-supremo-300", "Natural Point", "Magnesio Supremo", "polvere, 300 g", `${R}/integratori/IT905972081/magnesio-supremo.htm`, "In polvere da sciogliere in acqua: comodo per chi fa fatica con le compresse."),
  p("magnesio", "alternativa", "redcare-magnesio-400-105", "Redcare", "Magnesio 400", "105 compresse", `${R}/integratori/18229789/redcare-magnesio-400.htm`),
  p("magnesio", "alternativa", "redcare-magnesio-diretto-400", "Redcare", "Magnesio Diretto 400", "50 pezzi", `${R}/integratori/16858713/redcare-magnesio-diretto-400.htm`),
  // Zinco
  p("zinco", "scelta", "kos-zinco-60", "KOS", "Zinco", "60 compresse", `${R}/integratori/IT905294815/zinco-60cpr.htm`, "Zinco in compresse, in una confezione da 60."),
  p("zinco", "alternativa", "longlife-zinc-25", "LongLife", "Zinc 25", "100 compresse", `${R}/integratori/IT933784783/longlife-zinc-25.htm`),
  p("zinco", "alternativa", "colours-of-life-zinco-15", "Colours of Life", "Zinco 15", "30 g", `${R}/integratori/IT980642906/colours-of-life-zinco-15.htm`),
  // Magnesio e potassio
  p("magnesio-potassio", "scelta", "massigen-magnesio-potassio", "Massigen", "Magnesio Potassio", "bustine, 180 g", `${R}/dieta-alimentazione/IT945302356/massigen-magnesio-potassio-bustine.htm`, "Bustine monodose da sciogliere in acqua, da portare in borsa."),
  p("magnesio-potassio", "alternativa", "supradyn-magnesio-potassio-14", "Supradyn", "Magnesio e Potassio", "14 bustine effervescenti", `${R}/integratori/IT934321910/supradyn-magnesio-e-potassio-integratore-sport-bustine-effervescenti.htm`),
  p("magnesio-potassio", "alternativa", "swisse-magnesio-potassio-forte", "Swisse", "Ultiboost Magnesio e Potassio Forte", "2 confezioni da 156 g", `${R}/integratori/IT200000463/swisse-magnesio-e-potassio-forte.htm`),
  // Omega 3
  p("omega-3", "scelta", "enerzona-omega-3rx-180", "Enervit", "EnerZona Omega 3 RX", "180 capsule", `${R}/integratori/IT986819213/enervit-enerzona-omega-3rx.htm`, "Capsule piccole da mezzo grammo; il produttore le indica senza ritorno di gusto."),
  p("omega-3", "alternativa", "redcare-omega3-forte-120", "Redcare", "Omega-3 Forte", "120 capsule", `${R}/integratori/19204627/redcare-omega-3-forte-capsule.htm`),
  p("omega-3", "alternativa", "omega3-viti-tripla-azione-60", "Viti", "Omega 3 Tripla Azione", "60 capsule", `${R}/integratori/IT931152742/omega-3-viti-tripla-azione.htm`),
  // Coenzima Q10
  p("coenzima-q10", "scelta", "solgar-coenzima-q10", "Solgar", "Coenzima Q10", "9,7 g", `${R}/integratori/IT940376991/solgar-coenzima-q10.htm`, "Un marchio storico degli integratori, presente da decenni nelle farmacie."),
  p("coenzima-q10", "alternativa", "kos-coenzima-q10-30", "KOS", "Coenzima Q10", "30 capsule", `${R}/integratori/IT900062769/coenzima-q10-30-capsule.htm`),
  p("coenzima-q10", "alternativa", "redcare-coenzima-q10-2x120", "Redcare", "Coenzima Q10", "2 confezioni da 120 capsule", `${R}/integratori/IT200001466/coenzima-q10-redcare-x2.htm`),
  // Melatonina
  p("melatonina", "scelta", "melatonina-viti-fast-60", "Viti", "Melatonina Fast", "60 compresse", `${R}/benessere/IT933532677/melatonina-viti-fast.htm`, "La forma a rilascio veloce, la più semplice: per chi deve solo addormentarsi."),
  p("melatonina", "alternativa", "melatonina-viti-retard-60", "Viti", "Melatonina Retard", "60 compresse a rilascio prolungato", `${R}/benessere/IT933532689/melatonina-viti-retard.htm`),
  p("melatonina", "alternativa", "zzzquil-natura-mango-60", "ZzzQuil", "Natura Melatonina, mango e banana", "60 gommose", `${R}/benessere/IT984886958/zzzquil-natura-melatonina-integratore-per-dormire-gusto-mango-e-banana.htm`),
  // Collagene
  p("collagene", "scelta", "colours-of-life-collagene-marino", "Colours of Life", "Collagene Marino Idrolizzato Puro", "34,5 g", `${R}/integratori/IT971299971/colours-of-life-collagene-marino-idrolizzato-puro.htm`, "Collagene marino idrolizzato, «puro» come dice il nome."),
  p("collagene", "alternativa", "vital-proteins-collagen-284", "Vital Proteins", "Collagen Peptides", "polvere, 284 g", `${R}/dieta-alimentazione/IT981625674/vital-proteins-collagen-peptides.htm`),
  p("collagene", "alternativa", "swisse-collagene-liquido", "Swisse", "Collagene liquido", "7 flaconcini", `${R}/integratori/IT979238312/swisse-collagene-con-estratto-di-arance-rosse.htm`),
  // Multivitaminici
  p("multivitaminici", "scelta", "supradyn-ricarica-35", "Supradyn", "Ricarica", "35 compresse", `${R}/integratori/IT935662609/supradyn-ricarica-integratore-multivitaminico-e-minerali-compresse.htm`, "Vitamine e minerali in una compressa, con la tabella completa sulla confezione."),
  p("multivitaminici", "alternativa", "multivitaminico-3plus-30", "3Plus", "Multivitaminico", "30 compresse", `${R}/dieta-alimentazione/IT947385098/multivitaminico-3plus-30-compresse.htm`),
  p("multivitaminici", "alternativa", "trex-360-defender-120", "T-Rex Integratori", "360 Defender Multivitaminico", "120 compresse", `${R}/integratori/upmY2F47Z/t-rex-integratori-360-defender-multivitaminico-120-compresse.htm`),
  // Liposomiali
  p("liposomiali", "scelta", "stardea-vitamina-c-liposomiale", "Stardea", "Vitamina C Liposomiale 1000", "compresse", `${R}/dieta-alimentazione/IT988672263/stardea-vitamina-c-liposomiale-1000-in-compresse-integratore-alimentare.htm`, "La forma liposomiale in una compressa normale, senza liquidi da dosare."),
  p("liposomiali", "alternativa", "inner-d3-k2-liposomiale", "Inner", "D3 + K2 Liposomiale", "24 g", `${R}/dieta-alimentazione/IT984902650/inner-d3-k2-liposomiale.htm`),
  p("liposomiali", "alternativa", "altrient-liposomal-c", "Altrient", "Liposomal Vitamin C", "2 confezioni da 30", `${R}/integratori/IT200001842/altrient-liposomal-vitamin-c-set-da-2.htm`),
  // Film e orosolubili
  p("film-orali", "scelta", "ibsa-vitamina-b12-film", "IBSA", "Vitamina B12 film orali", "30 film, gusto lampone", `${R}/integratori/IT983742976/vitamina-b12-ibsa-30-film-orali.htm`, "Un film che si scioglie sulla lingua: niente acqua, niente compresse."),
  p("film-orali", "alternativa", "ibsa-melatonina-film", "IBSA", "Melatonina film orodispersibili", "3,71 g", `${R}/dieta-alimentazione/IT987681727/ibsa-melatonina-film-orodispersibili.htm`),
  p("film-orali", "alternativa", "sidevit-b12-stick", "Sidevit", "B12", "20 bustine orosolubili", `${R}/dieta-alimentazione/IT988838037/sidevit-b12-20-stick.htm`),
  // Gommose
  p("gommose", "scelta", "supradyn-energy-gommose", "Supradyn", "Energy, caramelle gommose", "gommose, 126 g", `${R}/integratori/IT924415235/supradyn-energy-integratore-multivitaminico-caramelle-gommose.htm`, "Un multivitaminico da masticare, di un marchio che si trova in ogni farmacia."),
  p("gommose", "alternativa", "supradyn-difese-gummy", "Supradyn", "Difese Gummy", "60 gommose", `${R}/integratori/IT986042796/supradyn-difese-60-gummies.htm`),
  p("gommose", "alternativa", "orsella-multivitaminico-gommose", "Orsella", "Multivitaminico", "gommose, 132 g", `${R}/dieta-alimentazione/IT987745003/orsella-multivitaminico-caramelle-gommose.htm`),
];

export function categoriaMarket(id: string): CategoriaMarket | null {
  return CATEGORIE_MARKET.find((c) => c.id === id) ?? null;
}

export function categorieDellaSezione(s: SezioneMarketId): CategoriaMarket[] {
  return CATEGORIE_MARKET.filter((c) => c.sezione === s);
}

/** La categoria collegata a una scheda dei nostri integratori (per i tre prodotti in fondo alla scheda). */
export function categoriaDellaScheda(scheda: string): CategoriaMarket | null {
  return CATEGORIE_MARKET.find((c) => c.scheda === scheda) ?? null;
}

/**
 * «Da dove parto?» (3/12/2026): i temi da cui si può cominciare a guardare il Market. Un tema NON è un consiglio:
 * collega solo le categorie che hanno, tra le loro frasi autorizzate dall'Unione europea (`frasiUE`), una frase che
 * contiene la `chiave` del tema. Nessun collegamento «a intuito»: lo verifica tests/unit/market.test.ts, nei due
 * versi (ogni categoria collegata ha la frase; ogni categoria con la frase è collegata).
 */
export interface ObiettivoMarket {
  id: string;
  label: string;
  /** Le parole, scritte come nella frase autorizzata, che giustificano il collegamento. */
  chiave: string;
  categorie: string[];
  /** Una riga onesta su ciò che il tema NON copre, con la sezione dove guardare. */
  nota?: { testo: string; sezione: SezioneMarketId; link: string };
}

export const OBIETTIVI_MARKET: ObiettivoMarket[] = [
  {
    id: "intestino",
    label: "Intestino",
    chiave: "funzione intestinale",
    categorie: ["prebiotici"],
    nota: {
      testo: "Per probiotici, simbiotici e postbiotici l'Unione europea non ha autorizzato frasi sulla salute: li trovi spiegati, senza promesse, nella sezione sull'intestino.",
      sezione: "intestino",
      link: "Vai alle quattro fasi dell'intestino",
    },
  },
  { id: "stanchezza", label: "Stanchezza e affaticamento", chiave: "stanchezza e dell'affaticamento", categorie: ["vitamina-b12", "acido-folico", "vitamina-c", "complesso-b", "ferro", "magnesio", "magnesio-potassio"] },
  { id: "ossa", label: "Ossa", chiave: "ossa normali", categorie: ["vitamina-d"] },
  { id: "muscoli", label: "Muscoli", chiave: "funzione muscolare", categorie: ["magnesio", "magnesio-potassio"] },
  { id: "immunitario", label: "Sistema immunitario", chiave: "sistema immunitario", categorie: ["vitamina-d", "vitamina-c", "zinco"] },
  { id: "cuore", label: "Cuore", chiave: "funzione cardiaca", categorie: ["omega-3"] },
  { id: "sonno", label: "Sonno", chiave: "prendere sonno", categorie: ["melatonina"] },
  { id: "pelle", label: "Pelle, capelli e unghie", chiave: "capelli, unghie e pelle", categorie: ["zinco"] },
  { id: "gravidanza", label: "Gravidanza", chiave: "gravidanza", categorie: ["acido-folico"] },
  { id: "globuli-rossi", label: "Globuli rossi", chiave: "globuli rossi", categorie: ["vitamina-b12", "ferro"] },
];

/** La frase autorizzata (intera, mai accorciata) che collega una categoria a un tema; null se non c'è. */
export function fraseDelTema(o: ObiettivoMarket, c: CategoriaMarket): string | null {
  return c.frasiUE.find((f) => f.toLowerCase().includes(o.chiave.toLowerCase())) ?? null;
}

/** Vero se l'unica riga di `frasiUE` è una nostra nota («valgono le frasi della sostanza…»), non una frase autorizzata. */
export function soloNotaUE(c: CategoriaMarket): boolean {
  return c.frasiUE.length === 1 && /etichetta|Valgono|La frase autorizzata|non ha autorizzato/.test(c.frasiUE[0]!);
}

/** La prima frase autorizzata della categoria, da citare per intero accanto alla scelta; null se non ce n'è una vera. */
export function primaFraseUE(c: CategoriaMarket): string | null {
  return c.frasiUE.length === 0 || soloNotaUE(c) ? null : c.frasiUE[0]!;
}

/** I testi nuovi del Market, qui perché il test delle frasi vietate li legga tutti (tests/unit/market.test.ts). */
export const TESTI_MARKET = {
  partoKicker: "Da dove parto?",
  partoTitolo: "Parti da un tema,",
  partoEm: "non da un prodotto.",
  partoLead:
    "Scegli un tema: ti mostriamo solo le categorie per cui l'Unione europea ha autorizzato una frase su quel tema, citata per intero. Non è un consiglio: se e che cosa prendere lo decidi con il medico o il farmacista.",
  partoTemi: "I temi",
  partoUna: "categoria ha una frase autorizzata su questo tema",
  partoPiu: "categorie hanno una frase autorizzata su questo tema",
  partoAvviso: "Le frasi valgono per la sostanza, se il prodotto ne contiene abbastanza: lo dice l'etichetta. Non dicono che cosa serve a te.",
  partoTutto: "Mostra tutto",
  partoStatoTutto: "Stai guardando tutto il Market.",
  partoStatoFiltro: "Stai guardando solo le categorie di questo tema:",
  filtroFine: "Stai guardando solo le categorie di un tema.",
  filtroFineLink: "Torna ai temi per vedere tutto",
  sezioneCategorie: "In questa sezione",
  tornaSu: "Torna su",
  ueTitolo: "Che cosa dice l'UE",
  ueCondizione: "Vale per la sostanza, se il prodotto ne contiene abbastanza.",
  confrontaTitolo: "Confronta i tre prodotti",
  confrontaNota: "Stessa categoria, tre confezioni diverse. Costo al giorno alla dose scritta sulla confezione, con i prezzi letti sulla farmacia il 5 dicembre 2026: il prezzo vero è quello della farmacia.",
  colMarca: "Marca",
  colProdotto: "Prodotto",
  colFormato: "Forma e formato",
  colRuolo: "Ruolo",
  ruoloScelta: "La scelta Cura Privata",
  ruoloAlternativa: "Alternativa",
} as const;

/** 5/12/2026 (sezione 1, punto 5): le categorie senza scheda completa hanno una «scheda breve» in /integratori/<id>. */
export function schedeBrevi(): CategoriaMarket[] {
  return CATEGORIE_MARKET.filter((c) => !c.scheda);
}

export function schedaBreve(id: string): CategoriaMarket | null {
  return schedeBrevi().find((c) => c.id === id) ?? null;
}
