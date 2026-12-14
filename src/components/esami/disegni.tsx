import "./disegni.css";

/**
 * Disegni della sezione «Esami di base»: stesso tratto di quelli di «Segui un genitore». I colori vengono dalle variabili
 * del tema (--ta, carta, inchiostro); fanno eccezione i tappi delle provette, che hanno il loro colore vero.
 * Il testo è testo vero della pagina, non dentro l'SVG: resta leggibile a ogni larghezza. Stili in disegni.css (ea-d-*).
 */

const TAPPO = { viola: "#7d5ba6", rosso: "#c0503f", giallo: "#d9a62e", grigio: "#8a8f94", urine: "#d7b13b" } as const;

/** Una provetta in piedi: tappo colorato, etichetta, sangue sul fondo. */
function Provetta({ tappo, secondo }: { tappo: string; secondo?: string }) {
  return (
    <svg className="ea-d-svg ea-d-prov" viewBox="0 0 64 132" aria-hidden="true" focusable="false">
      <path className="ea-d-carta" d="M20 22h24v86a12 12 0 0 1-24 0z" />
      <path className="ea-d-sangue" d="M20 70h24v38a12 12 0 0 1-24 0z" />
      <path d="M20 22v86a12 12 0 0 0 24 0V22" />
      <rect className="ea-d-carta ea-d-fine" x="20" y="38" width="24" height="24" />
      <path className="ea-d-ogg ea-d-fine" d="M25 46h14M25 53h9" />
      <path className="ea-d-vetro" d="M26 76v28" />
      <rect x="15" y="4" width="34" height="20" rx="5" style={{ fill: tappo }} />
      {secondo ? <path d="M32 4h12a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H32z" style={{ fill: secondo }} /> : null}
      <rect className="ea-d-nofill" x="15" y="4" width="34" height="20" rx="5" />
      <path className="ea-d-fine ea-d-tappo-r" d="M23 9v10M29 9v10" />
    </svg>
  );
}

/** Il contenitore delle urine: più largo, con il tappo a vite. */
function Contenitore() {
  return (
    <svg className="ea-d-svg ea-d-prov" viewBox="0 0 64 132" aria-hidden="true" focusable="false">
      <path className="ea-d-carta" d="M11 50h42l-4 68a8 8 0 0 1-8 8H23a8 8 0 0 1-8-8z" />
      <path className="ea-d-urina" d="M13.200 88h37.600l-1.800 30a8 8 0 0 1-8 8H23a8 8 0 0 1-8-8z" />
      <path d="M11 50l4 68a8 8 0 0 0 8 8h18a8 8 0 0 0 8-8l4-68" />
      <rect className="ea-d-carta ea-d-fine" x="20" y="60" width="24" height="20" rx="2" />
      <path className="ea-d-ogg ea-d-fine" d="M25 67h14M25 73h9" />
      <rect x="7" y="32" width="50" height="19" rx="5" style={{ fill: TAPPO.urine }} />
      <rect className="ea-d-nofill" x="7" y="32" width="50" height="19" rx="5" />
      <path className="ea-d-fine ea-d-tappo-r" d="M16 37v9M24 37v9M32 37v9M40 37v9M48 37v9" />
    </svg>
  );
}

/** Le provette che si vedono più spesso al prelievo, con il colore del tappo e gli esami che di solito contengono. */
export function Provette() {
  return (
    <figure className="ea-d-fig" data-testid="disegno-provette">
      <p className="ea-d-tit">Le provette, di solito</p>
      <ul className="ea-d-provette">
        <li>
          <Provetta tappo={TAPPO.viola} />
          <span className="ea-d-nome">Tappo viola</span>
          <span className="ea-d-cosa">Emocromo, glicata</span>
        </li>
        <li>
          <Provetta tappo={TAPPO.rosso} secondo={TAPPO.giallo} />
          <span className="ea-d-nome">Tappo rosso o giallo</span>
          <span className="ea-d-cosa">Colesterolo, creatinina, fegato, tiroide…</span>
        </li>
        <li>
          <Provetta tappo={TAPPO.grigio} />
          <span className="ea-d-nome">Tappo grigio</span>
          <span className="ea-d-cosa">Glicemia</span>
        </li>
        <li>
          <Contenitore />
          <span className="ea-d-nome">Contenitore</span>
          <span className="ea-d-cosa">Esame delle urine</span>
        </li>
      </ul>
      <figcaption className="ea-d-cap">Il colore del tappo può cambiare da un laboratorio all’altro.</figcaption>
    </figure>
  );
}

