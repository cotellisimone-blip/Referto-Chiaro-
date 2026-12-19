import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ExternalLink, PenLine, Scale } from "lucide-react";
import { DATA_RILEVAZIONE_TESTO, costoTesto, formaProdotto, type FormaProdotto } from "@/content/market-dati";
import { MARKET_STAGIONE } from "@/content/market-guida";
import { PerStagione } from "@/components/strumenti-salute/per-stagione";
import { Jar } from "@/components/wow/jar";
import { getIntegratore } from "@/content/integratori";
import { TESTI_MARKET, categoriaMarket, primaFraseUE, type CategoriaMarket } from "@/content/market";
import { destinazione, inSelezione, prodottiScaffale, type ProdottoScaffale } from "@/content/scaffale";
import { farmacistaSelezione, firmaSelezione } from "@/content/affiliazione";
import "./scaffale.css";

/**
 * Lo Scaffale in fondo a una pagina (22/11/2026, analisi di chiarezza punti 27–28, sì di Simone): dopo la spiegazione,
 * mai in mezzo. Senza prodotti da mostrare non disegna niente.
 * 27/11/2026 (fase 1): finché non c'è un accordo nessuno paga lo spazio: l'etichetta è «Esempio».
 * 19/12/2026 (ridisegno «al massimo»): l'avviso si dice UNA volta, in un riquadro sopra le carte; chi sceglie resta
 * visibile, non chiuso in un «Perché e come scegliamo»; carte più corte (vetrina colorata per forma, una sola frase
 * autorizzata dall'UE citata per intero) e tre carte che riempiono la larghezza sul computer.
 */

/** Il nome della categoria con l'articolo, per «Prima leggi: la vitamina D» e «Per i probiotici l'UE…». */
const CON_ARTICOLO: Record<string, string> = {
  prebiotici: "i prebiotici e le fibre",
  probiotici: "i probiotici",
  simbiotici: "i simbiotici",
  postbiotici: "i postbiotici",
  "vitamina-d": "la vitamina D",
  "vitamina-b12": "la vitamina B12",
  "acido-folico": "l'acido folico",
  "vitamina-c": "la vitamina C",
  "complesso-b": "le vitamine del gruppo B",
  ferro: "il ferro",
  magnesio: "il magnesio",
  zinco: "lo zinco",
  "magnesio-potassio": "magnesio e potassio",
  "omega-3": "gli omega 3",
  "coenzima-q10": "il coenzima Q10",
  melatonina: "la melatonina",
  collagene: "il collagene",
  multivitaminici: "i multivitaminici",
  liposomiali: "le vitamine liposomiali",
  "film-orali": "i film orosolubili",
  gommose: "le caramelle gommose",
};

/** La stagione nel sottotitolo, dal primo mese della versione (le versioni sono quattro, non dodici). */
const STAGIONE_TESTO: Record<number, string> = { 12: "di questo inverno", 3: "di questa primavera", 6: "di questa estate", 9: "di questo autunno" };

/**
 * Che cosa dice l'UE, per la carta: la prima frase autorizzata citata per intero; se l'UE non ne ha autorizzate, lo si
 * dice; se c'è solo una nostra nota («valgono le frasi della sostanza…») niente, la nota sta nel Market.
 */
function righeUE(cat: CategoriaMarket | null): { frase: string } | { nessuna: string } | null {
  if (!cat) return null;
  const f = primaFraseUE(cat);
  // Accanto alla stagione («quest'inverno») la frase sul sistema immunitario si leggerebbe come «contro il
  // raffreddore»: sulla carta se ne sceglie un'altra autorizzata, se c'è. Tutte restano nel Market.
  if (f) return { frase: cat.frasiUE.find((x) => !/immunitari/i.test(x)) ?? f };
  // Il collagene ha una sola riga, la nostra «non ha autorizzato frasi»: vale come «nessuna frase».
  const nessuna = cat.frasiUE.length === 0 || /non ha autorizzato/.test(cat.frasiUE[0] ?? "");
  return nessuna ? { nessuna: `Per ${CON_ARTICOLO[cat.id] ?? cat.nome.toLowerCase()} l'UE non ha autorizzato frasi.` } : null;
}

