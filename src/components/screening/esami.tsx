import type { ReactNode } from "react";
import type { EsameDisegno } from "@/content/screening";

/**
 * «Com'è l'esame», disegnato (12/12/2026, screening punto 6): una scena semplice e una scheda con quanto dura, se fa
 * male, che cosa portare. Tratto come gli esercizi disegnati del movimento; niente corpi realistici, niente sangue.
 */

interface Scheda {
  titolo: string;
  dove: string;
  dura: string;
  sente: string;
  porta: string;
  disegno: ReactNode;
}

const PAV = <path className="scr-es-pav" d="M14 172h192" />;

/**
 * La persona: una sagoma morbida, senza volto. Il contorno è unico perché ogni parte è disegnata due volte, prima
 * larga con il colore del tratto e poi più stretta con il colore del foglio. `davanti` è un braccio che passa sopra
 * al busto.
 */
function Omino({ testa, busto, arti, davanti }: { testa: [number, number]; busto: string; arti: string; davanti?: string }) {
  return (
    <g className="scr-es-om">
      <path className="scr-es-o scr-es-arto" d={arti} />
      <path className="scr-es-o scr-es-busto" d={busto} />
      <path className="scr-es-i scr-es-arto" d={arti} />
      <path className="scr-es-i scr-es-busto" d={busto} />
      {davanti && (
        <>
          <path className="scr-es-o scr-es-arto" d={davanti} />
          <path className="scr-es-i scr-es-arto" d={davanti} />
        </>
      )}
      <circle className="scr-es-testa" cx={testa[0]} cy={testa[1]} r={12} />
    </g>
  );
}

/** Il riquadro tratteggiato a destra: l'oggetto dell'esame, mostrato a parte. */
const NOTA = <rect className="scr-es-ogg scr-es-nota" x="168" y="28" width="44" height="108" rx="14" />;

/** Il prelievo del sangue, uguale per PSA ed epatite C: seduti, il braccio appoggiato, un cerotto alla fine. */
const PRELIEVO = (
  <>
    {PAV}
    {/* La sedia e il piano d'appoggio. */}
    <path className="scr-es-ogg" d="M32 80v92M32 130h50M80 130v42" />
    <path className="scr-es-ogg" d="M146 119v53" />
    <rect className="scr-es-ogg scr-es-pieno" x="100" y="111" width="58" height="8" rx="3" />
    <Omino testa={[56, 62]} busto="M57 84v32" arti="M58 122h38l2 44M98 166h8" davanti="M59 88l24 17h38" />
    <g className="scr-es-batte">
      <circle className="scr-es-acc scr-es-punto" cx="89" cy="104" r="4.5" />
    </g>
    <path className="scr-es-acc scr-es-freccia" d="M100 88c13-21 32-29 53-25M145 56l9 7-7 9" />
  </>
);

