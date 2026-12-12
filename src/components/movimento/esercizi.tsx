import type { ReactNode } from "react";
import type { EsercizioId } from "@/content/movimento";

/**
 * Gli esercizi disegnati (12/12/2026, punti 5, 6 e 18). Omini a tratto, senza volti, in due posizioni che si alternano
 * piano (CSS, 3,2 secondi): leggerissimi sul telefono, nessun video. Con «movimento ridotto» le due posizioni restano
 * ferme una accanto all'altra, con la freccia. Sono esercizi generali, dalle guide del servizio sanitario inglese.
 */

type Seg = [number, number, number, number];
interface Posa {
  testa: [number, number];
  seg: Seg[];
}

interface Esercizio {
  id: EsercizioId;
  nome: string;
  allena: string;
  /** Oggetti fermi: sedia, muro, pavimento. */
  scena: ReactNode;
  a: Posa;
  b: Posa;
  come: string[];
  quanto: string;
  facile: string;
  attenzione: string;
}

const SEDIA = (x: number) => (
  <g className="es-ogg">
    <path d={`M${x} 40v35M${x} 75h30M${x + 2} 75v29M${x + 28} 75v29`} />
  </g>
);
const PAV = <path className="es-pav" d="M6 105h148" />;

export const ESERCIZI: Esercizio[] = [
  {
    id: "sedia",
    nome: "Alzarsi dalla sedia",
    allena: "Cosce e glutei",
    scena: (
      <>
        {SEDIA(40)}
        {PAV}
      </>
    ),
    a: { testa: [58, 35], seg: [[58, 42, 56, 72], [56, 72, 84, 74], [84, 74, 86, 104], [58, 50, 70, 56], [70, 56, 60, 60]] },
    b: { testa: [82, 14], seg: [[82, 21, 82, 62], [82, 62, 80, 83], [80, 83, 84, 104], [82, 30, 94, 36], [94, 36, 84, 40]] },
    come: ["Siediti sul bordo di una sedia stabile, appoggiata al muro, piedi a terra.", "Incrocia le braccia sul petto, porta il busto un po' in avanti.", "Alzati lentamente, poi torna a sederti piano, senza lasciarti cadere."],
    quanto: "Da 5 a 10 volte, una o due serie.",
    facile: "Aiutati con le mani sui braccioli, o usa una sedia più alta.",
    attenzione: "Se ti gira la testa quando ti alzi, fermati in piedi qualche secondo prima di sederti.",
  },
  {
    id: "muro",
    nome: "Piegamenti al muro",
    allena: "Petto, spalle, braccia",
    scena: (
      <>
        <path className="es-ogg" d="M132 8v97" />
        {PAV}
      </>
    ),
    a: { testa: [108, 34], seg: [[104, 41, 72, 103], [72, 103, 66, 104], [104, 44, 131, 40], [104, 46, 131, 50]] },
    b: { testa: [118, 33], seg: [[113, 40, 72, 103], [72, 103, 66, 104], [113, 44, 116, 56], [116, 56, 131, 44]] },
    come: ["In piedi davanti al muro, a un passo di distanza, mani sul muro all'altezza delle spalle.", "Piega i gomiti e porta il petto verso il muro, tenendo il corpo dritto.", "Spingi per tornare indietro, espirando."],
    quanto: "Da 8 a 12 volte, una o due serie.",
    facile: "Avvicina i piedi al muro.",
    attenzione: "Con un dolore alla spalla, fai un movimento più piccolo.",
  },
  {
    id: "punte",
    nome: "Sulle punte",
    allena: "Polpacci e caviglie",
    scena: (
      <>
        <path className="es-ogg" d="M40 50h22M42 50v55M60 50v55" />
        {PAV}
      </>
    ),
    a: { testa: [86, 16], seg: [[86, 23, 86, 64], [86, 64, 86, 104], [86, 104, 96, 104], [86, 32, 66, 50], [86, 32, 100, 50]] },
    b: { testa: [86, 8], seg: [[86, 15, 86, 56], [86, 56, 86, 96], [86, 96, 96, 104], [86, 24, 64, 48], [86, 24, 100, 42]] },
    come: ["In piedi dietro lo schienale di una sedia, le mani appoggiate.", "Sali sulle punte dei piedi, piano, contando fino a due.", "Scendi piano, sempre contando fino a due."],
    quanto: "Da 10 a 15 volte.",
    facile: "Tieni entrambe le mani sulla sedia e sali di poco.",
    attenzione: "Con i crampi ai polpacci, fai meno ripetizioni e sciogli i muscoli dopo.",
  },
  {
    id: "ponte",
    nome: "Il ponte",
    allena: "Glutei e schiena",
    scena: PAV,
    a: { testa: [26, 96], seg: [[33, 99, 84, 101], [84, 101, 106, 82], [106, 82, 114, 104], [40, 100, 62, 103]] },
    b: { testa: [26, 96], seg: [[33, 99, 84, 80], [84, 80, 106, 82], [106, 82, 114, 104], [40, 100, 62, 103]] },
    come: ["Sdraiati sulla schiena su un tappeto, ginocchia piegate, piedi a terra.", "Stringi i glutei e solleva il bacino finché spalle, fianchi e ginocchia sono in linea.", "Resta un secondo, poi scendi piano."],
    quanto: "Da 8 a 12 volte.",
    facile: "Solleva il bacino di pochi centimetri.",
    attenzione: "Se la schiena fa male, solleva di meno; se il dolore resta, salta l'esercizio.",
  },
  {
    id: "rematore",
    nome: "Rematore con l'elastico",
    allena: "Schiena e spalle",
    scena: (
      <>
        <path className="es-ogg" d="M146 8v97M142 52h4" />
        {PAV}
      </>
    ),
    a: { testa: [72, 16], seg: [[72, 23, 72, 64], [72, 64, 70, 104], [72, 64, 80, 104], [72, 32, 110, 50], [110, 50, 142, 52]] },
    b: { testa: [72, 16], seg: [[72, 23, 72, 64], [72, 64, 70, 104], [72, 64, 80, 104], [72, 32, 62, 48], [62, 48, 84, 52], [84, 52, 142, 52]] },
    come: ["Fissa l'elastico a una maniglia chiusa, all'altezza della pancia.", "Tieni le estremità con le braccia tese, piedi alla larghezza delle spalle.", "Tira portando i gomiti indietro e stringendo le scapole, poi torna piano."],
    quanto: "Da 8 a 12 volte, una o due serie.",
    facile: "Usa un elastico più leggero o fai un passo verso la porta.",
    attenzione: "Controlla che l'elastico sia fissato bene e non sia rovinato.",
  },
  {
    id: "gamba-laterale",
    nome: "Gamba di lato",
    allena: "Fianchi ed equilibrio",
    scena: (
      <>
        <path className="es-ogg" d="M30 50h24M32 50v55M52 50v55" />
        {PAV}
      </>
    ),
    a: { testa: [80, 14], seg: [[80, 21, 80, 62], [80, 62, 76, 104], [80, 62, 84, 104], [80, 30, 54, 50], [80, 30, 96, 52]] },
    b: { testa: [79, 14], seg: [[79, 21, 80, 62], [80, 62, 76, 104], [80, 62, 108, 98], [79, 30, 54, 50], [79, 30, 96, 52]] },
    come: ["In piedi, di fianco a una sedia, una mano sullo schienale.", "Solleva la gamba lontana di lato, tenendo il busto dritto e la punta in avanti.", "Torna piano. Poi cambia lato."],
    quanto: "Da 8 a 10 volte per gamba.",
    facile: "Tieni due mani sulla sedia e solleva di poco.",
    attenzione: "Con una protesi d'anca, chiedi al fisioterapista quali movimenti sono permessi.",
  },
  {
    id: "un-piede",
    nome: "Su un piede",
    allena: "Equilibrio",
    scena: (
      <>
        <path className="es-ogg" d="M40 58h44M42 58v47M44 58v-6h38v6" />
        {PAV}
      </>
    ),
    a: { testa: [100, 14], seg: [[100, 21, 100, 62], [100, 62, 96, 104], [100, 62, 104, 104], [100, 30, 82, 56], [100, 30, 114, 52]] },
    b: { testa: [100, 14], seg: [[100, 21, 100, 62], [100, 62, 98, 104], [100, 62, 110, 80], [110, 80, 104, 96], [100, 30, 82, 56], [100, 30, 116, 48]] },
    come: ["In piedi vicino al lavello o a un mobile stabile, una mano appoggiata.", "Solleva un piede da terra, piegando il ginocchio.", "Resta in equilibrio per qualche secondo, poi cambia piede."],
    quanto: "Fino a 10 secondi per piede, tre volte.",
    facile: "Tieni due mani sull'appoggio, o solleva appena il tallone.",
    attenzione: "Le prime volte fallo con qualcuno in casa. Più difficile solo quando è sicuro: una mano sola, poi un dito.",
  },
  {
    id: "tallone-punta",
    nome: "Tallone-punta",
    allena: "Equilibrio nel cammino",
    scena: (
      <>
        <path className="es-ogg" d="M8 30h144" />
        <path className="es-pav" d="M6 105h148M20 105h120" strokeDasharray="4 5" />
      </>
    ),
    a: { testa: [72, 16], seg: [[72, 23, 72, 64], [72, 64, 62, 104], [72, 64, 80, 104], [72, 32, 62, 31], [72, 32, 84, 31]] },
    b: { testa: [84, 16], seg: [[84, 23, 84, 64], [84, 64, 80, 104], [84, 64, 94, 104], [84, 32, 74, 31], [84, 32, 96, 31]] },
    come: ["Vicino a un muro o lungo un corridoio, con una mano che sfiora il muro.", "Cammina mettendo il tallone di un piede davanti alla punta dell'altro, come su una linea.", "Fai dieci passi, guardando avanti e non i piedi."],
    quanto: "Dieci passi, due o tre volte.",
    facile: "Lascia un piccolo spazio tra tallone e punta.",
    attenzione: "Sempre con un appoggio vicino e il pavimento libero.",
  },
  {
    id: "marcia",
    nome: "Marcia sul posto",
    allena: "Fiato e gambe",
    scena: PAV,
    a: { testa: [80, 14], seg: [[80, 21, 80, 62], [80, 62, 92, 76], [92, 76, 88, 94], [80, 62, 78, 104], [80, 30, 94, 46], [80, 30, 68, 50]] },
    b: { testa: [80, 14], seg: [[80, 21, 80, 62], [80, 62, 82, 104], [80, 62, 68, 76], [68, 76, 66, 94], [80, 30, 66, 46], [80, 30, 92, 50]] },
    come: ["In piedi, vicino a un appoggio se serve.", "Alza un ginocchio alla volta, muovendo le braccia come quando cammini.", "Tieni un ritmo che ti scalda ma ti lascia parlare."],
    quanto: "Da 2 a 10 minuti, anche con la musica.",
    facile: "Alza di meno le ginocchia, o fallo da seduto.",
    attenzione: "Se ti manca il fiato in modo strano, rallenta e fermati.",
  },
];