/** La confezione disegnata, secondo la forma: flacone con contagocce, bustina o barattolo. Solo decorazione. */
function Confezione({ forma, c, d }: { forma: FormaProdotto; c: string; d: string }) {
  if (forma === "gocce" || forma === "liquido")
    return (
      <svg aria-hidden className="scf-pack" viewBox="0 0 54 64" width={46} height={54}>
        <rect x="22" y="2" width="10" height="9" rx="4" fill={d} />
        <rect x="18" y="10" width="18" height="9" rx="2.5" fill={d} opacity=".8" />
        <path d="M17 19h20a3 3 0 0 1 3 3v2c5 2 8 6 8 11v20a7 7 0 0 1-7 7H13a7 7 0 0 1-7-7V35c0-5 3-9 8-11v-2a3 3 0 0 1 3-3Z" fill="#FFFCF6" stroke={d} strokeWidth="2.2" />
        <rect x="10" y="36" width="34" height="16" rx="3" fill={c} />
        <rect x="15" y="41.5" width="16" height="2.6" rx="1.3" fill="#FFFCF6" />
        <rect x="15" y="46" width="10" height="2.6" rx="1.3" fill="#FFFCF6" opacity=".8" />
        <path d="M11 34v20" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".7" />
      </svg>
    );
  if (forma === "bustine" || forma === "polvere" || forma === "film")
    return (
      <svg aria-hidden className="scf-pack" viewBox="0 0 54 64" width={46} height={54}>
        <path d="M9 6h36l-2 4 2 4-2 4 2 4v32a6 6 0 0 1-6 6H15a6 6 0 0 1-6-6V22l2-4-2-4 2-4-2-4Z" fill="#FFFCF6" stroke={d} strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="9" y="26" width="36" height="20" rx="2" fill={c} />
        <circle cx="19" cy="36" r="3.2" fill="#FFFCF6" />
        <rect x="25" y="32.5" width="14" height="2.6" rx="1.3" fill="#FFFCF6" />
        <rect x="25" y="37.5" width="9" height="2.6" rx="1.3" fill="#FFFCF6" opacity=".8" />
        <path d="M13 9h28" stroke={d} strokeWidth="2" strokeDasharray="2 3" opacity=".6" />
      </svg>
    );
  return <Jar c={c} d={d} size={46} />;
}

