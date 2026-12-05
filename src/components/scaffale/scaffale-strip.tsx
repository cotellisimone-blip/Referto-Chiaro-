import Link from "next/link";
import { ArrowRight, ExternalLink, Scale } from "lucide-react";
import { costoTesto } from "@/content/market-dati";
import { AVVISO_COMMISSIONE_ESEMPIO, MARKET_STAGIONE } from "@/content/market-guida";
import { PerStagione } from "@/components/strumenti-salute/per-stagione";
import { Jar } from "@/components/wow/jar";
import { getIntegratore } from "@/content/integratori";
import { categoriaMarket } from "@/content/market";
import { destinazione, inSelezione, prodottiScaffale } from "@/content/scaffale";
import { AVVISO_AFFILIAZIONE, farmacistaSelezione, firmaSelezione } from "@/content/affiliazione";
import "./scaffale.css";

/**
 * Lo Scaffale in fondo a una pagina (22/11/2026, analisi di chiarezza punti 27–28, sì di Simone): dopo la spiegazione,
 * mai in mezzo. Ogni prodotto porta «Pubblicità», la marca, la scheda da leggere prima e i negozi dove si compra.
 * Finché i prodotti sono esempi lo dice in chiaro. Senza prodotti da mostrare non disegna niente.
 * 27/11/2026 (fase 1): finché non c'è un accordo nessuno paga lo spazio, quindi non si scrive «Pubblicità» né «negozi
 * partner»: l'etichetta è «Esempio». E lo Scaffale non sta più sulle schede degli integratori, che si raggiungono dal
 * report: mai un prodotto a due tocchi da un valore del referto.
 */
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
  sta?: { titolo: string; categorie: string[] } | null;
}) {
  if (stagione && !sta)
    return <PerStagione voci={MARKET_STAGIONE.map((x) => ({ mesi: x.mesi, node: <ScaffaleStrip scheda={scheda} titolo={titolo} limit={limit} id={id} criteri={criteri} sta={x} /> }))} />;
  // 3/12/2026: nel Market ci sono tre prodotti per categoria; qui solo le scelte Cura Privata.
  const scelte = prodottiScaffale(scheda).filter((p) => p.ruolo === "scelta");
  const all = sta ? sta.categorie.flatMap((c) => scelte.filter((p) => p.categoria === c)) : scelte;
  const list = limit ? all.slice(0, limit) : all;
  if (!list.length) return null;
  // 2/12/2026: la selezione Cura Privata in una farmacia online partner. Un prodotto è «vero» solo con la farmacia
  // configurata e la sua pagina sul dominio della farmacia (src/content/affiliazione.ts); gli altri restano esempi.
  const esempi = list.some((p) => !inSelezione(p));
  const affiliati = list.some((p) => inSelezione(p));
  const etichetta = esempi ? "Esempi, nessun accordo" : "Link di affiliazione";
  return (
    <aside className="scf" id={id} aria-labelledby={`${id}-t`} data-testid="scaffale">
      <div className="scf-head">
        <p className="scf-k">
          <span>Il Market</span>
          <span className="scf-adv">{etichetta}</span>
        </p>
        <h2 id={`${id}-t`} className="scf-t">
          {titolo ?? (esempi ? "Dopo aver capito: la selezione Cura Privata, per ora di esempio" : "Dopo aver capito: la selezione Cura Privata")}
        </h2>
        {sta ? <p className="scf-sta">{sta.titolo}: le categorie di stagione</p> : null}
        {/* 5/12/2026 (sezione 2, punto 17): una riga sola; le avvertenze restano, dentro «Perché e come scegliamo». */}
        <p className="scf-d">Prima di cominciare un integratore chiedi al medico o al farmacista, soprattutto se prendi farmaci.</p>
        <details className="scf-perche">
          <summary>Perché e come scegliamo</summary>
          <p className="scf-d">
            Separati dalle spiegazioni: qui non arriva mai un valore dei tuoi referti. Per ogni categoria una scelta e due alternative, confrontate per
            contenuto, costo al giorno e diciture dell&apos;etichetta.
            {esempi ? " Questi sono esempi: non abbiamo ancora accordi con le aziende né con le farmacie." : ""}
          </p>
          <p className="scf-d" data-testid="scaffale-firma">{firmaSelezione(farmacistaSelezione())}</p>
        </details>
      </div>
      <ul className={`scf-list${list.length > 2 ? " scf-row" : ""}`}>
        {list.map((p) => {
          const i = p.scheda ? getIntegratore(p.scheda) : null;
          const cat = categoriaMarket(p.categoria);
          const [c, d] = cat?.colori ?? ["#F6B98E", "#A4471F"];
          const dest = destinazione(p);
          return (
            <li key={p.id} className="scf-card" data-prodotto={p.id}>
              <div className="scf-top">
                <Jar c={c} d={d} size={44} />
                <span className="scf-tags">
                  {inSelezione(p) ? <span className="scf-adv">Affiliazione</span> : <span className="scf-ex">Esempio</span>}
                </span>
              </div>
              <p className="scf-brand">{p.marca}</p>
              <h3 className="scf-name">{p.nome}</h3>
              <p className="scf-fmt">{p.formato}</p>
              {costoTesto(p.id) ? <p className="scf-costo">{costoTesto(p.id)}</p> : null}
              <Link prefetch={false} href={i ? `/integratori/${i.slug}` : `/market#${p.categoria}`} className="scf-read">
                Prima leggi: {i ? i.name : cat?.nome} <ArrowRight aria-hidden />
              </Link>
              {dest ? (
                <>
                  <p className="scf-shops-h">Prezzo e acquisto nella farmacia:</p>
                  <ul className="scf-shops">
                    <li>
                      {/* Passa da /vai: conta il clic (solo il totale del giorno) e apre la farmacia senza dire da quale pagina arrivi. */}
                      <a href={`/vai/${p.id}`} target="_blank" rel="sponsored nofollow noopener noreferrer" className="scf-shop" data-affiliato={dest.affiliato ? "1" : "0"}>
                        {dest.negozio} <ExternalLink aria-hidden />
                        <span className="sr-only"> (si apre in un&apos;altra scheda)</span>
                      </a>
                    </li>
                  </ul>
                  <p className="scf-comm">{dest.affiliato ? "Link di affiliazione: il prezzo per te non cambia." : AVVISO_COMMISSIONE_ESEMPIO}</p>
                </>
              ) : null}
              <Link prefetch={false} href={`/market/${p.categoria}#${p.categoria}-confronta`} className="scf-cfr" data-testid="scaffale-confronta">
                <Scale aria-hidden /> Confronta i 3
              </Link>
            </li>
          );
        })}
      </ul>
      {affiliati ? <p className="scf-foot" data-testid="avviso-affiliazione">{AVVISO_AFFILIAZIONE}</p> : null}
      {criteri ? (
      <p className="scf-foot">
        <Link prefetch={false} href="/market">
          Tutto il Market, categoria per categoria
        </Link>
      </p>
      ) : null}
    </aside>
  );
}
