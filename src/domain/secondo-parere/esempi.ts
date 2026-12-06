import type { Parere } from "./parere";

/**
 * Profili e contenuti DI ESEMPIO per la versione dimostrativa (DEMO_MODE): nessuno di questi è un medico reale e
 * il sito lo dice accanto a ogni nome («Profilo di esempio»). In produzione compaiono solo i medici veri, verificati
 * dall'amministrazione (`is_example = false`). I nomi sono inventati; nessuna foto (una foto di persona inventata
 * sembrerebbe vera): le schede di esempio mostrano le iniziali.
 */
export interface MedicoEsempio {
  key: string;
  email: string;
  title: string;
  fullName: string;
  kind: "specialist" | "triage";
  specialtySlug: string | null;
  specialty: string;
  city: string;
  workplace: string;
  years: number;
  feeCents: number;
  responseDays: number;
  bio: string;
  cv: { formazione: string[]; esperienze: string[]; temi: string[] };
}

export const ESEMPIO_LABEL = "Profilo di esempio, non è un medico reale";

export const MEDICI_ESEMPIO: readonly MedicoEsempio[] = [
  {
    key: "cardiologa",
    // L'account del medico dimostrativo (accesso «Prova come specialista»): resta lo stesso indirizzo di sempre.
    email: "medico-demo@esempio.cura-privata.invalid",
    title: "Dott.ssa",
    fullName: "Giulia Ferri",
    kind: "specialist",
    specialtySlug: "cardiologia",
    specialty: "Cardiologia",
    city: "Milano",
    workplace: "Ambulatorio di cardiologia (esempio)",
    years: 14,
    feeCents: 12000,
    responseDays: 3,
    bio: "Mi occupo soprattutto di aritmie e di pressione alta. Nei pareri scritti cerco di spiegare con parole semplici che cosa dicono gli esami e quali domande vale la pena portare al proprio cardiologo.",
    cv: { formazione: ["Laurea in Medicina e Chirurgia (esempio)", "Specializzazione in Cardiologia (esempio)"], esperienze: ["Cardiologa ospedaliera per 10 anni (esempio)", "Ambulatorio di aritmologia (esempio)"], temi: ["Fibrillazione atriale", "Pressione alta", "Ecocardiogramma"] },
  },
  {
    key: "cardiologo",
    email: "cardiologo-esempio@esempio.cura-privata.invalid",
    title: "Dott.",
    fullName: "Marco Leoni",
    kind: "specialist",
    specialtySlug: "cardiologia",
    specialty: "Cardiologia",
    city: "Bologna",
    workplace: "Centro di cardiologia (esempio)",
    years: 22,
    feeCents: 16000,
    responseDays: 5,
    bio: "Mi occupo di valvole cardiache e di insufficienza cardiaca. Leggo con attenzione ecocardiogrammi e lettere di dimissione e rispondo in modo ordinato, punto per punto.",
    cv: { formazione: ["Laurea in Medicina e Chirurgia (esempio)", "Specializzazione in Cardiologia (esempio)"], esperienze: ["Responsabile di ambulatorio dello scompenso (esempio)"], temi: ["Valvole cardiache", "Scompenso cardiaco", "Dopo un infarto"] },
  },
  {
    key: "endocrinologa",
    email: "endocrinologa-esempio@esempio.cura-privata.invalid",
    title: "Dott.ssa",
    fullName: "Chiara Bassi",
    kind: "specialist",
    specialtySlug: "endocrinologia",
    specialty: "Endocrinologia",
    city: "Torino",
    workplace: "Ambulatorio di endocrinologia (esempio)",
    years: 11,
    feeCents: 11000,
    responseDays: 3,
    bio: "Seguo soprattutto tiroide e diabete. Molti dubbi nascono da un numero fuori intervallo: nel parere spiego che peso ha quel numero e che cosa chiedere a chi ti segue.",
    cv: { formazione: ["Laurea in Medicina e Chirurgia (esempio)", "Specializzazione in Endocrinologia (esempio)"], esperienze: ["Ambulatorio della tiroide (esempio)"], temi: ["Noduli tiroidei", "Ipotiroidismo", "Prediabete"] },
  },
  {
    key: "oncologo",
    email: "oncologo-esempio@esempio.cura-privata.invalid",
    title: "Dott.",
    fullName: "Paolo Riva",
    kind: "specialist",
    specialtySlug: "oncologia",
    specialty: "Oncologia",
    city: "Roma",
    workplace: "Day hospital oncologico (esempio)",
    years: 18,
    feeCents: 21000,
    responseDays: 5,
    bio: "Un secondo parere in oncologia serve soprattutto a capire le opzioni e a fare le domande giuste al proprio oncologo. Leggo istologici, referti di imaging e proposte di cura.",
    cv: { formazione: ["Laurea in Medicina e Chirurgia (esempio)", "Specializzazione in Oncologia medica (esempio)"], esperienze: ["Oncologo ospedaliero (esempio)"], temi: ["Tumori del seno", "Tumori del colon", "Controlli dopo la terapia"] },
  },
  {
    key: "ortopedica",
    email: "ortopedica-esempio@esempio.cura-privata.invalid",
    title: "Dott.ssa",
    fullName: "Elisa Conti",
    kind: "specialist",
    specialtySlug: "ortopedia",
    specialty: "Ortopedia",
    city: "Verona",
    workplace: "Ambulatorio di ortopedia (esempio)",
    years: 16,
    feeCents: 13000,
    responseDays: 4,
    bio: "Mi chiedono spesso se un intervento si può rimandare. Guardo immagini e referti e spiego quali elementi pesano nella scelta, da discutere con il proprio ortopedico.",
    cv: { formazione: ["Laurea in Medicina e Chirurgia (esempio)", "Specializzazione in Ortopedia e Traumatologia (esempio)"], esperienze: ["Chirurgia del ginocchio (esempio)"], temi: ["Ginocchio", "Colonna", "Dopo una frattura"] },
  },
  {
    key: "gastroenterologo",
    email: "gastroenterologo-esempio@esempio.cura-privata.invalid",
    title: "Dott.",
    fullName: "Luca Galli",
    kind: "specialist",
    specialtySlug: "gastroenterologia",
    specialty: "Gastroenterologia",
    city: "Firenze",
    workplace: "Servizio di endoscopia (esempio)",
    years: 12,
    feeCents: 11000,
    responseDays: 3,
    bio: "Mi occupo di fegato e di endoscopia. Nei pareri spiego che cosa significano i referti di colonscopia e gastroscopia e quando ha senso ricontrollare.",
    cv: { formazione: ["Laurea in Medicina e Chirurgia (esempio)", "Specializzazione in Gastroenterologia (esempio)"], esperienze: ["Endoscopia digestiva (esempio)"], temi: ["Polipi del colon", "Fegato grasso", "Gastrite"] },
  },
  {
    key: "smistamento",
    email: "smistamento-esempio@esempio.cura-privata.invalid",
    title: "Dott.ssa",
    fullName: "Anna Moretti",
    kind: "triage",
    specialtySlug: null,
    specialty: "Medicina generale",
    city: "Brescia",
    workplace: "Medicina generale (esempio)",
    years: 9,
    feeCents: 0,
    responseDays: 1,
    bio: "Leggo le richieste di chi non sa a quale specialista rivolgersi e le affido allo specialista giusto, di solito entro un giorno lavorativo.",
    cv: { formazione: ["Laurea in Medicina e Chirurgia (esempio)", "Formazione in Medicina generale (esempio)"], esperienze: [], temi: [] },
  },
];

