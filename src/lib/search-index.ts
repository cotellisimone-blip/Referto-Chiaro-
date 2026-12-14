import { GUIDES } from "@/content/guides";
import { GUIDE_CATEGORIES } from "@/content/guides/schema";
import { GLOSSARY } from "@/content/glossario";
import { INTEGRATORI, INTEGRATORI_GROUPS } from "@/content/integratori";
import { MALATTIE, malattiaHref } from "@/content/malattie";
import { VALORI, valoreHref } from "@/content/valori";
import { AUTOVALUTAZIONI, SONNO_PAGINE } from "@/content/sonno";
import { AUTOVALUTAZIONI_STRESS, STRESS_PAGINE, stressHref } from "@/content/stress";
import { AUTOVALUTAZIONI_MOVIMENTO, MOVIMENTO_PAGINE, movimentoHref } from "@/content/movimento";
import { SCREENING_PAGINE, screeningHref } from "@/content/screening";
import { GENITORE_PAGINE, genitoreHref } from "@/content/genitore";
import { ESAMI_PAGINE, esamiHref } from "@/content/esami";
import { ALIM_PAGINE, alimHref } from "@/content/alimentazione";
import { MAIN_NAV, FOOTER_NAV, LEGAL_NAV, EXTRA_PAGES } from "@/components/site/nav";
import { puntoDiPartenzaEnabled } from "@/lib/feature-flags";
import { DOMICILIO_PATHS, VIDEO_PATHS, domicilioEnabled, isDoctorPath, mediciEnabled, videoconsultoEnabled } from "@/lib/medici";

/**
 * Indice compatto per la ricerca del sito: guide, schede degli integratori, voci di glossario e pagine.
 * Niente testi lunghi, solo titolo, sinonimi e una riga di contesto: viaggia leggero fino al browser.
 * Modulo server-safe (nessun "use client"): la ricerca vera e propria è in `searchIndex`.
 */
export type { SearchItem, SearchKind } from "./search-core";
export { normalizeQuery, searchIndex, searchSite } from "./search-core";
import type { SearchItem } from "./search-core";

const PAGE_CONTEXT: Record<string, string> = {
  "/punto-di-partenza": "Passo 1, gratis: poche domande e la tua mappa da portare al medico",
  "/prevenzione": "Passo 2, gratis: esami di base, screening per età, guide agli esami, promemoria",
  "/prenditi-cura-di-te": "Passo 5, gratis: sonno, alimentazione, intestino e microbiota, integratori e probiotici",
  "/prenditi-cura-di-te/movimento": "Passo 5, gratis: da dove parti, percorso di 8 settimane, esercizi disegnati, minuti della settimana",
  "/prenditi-cura-di-te/stress": "Passo 5, gratis: respiro guidato, rilassamento, percorso di due settimane, diario e chi chiamare",
  "/prevenzione/screening": "Passo 2, gratis: che cosa ti spetta, il prossimo invito, mammografia, HPV, colon, PSA, epatite C",
  "/lettura-referti": "Passo 3: il tuo referto spiegato riga per riga, in parole semplici",
  "/secondo-parere": mediciEnabled() ? "Passo 4: uno specialista verificato legge i tuoi documenti e ti risponde per iscritto, con un parere firmato" : "Passo 4, in arrivo: il secondo parere scritto di uno specialista. Lista d'attesa",
  "/guide": "Che cosa misura un esame e come si legge, con le fonti",
  "/integratori": "Che cosa sono, quale esame li riguarda e che cosa chiedere al medico",
  "/referti/esempio": "Guarda un referto di esempio, inventato",
  "/servizi/parla-con-un-medico": "Videoconsulto con un medico, con i documenti già letti",
  "/servizi/visita-a-domicilio": "Un medico di medicina generale a casa tua, a Brescia città",
  "/prezzi": "Quanto costa far spiegare un referto e che cosa è gratis",
  "/inizia": "Ti aiutiamo a scegliere da dove cominciare",
  "/prevenzione/esami-di-base": "Gratis: i tuoi esami per età e famiglia, digiuno, costi, prenotazione, la scheda di ogni esame",
  "/famiglia/segui-un-genitore": "Gratis: foglio delle medicine, busta per il pronto soccorso, cadute, ricovero, memoria, 104, assistenza a casa",
  "/cura-privata-o-un-ai-gratuita": "Perché non un’AI gratuita? Che cosa facciamo in più, e quando basta la risposta gratuita",
  "/strumenti/preparati-alla-visita": "Gratis: cosa portare e cosa chiedere, in 2 minuti",
  "/famiglia": "I referti di tutta la famiglia, i numeri nel tempo, i promemoria",
  "/strumenti/domande-per-il-medico": "Prepara la lista delle domande per la visita",
  "/malattie": "Dieci aree spiegate bene: pressione, diabete, mal di testa, sonno, peso, asma, colesterolo, tiroide, anemia, fegato",
  "/diari": "Gratis: pressione, glicemia, mal di testa, sonno, peso, respiro, intestino, stress, movimento. Il foglio da stampare",
};

