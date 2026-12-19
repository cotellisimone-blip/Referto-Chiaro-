import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categoriaDellaScheda } from "@/content/market";
import { prodottiDellaCategoria } from "@/content/scaffale";
import { Confronto } from "./confronto";
import { ProdottoCard } from "./prodotto";
import { SoloFuoriDalReferto } from "./solo-fuori-dal-referto";
import "./market.css";

/**
 * In fondo alla scheda di un integratore (3/12/2026, Simone: «ogni scheda integratore avrà 1 prodotto consigliato da
 * Cura Privata e 2 concorrenti»): la scelta e le due alternative, dopo la spiegazione e le domande per il medico.
 * Mai se la scheda è stata aperta dal report («?da=referto»): lì resta solo il collegamento al Market.
 */
export function ProdottiScheda({ scheda, nome }: { scheda: string; nome: string }) {
  const cat = categoriaDellaScheda(scheda);
  const prodotti = cat ? prodottiDellaCategoria(cat.id) : [];
  const link = (
    <p className="ds-p mt-8" data-testid="scheda-selezione">
      Dove comprarlo? I prodotti stanno nel <Link href="/market">Market</Link>, separati dalle spiegazioni. Prima chiedi al medico o al farmacista, soprattutto se prendi farmaci.
    </p>
  );
  if (!cat || !prodotti.length) return link;
  return (
    <SoloFuoriDalReferto altrimenti={link}>
      <aside className="mk mk-scheda" aria-labelledby="scheda-prodotti-t" data-testid="scheda-prodotti">
        <h2 id="scheda-prodotti-t" className="mk-scheda-h">
          {nome}: la nostra scelta e due alternative
        </h2>
        <p className="mk-scheda-d">
          Se il medico o il farmacista te l&apos;ha indicato, qui trovi dove comprarlo: nella farmacia online, al suo prezzo. Prima di cominciare,
          parlane con loro, soprattutto se prendi farmaci.
        </p>
        <div className="mk-trio-box">
          <ul className="mk-trio" aria-label={`${nome}: la scelta Cura Privata e due alternative`}>
            {prodotti.map((p) => (
              <ProdottoCard key={p.id} p={p} livello={3} />
            ))}
          </ul>
          <Confronto nome={nome} prodotti={prodotti} />
        </div>
        <p className="mk-foot">
          <Link href={`/market#${cat.id}`} className="inline-flex min-h-11 items-center gap-1">
            Tutta la categoria nel Market: {nome} <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </p>
      </aside>
    </SoloFuoriDalReferto>
  );
}
