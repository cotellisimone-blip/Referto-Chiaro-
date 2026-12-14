import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  CircleHelp,
  Hourglass,
  Landmark,
} from "lucide-react";
import { piuEconomico } from "@/content/market-dati";
import {
  COME_CAPIRE,
  FAQ_CATEGORIA,
  FAQ_GENERALI,
  NOTIFICA_MINISTERO,
} from "@/content/market-guida";
import { Jar } from "@/components/wow/jar";
import { soloNotaUE, type CategoriaMarket } from "@/content/market";
import { prodottiDellaCategoria } from "@/content/scaffale";
import { getIntegratore } from "@/content/integratori";
import { Confronto } from "./confronto";
import { ProdottoCard } from "./prodotto";

/**
 * Una categoria del Market (3/12/2026): a sinistra che cos'è, le frasi autorizzate dall'Unione europea, le forme e
 * l'avvertenza che conta; a destra la scelta Cura Privata e le due alternative, e sotto il confronto dei tre.
 */
/**
 * 6/12/2026 (alleggerire): nella pagina generale del Market la categoria è «compatta»: che cosa promette, le frasi
 * dell'Unione europea, l'avvertenza e i tre prodotti. Che cos'è, come si trova, come capire se ha senso e le domande
 * frequenti restano nella pagina della categoria, a un tocco. Prima il Market era lungo 68 schermate di telefono.
 */
export function CategoriaBlocco({
  c,
  pagina = false,
  compatto = false,
}: {
  c: CategoriaMarket;
  pagina?: boolean;
  compatto?: boolean;
}) {
  const prodotti = prodottiDellaCategoria(c.id);
  const eco = piuEconomico(prodotti);
  const capire = COME_CAPIRE[c.id];
  const faq = FAQ_CATEGORIA[c.id] ?? FAQ_GENERALI;
  const scheda = c.scheda ? getIntegratore(c.scheda) : null;
  const nessuna = c.frasiUE.length === 0;
  const soloNota = soloNotaUE(c);
  return (
    <article
      id={c.id}
      className="mk-cat"
      aria-labelledby={`${c.id}-t`}
      data-testid="market-categoria"
      data-cat={c.id}
    >
      <div className="mk-info">
        <div className="mk-info-top">
          <Jar c={c.colori[0]} d={c.colori[1]} size={50} />
          <div className="min-w-0">
            {c.fase ? <p className="mk-fase">{c.fase}</p> : null}
            <h3 id={`${c.id}-t`} className="mk-h3">
              {c.nome}
            </h3>
          </div>
        </div>
        <p className="mk-invito">{c.invito}</p>
        {compatto ? null : <p className="mk-p">{c.cosE}</p>}
        <div className="mk-ue" data-testid="market-ue">
          <p className="mk-ue-h">
            <BadgeCheck aria-hidden /> Frasi autorizzate dall&apos;Unione
            europea
          </p>
          {nessuna ? (
            <p className="mk-ue-none">
              Nessuna, per ora: per questa sostanza l&apos;Unione europea non ha
              autorizzato frasi sulla salute. Diffida di chi le promette.
            </p>
          ) : soloNota ? (
            <p className="mk-ue-none">{c.frasiUE[0]}</p>
          ) : (
            <>
              <ul>
                {c.frasiUE.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="mk-ue-note">
                Valgono se il prodotto ne contiene abbastanza: lo dice
                l&apos;etichetta.
              </p>
            </>
          )}
        </div>
        <div className="mk-meta">
          {compatto ? null : (
            <p>
              <b>Come si trova:</b> {c.forme}
            </p>
          )}
          <p className="mk-att">
            <AlertTriangle aria-hidden />
            <span>
              <b>Attenzione:</b> {c.attenzione}
            </span>
          </p>
        </div>
        {compatto ? (
          <Link
            prefetch={false}
            href={`/market/${c.id}`}
            className="mk-read"
            data-testid="market-tutto-su"
          >
            Tutto su {c.nome}: come sceglierlo, domande frequenti{" "}
            <ArrowRight aria-hidden />
          </Link>
        ) : null}
        {!compatto && capire ? (
          <p className="mk-capire" data-testid="market-capire">
            <Hourglass aria-hidden />
            <span>
              <b>Come capire se ha senso:</b> {capire}
            </span>
          </p>
        ) : null}
        {compatto ? null : (
          <details className="mk-faq" data-testid="market-faq">
            <summary>
              <CircleHelp aria-hidden /> Domande frequenti
            </summary>
            <dl>
              {faq.map((x) => (
                <div key={x.d}>
                  <dt>{x.d}</dt>
                  <dd>{x.r}</dd>
                </div>
              ))}
            </dl>
            <p className="mk-notifica">
              <Landmark aria-hidden /> {NOTIFICA_MINISTERO.testo}{" "}
              <a
                href={NOTIFICA_MINISTERO.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {NOTIFICA_MINISTERO.link}
              </a>
            </p>
          </details>
        )}
        {compatto ? null : scheda ? (
          <Link
            prefetch={false}
            href={`/integratori/${scheda.slug}`}
            className="mk-read"
          >
            Leggi tutta la scheda: {scheda.name} <ArrowRight aria-hidden />
          </Link>
        ) : (
          <Link
            prefetch={false}
            href={`/integratori/${c.id}`}
            className="mk-read"
          >
            Leggi la scheda breve: {c.nome} <ArrowRight aria-hidden />
          </Link>
        )}
        {pagina || compatto ? null : (
          <Link
            prefetch={false}
            href={`/market/${c.id}`}
            className="mk-read mk-read-2"
          >
            Come scegliere: {c.nome.toLowerCase()} <ArrowRight aria-hidden />
          </Link>
        )}
      </div>
      <div className="mk-trio-box">
        <ul
          className="mk-trio"
          aria-label={`${c.nome}: la scelta Cura Privata e due alternative`}
        >
          {prodotti.map((p) => (
            <ProdottoCard key={p.id} p={p} economico={p.id === eco} />
          ))}
        </ul>
        {prodotti.length > 1 ? (
          <p className="mk-scorri">Scorri per vedere le alternative.</p>
        ) : null}
        <Confronto
          nome={c.nome}
          prodotti={prodotti}
          id={`${c.id}-confronta`}
          aperto={pagina}
        />
      </div>
    </article>
  );
}