export function getEsercizio(id: EsercizioId) {
  return ESERCIZI.find((e) => e.id === id)!;
}

function PosaG({ p, cls }: { p: Posa; cls: string }) {
  return (
    <g className={cls}>
      <circle cx={p.testa[0]} cy={p.testa[1]} r="7" className="es-testa" />
      <path d={p.seg.map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}`).join("")} />
    </g>
  );
}

/** Il disegno animato di un esercizio. */
export function DisegnoEsercizio({ e }: { e: Esercizio }) {
  return (
    <svg className="es-svg" viewBox="0 0 160 112" role="img" aria-label={`${e.nome}: le due posizioni dell'esercizio`}>
      {e.scena}
      <PosaG p={e.a} cls="es-a" />
      <PosaG p={e.b} cls="es-b" />
    </svg>
  );
}

/** Le schede degli esercizi, con il disegno e le istruzioni. */
export function SchedeEsercizi({ ids, titolo = "Gli esercizi, disegnati", id = "esercizi-disegnati" }: { ids: EsercizioId[]; titolo?: string; id?: string }) {
  const lista = ids.map(getEsercizio);
  return (
    <section className="ht-sec ml-sec" id={id} aria-labelledby={`${id}-t`}>
      <div className="ht-wrap">
        <div className="ht-sec-h">
          <p className="ht-kicker">Si muovono piano, per vedere il gesto</p>
          <h2 id={`${id}-t`}>{titolo}</h2>
          <p>Fai sempre la versione che riesci a fare bene. Se un esercizio fa male a un’articolazione, passa a quella più facile o saltalo.</p>
        </div>
        <ul className="es-lista">
          {lista.map((e) => (
            <li key={e.id} className="es-card" data-testid={`esercizio-${e.id}`}>
              <DisegnoEsercizio e={e} />
              <p className="ht-kicker">{e.allena}</p>
              <h3 className="es-t">{e.nome}</h3>
              <ol className="es-come">
                {e.come.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ol>
              <dl className="es-dl">
                <div>
                  <dt>Quanto</dt>
                  <dd>{e.quanto}</dd>
                </div>
                <div>
                  <dt>Più facile</dt>
                  <dd>{e.facile}</dd>
                </div>
                <div>
                  <dt>Attenzione</dt>
                  <dd>{e.attenzione}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
