import { ExternalLink, Star } from "lucide-react";
import { Jar } from "@/components/wow/jar";
import { categoriaMarket } from "@/content/market";
import { destinazione, inSelezione, type ProdottoScaffale } from "@/content/scaffale";

/**
 * Un prodotto del Market (3/12/2026). La scelta Cura Privata ha la cornice d'oro e il «perché»; le alternative sono
 * più sobrie. Il collegamento passa sempre da /vai: conta il clic (solo il totale del giorno) e apre la farmacia senza
 * dire da quale pagina arrivi. Niente prezzi scritti da noi: li mostra la farmacia.
 */
export function ProdottoCard({ p }: { p: ProdottoScaffale }) {
  const scelta = p.ruolo === "scelta";
  const cat = categoriaMarket(p.categoria);
  const [c, d] = cat?.colori ?? ["#F6B98E", "#A4471F"];
  const dest = destinazione(p);
  return (
    <li className={`mk-card${scelta ? " mk-card-scelta" : ""}`} data-prodotto={p.id} data-ruolo={p.ruolo}>
      <div className="mk-card-top">
        <Jar c={c} d={d} size={scelta ? 52 : 42} />
        <span className="flex flex-wrap justify-end gap-1.5">
          {scelta ? (
            <span className="mk-badge">
              <Star aria-hidden fill="currentColor" /> La scelta Cura Privata
            </span>
          ) : (
            <span className="mk-alt">Alternativa</span>
          )}
          {inSelezione(p) ? null : <span className="mk-ex">Esempio</span>}
        </span>
      </div>
      <p className="mk-brand">{p.marca}</p>
      <h4 className="mk-name">{p.nome}</h4>
      <p className="mk-fmt">{p.formato}</p>
      {scelta && p.perche ? (
        <p className="mk-perche">
          <b>Perché l&apos;abbiamo scelto</b>
          {p.perche}
        </p>
      ) : null}
      {dest ? (
        <>
          <a href={`/vai/${p.id}`} target="_blank" rel="sponsored nofollow noopener noreferrer" className={`mk-buy ${scelta ? "mk-buy-main" : "mk-buy-line"}`} data-affiliato={dest.affiliato ? "1" : "0"}>
            Vedi prezzo e compra <ExternalLink aria-hidden />
            <span className="sr-only"> su {dest.negozio} (si apre in un&apos;altra scheda)</span>
          </a>
          <p className="mk-shop">
            su {dest.negozio} ·{" "}
            <a href={`/area-personale/promemoria?riordino=${p.id}`} className="mk-riordina" rel="nofollow">
              Ricordami di riordinare
            </a>
          </p>
        </>
      ) : null}
    </li>
  );
}