export const EMAIL_SMISTAMENTO_ESEMPIO = MEDICI_ESEMPIO.find((m) => m.kind === "triage")!.email;

/** Il parere di esempio mostrato sulla pagina pubblica: tutto inventato, scritto come lo scriverebbe uno specialista. */
export const PARERE_ESEMPIO: { specialita: string; titolo: string; parere: Parere } = {
  specialita: "Cardiologia",
  titolo: "Fibrillazione atriale: ablazione o farmaci?",
  parere: {
    domanda: "Ha 67 anni, una fibrillazione atriale parossistica da due anni e le hanno proposto un'ablazione. Mi chiede se è la strada giusta o se può continuare con i farmaci.",
    documenti: "Ecocardiogramma del 12 settembre; Holter delle 24 ore del 3 ottobre; lettera del cardiologo del 20 ottobre; elenco dei farmaci.",
    valutazione:
      "Dai documenti, gli episodi sono diventati più frequenti negli ultimi sei mesi nonostante il farmaco che prende. Il cuore ha dimensioni e funzione nella norma per l'età, un elemento che di solito rende l'ablazione più efficace. In una situazione come questa l'ablazione è un'opzione ragionevole, ma non l'unica: si può anche discutere un cambio di farmaco. La scelta dipende molto da quanto i sintomi pesano sulla sua vita di tutti i giorni.",
    perIlTuoMedico:
      "Chieda quante probabilità ci sono che l'ablazione basti da sola nel suo caso; se un altro farmaco è stato preso in considerazione; che cosa succede alla terapia anticoagulante dopo l'intervento.",
    limiti:
      "Questo parere si basa solo sui documenti che mi ha mandato e su quello che mi ha scritto: non è una visita e non sostituisce il suo cardiologo. Le decisioni restano sue e di chi la segue.",
  },
};

