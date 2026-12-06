import Link from "next/link";
import { ExternalLink, MapPin } from "lucide-react";
import { MAPPA, mappaHref } from "@/content/regioni";
import { SezioneStrumento } from "@/components/strumenti-salute/sezione";

/**
 * Le sezioni nuove di «Vicino a te» (5/12/2026, «60 miglioramenti», sezione 3). Regole nazionali, scritte in parole
 * semplici; dove le Regioni cambiano qualcosa (soglie, ticket, numeri) lo diciamo e rimandiamo alla ASL.
 */

export const ESENZIONI = [
  { c: "E01", t: "Bambini sotto i 6 anni e persone oltre i 65", d: "Se il reddito della famiglia non supera 36.151,98 euro l’anno." },
  { c: "E02", t: "Disoccupati e familiari a carico", d: "Con un reddito della famiglia sotto 8.263,31 euro; la soglia sale con il coniuge e con ogni figlio a carico." },
  { c: "E03", t: "Pensione sociale o assegno sociale", d: "Chi la riceve, e i familiari a carico." },
  { c: "E04", t: "Pensione al minimo, oltre i 60 anni", d: "Chi la riceve, e i familiari a carico, con un reddito della famiglia sotto 8.263,31 euro (soglia più alta con coniuge e figli)." },
];

export const PRIORITA = [
  { c: "U", t: "Urgente", d: "Il prima possibile, entro 72 ore." },
  { c: "B", t: "Breve", d: "Entro 10 giorni." },
  { c: "D", t: "Differibile", d: "Entro 30 giorni per le visite, 60 giorni per gli esami strumentali." },
  { c: "P", t: "Programmata", d: "Entro 120 giorni." },
];

export const TRIAGE = [
  { n: 1, colore: "Rosso", t: "Emergenza", d: "Pericolo di vita: si entra subito." },
  { n: 2, colore: "Arancione", t: "Urgenza", d: "Funzioni vitali a rischio: si entra entro 15 minuti." },
  { n: 3, colore: "Azzurro", t: "Urgenza differibile", d: "Serve una valutazione approfondita: si entra entro un’ora." },
  { n: 4, colore: "Verde", t: "Urgenza minore", d: "Condizione stabile: entro due ore." },
  { n: 5, colore: "Bianco", t: "Non urgenza", d: "Un problema che di solito può vedere il medico di famiglia: entro quattro ore." },
];