/** Parole con cui si cerca una pagina senza conoscerne il nome. */
const PAGE_ALIASES: Record<string, string[]> = {
  "/prevenzione/esami-di-base": ["esami del sangue di routine", "esami di routine", "check up esami", "digiuno prelievo", "prelievo", "analisi del sangue", "ticket esami", "esami annuali"],
  "/famiglia/segui-un-genitore": ["genitore anziano", "caregiver", "assistere un genitore", "anziano", "badante", "legge 104", "invalidità", "foglio medicine", "busta pronto soccorso"],
  "/famiglia": ["famiglia", "genitore", "mamma", "papà", "andamento", "nel tempo", "storico", "promemoria", "archivio"],
  "/punto-di-partenza": ["check-up", "checkup", "controlli", "da dove partire", "esami da fare", "scheda per il medico"],
  "/prevenzione": ["prevenzione", "prevenire", "controlli periodici", "esami da fare", "controlli per te", "esami per età"],
  "/prenditi-cura-di-te": ["prenditi cura di te", "cura di sé", "benessere", "stile di vita", "abitudini", "sonno", "dormire meglio", "alimentazione", "dieta", "intestino", "microbiota", "probiotici", "integratori", "nutraceutica", "stress", "movimento"],
  "/lettura-referti": ["referto", "referti", "analisi", "esami del sangue", "caricare", "carica", "capisci il tuo referto", "spiegazione"],
  "/secondo-parere": ["secondo parere", "seconda opinione", "second opinion", "specialista", "cardiologo", "endocrinologo", "oncologo", "ortopedico", "gastroenterologo", "medico", "medici", "parere scritto", "dottore", "dottoressa", "visita", "specialista"],
  "/prenditi-cura-di-te/stress": ["stress", "come gestire lo stress", "ansia", "ansia cosa fare", "burnout", "burnout sintomi", "rilassamento", "respirazione", "respiro guidato", "psicologo", "bonus psicologo", "telefono amico", "tensione"],
  "/prevenzione/screening": ["screening", "screening gratuiti", "che screening devo fare", "screening per età", "invito screening", "lettera ats", "prevenzione tumori", "registro screening"],
  "/integratori": ["integratori", "integratore", "vitamine", "supplementi"],
  "/prezzi": ["costo", "costa", "quanto costa", "tariffe", "pagare", "prezzo", "listino", "pagamento", "abbonamento", "gratis"],
  "/accedi": ["accedi", "accesso", "entra", "login", "account", "registrazione", "registrarsi", "password"],
  "/sicurezza-e-privacy": ["cancellare account", "eliminare account", "cancellare i dati", "eliminare i dati", "sicurezza", "dati personali", "chi vede i miei dati"],
  "/referti/esempio": ["esempio", "prova", "demo", "pdf", "report"],
  "/contatti": ["assistenza", "aiuto", "email", "telefono", "scrivere"],
  "/strumenti": ["strumenti", "strumenti gratuiti", "gratis"],
  "/diari": ["diario", "diari", "pressione", "misurare la pressione", "pressione a casa", "ipertensione", "glicemia a casa", "glucometro", "diabete", "mal di testa", "cefalea", "emicrania", "diario pressorio", "diario del sonno", "sonno", "insonnia", "dormire male", "peso", "pesarsi", "bilancia", "picco di flusso", "peak flow", "asma", "respiro", "intestino", "scala di bristol", "stitichezza", "diarrea", "pancia gonfia", "diario dello stress", "diario del movimento", "diario attività fisica"],
  "/glossario": ["glossario", "sigle", "parole", "dizionario", "significato"],
  "/malattie": ["malattie", "malattia", "disturbi", "patologie", "spiegazione malattie"],
};

/**
 * 18/11/2026 (secondo giro, punto 1): parole di tutti i giorni che portano alla guida dell'esame. Non sono diagnosi:
 * chi scrive «diabete» o «anemia» cerca gli esami di cui ha sentito parlare, e la guida spiega che cosa misurano.
 */
