import { ChevronDown, Scale, Star } from "lucide-react";
import { TESTI_MARKET as T } from "@/content/market";
import type { ProdottoScaffale } from "@/content/scaffale";
import { costoAlGiorno, datiProdotto, diciture, euro } from "@/content/market-dati";

/**
 * «Confronta» (3/12/2026): i tre prodotti di una categoria uno sotto l'altro, con i soli dati che abbiamo già (marca,
 * nome, formato, ruolo). Nessun giudizio e nessun prezzo: quello lo mostra la farmacia. È una tabella vera (i ruoli
 * ARIA sono scritti a mano perché restino anche quando, nello stretto, le righe diventano schede).
 */
export function Confronto({ nome, prodotti, aperto = false, id }: { nome: string; prodotti: ProdottoScaffale[]; aperto?: boolean; id?: string }) {
  if (prodotti.length < 2) return null;
  return (
    <details className="mk-cfr" data-testid="market-confronto" open={aperto || undefined} id={id}>
      <summary>
        <Scale aria-hidden />
        <span>{T.confrontaTitolo}</span>
        <ChevronDown aria-hidden className="mk-cfr-v" />
      </summary>
      <div className="mk-cfr-in">
        <table role="table">
          <caption className="sr-only">
            {nome}: {T.confrontaTitolo.toLowerCase()}
          </caption>
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col">
                {T.colMarca}
              </th>
              <th role="columnheader" scope="col">
                {T.colProdotto}
              </th>
              <th role="columnheader" scope="col">
                {T.colFormato}
              </th>
              <th role="columnheader" scope="col">
                Costo al giorno
              </th>
              <th role="columnheader" scope="col">
                Che cosa contiene, per porzione
              </th>
              <th role="columnheader" scope="col">
                {T.colRuolo}
              </th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {prodotti.map((p) => {
              const scelta = p.ruolo === "scelta";
              return (
                <tr key={p.id} role="row" className={scelta ? "mk-cfr-scelta" : undefined}>
                  <th role="rowheader" scope="row" className="mk-cfr-marca">
                    {p.marca}
                  </th>
                  <td role="cell" className="mk-cfr-nome">
                    {p.nome}
                  </td>
                  <td role="cell" className="mk-cfr-fmt">
                    {p.formato}
                  </td>
                  <td role="cell" className="mk-cfr-costo">
                    {(() => {
                      const c = costoAlGiorno(p.id);
                      return c === null ? "—" : `circa ${euro(c)}`;
                    })()}
                  </td>
                  <td role="cell" className="mk-cfr-dentro">
                    {datiProdotto(p.id)?.perDose ?? "—"}
                    {diciture(p.id).length ? <small> · {diciture(p.id).join(", ").toLowerCase()}</small> : null}
                  </td>
                  <td role="cell" className="mk-cfr-ruolo">
                    {scelta ? (
                      <span className="mk-cfr-oro">
                        <Star aria-hidden fill="currentColor" /> {T.ruoloScelta}
                      </span>
                    ) : (
                      T.ruoloAlternativa
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mk-cfr-nota">{T.confrontaNota}</p>
      </div>
    </details>
  );
}