export function ScaffaleStrip({
  scheda,
  titolo,
  limit,
  id = "scaffale",
  criteri = true,
  stagione = false,
  sta = null,
}: {
  scheda?: string;
  titolo?: string;
  limit?: number;
  id?: string;
  criteri?: boolean;
  /** 5/12/2026 (sezione 2, punto 8): in home le categorie di stagione invece dei soliti tre prodotti per l'intestino. */
  stagione?: boolean;
  /** La stagione già scelta (uso interno: con `stagione` si preparano le quattro versioni). */
  sta?: { titolo: string; mesi: number[]; categorie: string[] } | null;
}) {
  if (stagione && !sta)
    return <PerStagione voci={MARKET_STAGIONE.map((x) => ({ mesi: x.mesi, node: <ScaffaleStrip scheda={scheda} titolo={titolo} limit={limit} id={id} criteri={criteri} sta={x} /> }))} />;
  // 3/12/2026: nel Market ci sono tre prodotti per categoria; qui solo le scelte Cura Privata.
  const scelte = prodottiScaffale(scheda).filter((p) => p.ruolo === "scelta");
  const all = sta ? sta.categorie.flatMap((c) => scelte.filter((p) => p.categoria === c)) : scelte;
  const list = limit ? all.slice(0, limit) : all;
  if (!list.length) return null;
  // 2/12/2026: un prodotto è «vero» solo con la farmacia configurata e la sua pagina sul dominio della farmacia.
  const esempi = list.some((p) => !inSelezione(p));
  const affiliati = list.some((p) => inSelezione(p));
  const quando = sta ? STAGIONE_TESTO[sta.mesi[0] ?? 12] : null;
  const sottotitolo = quando
    ? `Le categorie ${quando}: prima leggi, poi confronta tre confezioni.`
    : "Per ogni categoria: prima leggi, poi confronta tre confezioni.";
  const comeScegliamo = `Una confezione e due alternative per categoria, confrontate per contenuto, costo ed etichetta. Mai collegate ai tuoi referti. Tra virgolette la frase dell'UE: ${TESTI_MARKET.ueCondizione.charAt(0).toLowerCase()}${TESTI_MARKET.ueCondizione.slice(1)}`;
  return (
    <aside className="scf" id={id} aria-labelledby={`${id}-t`} data-testid="scaffale">
      <div className="scf-head">
        <div className="scf-intro">
          <p className="scf-k">Il Market di Cura Privata</p>
          <h2 id={`${id}-t`} className="scf-t">
            {titolo ?? "Prima capire, poi scegliere."}
          </h2>
          <p className="scf-sub">{sottotitolo}</p>
        </div>

        {/* L'avviso, una volta sola per tutta la fila. Con l'affiliazione dice chi guadagna e che il prezzo non cambia. */}
        <div className="scf-avviso">
          {affiliati ? (
            <p className="scf-avviso-r" data-testid="avviso-affiliazione">
              <span className="scf-badge scf-badge-adv">Pubblicità · link di affiliazione</span>
              <span>
                Se compri da questi link, la farmacia ci dà una piccola commissione. Il prezzo per te non cambia.
                {esempi ? " Le confezioni segnate «Esempio» non hanno link di affiliazione." : ""}
              </span>
            </p>
          ) : (
            <p className="scf-avviso-r">
              <span className="scf-badge">Esempi</span>
              <span>
                Sono solo esempi. Nessuno ci paga: non abbiamo ancora accordi con aziende o farmacie.
              </span>
            </p>
          )}
          <p className="scf-avviso-r scf-cautela">Prima di cominciare un integratore chiedi al medico o al farmacista, soprattutto se prendi farmaci.</p>
        </div>
      </div>

      {list.length > 2 ? (
        <p className="scf-scorri" aria-hidden>
          Scorri di lato: {list.length} confezioni <ArrowRight />
        </p>
      ) : null}

      <ul className={`scf-list${list.length > 2 ? " scf-row" : ""}`}>
        {list.map((p: ProdottoScaffale) => {
          const i = p.scheda ? getIntegratore(p.scheda) : null;
          const cat = categoriaMarket(p.categoria);
          const [c, d] = cat?.colori ?? ["#F6B98E", "#A4471F"];
          const dest = destinazione(p);
          const costo = costoTesto(p.id);
          const ue = righeUE(cat);
          const argomento = CON_ARTICOLO[p.categoria] ?? i?.name ?? cat?.nome ?? "la scheda";
          const esempio = !inSelezione(p);
          return (
            <li key={p.id} className="scf-card" data-prodotto={p.id} data-ruolo={p.ruolo} style={{ "--scf-c": c, "--scf-d": d } as CSSProperties}>
              {/* La vetrina: il colore della categoria, la confezione disegnata secondo la forma e chi è il prodotto. */}
              <div className="scf-vetrina">
                <span className="scf-tags">
                  <span className="scf-tag">Scelta tra 3</span>
                  {esempio ? <span className="scf-tag-ex">Esempio</span> : null}
                </span>
                <div className="scf-id">
                  <Confezione forma={formaProdotto(p.formato)} c={c} d={d} />
                  <div className="scf-id-t">
                    <p className="scf-brand">{p.marca}</p>
                    <h3 className="scf-nome">{p.nome}</h3>
                    <p className="scf-fmt">{p.formato}</p>
                  </div>
                </div>
              </div>

              <div className="scf-body">
                {costo ? (
                  <p className="scf-costo">
                    <b>{costo}</b>
                    <small>Prezzo del {DATA_RILEVAZIONE_TESTO}</small>
                  </p>
                ) : null}
                {ue ? (
                  "frase" in ue ? (
                    <p className="scf-ue">
                      <span className="scf-ue-k">{TESTI_MARKET.ueTitolo}</span>
                      {/* La condizione segue la frase nella stessa riga: si leggono insieme, e la carta resta corta. */}
                      <span className="scf-ue-t">
                        <q className="scf-ue-q">{ue.frase}</q>
                      </span>
                    </p>
                  ) : (
                    <p className="scf-ue scf-ue-no">{ue.nessuna}</p>
                  )
                ) : null}
              </div>

              <div className="scf-act">
                <Link prefetch={false} href={i ? `/integratori/${i.slug}` : `/market#${p.categoria}`} className="scf-read">
                  Prima leggi: {argomento} <ArrowRight aria-hidden />
                </Link>
                {dest ? (
                  <>
                    {/* Passa da /vai: conta il clic (solo il totale del giorno) e apre la farmacia senza dire da quale pagina arrivi. */}
                    <a href={`/vai/${p.id}`} target="_blank" rel="sponsored nofollow noopener noreferrer" className="scf-shop" data-affiliato={dest.affiliato ? "1" : "0"}>
                      Vedi il prezzo su {dest.negozio} <ExternalLink aria-hidden />
                      <span className="sr-only"> (si apre in un&apos;altra scheda)</span>
                    </a>
                    {dest.affiliato ? <span className="scf-shop-aff">link di affiliazione</span> : null}
                  </>
                ) : null}
                <Link prefetch={false} href={`/market/${p.categoria}#${p.categoria}-confronta`} className="scf-cfr" data-testid="scaffale-confronta">
                  <Scale aria-hidden /> Confronta le 3 confezioni
                </Link>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="scf-fondo">
        {/* Chi sceglie, sempre in vista (non più chiuso in un «Perché e come scegliamo»). */}
        <div className="scf-chi">
          {/* Sul computer in vista; sul telefono si apre con un tocco, perché la home non si allunghi. */}
          <div className="scf-chi-largo">
            <p className="scf-chi-t">Come scegliamo</p>
            <p className="scf-chi-d">{comeScegliamo}</p>
          </div>
          <details className="scf-chi-stretto">
            <summary>Come scegliamo</summary>
            <p className="scf-chi-d">{comeScegliamo}</p>
          </details>
          <p className="scf-firma" data-testid="scaffale-firma">
            <PenLine aria-hidden /> <span>{firmaSelezione(farmacistaSelezione())}</span>
          </p>
        </div>
        {criteri ? (
          <Link prefetch={false} href="/market" className="scf-tutto">
            Tutto il Market <ArrowRight aria-hidden />
          </Link>
        ) : null}
      </div>
    </aside>
  );
}
