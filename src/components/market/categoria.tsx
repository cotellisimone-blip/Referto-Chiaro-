import Link from "next/link";
import { AlertTriangle, ArrowRight, BadgeCheck } from "lucide-react";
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
export function CategoriaBlocco({ c }: { c: CategoriaMarket }) {
  const prodotti = prodottiDellaCategoria(c.id);
  const scheda = c.scheda ? getIntegratore(c.scheda) : null;
  const nessuna = c.frasiUE.length === 0;
  const soloNota = soloNotaUE(c);
  return (
    <article id={c.id} className="mk-cat" aria-labelledby={`${c.id}-t`} data-testid="market-categoria" data-cat={c.id}>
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
        <p className="mk-p">{c.cosE}</p>
        <div className="mk-ue" data-testid="market-ue">
          <p className="mk-ue-h">
            <BadgeCheck aria-hidden /> Frasi autorizzate dall&apos;Unione europea
          </p>
          {nessuna ? (
            <p className="mk-ue-none">Nessuna, per ora: per questa sostanza l&apos;Unione europea non ha autorizzato frasi sulla salute. Diffida di chi le promette.</p>
          ) : soloNota ? (
            <p className="mk-ue-none">{c.frasiUE[0]}</p>
          ) : (
            <>
              <ul>
                {c.frasiUE.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="mk-ue-note">Valgono se il prodotto ne contiene abbastanza: lo dice l&apos;etichetta.</p>
            </>
          )}
        </div>
        <div className="mk-meta">
          <p>
            <b>Come si trova:</b> {c.forme}
          </p>
          <p className="mk-att">
            <AlertTriangle aria-hidden />
            <span>
              <b>Attenzione:</b> {c.attenzione}
            </span>
          </p>
        </div>
        {scheda ? (
          <Link prefetch={false} href={`/integratori/${scheda.slug}`} className="mk-read">
            Leggi tutta la scheda: {scheda.name} <ArrowRight aria-hidden />
          </Link>
        ) : null}
      </div>
      <div className="mk-trio-box">
        <ul className="mk-trio" aria-label={`${c.nome}: la scelta Cura Privata e due alternative`}>
          {prodotti.map((p) => (
            <ProdottoCard key={p.id} p={p} />
          ))}
        </ul>
        {prodotti.length > 1 ? <p className="mk-scorri">Scorri per vedere le alternative.</p> : null}
        <Confronto nome={c.nome} prodotti={prodotti} />
      </div>
    </article>
  );
}
