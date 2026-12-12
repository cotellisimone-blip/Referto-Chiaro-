import "./disegni.css";

/**
 * Disegni della sezione «Segui un genitore»: scene semplici, figure morbide e senza volto, colori presi solo dalle
 * variabili del tema (--ta, --tb, --tc, carta, inchiostro). Gli stili sono in disegni.css (classi ge-d-*).
 */

/** Il cerchietto con il numero, lo stesso della lista accanto al disegno. */
function Numero({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g className="ge-d-num">
      <circle cx={x} cy={y} r={12} />
      <text x={x} y={y + 5.25}>{n}</text>
    </g>
  );
}

/** La casa in sezione, con le quattro stanze dove conviene guardare per prevenire le cadute. */
export function CasaSicura() {
  return (
    <figure className="ge-d-fig">
      <svg
        className="ge-d-svg"
        viewBox="0 0 360 280"
        role="img"
        aria-label="Una casa vista in sezione con quattro stanze numerate. 1, ingresso e scale: corrimano e luce accesa. 2, bagno: maniglione e tappetino antiscivolo nella doccia. 3, cucina: le cose di ogni giorno ad altezza di mano. 4, camera: una luce notturna vicino al letto e il passaggio libero."
      >
        {/* Il tetto, i muri, il terreno. */}
        <path className="ge-d-medio" d="M10 62 180 12l170 50z" />
        <rect className="ge-d-carta" x="24" y="62" width="312" height="198" />
        <path d="M24 160h312M180 62v198" />
        <path className="ge-d-terra" d="M6 262h348" />

        {/* 1. Ingresso e scale: la porta, i gradini, il corrimano e la luce accesa. */}
        <rect className="ge-d-ogg ge-d-tinta" x="38" y="204" width="28" height="56" rx="3" />
        <path className="ge-d-ogg" d="M60 233v2" />
        <path className="ge-d-ogg ge-d-tinta" d="M98 260v-13h18v-12h18v-12h18v-12h28v49z" />
        <path className="ge-d-acc ge-d-forte" d="M94 223l60-40h24" />
        <path className="ge-d-acc" d="M100 247v-27M152 211v-27" />
        <path className="ge-d-luce" d="M110 176l-12 22h44l-12-22z" />
        <path className="ge-d-acc ge-d-tinta" d="M120 161v6M111 176l4-9h10l4 9z" />
        <Numero n={1} x={44} y={180} />

        {/* 2. Bagno: la doccia con il maniglione e il tappetino, il lavabo. */}
        <path className="ge-d-ogg" d="M98 82v76M36 76h18a8 8 0 0 1 8 8v4M54 92h16" />
        <path className="ge-d-ogg ge-d-fine ge-d-tratt" d="M56 100v12M62 98v16M68 100v12" />
        <path className="ge-d-acc ge-d-forte" d="M40 128h32" />
        <path className="ge-d-acc" d="M40 122v12M72 122v12" />
        <rect className="ge-d-acc ge-d-tinta" x="36" y="149" width="54" height="8" rx="4" />
        <path className="ge-d-acc ge-d-fine ge-d-tratt" d="M44 153h40" />
        <path className="ge-d-ogg ge-d-tinta" d="M122 122h40v6a10 10 0 0 1-10 10h-20a10 10 0 0 1-10-10z" />
        <path className="ge-d-ogg" d="M142 138v20M142 122v-8h-6" />
        <Numero n={2} x={160} y={82} />

        {/* 3. Cucina: il pensile alto vuoto, le cose di ogni giorno sul ripiano basso e sul piano. */}
        <path className="ge-d-ogg ge-d-fine ge-d-tratt" d="M228 176h96" />
        <path className="ge-d-ogg" d="M228 204h96" />
        <path className="ge-d-acc ge-d-tinta" d="M236 204v-12h14v12zM250 195h3a3 3 0 0 1 0 6h-3M264 204v-16h12v16zM262 188h16M288 204v-9h22v9zM284 195h30" />
        <rect className="ge-d-ogg ge-d-tinta" x="196" y="226" width="130" height="34" rx="3" />
        <path className="ge-d-ogg" d="M240 226v34M284 226v34M214 240v6M258 240v6M302 240v6" />
        <path className="ge-d-acc ge-d-tinta" d="M204 226v-12h16v12z" />
        <path className="ge-d-acc" d="M201 214h22" />
        <Numero n={3} x={200} y={182} />

        {/* 4. Camera: il letto, la luce notturna e il passaggio libero. */}
        <path className="ge-d-ogg" d="M326 112v46M262 146v12" />
        <rect className="ge-d-ogg ge-d-carta" x="298" y="118" width="24" height="12" rx="6" />
        <path className="ge-d-ogg ge-d-tinta" d="M262 130h64v16h-64z" />
        <rect className="ge-d-ogg" x="272" y="74" width="34" height="28" rx="3" />
        <path className="ge-d-ogg ge-d-fine" d="M292 82a6.500 6.500 0 1 0 6 9 5.500 5.500 0 0 1-6-9z" />
        <circle className="ge-d-luce" cx="236" cy="130" r="17" />
        <rect className="ge-d-acc ge-d-tinta" x="231" y="124" width="10" height="13" rx="4" />
        <path className="ge-d-acc ge-d-tratt" d="M192 150h50" />
        <path className="ge-d-acc" d="M247 145l6 5-6 5" />
        <Numero n={4} x={200} y={82} />
      </svg>
    </figure>
  );
}

