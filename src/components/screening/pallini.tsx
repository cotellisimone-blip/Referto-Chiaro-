import type { Numeri } from "@/content/screening";

/**
 * Figura a pallini (12/12/2026, screening punto 7): ogni segno è una persona. Su 100 una griglia 10 × 10 di omini, su
 * 1.000 una 40 × 25 di pallini. I gruppi «diversi dalla base» si colorano per primi, in alto a sinistra, così l'occhio li trova; la
 * legenda li ripete in testo con il numero, e il lettore di schermo legge la stessa frase dell'etichetta.
 */

const ORDINE: Record<Tono, number> = { trovato: 0, attenzione: 1, richiamo: 2, base: 3 };

type Tono = Numeri["gruppi"][number]["tono"];

type Forma = "omino" | "punto";

/**
 * Un segno, cioè una persona: un omino nella figura su 100, un pallino in quella su 1.000. Oltre al colore cambia il
 * disegno, così i gruppi si distinguono anche senza i colori: «trovato» è pieno con una cornice intorno, «attenzione»
 * è solo il contorno, «richiamo» è pieno, la base è piena e chiara. Se due gruppi hanno lo stesso tono, il secondo è
 * chiaro con il bordo.
 */
function Segno({ cx, cy, forma, tono, g, bis, k }: { cx: number; cy: number; forma: Forma; tono: Tono; g?: number; bis?: boolean; k?: number }) {
  const omino = forma === "omino";
  const stile = tono === "attenzione" ? "vuoto" : bis ? "bis" : "pieno";
  // Il contorno si disegna dentro la sagoma: i segni solo contornati sono un po' più piccoli, per pesare uguale.
  const s = stile === "pieno" ? (tono === "base" && !omino ? 0.86 : 1) : 0.84;
  const sw = omino ? 2.4 : stile === "vuoto" ? 2 : 1.3;
  // I gruppi colorati entrano uno dopo l'altro (solo se il movimento non è ridotto: lo decide il CSS).
  const ritardo = tono !== "base" && k !== undefined ? { animationDelay: `${Math.min(k, 24) * 45}ms` } : undefined;
  return (
    <g className={`scr-p scr-p-${tono} scr-p-${stile}`} transform={`translate(${cx} ${cy})`} data-g={g} style={ritardo}>
      <g transform={`scale(${s})`} style={stile === "pieno" ? undefined : { strokeWidth: sw / s }}>
        {omino ? (
          <>
            <circle cx={0} cy={-8.2} r={4.3} />
            <path d="M-7 12.5v-6.3a7 7 0 0 1 14 0v6.3z" />
          </>
        ) : (
          <circle cx={0} cy={0} r={tono === "trovato" ? 2.4 : 4} />
        )}
      </g>
      {tono === "trovato" && (omino ? <rect className="scr-p-anello" x={-10.6} y={-14.2} width={21.2} height={28.4} rx={6.5} style={{ strokeWidth: 1.7 }} /> : <circle className="scr-p-anello" cx={0} cy={0} r={3.9} style={{ strokeWidth: 0.9 }} />)}
    </g>
  );
}

export function FiguraPallini({ n }: { n: Numeri }) {
  const cento = n.su === 100;
  const forma: Forma = cento ? "omino" : "punto";
  const col = cento ? 10 : 40;
  const passoX = cento ? 24 : 10;
  const passoY = cento ? 31 : 10;
  // Uno spazio ogni cinque (o dieci) segni: aiuta a contare a colpo d'occhio.
  const ogni = cento ? 5 : 10;
  const ogniRiga = 5;
  const vuoto = cento ? 9 : 5;
  const righe = n.su / col;
  const x = (c: number) => c * passoX + Math.floor(c / ogni) * vuoto + passoX / 2;
  const y = (rg: number) => rg * passoY + Math.floor(rg / ogniRiga) * vuoto + passoY / 2;
  const larg = col * passoX + (col / ogni - 1) * vuoto;
  const alt = righe * passoY + (righe / ogniRiga - 1) * vuoto;
  const bis = n.gruppi.map((g, i) => n.gruppi.findIndex((h) => h.tono === g.tono) !== i);
  const gruppi = n.gruppi.map((g, i) => ({ ...g, i })).sort((a, b) => ORDINE[a.tono] - ORDINE[b.tono] || a.i - b.i);
  const pallini: { k: number; tono: Tono; g: number }[] = [];
  for (const g of gruppi) for (let j = 0; j < g.n && pallini.length < n.su; j++) pallini.push({ k: pallini.length, tono: g.tono, g: g.i });
  const fmt = (v: number) => v.toLocaleString("it-IT");
  const descr = `${n.titolo}: ${n.gruppi.map((g) => `${fmt(g.n)} su ${fmt(n.su)}, ${g.etichetta.toLowerCase()}`).join("; ")}.`;
  return (
    <figure className="scr-fig" data-testid={`pallini-${n.id}`} data-su={n.su}>
      <figcaption className="scr-fig-t">{n.titolo}</figcaption>
      <div className="scr-fig-g">
        <div className="scr-pal-box">
          <svg className={`scr-pal ${cento ? "scr-pal-100" : "scr-pal-1000"}`} viewBox={`0 0 ${larg} ${alt}`} role="img" aria-label={descr}>
            {pallini.map((p) => (
              <Segno key={p.k} cx={x(p.k % col)} cy={y(Math.floor(p.k / col))} forma={forma} tono={p.tono} g={p.g} bis={bis[p.g]} k={p.k} />
            ))}
          </svg>
          <p className="scr-pal-chiave" aria-hidden="true">
            {cento ? "Ogni figura è una persona" : "Ogni pallino è una persona"}
          </p>
        </div>
        <ul className="scr-leg">
          {n.gruppi.map((g, i) => (
            <li key={g.etichetta} data-tono={g.tono}>
              <svg className="scr-leg-dot" viewBox={cento ? "-13 -16 26 32" : "-6 -6 12 12"} aria-hidden="true" focusable="false">
                <Segno cx={0} cy={0} forma={forma} tono={g.tono} bis={bis[i]} />
              </svg>
              <span className="scr-leg-n">{fmt(g.n)}</span>
              <span className="scr-leg-t">{g.etichetta}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="scr-fig-nota">{n.nota}</p>
      <p className="scr-fig-fonte">
        Fonte:{" "}
        <a href={n.fonte.url} target="_blank" rel="noopener noreferrer">
          {n.fonte.ente}
        </a>
      </p>
    </figure>
  );
}

export function FigurePallini({ numeri, id = "i-numeri-figure" }: { numeri: Numeri[]; id?: string }) {
  return (
    <div className="scr-figs" id={id}>
      {numeri.map((n) => (
        <FiguraPallini key={n.id} n={n} />
      ))}
    </div>
  );
}
