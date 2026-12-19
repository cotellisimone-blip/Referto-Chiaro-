import { BadgeCheck, BadgePercent, ExternalLink, Info, Star } from "lucide-react";
import { Jar } from "@/components/wow/jar";
import { TESTI_MARKET, categoriaMarket, primaFraseUE } from "@/content/market";
import { destinazione, inSelezione, type ProdottoScaffale } from "@/content/scaffale";
import { DATA_RILEVAZIONE_TESTO, costoTesto, datiProdotto, diciture, formaProdotto, giorniConfezione } from "@/content/market-dati";
import { AVVISO_COMMISSIONE_ESEMPIO } from "@/content/market-guida";
import { SalvaProdotto } from "./lista";

/**
 * Un prodotto del Market (3/12/2026). La scelta Cura Privata ha la cornice d'oro e il «perché»; le alternative sono
 * più sobrie. Il collegamento passa sempre da /vai: conta il clic (solo il totale del giorno) e apre la farmacia senza
 * dire da quale pagina arrivi. 5/12/2026: costo al giorno e contenuto rilevati dalla pagina della farmacia, con la data
 * (src/content/market-dati.ts); il prezzo vero resta quello della farmacia. Nella scelta, una riga «Che cosa
 * dice l'UE» cita per intero la prima frase autorizzata della categoria (se ce n'è una vera).
 */
/** 19/12/2026 (accessibilità): nel Market il nome è un h4 (sotto la categoria, h3); nelle schede integratore un h3 (sotto un h2). */
export function ProdottoCard({ p, economico = false, livello = 4 }: { p: ProdottoScaffale; economico?: boolean; livello?: 3 | 4 }) {
  const Nome = livello === 3 ? "h3" : "h4";
  const scelta = p.ruolo === "scelta";
  const cat = categoriaMarket(p.categoria);
  const [c, d] = cat?.colori ?? ["#F6B98E", "#A4471F"];
  const dest = destinazione(p);
  // La frase autorizzata si cita per intero o non si cita: mai accorciata, mai riscritta.
  const fraseUE = scelta && cat ? primaFraseUE(cat) : null;
  // 5/12/2026 (sezione 2, punti 1, 2, 6, 16): costo al giorno, contenuto e avvertenze dall'etichetta, rilevati il 5/12.
  const dati = datiProdotto(p.id);
  const costo = costoTesto(p.id);
  const giorni = giorniConfezione(p.id);
  const dic = diciture(p.id);
  return (
    <li
      className={`mk-card${scelta ? " mk-card-scelta" : ""}`}
      data-prodotto={p.id}
      data-ruolo={p.ruolo}
      data-forma={formaProdotto(p.formato)}
      data-glutine={dati?.senzaGlutine ? "1" : "0"}
      data-lattosio={dati?.senzaLattosio ? "1" : "0"}
      data-vegano={dati?.vegano ? "1" : "0"}
    >
      <div className="mk-card-body">
        <div className="mk-card-top">
          {scelta ? (
            <span className="mk-badge">
              <Star aria-hidden fill="currentColor" /> La scelta Cura Privata
            </span>
          ) : (
            <span className="mk-alt">Alternativa</span>
          )}
          {economico ? (
            <span className="mk-eco" data-testid="market-economico">
              <BadgePercent aria-hidden /> Costa meno al giorno
            </span>
          ) : null}
          {inSelezione(p) ? null : <span className="mk-ex">Esempio</span>}
        </div>
        <div className="mk-card-id">
          <Jar c={c} d={d} size={scelta ? 56 : 44} />
          <div className="mk-card-txt">
            <p className="mk-brand">{p.marca}</p>
            <Nome className="mk-name">{p.nome}</Nome>
            <p className="mk-fmt">{p.formato}</p>
          </div>
        </div>
        {dati ? (
          <dl className="mk-dati" data-testid="market-dati">
            <div className="mk-dati-costo">
              <dt>Costo</dt>
              <dd>
                {costo ? <b>{costo}</b> : <span>Prezzo sulla pagina della farmacia</span>}
                {giorni ? <small>La confezione basta {giorni} giorni</small> : null}
              </dd>
            </div>
            <div>
              <dt>Che cosa contiene, per porzione</dt>
              <dd>{dati.perDose}</dd>
            </div>
            {dati.avvertenze ? (
              <div className="mk-dati-att">
                <dt>Sull&apos;etichetta</dt>
                <dd>{dati.avvertenze}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}
        {dic.length ? (
          <ul className="mk-dic" aria-label="Diciture dell'etichetta">
            {dic.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        ) : null}
        {scelta && p.perche ? (
          <p className="mk-perche">
            <b>Perché l&apos;abbiamo scelto</b>
            {p.perche}
          </p>
        ) : null}
        {fraseUE ? (
          <p className="mk-card-ue" data-testid="market-card-ue">
            <b>
              <BadgeCheck aria-hidden /> {TESTI_MARKET.ueTitolo}
            </b>
            <span className="mk-card-ue-q">«{fraseUE}»</span>
            <small>{TESTI_MARKET.ueCondizione}</small>
          </p>
        ) : null}
      </div>
      {dest ? (
        <div className="mk-card-act">
          <a href={`/vai/${p.id}`} target="_blank" rel="sponsored nofollow noopener noreferrer" className={`mk-buy ${scelta ? "mk-buy-main" : "mk-buy-line"}`} data-affiliato={dest.affiliato ? "1" : "0"}>
            Vedi prezzo e compra <ExternalLink aria-hidden />
            <span className="sr-only"> su {dest.negozio} (si apre in un&apos;altra scheda)</span>
          </a>
          <p className="mk-shop">
            <span>su {dest.negozio}</span>
            <a href={`/area-personale/promemoria?riordino=${p.id}`} className="mk-riordina" rel="nofollow">
              Ricordami di riordinare
            </a>
          </p>
          <SalvaProdotto id={p.id} nome={`${p.marca} ${p.nome}`} />
          <p className="mk-rilev">
            <Info aria-hidden /> Prezzo e dati letti sulla pagina della farmacia il {DATA_RILEVAZIONE_TESTO}: possono cambiare, fa fede l&apos;etichetta.
            {inSelezione(p) ? null : ` ${AVVISO_COMMISSIONE_ESEMPIO}`}
          </p>
        </div>
      ) : null}
    </li>
  );
}
