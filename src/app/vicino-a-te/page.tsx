import { ProssimoPasso } from "@/components/site/prossimo-passo";
import type { Metadata } from "next";
import { TemaPage, type TemaSezione } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import "@/components/strumenti-salute/strumenti.css";
import "@/components/vicino/vicino.css";
import { SezioneStrumento, FaqVisibili } from "@/components/strumenti-salute/sezione";
import { RegioneScelta } from "@/components/vicino/regione-scelta";
import { Esenzioni, Fascicolo, FonteRegioni, Mappa, ProntoSoccorso, ServiziVicini, Tempi, Vaccini } from "@/components/vicino/blocchi";
import { REGIONI_VERIFICA } from "@/content/regioni";

const FAQ = [
  { q: "Che cosa vogliono dire le lettere U, B, D e P sulla ricetta?", a: "Sono le classi di priorità: U entro 72 ore, B entro 10 giorni, D entro 30 giorni per le visite e 60 per gli esami strumentali, P entro 120 giorni." },
  { q: "Chi non paga il ticket?", a: "Per reddito: i codici nazionali E01 (sotto i 6 e oltre i 65 anni, reddito familiare fino a 36.151,98 euro), E02 (disoccupati), E03 (pensione sociale), E04 (pensione al minimo oltre i 60 anni). Poi le esenzioni per malattia cronica o rara e per invalidità. Le Regioni possono aggiungerne." },
  { q: "Che numero chiamo di notte se il mio medico non c'è?", a: "La guardia medica: il 116117 dove è attivo, altrimenti il numero indicato dalla tua ASL. In emergenza, il 112." },
  { q: "Come scarico un referto dal Fascicolo sanitario?", a: "Entra nel Fascicolo della tua Regione con SPID, CIE o tessera sanitaria, apri la sezione dei referti e scarica il PDF. Poi puoi caricarlo nel tuo spazio di Cura Privata." },
];

export const metadata: Metadata = {
  title: "Vicino a te: i servizi pubblici",
  description: "CUP online della tua Regione, esenzioni dal ticket, tempi d’attesa, Fascicolo sanitario, guardia medica, codici del pronto soccorso e vaccini. Gratis.",
  alternates: { canonical: "/vicino-a-te" },
};

/**
 * Tessera «Vicino a te» della home «chiara e scura» (19/11/2026): «Medico di famiglia, CUP, screening gratuiti,
 * guardia medica pubblica». Il servizio pubblico spiegato, gratis. Nomi, numeri e siti cambiano da Regione a Regione:
 * la pagina lo dice e non indica sportelli che non abbiamo verificato. La mappa dei servizi è in preparazione.
 */