const GUIDE_TOPICS: Record<string, string[]> = {
  glicemia: ["diabete", "zucchero", "zuccheri", "glucosio"],
  "emoglobina-glicata": ["diabete", "glicata", "zucchero"],
  "curva-da-carico-di-glucosio": ["diabete", "curva glicemica"],
  emocromo: ["anemia", "esami del sangue", "analisi del sangue", "sangue"],
  emoglobina: ["anemia"],
  ferritina: ["anemia", "ferro", "carenza di ferro"],
  sideremia: ["ferro", "carenza di ferro"],
  "transferrina-e-saturazione": ["ferro"],
  "colesterolo-ldl": ["colesterolo cattivo"],
  "colesterolo-hdl": ["colesterolo buono"],
  trigliceridi: ["grassi nel sangue"],
  "globuli-bianchi-e-formula-leucocitaria": ["globuli bianchi", "leucociti", "infezione"],
  "globuli-rossi": ["globuli rossi", "eritrociti"],
  "transaminasi-alt-ast": ["fegato"],
  "gamma-gt": ["fegato"],
  creatinina: ["reni", "rene"],
  "egfr-filtrato-glomerulare": ["reni", "filtrato"],
  "azotemia-urea": ["reni"],
  tsh: ["tiroide"],
  "ft4-tiroxina-libera": ["tiroide"],
  "ft3-triiodotironina-libera": ["tiroide"],
  "pcr-proteina-c-reattiva": ["infiammazione"],
  ves: ["infiammazione"],
  "esame-delle-urine": ["urine", "pipì"],
  psa: ["prostata"],
  "pt-inr": ["coagulazione"],
  "acido-urico": ["gotta", "uricemia"],
  "holter-pressorio": ["pressione"],
  "elettrocardiogramma-ecg": ["cuore", "ecg"],
  "moc-densitometria-ossea": ["osteoporosi", "ossa"],
};