const SCHEDE: Record<EsameDisegno, Scheda> = {
  mammografia: {
    titolo: "La mammografia",
    dove: "Ambulatorio di radiologia, con una tecnica",
    dura: "Pochi secondi per immagine, mezz'ora in tutto",
    sente: "Una pressione sul seno, a volte fastidiosa",
    porta: "Lettera, tessera, referti precedenti; niente deodorante",
    disegno: (
      <>
        {PAV}
        {/* La macchina: colonna, testa dei raggi, piano d'appoggio. */}
        <path className="scr-es-ogg" d="M160 172h46" />
        <rect className="scr-es-ogg scr-es-pieno" x="172" y="22" width="24" height="150" rx="9" />
        <path className="scr-es-ogg scr-es-pieno" d="M172 30h-28a10 10 0 0 0-10 10v6a8 8 0 0 0 8 8h30z" />
        <rect className="scr-es-ogg scr-es-pieno" x="120" y="104" width="52" height="11" rx="4" />
        <circle className="scr-es-acc scr-es-punto" cx="184" cy="42" r="3" />
        {/* La piastra che scende e preme per pochi secondi. */}
        <g className="scr-es-giu">
          <rect className="scr-es-acc" x="124" y="84" width="48" height="8" rx="4" />
          <path className="scr-es-acc scr-es-freccia" d="M152 61v14M146.5 70l5.5 5.5 5.5-5.5" />
        </g>
        {/* La persona, in piedi davanti alla macchina, una mano sull'appoggio. */}
        <Omino testa={[104, 46]} busto="M105 68c2 14 2 30 0 46" arti="M103 118l-3 48M108 118l4 48M100 166h7M112 166h7" davanti="M107 77l14-5 12-10" />
      </>
    ),
  },
  hpv: {
    titolo: "Il prelievo per HPV e Pap test",
    dove: "Consultorio o ambulatorio, con un'ostetrica o ginecologa",
    dura: "Pochi minuti, il prelievo pochi secondi",
    sente: "Fastidio per lo speculum, di rado dolore",
    porta: "Lettera e tessera; nei due giorni prima niente rapporti o creme",
    disegno: (
      <>
        {PAV}
        {/* Il lettino con il cuscino. */}
        <path className="scr-es-ogg" d="M30 127v45M144 127v45" />
        <rect className="scr-es-ogg scr-es-pieno" x="16" y="116" width="142" height="11" rx="5.5" />
        <rect className="scr-es-ogg scr-es-pieno" x="20" y="105" width="36" height="11" rx="5.5" />
        {/* La persona sdraiata, ginocchia piegate, coperta da un telo. */}
        <Omino testa={[40, 93]} busto="M60 106h38" arti="M100 108l22-28 22 30" />
        <path className="scr-es-acc scr-es-telo" d="M82 98c12-1 20-8 27-19 4-6 8-9 13-9s9 3 12 9l17 35q1 4-3 4H82z" />
        <path className="scr-es-acc scr-es-freccia scr-es-piega" d="M112 86c-4 10-10 17-19 23" />
        {/* A parte, ingranditi: lo spazzolino del prelievo e il flacone. */}
        {NOTA}
        <path className="scr-es-acc scr-es-freccia" d="M182 124V70" />
        <ellipse className="scr-es-acc" cx="182" cy="56" rx="5.5" ry="13" />
        <path className="scr-es-acc scr-es-freccia scr-es-fine" d="M177.5 50h9M177 56h10M177.5 62h9" />
        <rect className="scr-es-ogg scr-es-pieno" x="193" y="92" width="13" height="33" rx="5" />
        <path className="scr-es-ogg" d="M191 92h17M193 107h13" />
      </>
    ),
  },
  fit: {
    titolo: "Il kit del sangue occulto",
    dove: "A casa, poi in farmacia",
    dura: "Un minuto",
    sente: "Niente",
    porta: "La provetta chiusa, entro i giorni scritti nelle istruzioni",
    disegno: (
      <>
        <path className="scr-es-pav" d="M14 162h192" />
        {/* 1. A casa: la provetta del kit, con il bastoncino nel tappo. */}
        <path className="scr-es-ogg scr-es-pieno" d="M22 95l26-24 26 24v67H22z" />
        <path className="scr-es-ogg" d="M14 100l34-32 34 32" />
        <rect className="scr-es-acc" x="41" y="114" width="14" height="38" rx="7" />
        <rect className="scr-es-ogg scr-es-pieno" x="38" y="105" width="20" height="9" rx="3" />
        <path className="scr-es-acc scr-es-freccia scr-es-fine" d="M48 114v24" />
        <path className="scr-es-acc scr-es-freccia scr-es-lato" d="M88 130h12M95 124l6 6-6 6" />
        {/* 2. La bustina chiusa. */}
        <rect className="scr-es-ogg scr-es-pieno" x="109" y="100" width="42" height="62" rx="5" />
        <path className="scr-es-ogg" d="M109 112h42" />
        <rect className="scr-es-acc" x="124" y="124" width="12" height="28" rx="6" />
        <path className="scr-es-acc scr-es-freccia" d="M122 124h16" />
        <path className="scr-es-acc scr-es-freccia scr-es-lato" d="M157 130h10M163 124l6 6-6 6" />
        {/* 3. La farmacia, con la sua croce. */}
        <rect className="scr-es-ogg scr-es-pieno" x="176" y="96" width="34" height="66" rx="5" />
        <path className="scr-es-acc" d="M189.5 104h7v7h7v7h-7v7h-7v-7h-7v-7h7z" />
        <path className="scr-es-ogg" d="M187 162v-22h12v22" />
        {/* I tre passi, numerati. */}
        <g className="scr-es-passi">
          <circle cx="48" cy="40" r="11" />
          <circle cx="130" cy="40" r="11" />
          <circle cx="193" cy="40" r="11" />
          <text x="48" y="45">1</text>
          <text x="130" y="45">2</text>
          <text x="193" y="45">3</text>
        </g>
      </>
    ),
  },
  psa: {
    titolo: "Il prelievo del PSA",
    dove: "Punto prelievi, con il voucher in Lombardia",
    dura: "Pochi minuti",
    sente: "La puntura del prelievo",
    porta: "Tessera e voucher; nei due giorni prima niente bici lunghe",
    disegno: (
      <>
        {PRELIEVO}
        {/* A parte: la provetta con l'etichetta. */}
        {NOTA}
        <path className="scr-es-acc" d="M183 58h14v48a7 7 0 0 1-14 0z" />
        <rect className="scr-es-ogg scr-es-pieno" x="180" y="49" width="20" height="9" rx="3" />
        <path className="scr-es-acc scr-es-freccia" d="M183 82h14" />
      </>
    ),
  },
  tac: {
    titolo: "La TAC a bassa dose",
    dove: "Radiologia di un centro della rete",
    dura: "Pochi secondi di scansione, pochi minuti in tutto",
    sente: "Niente; si trattiene il respiro per qualche secondo",
    porta: "Tessera, il questionario del programma, eventuali TAC precedenti",
    disegno: (
      <>
        {PAV}
        {/* L'anello della TAC: grande e aperto, non un tunnel. */}
        <rect className="scr-es-ogg scr-es-pieno" x="118" y="22" width="88" height="150" rx="20" />
        <circle className="scr-es-acc" cx="162" cy="90" r="37" />
        <circle className="scr-es-acc scr-es-punto" cx="162" cy="38" r="3" />
        {/* Il lettino che scorre, con la persona sdraiata e il torace dentro l'anello. */}
        <rect className="scr-es-ogg scr-es-pieno" x="30" y="121" width="52" height="51" rx="5" />
        <g className="scr-es-lato">
          <rect className="scr-es-ogg scr-es-pieno" x="12" y="110" width="178" height="11" rx="5.5" />
          <Omino testa={[182, 97]} busto="M162 100h-40" arti="M118 104H50l-2-10" />
        </g>
      </>
    ),
  },
  hcv: {
    titolo: "L'esame per l'epatite C",
    dove: "Punto prelievi, ad accesso diretto in Lombardia",
    dura: "Pochi minuti",
    sente: "La puntura del prelievo",
    porta: "Tessera sanitaria; non serve la ricetta né il digiuno",
    disegno: (
      <>
        {PRELIEVO}
        {/* A parte: la provetta e l'esito, una spunta. */}
        {NOTA}
        <path className="scr-es-acc" d="M183 52h14v32a7 7 0 0 1-14 0z" />
        <rect className="scr-es-ogg scr-es-pieno" x="180" y="43" width="20" height="9" rx="3" />
        <path className="scr-es-acc scr-es-freccia" d="M183 70h14M180 112l6.5 6.5 12-14" />
      </>
    ),
  },
};

export function EsameDisegnato({ esame }: { esame: EsameDisegno }) {
  const s = SCHEDE[esame];
  return (
    <section className="ht-sec ml-sec scr-esame" id="com-e-l-esame" aria-labelledby="com-e-l-esame-t" data-testid={`esame-${esame}`}>
      <div className="ht-wrap">
        <div className="ml-col sn-col">
          <p className="ht-kicker">Disegnato</p>
          <h2 id="com-e-l-esame-t" className="ml-h2">
            {s.titolo}, in una scheda
          </h2>
        </div>
        <div className="scr-es-card">
          <svg className="scr-es-svg" viewBox="0 0 220 190" aria-hidden="true" focusable="false">
            {s.disegno}
          </svg>
          <dl className="scr-es-dl">
            <div>
              <dt>Dove</dt>
              <dd>{s.dove}</dd>
            </div>
            <div>
              <dt>Quanto dura</dt>
              <dd>{s.dura}</dd>
            </div>
            <div>
              <dt>Che cosa si sente</dt>
              <dd>{s.sente}</dd>
            </div>
            <div>
              <dt>Che cosa portare</dt>
              <dd>{s.porta}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