const TAPPE: { ico: string; t: string; d: string }[] = [
  { ico: "ea-prenota", t: "La ricetta", d: "Il medico la scrive: ha un codice, l’NRE." },
  { ico: "ea-prelievo", t: "Il prelievo", d: "Pochi minuti, con le provette etichettate a tuo nome." },
  { ico: "ea-lab", t: "Il laboratorio", d: "Le macchine misurano, un professionista convalida." },
  { ico: "ea-dopo", t: "Il referto", d: "Arriva nel Fascicolo sanitario, di solito in pochi giorni." },
  { ico: "ea-righe", t: "Lo capisci riga per riga", d: "Con le guide di questo sito e con il tuo medico." },
];

/** Il viaggio del campione, dalla ricetta al referto: cinque tappe numerate, in colonna sul telefono e in riga sugli schermi larghi. */
export function ViaggioCampione() {
  return (
    <figure className="ea-d-fig" data-testid="disegno-viaggio">
      <p className="ea-d-tit">Il viaggio del campione</p>
      <ol className="ea-d-viaggio">
        {TAPPE.map((s, i) => (
          <li key={s.ico}>
            <span className="ea-d-tappa" aria-hidden="true">
              <svg className="ea-d-tappa-ico" viewBox="0 0 32 32" focusable="false">
                <use href={`#hb-i-${s.ico}`} />
              </svg>
              <span className="ea-d-n">{i + 1}</span>
            </span>
            <span className="ea-d-tappa-tx">
              <span className="ea-d-nome">{s.t}</span>
              <span className="ea-d-cosa">{s.d}</span>
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="ea-d-cap">Dalla ricetta al referto: i tempi cambiano da un laboratorio all’altro e da un esame all’altro.</figcaption>
    </figure>
  );
}

/** Una disposizione sparsa ma fissa (nessun numero a caso): # è una persona con almeno un asterisco. Sono 64 in tutto. */
const MAPPA = ["#.###.####", "#####..#.#", ".#.#.##.##", "##.####.##", ".#.#..###.", ".######..#", "..##.#.###", "##...##..#", "###..#..##", ".##.#.###."].join("");

function Persona({ i }: { i: number }) {
  const x = 6 + (i % 10) * 32;
  const y = 6 + Math.floor(i / 10) * 38;
  const segnata = MAPPA[i] === "#";
  return (
    <g className={segnata ? "ea-d-p ea-d-p-si" : "ea-d-p"} transform={`translate(${x} ${y})`}>
      <circle cx="13" cy="7.500" r="5.500" />
      <path d="M3.500 31v-6.500a9.500 9.500 0 0 1 19 0V31z" />
      {segnata ? <path className="ea-d-ast" d="M24.500 1v7M21.500 2.800l6 3.400M27.500 2.800l-6 3.400" /> : null}
    </g>
  );
}

/** Cento persone sane che fanno venti esami: 64 escono con almeno un asterisco, solo per come sono costruiti gli intervalli. */
export function FalsiAllarmi() {
  return (
    <figure className="ea-d-fig ea-d-fig--stretta" data-testid="disegno-falsi-allarmi">
      <p className="ea-d-tit">100 persone sane, 20 esami a testa</p>
      <svg
        className="ea-d-svg ea-d-cento"
        viewBox="0 0 330 386"
        role="img"
        aria-label="Cento figure di persone in dieci file da dieci. Sessantaquattro sono colorate e hanno un asterisco: hanno almeno un valore fuori intervallo. Le altre trentasei hanno tutti i valori nell’intervallo."
      >
        {Array.from({ length: 100 }, (_, i) => (
          <Persona key={i} i={i} />
        ))}
      </svg>
      <ul className="ea-d-legenda">
        <li>
          <span className="ea-d-chiave ea-d-chiave-si" aria-hidden="true" />
          <span>
            <b>64</b> con almeno un asterisco
          </span>
        </li>
        <li>
          <span className="ea-d-chiave" aria-hidden="true" />
          <span>
            <b>36</b> con tutto nell’intervallo
          </span>
        </li>
      </ul>
      <figcaption className="ea-d-cap">Circa 64 su 100 hanno almeno un valore fuori intervallo, solo per caso. Calcolo semplificato.</figcaption>
    </figure>
  );
}
