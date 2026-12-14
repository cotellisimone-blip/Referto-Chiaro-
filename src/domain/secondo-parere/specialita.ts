/**
 * Le specialità del secondo parere (6/12/2026, Simone: «va bene tutto quello che mi consigli»): si parte con cinque.
 * Per ognuna: per chi è, gli esempi di domanda da cui partire e i documenti che di solito servono. Testi generali,
 * senza indicazioni cliniche: aiutano a preparare la richiesta, non dicono che cosa fare.
 * Una sola fonte: pagine pubbliche, modulo di richiesta, profili, domande e risposte e prove leggono da qui.
 */
export interface Specialita {
  slug: string;
  nome: string;
  /** Lo specialista, al singolare: «il cardiologo». */
  chi: string;
  /** In parole semplici, che cosa guarda. */
  ambito: string;
  /** Esempi di domande tipiche, scritti come li scriverebbe un paziente. */
  esempi: string[];
  /** Documenti che di solito servono per questa specialità. */
  documenti: string[];
}

export const SPECIALITA: readonly Specialita[] = [
  {
    slug: "cardiologia",
    nome: "Cardiologia",
    chi: "il cardiologo",
    ambito: "Cuore, pressione, battito, vasi sanguigni.",
    esempi: [
      "Mi hanno proposto un'ablazione per una fibrillazione atriale: è la strada giusta per me?",
      "L'ecocardiogramma parla di un'insufficienza mitralica moderata: ogni quanto va ricontrollata?",
      "Mi hanno prescritto un farmaco per la pressione dopo una sola misurazione alta: ha senso?",
    ],
    documenti: ["Ecocardiogramma ed elettrocardiogramma", "Holter cardiaco o pressorio", "Lettere del cardiologo o di dimissione", "Esami del sangue recenti", "Elenco dei farmaci che prendi"],
  },
  {
    slug: "endocrinologia",
    nome: "Endocrinologia",
    chi: "l'endocrinologo",
    ambito: "Tiroide, diabete, ormoni, metabolismo.",
    esempi: [
      "Ho un nodulo alla tiroide classificato TIR 3: devo davvero operarmi?",
      "Il TSH è alto da un anno ma sto bene: serve la terapia?",
      "Mi hanno detto che ho il prediabete: che cosa devo chiedere al mio medico?",
    ],
    documenti: ["Esami del sangue con TSH, glicemia o emoglobina glicata", "Ecografia della tiroide", "Esito dell'agoaspirato, se fatto", "Lettere dell'endocrinologo", "Elenco dei farmaci che prendi"],
  },
  {
    slug: "oncologia",
    nome: "Oncologia",
    chi: "l'oncologo",
    ambito: "Tumori: diagnosi, proposte di cura, controlli dopo le terapie.",
    esempi: [
      "Dopo l'intervento mi propongono la chemioterapia: quali alternative dovrei discutere?",
      "L'esame istologico è difficile da capire: che cosa significa per le scelte di cura?",
      "I controlli dopo la terapia sono ogni sei mesi: è la frequenza giusta?",
    ],
    documenti: ["Esame istologico", "TAC, risonanza o PET con il referto", "Lettera di dimissione dell'intervento", "Proposta di terapia scritta", "Esami del sangue recenti"],
  },
  {
    slug: "ortopedia",
    nome: "Ortopedia",
    chi: "l'ortopedico",
    ambito: "Ossa, articolazioni, colonna, tendini.",
    esempi: [
      "Mi propongono una protesi al ginocchio: si può ancora aspettare?",
      "La risonanza parla di ernia del disco L4-L5: l'intervento è necessario?",
      "Dopo la frattura il polso fa ancora male: la guarigione è normale?",
    ],
    documenti: ["Radiografie, risonanza o TAC con il referto", "Lettera dell'ortopedico", "Referti della fisioterapia", "Elenco dei farmaci che prendi"],
  },
  {
    slug: "gastroenterologia",
    nome: "Gastroenterologia",
    chi: "il gastroenterologo",
    ambito: "Stomaco, intestino, fegato, pancreas.",
    esempi: [
      "La colonscopia ha trovato dei polipi: ogni quanto va ripetuta?",
      "Mi hanno diagnosticato una steatosi epatica: che cosa vuol dire per me?",
      "Ho una gastrite da mesi nonostante la terapia: che cosa chiedere al medico?",
    ],
    documenti: ["Gastroscopia o colonscopia con l'esame istologico", "Ecografia dell'addome", "Esami del sangue del fegato", "Lettere del gastroenterologo", "Elenco dei farmaci che prendi"],
  },
];

export const SPECIALITA_SLUGS = SPECIALITA.map((s) => s.slug);

export function specialita(slug: string | null | undefined): Specialita | null {
  return SPECIALITA.find((s) => s.slug === slug) ?? null;
}

/** «cardiologia, endocrinologia, oncologia, ortopedia e gastroenterologia». */
export function elencoSpecialita(maiuscola = false): string {
  const n = SPECIALITA.map((s) => (maiuscola ? s.nome : s.nome.toLowerCase()));
  return `${n.slice(0, -1).join(", ")} e ${n[n.length - 1]}`;
}

/** Esempi generali per chi non sa da dove partire (prima parte del racconto guidato). */
export const DOMANDE_GUIDA = [
  "Mi hanno detto che… È giusto?",
  "Mi hanno proposto… Ci sono alternative da discutere?",
  "Questi esami vanno ricontrollati, e quando?",
] as const;