/** Domande e risposte di esempio (solo in DEMO_MODE): versioni anonime e riscritte, come quelle vere. */
export interface QaEsempio {
  slug: string;
  specialtySlug: string;
  title: string;
  question: string;
  answer: string;
  medicoKey: string;
}

export const QA_ESEMPIO: readonly QaEsempio[] = [
  {
    slug: "nodulo-tiroide-tir-3-operarsi",
    specialtySlug: "endocrinologia",
    title: "Nodulo alla tiroide TIR 3: bisogna sempre operarsi?",
    question: "Una donna di 54 anni ha un nodulo tiroideo di 2 cm. L'agoaspirato lo classifica TIR 3 e le hanno proposto di togliere metà tiroide. Chiede se ci sono alternative.",
    answer:
      "La classe TIR 3 indica un risultato incerto: la maggior parte di questi noduli è benigna, ma non sempre lo si può dire con un solo esame. Le strade di solito discusse sono ripetere l'agoaspirato, fare un esame molecolare sul campione quando disponibile, oppure l'intervento. Conta molto anche l'aspetto del nodulo all'ecografia. È una scelta da fare con il proprio endocrinologo e con il chirurgo, chiedendo perché sia stata preferita una strada rispetto alle altre.",
    medicoKey: "endocrinologa",
  },
  {
    slug: "polipi-colon-quando-ripetere-colonscopia",
    specialtySlug: "gastroenterologia",
    title: "Polipi del colon tolti: quando si ripete la colonscopia?",
    question: "Un uomo di 61 anni ha fatto una colonscopia: hanno tolto tre polipi. Gli hanno detto di ripeterla tra un anno e chiede se è troppo presto.",
    answer:
      "Il momento del controllo dipende da quanti polipi sono stati tolti, da quanto erano grandi e da che cosa dice l'esame istologico. Per alcuni tipi di polipi si aspetta di più, per altri meno. Con l'istologico in mano si può capire se un anno è la scelta prudente o se si può aspettare. La domanda da fare al gastroenterologo è su quali elementi dell'istologico si basa l'intervallo proposto.",
    medicoKey: "gastroenterologo",
  },
  {
    slug: "protesi-ginocchio-si-puo-aspettare",
    specialtySlug: "ortopedia",
    title: "Protesi al ginocchio: si può aspettare?",
    question: "Una donna di 70 anni ha un'artrosi del ginocchio e le propongono la protesi. Cammina ancora mezz'ora al giorno e chiede se può rimandare.",
    answer:
      "La protesi si decide soprattutto in base a quanto dolore e limitazione ci sono nella vita di tutti i giorni, non solo in base alle radiografie. Se riesce ancora a camminare e il dolore è controllato, spesso si può discutere di rimandare con fisioterapia, controllo del peso e terapia del dolore. Conviene chiedere all'ortopedico quali segni indicherebbero che aspettare non conviene più.",
    medicoKey: "ortopedica",
  },
  {
    slug: "insufficienza-mitralica-moderata-controlli",
    specialtySlug: "cardiologia",
    title: "Insufficienza mitralica moderata: ogni quanto controllare?",
    question: "Un uomo di 58 anni senza sintomi ha un'insufficienza mitralica moderata all'ecocardiogramma. Chiede ogni quanto ripetere l'esame.",
    answer:
      "Senza sintomi e con il cuore di dimensioni e funzione conservate, di solito si ricontrolla con un ecocardiogramma a intervalli regolari, più ravvicinati se qualcosa cambia. Il cardiologo che la segue sceglie l'intervallo in base alle misure dell'esame. Vale la pena chiedere quali valori dell'ecocardiogramma guardare da un controllo all'altro e quali sintomi devono far anticipare la visita.",
    medicoKey: "cardiologo",
  },
];

