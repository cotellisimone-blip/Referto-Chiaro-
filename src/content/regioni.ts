/**
 * Le Regioni e Province autonome per «Vicino a te» (5/12/2026, «60 miglioramenti» 3.1 e 3.20).
 *
 * I collegamenti al CUP online vengono dall'elenco regionale pubblicato da Agenda Digitale il 3/4/2025; i siti del
 * Fascicolo e del 116117 solo dove li abbiamo verificati il 5/12/2026. Dove manca un dato non lo inventiamo: rimandiamo
 * al portale nazionale del Fascicolo o al sito della Regione. Da ricontrollare prima della messa online (i siti cambiano).
 */
export interface Regione {
  slug: string;
  nome: string;
  /** «in Lombardia», «nel Lazio», «in Valle d'Aosta»: per i titoli. */
  in: string;
  cup: { url: string; nota?: string } | null;
  fse?: string;
  /** Il 116117 (guardia medica) è attivo in tutta la Regione, verificato. Altrimenti: «verifica sul sito della Regione». */
  n116117?: { url?: string };
  esenzioni?: string;
  /** Il nome dell'azienda sanitaria locale: ATS in Lombardia, ASL o ASP o AUSL altrove. */
  asl: string;
}

export const FSE_NAZIONALE = "https://www.fascicolosanitario.gov.it";
export const REGIONI_VERIFICA = "5 dicembre 2026";

export const REGIONI: Regione[] = [
  { slug: "abruzzo", nome: "Abruzzo", in: "in Abruzzo", asl: "ASL", cup: { url: "https://sanita.regione.abruzzo.it/canale-assistenza-territoriale/cup" } },
  { slug: "basilicata", nome: "Basilicata", in: "in Basilicata", asl: "ASP o ASM", cup: { url: "https://www.aspbasilicata.it/servizi-on-line/prenotazione-e-pagamento-on-line/" } },
  { slug: "calabria", nome: "Calabria", in: "in Calabria", asl: "ASP", cup: { url: "https://prenota.regione.calabria.it/home" } },
  { slug: "campania", nome: "Campania", in: "in Campania", asl: "ASL", cup: { url: "https://sinfonia.regione.campania.it/signin/plugin/cup" } },
  { slug: "emilia-romagna", nome: "Emilia-Romagna", in: "in Emilia-Romagna", asl: "AUSL", cup: { url: "https://www.cupweb.it/cup_web_regionale/main.htm" }, fse: "https://www.fascicolo-sanitario.it" },
  { slug: "friuli-venezia-giulia", nome: "Friuli Venezia Giulia", in: "in Friuli Venezia Giulia", asl: "Azienda sanitaria", cup: { url: "https://sesamo.sanita.fvg.it/sesamo/#/index", nota: "Il portale si chiama SeSaMo." } },
  { slug: "lazio", nome: "Lazio", in: "nel Lazio", asl: "ASL", cup: { url: "https://prenotasmart.regione.lazio.it/main/home", nota: "Il sistema si chiama ReCUP; la pagina della Regione: regione.lazio.it/cittadini/salute/recup." }, n116117: {} },
  { slug: "liguria", nome: "Liguria", in: "in Liguria", asl: "ASL", cup: { url: "https://prenotosaluteweb.regione.liguria.it/prenotosalute/" } },
  {
    slug: "lombardia",
    nome: "Lombardia",
    in: "in Lombardia",
    asl: "ATS",
    cup: { url: "https://www.prenotasalute.regione.lombardia.it/sito/Home-page-items/In-Evidenza/Prenota-Online" },
    n116117: { url: "https://www.regione.lombardia.it/sanita/prenotazioni-e-tempi-d-attesa/numero-europeo-armonizzato-116-117" },
    esenzioni: "https://www.regione.lombardia.it/wps/portal/istituzionale/HP/conosci-la-tua-sanita/esenzioni/",
  },
  { slug: "marche", nome: "Marche", in: "nelle Marche", asl: "AST", cup: { url: "https://www.mycupmarche.it/prenotazionecittadino/" } },
  { slug: "molise", nome: "Molise", in: "in Molise", asl: "ASREM", cup: null },
  { slug: "piemonte", nome: "Piemonte", in: "in Piemonte", asl: "ASL", cup: { url: "https://cup.sistemapiemonte.it/" } },
  { slug: "provincia-di-bolzano", nome: "Provincia di Bolzano", in: "in Alto Adige", asl: "Azienda sanitaria dell’Alto Adige", cup: null },
  { slug: "provincia-di-trento", nome: "Provincia di Trento", in: "in Trentino", asl: "APSS", cup: { url: "https://cup.apss.tn.it" } },
  { slug: "puglia", nome: "Puglia", in: "in Puglia", asl: "ASL", cup: { url: "https://www.sanita.puglia.it/servizialcittadino/#/RicercaPrenotazione?azienda=regionale" } },
  { slug: "sardegna", nome: "Sardegna", in: "in Sardegna", asl: "ASL", cup: { url: "https://cupweb.sardegnasalute.it/" } },
  { slug: "sicilia", nome: "Sicilia", in: "in Sicilia", asl: "ASP", cup: { url: "https://sovracup.regione.sicilia.it/home" }, fse: "https://www.regione.sicilia.it/fascicolosanitario" },
  { slug: "toscana", nome: "Toscana", in: "in Toscana", asl: "AUSL", cup: { url: "https://www.regione.toscana.it/-/cup-online" }, fse: "https://www.regione.toscana.it/-/fascicolo-sanitario-elettronico" },
  { slug: "umbria", nome: "Umbria", in: "in Umbria", asl: "USL", cup: { url: "https://insalute.regione.umbria.it", nota: "Dal portale insalute della Regione." } },
  { slug: "valle-d-aosta", nome: "Valle d’Aosta", in: "in Valle d’Aosta", asl: "USL", cup: { url: "https://fse.vda.it", nota: "Dal portale del Fascicolo della Regione." }, fse: "https://fse.vda.it" },
  { slug: "veneto", nome: "Veneto", in: "in Veneto", asl: "ULSS", cup: { url: "https://salute.regione.veneto.it/fse-e-servizi-online/fascicolo-sanitario-elettronico-regionale", nota: "Si prenota dai servizi online della Regione, gli stessi del Fascicolo." }, fse: "https://salute.regione.veneto.it/fse-e-servizi-online/fascicolo-sanitario-elettronico-regionale" },
];

export function getRegione(slug: string): Regione | null {
  return REGIONI.find((r) => r.slug === slug) ?? null;
}

/** Ricerche sulla mappa del telefono (Google Maps apre l'app se c'è): niente posizione inviata a noi. */
export const MAPPA: { id: string; nome: string; q: string; nota: string }[] = [
  { id: "farmacia", nome: "Farmacie vicine", q: "farmacia", nota: "Quelle aperte ora sono segnate sulla mappa." },
  { id: "turno", nome: "Farmacia di turno", q: "farmacia di turno", nota: "L’elenco ufficiale è esposto anche sulla porta di ogni farmacia." },
  { id: "prelievi", nome: "Punti prelievo", q: "punto prelievi", nota: "Per gli esami del sangue, di solito al mattino." },
  { id: "cup", nome: "Sportelli CUP", q: "CUP prenotazioni sanitarie", nota: "Molte farmacie prenotano anche loro." },
  { id: "consultorio", nome: "Consultori", q: "consultorio familiare", nota: "Gratuiti, spesso senza ricetta." },
  { id: "ps", nome: "Pronto soccorso", q: "pronto soccorso", nota: "In emergenza non cercare: chiama il 112." },
];

export function mappaHref(q: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