const SEZIONI: TemaSezione[] = [
  {
    id: "medico-di-famiglia",
    kicker: "Il tuo medico",
    titolo: "Il medico di famiglia e il pediatra",
    testo: "Sono gratuiti, e sono il primo riferimento per la tua salute.",
    voci: [
      { titolo: "Medico di medicina generale", testo: "Lo scegli all’ATS o all’ASL, oppure online sul sito della tua Regione. Ti prescrive esami e visite con la ricetta del servizio sanitario." },
      { titolo: "Pediatra di libera scelta", testo: "Per bambini e ragazzi, di solito fino ai 14 anni." },
      { titolo: "Cambiare medico", testo: "Si può fare quando vuoi, tra i medici con posti liberi nella tua zona." },
    ],
  },
  {
    id: "prenotare",
    kicker: "Prenotare",
    titolo: "CUP, ricetta e Fascicolo sanitario",
    testo: "Con la ricetta del medico prenoti esami e visite del servizio sanitario.",
    voci: [
      { titolo: "CUP", testo: "Il Centro unico di prenotazione: per telefono, allo sportello, in farmacia o online. Ti serve la ricetta." },
      { titolo: "Le classi di priorità", testo: "Le lettere U, B, D e P sulla ricetta dicono entro quanto tempo va fatta la prestazione.", href: "/guide/leggere-la-ricetta-classi-di-priorita" },
      { titolo: "Fascicolo sanitario elettronico", testo: "Raccoglie referti, ricette e vaccinazioni. Ci entri con SPID, CIE o tessera sanitaria.", href: "/guide/fascicolo-sanitario-elettronico" },
    ],
  },
  {
    id: "screening",
    kicker: "Screening gratuiti",
    titolo: "Gli screening arrivano su invito",
    testo: "L’ATS o l’ASL ti scrive quando è il momento. Se l’invito non arriva, chiedi al medico o al centro screening della tua zona.",
    voci: [
      { titolo: "Che cosa ti spetta, e quando", testo: "Anno di nascita e Regione: gli screening gratuiti per te o per un familiare, con il prossimo invito.", href: "/prevenzione/screening#che-cosa-mi-spetta", go: "Scoprilo" },
      { titolo: "Se l’invito non arriva", testo: "Perché succede e a chi chiedere, anche per entrare nel programma senza aspettare.", href: "/prevenzione/screening/l-invito-non-arriva", go: "A chi chiedere" },
      { titolo: "Vaccinazioni per gli adulti", testo: "Alcune sono gratuite per età o per condizione: chiedi al medico o al centro vaccinale." },
    ],
  },
  {
    // 12/12/2026 (sezione movimento, punto 17): muoversi in compagnia, con il servizio pubblico. Indicazioni generali:
    // non elenchiamo gruppi o palestre che non abbiamo verificato.
    id: "muoversi",
    kicker: "Muoversi vicino a te",
    titolo: "Gruppi di cammino e attività fisica adattata",
    testo: "In compagnia si smette meno. Molte ATS e ASL, con i Comuni, organizzano attività gratuite o a costo contenuto: chiedi al tuo medico o al distretto, oppure cerca sul sito della tua ATS o ASL «gruppi di cammino» e «AFA».",
    voci: [
      { titolo: "Gruppi di cammino", tag: "Spesso gratuiti", testo: "Si cammina insieme una o due volte a settimana, con un conduttore formato dall’ATS o dall’ASL. Per tutte le età, senza iscrizioni complicate: si parte dal parco o dalla piazza del quartiere." },
      { titolo: "AFA, attività fisica adattata", tag: "Costo contenuto", testo: "Corsi di gruppo in palestre convenzionate per chi ha mal di schiena, artrosi, osteoporosi o esiti di un ictus, con istruttori preparati. Di solito serve che la malattia sia stabile: chiedi al medico." },
      { titolo: "Dopo un problema al cuore", testo: "La riabilitazione cardiologica si fa in ospedale o in centri accreditati, con la richiesta dello specialista. Poi molte zone hanno attività di gruppo per continuare.", href: "/prenditi-cura-di-te/movimento/dopo-un-problema-al-cuore", go: "Muoversi dopo un problema al cuore" },
      { titolo: "Da dove parto?", testo: "Sette domande per capire il tuo livello e cominciare il percorso di otto settimane, anche da casa.", href: "/prenditi-cura-di-te/movimento/autovalutazione-da-dove-parti", go: "Fai l’autovalutazione" },
    ],
  },
  {
    // 12/12/2026 (Segui un genitore, punto 10): l'aiuto a casa per un genitore, con i servizi pubblici della sua zona.
    id: "assistenza",
    kicker: "Per un genitore anziano",
    titolo: "Assistenza a casa e servizi sociali",
    testo: "Le cure a casa le attiva il medico di famiglia con il distretto dell’ASL; l’aiuto per la vita di tutti i giorni si chiede ai servizi sociali del Comune dove vive il genitore.",
    voci: [
      { titolo: "Cure domiciliari", tag: "Gratuite", testo: "Infermiere, medico e fisioterapista a casa, quando uscire è difficile. Le chiede il medico di famiglia o il reparto alla dimissione.", href: "/famiglia/segui-un-genitore/assistenza-a-casa", go: "Chi fa che cosa" },
      { titolo: "Servizi sociali del Comune", testo: "Assistenza domiciliare, pasti, telesoccorso, centri diurni, trasporto per le visite. Spesso la quota dipende dall’ISEE." },
      { titolo: "Le carte da fare", testo: "Invalidità civile, accompagnamento, permessi della 104, amministratore di sostegno: un patronato ti aiuta gratis.", href: "/famiglia/segui-un-genitore/le-carte-e-i-diritti", go: "Le carte e i diritti" },
    ],
  },
  {
    id: "urgenze",
    kicker: "Di notte, nei festivi, in emergenza",
    titolo: "Guardia medica, 116117 e 112",
    testo: "A chi rivolgerti quando il tuo medico non c’è.",
    voci: [
      { titolo: "112", tag: "Emergenza", testo: "Il numero unico per le emergenze. Gratuito, da qualunque telefono." },
      { titolo: "116117", tag: "Gratuito", testo: "La guardia medica pubblica: di notte, nel fine settimana e nei festivi. Dove il numero non è ancora attivo, trovi il recapito sul sito della tua ATS o ASL." },
      { titolo: "Farmacie di turno", testo: "Di notte e nei festivi c’è una farmacia di turno: l’elenco è esposto sulla porta di ogni farmacia e sul sito della tua Regione." },
      { titolo: "Consultori", testo: "Per la salute della donna, la gravidanza, la contraccezione e la famiglia. Gratuiti, spesso senza ricetta." },
    ],
  },
];

export default function VicinoATePage() {
  return (
    <>
      <PageLd path="/vicino-a-te" meta={metadata} name="Vicino a te" faq={FAQ} />
      <TemaPage
        tono="vi"
        icona="vi"
        kicker="Vicino a te"
        titolo="Il servizio pubblico,"
        em="vicino a te."
        lead="Medico di famiglia, CUP, screening gratuiti, guardia medica pubblica: che cosa sono e come si usano. Gratis, per tutti."
        bozzaTesto="Informazioni generali: nomi, numeri e siti cambiano da Regione a Regione. Scegli la tua Regione qui sotto; per i dettagli conta il sito della tua ATS o ASL."
        sezioni={SEZIONI}
        dopo={
          <>
            <SezioneStrumento id="regione" kicker="La tua Regione" titolo="Prenotare, il Fascicolo, la guardia medica: dove si fa da te" testo="Scegli la Regione: ti mostriamo il CUP online, il Fascicolo sanitario e come funziona il 116117. La scelta resta su questo telefono.">
              <RegioneScelta />
              <FonteRegioni data={REGIONI_VERIFICA} />
            </SezioneStrumento>
            <Mappa />
            <Tempi />
            <Esenzioni />
            <Fascicolo />
            <ProntoSoccorso />
            <Vaccini />
            <ServiziVicini />
            <SezioneStrumento id="domande" kicker="Domande frequenti" titolo="Le domande sul servizio pubblico">
              <FaqVisibili faq={FAQ} />
            </SezioneStrumento>
          </>
        }
        azioni={[
          { href: "/prevenzione/screening", label: "Gli screening gratuiti", primary: true },
          { href: "/guide/fascicolo-sanitario-elettronico", label: "Il Fascicolo sanitario" },
          { href: "/lettura-referti", label: "Ho già un referto" },
        ]}
      />
      <ProssimoPasso passo={2} />
    </>
  );
}