/** Documenti inventati che il paziente può allegare nella prova (nessun file vero). */
export const ALLEGATI_ESEMPIO: readonly { key: string; title: string; kind: "referto" | "lettera" | "immagine" | "altro"; specialtySlug: string | null; summary: string }[] = [
  { key: "eco", title: "Ecocardiogramma (esempio inventato)", kind: "referto", specialtySlug: "cardiologia", summary: "Ventricolo sinistro di dimensioni e funzione conservate. Atrio sinistro lievemente dilatato. Insufficienza mitralica lieve." },
  { key: "holter", title: "Holter delle 24 ore (esempio inventato)", kind: "referto", specialtySlug: "cardiologia", summary: "Ritmo sinusale con tre episodi di fibrillazione atriale, il più lungo di 40 minuti." },
  { key: "lettera-cardio", title: "Lettera del cardiologo curante (esempio inventato)", kind: "lettera", specialtySlug: "cardiologia", summary: "Si propone ablazione transcatetere della fibrillazione atriale." },
  { key: "eco-tiroide", title: "Ecografia della tiroide (esempio inventato)", kind: "referto", specialtySlug: "endocrinologia", summary: "Nodulo del lobo destro di 21 mm, solido, ipoecogeno." },
  { key: "agoaspirato", title: "Esito dell'agoaspirato (esempio inventato)", kind: "referto", specialtySlug: "endocrinologia", summary: "TIR 3A." },
  { key: "risonanza", title: "Risonanza del ginocchio (esempio inventato)", kind: "immagine", specialtySlug: "ortopedia", summary: "Artrosi del compartimento mediale, lesione degenerativa del menisco." },
  { key: "colonscopia", title: "Colonscopia con istologico (esempio inventato)", kind: "referto", specialtySlug: "gastroenterologia", summary: "Asportati tre polipi del colon, adenomi tubulari a basso grado." },
  { key: "istologico", title: "Esame istologico (esempio inventato)", kind: "referto", specialtySlug: "oncologia", summary: "Carcinoma duttale, 1,4 cm, linfonodo sentinella negativo." },
  { key: "dimissione", title: "Lettera di dimissione (esempio inventato)", kind: "lettera", specialtySlug: null, summary: "Ricovero di tre giorni, dimessa in buone condizioni con indicazione a controllo." },
  { key: "farmaci", title: "Elenco dei farmaci (esempio inventato)", kind: "altro", specialtySlug: null, summary: "Un farmaco per la pressione al mattino, uno per il colesterolo la sera." },
];