export function buildSearchIndex(): SearchItem[] {
  const guides: SearchItem[] = GUIDES.map((g) => ({
    kind: "guida",
    title: g.examName,
    href: `/guide/${g.slug}`,
    context: GUIDE_CATEGORIES[g.category].title,
    aliases: [...g.aliases, g.title, ...(GUIDE_TOPICS[g.slug] ?? [])],
  }));
  const terms: SearchItem[] = GLOSSARY.map((e) => ({
    kind: "termine",
    title: e.term,
    href: `/glossario/${e.slug}`,
    context: shorten(e.definition, 110),
    aliases: e.aliases,
  }));
  // 17/11/2026 (punto 8): le schede degli integratori si trovano per nome e per sinonimo («colecalciferolo», «D3»).
  const supplements: SearchItem[] = INTEGRATORI.map((i) => ({
    kind: "integratore",
    title: i.name,
    href: `/integratori/${i.slug}`,
    context: `${INTEGRATORI_GROUPS[i.group]} · ${shorten(i.oneLine, 90)}`,
    aliases: i.aka,
  }));
  // 22/11/2026: le pagine per malattia, con i nomi di tutti i giorni e le frasi che la gente scrive davvero.
  const malattie: SearchItem[] = MALATTIE.map((m) => ({
    kind: "malattia",
    title: m.nome,
    href: malattiaHref(m.slug),
    context: `${m.area} · ${shorten(m.riga, 90)}`,
    aliases: [m.nomeMedico, ...m.altriNomi, ...m.ricerche],
  }));
  // 22/11/2026: la sezione sonno, pagina per pagina, con le frasi di chi dorme male.
  const sonno: SearchItem[] = [
    ...ALIM_PAGINE.map((p) => ({ kind: "malattia" as const, title: p.tipo === "dieta" ? `Dieta: ${p.porta}` : p.porta, href: alimHref(p.slug), context: `${p.tipo === "tappa" ? `Alimentazione · Tappa ${p.numero}` : "Alimentazione · Diete"} · ${shorten(p.riga, 80)}`, aliases: p.ricerche })),
    ...SONNO_PAGINE.map((p) => ({ kind: "malattia" as const, title: p.porta, href: `/prenditi-cura-di-te/sonno/${p.slug}`, context: `Sonno · ${shorten(p.riga, 90)}`, aliases: p.ricerche })),
    ...AUTOVALUTAZIONI.map((a) => ({
      kind: "malattia" as const,
      title: `Autovalutazione: ${a.porta.toLowerCase()}`,
      href: `/prenditi-cura-di-te/sonno/${a.slug}`,
      context: `Sonno · ${a.domande.length} domande scritte da noi, con le fonti`,
      aliases: ["test", "questionario", "autovalutazione", `test ${a.porta.toLowerCase()}`],
    })),
    // 11/12/2026: la sezione stress, con le frasi di chi la vive.
    ...STRESS_PAGINE.map((p) => ({ kind: "malattia" as const, title: p.porta, href: stressHref(p.slug), context: `Stress · ${shorten(p.riga, 70)}`, aliases: p.ricerche.slice(0, 3) })),
    ...AUTOVALUTAZIONI_STRESS.map((a) => ({
      kind: "malattia" as const,
      title: `Autovalutazione: ${a.porta.toLowerCase()}`,
      href: stressHref(a.slug),
      context: `Stress · ${a.domande.length} domande scritte da noi, con le fonti`,
      aliases: ["test stress", "test burnout", "questionario stress", `test ${a.porta.toLowerCase()}`],
    })),
    // 12/12/2026: la sezione screening.
    ...SCREENING_PAGINE.map((p) => ({ kind: "malattia" as const, title: p.porta, href: screeningHref(p.slug), context: `Screening · ${shorten(p.riga, 70)}`, aliases: p.ricerche.slice(0, 3) })),
    // 12/12/2026: la sezione «Segui un genitore».
    ...ESAMI_PAGINE.map((p) => ({ kind: "malattia" as const, title: p.porta, href: esamiHref(p.slug), context: `Esami di base · ${shorten(p.riga, 70)}`, aliases: p.ricerche.slice(0, 3) })),
    ...GENITORE_PAGINE.map((p) => ({ kind: "malattia" as const, title: p.porta, href: genitoreHref(p.slug), context: `Segui un genitore · ${shorten(p.riga, 70)}`, aliases: p.ricerche.slice(0, 3) })),
    // 12/12/2026: la sezione movimento.
    ...MOVIMENTO_PAGINE.map((p) => ({ kind: "malattia" as const, title: p.porta, href: movimentoHref(p.slug), context: `Movimento · ${shorten(p.riga, 70)}`, aliases: p.ricerche.slice(0, 3) })),
    ...AUTOVALUTAZIONI_MOVIMENTO.map((a) => ({
      kind: "malattia" as const,
      title: `Autovalutazione: ${a.porta.toLowerCase()}`,
      href: movimentoHref(a.slug),
      context: `Movimento · ${a.domande.length} domande scritte da noi, con le fonti`,
      aliases: ["test attività fisica", "quanto mi muovo", "test equilibrio", `test ${a.porta.toLowerCase()}`],
    })),
  ];
  // 5/12/2026 (punto 3): i valori alti o bassi, con le frasi che la gente scrive («tsh 6», «ferritina bassa sintomi»).
  const valori: SearchItem[] = VALORI.map((v) => ({ kind: "valore", title: v.nome, href: valoreHref(v.slug), context: "Che cosa vuol dire, che cosa chiedere", aliases: v.ricerche.slice(0, 3) }));
  const seen = new Set<string>();
  const pages: SearchItem[] = [];
  const add = (href: string, label: string, section: string) => {
    if (seen.has(href)) return;
    if (href === "/punto-di-partenza" && !puntoDiPartenzaEnabled()) return;
    if (!mediciEnabled() && isDoctorPath(href)) return;
    if (!domicilioEnabled() && (DOMICILIO_PATHS as readonly string[]).includes(href)) return;
    if (!videoconsultoEnabled() && (VIDEO_PATHS as readonly string[]).includes(href)) return;
    seen.add(href);
    pages.push({ kind: "pagina", title: label, href, context: PAGE_CONTEXT[href] ?? section, aliases: PAGE_ALIASES[href] ?? [] });
  };
  add("/strumenti/domande-per-il-medico", "Domande per il medico", "Strumenti");
  for (const n of MAIN_NAV) add(n.href, n.label, "Cura Privata");
  for (const [section, links] of Object.entries(FOOTER_NAV)) for (const l of links) add(l.href, l.label, section);
  for (const l of [...EXTRA_PAGES, ...LEGAL_NAV]) add(l.href, l.label, "Cura Privata");
  add("/strumenti", "Strumenti gratuiti", "Gratis");
  add("/glossario", "Glossario", "Gratis");
  return [...malattie, ...sonno, ...guides, ...valori, ...supplements, ...terms, ...pages];
}

function shorten(s: string, max: number) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), 40))}…`;
}