/** La busta per il pronto soccorso, appesa vicino alla porta di casa, con i quattro fogli che contiene. */
export function BustaPS() {
  return (
    <figure className="ge-d-fig">
      <svg
        className="ge-d-svg"
        viewBox="0 0 340 220"
        role="img"
        aria-label="Una busta appesa a un gancio accanto alla porta d'ingresso, con l'etichetta «Per il pronto soccorso». Dentro ci sono quattro fogli: medicine, allergie, contatti, ultimi referti."
      >
        {/* La porta d'ingresso. */}
        <path className="ge-d-terra" d="M6 206h328" />
        <rect className="ge-d-ogg ge-d-carta" x="20" y="30" width="72" height="176" rx="4" />
        <rect className="ge-d-ogg ge-d-fine" x="31" y="42" width="50" height="62" rx="3" />
        <rect className="ge-d-ogg ge-d-fine" x="31" y="134" width="50" height="60" rx="3" />
        <circle className="ge-d-ogg ge-d-tinta" cx="80" cy="119" r="4" />

        {/* Il dorso della busta aperta, appeso al gancio con un cordino. */}
        <path className="ge-d-acc ge-d-medio" d="M110 124V54a6 6 0 0 1 6-6h210a6 6 0 0 1 6 6v70z" />
        <path className="ge-d-ogg ge-d-fine" d="M203 48l18-26 18 26" />
        <circle className="ge-d-pieno" cx="221" cy="20" r="5" />

        {/* I quattro fogli che escono dalla busta. */}
        <rect className="ge-d-carta ge-d-fine" x="124" y="60" width="92" height="66" rx="4" />
        <rect className="ge-d-carta ge-d-fine" x="226" y="60" width="92" height="66" rx="4" />
        <text className="ge-d-testo" x="170" y="79">Medicine</text>
        <text className="ge-d-testo" x="272" y="79">Allergie</text>
        <rect className="ge-d-carta ge-d-fine" x="116" y="88" width="102" height="48" rx="4" />
        <rect className="ge-d-carta ge-d-fine" x="222" y="88" width="104" height="48" rx="4" />
        <text className="ge-d-testo" x="167" y="108">Contatti</text>
        <text className="ge-d-testo" x="274" y="108">Ultimi referti</text>

        {/* La busta, con la croce e l'etichetta. */}
        <path className="ge-d-acc ge-d-tinta" d="M110 122a6 6 0 0 1 6-6h210a6 6 0 0 1 6 6v68a6 6 0 0 1-6 6H116a6 6 0 0 1-6-6z" />
        <path className="ge-d-acc ge-d-carta ge-d-fine" d="M216.500 128h9v6.500h6.500v9h-6.500v6.500h-9v-6.500H210v-9h6.500z" />
        <text className="ge-d-testo ge-d-testo--acc" x="221" y="177">Per il pronto soccorso</text>
      </svg>
    </figure>
  );
}

/** Le due case, quella del genitore e quella di chi lo segue da lontano, unite da un filo. */
export function DueCase() {
  return (
    <figure className="ge-d-fig ge-d-fig--larga">
      <svg
        className="ge-d-svg"
        viewBox="0 0 360 160"
        role="img"
        aria-label="Due case lontane unite da un arco tratteggiato: in una, una persona anziana alla finestra; accanto all'altra, una persona adulta con il telefono. Lungo l'arco un cuore, un foglio e una campanella."
      >
        {/* L'arco che le unisce. */}
        <path className="ge-d-acc ge-d-tratt" d="M74 44C130 6 250 6 300 70" />

        {/* La casa del genitore, con la persona alla finestra. */}
        <path className="ge-d-terra" d="M10 142h110" />
        <path className="ge-d-carta" d="M26 142V84h76v58z" />
        <path className="ge-d-medio" d="M18 86 64 50l46 36z" />
        <rect className="ge-d-tinta" x="46" y="96" width="36" height="30" rx="3" />
        <path className="ge-d-carta ge-d-fine" d="M53 126c0-7 4.500-10.500 11-10.500s11 3.500 11 10.500z" />
        <circle className="ge-d-carta ge-d-fine" cx="64" cy="108" r="6.500" />

        {/* La casa lontana, più piccola, e la persona con il telefono. */}
        <path className="ge-d-terra" d="M232 142h118" />
        <path className="ge-d-carta" d="M288 142v-40h48v40z" />
        <path className="ge-d-medio" d="M282 104l30-24 30 24z" />
        <rect className="ge-d-ogg ge-d-tinta" x="305" y="118" width="14" height="24" rx="2" />
        <path className="ge-d-tinta" d="M243 142v-18a9 9 0 0 1 18 0v18z" />
        <circle className="ge-d-carta" cx="252" cy="101" r="7" />
        <path d="M260 124c5-3 7-8 5-15" />
        <rect className="ge-d-pieno" x="261.500" y="95" width="5" height="12" rx="2" />

        {/* I tre piccoli segni lungo l'arco: affetto, carte, promemoria. */}
        <g className="ge-d-acc ge-d-fine">
          <circle className="ge-d-carta" cx="126" cy="22" r="12" />
          <path className="ge-d-tinta" d="M126 28.500c-4.500-2.900-6.500-5.300-6.500-7.800a3.400 3.400 0 0 1 6.500-1.300 3.400 3.400 0 0 1 6.500 1.300c0 2.500-2 4.900-6.500 7.800z" />
          <circle className="ge-d-carta" cx="189" cy="17" r="12" />
          <path className="ge-d-tinta" d="M184 10h7l3 3v11h-10z" />
          <path d="M186.500 16h5M186.500 20h5" />
          <circle className="ge-d-carta" cx="251" cy="32" r="12" />
          <path className="ge-d-tinta" d="M246 35v-4a5 5 0 0 1 10 0v4l1.500 2h-13z" />
          <path d="M249.500 39.500h3" />
        </g>
      </svg>
    </figure>
  );
}