export function Mappa() {
  return (
    <SezioneStrumento id="mappa" kicker="Sulla mappa" titolo="Che cosa c’è vicino a te" testo="Un tocco apre la mappa del telefono già con la ricerca fatta. La tua posizione la vede solo la mappa, non noi.">
      <ul className="vt-mappa">
        {MAPPA.map((m) => (
          <li key={m.id}>
            <a href={mappaHref(m.q)} target="_blank" rel="noopener noreferrer" data-testid={`mappa-${m.id}`}>
              <MapPin aria-hidden />
              <span>
                <b>{m.nome}</b>
                <small>{m.nota}</small>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </SezioneStrumento>
  );
}

export function Esenzioni() {
  return (
    <SezioneStrumento id="esenzioni" kicker="Il ticket" titolo="Hai diritto a non pagare il ticket?" testo="Le esenzioni nazionali per reddito, più quelle per malattia e invalidità. Le Regioni possono aggiungerne altre: la conferma te la dà la tua ASL o il medico.">
      <ul className="vt-codici">
        {ESENZIONI.map((e) => (
          <li key={e.c}>
            <b className="vt-cod">{e.c}</b>
            <span>
              <b>{e.t}.</b> {e.d}
            </span>
          </li>
        ))}
      </ul>
      <div className="vt-due">
        <div>
          <h3>Per una malattia cronica o rara</h3>
          <p>Con il certificato di uno specialista del servizio pubblico, l’ASL rilascia un codice di esenzione: copre gli esami e le visite legati a quella malattia.</p>
        </div>
        <div>
          <h3>Per invalidità</h3>
          <p>Dipende dalla percentuale riconosciuta: con le percentuali più alte l’esenzione è totale, con le altre riguarda le prestazioni legate all’invalidità.</p>
        </div>
      </div>
      <p className="ss-k">Tre domande per capire se ti riguarda</p>
      <ol className="vt-domande">
        <li>Hai meno di 6 anni o più di 65, e la famiglia ha un reddito sotto i 36.152 euro?</li>
        <li>Sei disoccupato, o ricevi la pensione sociale o quella al minimo?</li>
        <li>Hai una malattia cronica, rara, o un’invalidità riconosciuta?</li>
      </ol>
      <p className="ss-nota">Se rispondi sì a una domanda, chiedi al medico di famiglia di scrivere il codice sulla ricetta, o all’ASL di registrarlo. Per reddito, di solito si autocertifica.</p>
    </SezioneStrumento>
  );
}

export function Tempi() {
  return (
    <SezioneStrumento id="tempi" kicker="Tempi d’attesa" titolo="Entro quando ti devono dare l’appuntamento" testo="La lettera sulla ricetta, accanto all’esame, è la classe di priorità: la sceglie il medico e dice entro quanti giorni va fatta la prestazione (Piano nazionale di governo delle liste d’attesa).">
      <ul className="vt-codici">
        {PRIORITA.map((p) => (
          <li key={p.c}>
            <b className="vt-cod">{p.c}</b>
            <span>
              <b>{p.t}.</b> {p.d}
            </span>
          </li>
        ))}
      </ul>
      <div className="vt-due">
        <div>
          <h3>Se il CUP ti dà una data più lontana</h3>
          <p>
            Chiedi se ci sono altre sedi o altre date, anche fuori dal tuo comune. Se nessuna rispetta i tempi, molte Regioni hanno un «percorso di tutela»: l’ASL
            deve trovarti un posto entro i tempi, anche in una struttura privata convenzionata o in libera professione, pagando solo il ticket. Chiedi all’URP (ufficio relazioni con il pubblico) della tua ASL.
          </p>
        </div>
        <div>
          <h3>La ricetta ha una scadenza</h3>
          <p>Per prenotare con la priorità indicata, la ricetta va usata presto: le Regioni fissano termini diversi. Se è passato molto tempo, chiedi al medico.</p>
        </div>
      </div>
      <p className="ss-nota">
        <Link href="/guide/leggere-la-ricetta-classi-di-priorita">Come si legge la ricetta, riga per riga</Link>
      </p>
    </SezioneStrumento>
  );
}

export function Fascicolo() {
  return (
    <SezioneStrumento id="fascicolo" kicker="Fascicolo sanitario" titolo="Dal Fascicolo sanitario al tuo spazio" testo="Nel Fascicolo trovi i referti degli esami fatti nel servizio pubblico. Scaricali in PDF e mettili nel tuo spazio: li vedi in ordine e li confronti nel tempo.">
      <ol className="vt-passi">
        <li>
          <b>Entra nel Fascicolo della tua Regione</b> con SPID, CIE (carta d’identità elettronica) o tessera sanitaria con il PIN.
        </li>
        <li>
          <b>Apri «Referti» o «Documenti»</b> e scegli il referto: di solito c’è il pulsante per scaricare il PDF.
        </li>
        <li>
          <b>Caricalo nel tuo spazio</b> dal telefono: lo leggiamo e lo mettiamo in ordine accanto agli altri.
        </li>
        <li>
          <b>Per un familiare</b> che non usa il computer, il Fascicolo permette di avere una delega: si chiede online o all’ASL.
        </li>
      </ol>
      <p className="ss-nota">
        <Link href="/guide/fascicolo-sanitario-elettronico">La guida al Fascicolo sanitario</Link> · <Link href="/famiglia">I referti della famiglia</Link>
      </p>
    </SezioneStrumento>
  );
}

export function ProntoSoccorso() {
  return (
    <SezioneStrumento id="pronto-soccorso" kicker="Pronto soccorso" titolo="I codici del pronto soccorso" testo="All’arrivo un infermiere valuta quanto è urgente e assegna un codice, da 1 a 5: non è l’ordine di arrivo. I tempi sono gli obiettivi delle linee guida nazionali sul triage.">
      <ul className="vt-triage">
        {TRIAGE.map((t) => (
          <li key={t.n} data-n={t.n}>
            <b className="vt-cod">{t.n}</b>
            <span>
              <b>
                {t.colore} · {t.t}.
              </b>{" "}
              {t.d}
            </span>
          </li>
        ))}
      </ul>
      <p className="ss-nota">Con un codice bianco di solito si paga un ticket. Per i problemi non urgenti, di notte e nei festivi, c’è la guardia medica: 116117 dove è attivo.</p>
    </SezioneStrumento>
  );
}

export function ServiziVicini() {
  return (
    <SezioneStrumento id="farmacia-dei-servizi" kicker="In farmacia, e in viaggio" titolo="Quello che molti non sanno">
      <div className="vt-due">
        <div>
          <h3>La farmacia dei servizi</h3>
          <ul>
            <li>Prenotare esami e visite del CUP, e pagare il ticket.</li>
            <li>Ritirare i referti, attivare il Fascicolo.</li>
            <li>Misurare la pressione; in molte, elettrocardiogramma e Holter con il referto di un medico.</li>
            <li>Alcuni vaccini, come l’influenza, e alcuni test rapidi.</li>
          </ul>
          <p className="ss-nota">Non tutte offrono tutto: chiedi alla tua.</p>
        </div>
        <div>
          <h3>In vacanza</h3>
          <ul>
            <li>In estate molte località turistiche hanno la guardia medica turistica: la trovi sul sito dell’ASL del posto.</li>
            <li>In Europa vale la Tessera europea (TEAM): è il retro della tua tessera sanitaria.</li>
            <li>Porta con te l’elenco dei farmaci che prendi: c’è nella tua scheda personale.</li>
          </ul>
          <p className="ss-nota">
            <Link href="/la-mia-scheda">La tua scheda personale</Link>
          </p>
        </div>
      </div>
    </SezioneStrumento>
  );
}

export function Vaccini() {
  return (
    <SezioneStrumento id="vaccini" kicker="Vaccinazioni da adulti" titolo="I vaccini gratuiti dopo i 18 anni" testo="Dal Piano nazionale di prevenzione vaccinale: gratuiti per età o per condizione. Il calendario preciso e le date li danno il medico e il centro vaccinale della tua ASL.">
      <ul className="vt-codici">
        <li>
          <b className="vt-cod">10</b>
          <span>
            <b>Difterite, tetano, pertosse.</b> Un richiamo ogni 10 anni, per tutti.
          </span>
        </li>
        <li>
          <b className="vt-cod">60+</b>
          <span>
            <b>Influenza.</b> Ogni autunno, gratuita dai 60 anni e per chi ha alcune malattie.
          </span>
        </li>
        <li>
          <b className="vt-cod">65</b>
          <span>
            <b>Pneumococco ed Herpes zoster (fuoco di Sant’Antonio).</b> Offerti a 65 anni, e prima per chi ha alcune malattie.
          </span>
        </li>
      </ul>
      <p className="ss-nota">
        <Link href="/prevenzione/calendario">Il calendario della prevenzione per la tua età</Link> · <Link href="/prevenzione/screening">Gli screening gratuiti</Link>
      </p>
    </SezioneStrumento>
  );
}

export function FonteRegioni({ data }: { data: string }) {
  return (
    <p className="ss-nota vt-fonte">
      Indirizzi verificati il {data}; i siti delle Regioni cambiano spesso. Se un collegamento non funziona, cerca «CUP» o «Fascicolo» sul sito della tua Regione.{" "}
      <ExternalLink aria-hidden className="vt-ic" />
    </p>
  );
}
