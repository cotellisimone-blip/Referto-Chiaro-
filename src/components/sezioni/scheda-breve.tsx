import Link from "next/link";
import { ArrowLeft, ArrowRight, CircleHelp, Hourglass, Package, TriangleAlert } from "lucide-react";
import { PercorsoSezioni } from "@/components/sezioni/parts";
import { Jar } from "@/components/wow/jar";
import { FrasiUE } from "@/components/sezioni/frasi-ue";
import { SoloFuoriDalReferto } from "@/components/market/solo-fuori-dal-referto";
import { INTEGRATORI_PRIMA_DI_TUTTO } from "@/content/integratori";
import { SEZIONI_MARKET, type CategoriaMarket } from "@/content/market";
import { COME_CAPIRE, FAQ_CATEGORIA, FAQ_GENERALI } from "@/content/market-guida";
import "@/components/sezioni/tre-momenti.css";
import "@/components/sezioni/sezioni.css";

/**
 * Scheda breve (5/12/2026, «60 miglioramenti», sezione 1, punto 5): per le categorie del Market che non hanno ancora una
 * scheda completa, una pagina da leggere prima con i dati che abbiamo già (che cos'è, frasi UE, forme, attenzione, come
 * capire se ha senso, domande frequenti). Bozza da revisione medica come le schede complete. Il collegamento al Market
 * c'è solo se la scheda non è stata aperta dal report (?da=referto).
 */
export function SchedaBreve({ c }: { c: CategoriaMarket }) {
  const sez = SEZIONI_MARKET.find((s) => s.id === c.sezione);
  const faq = FAQ_CATEGORIA[c.id] ?? FAQ_GENERALI;
  return (
    <div className="tm ds" data-testid="scheda-breve">
      <section className="ds-ph ds-ph-1 ds-ph-short" aria-labelledby="sb-titolo">
        <div className="tm-wrap">
          <PercorsoSezioni current={5} />
          <Link prefetch={false} href="/integratori" className="ds-crumb">
            <ArrowLeft aria-hidden className="tm-ic" /> Guide agli integratori
          </Link>
          <p className="ds-int-head">
            <Jar c={c.colori[0]} d={c.colori[1]} />
            <span className="ds-int-g">Scheda breve{sez ? ` · ${sez.titolo.replace(/,$/, "")} ${sez.em.replace(/\.$/, "")}` : ""}</span>
          </p>
          <h1 id="sb-titolo">{c.nome}</h1>
          <p className="tm-lead ds-ph-lead">{c.invito}</p>
          <p className="ds-draft">Bozza in attesa di revisione medica · scheda breve del 05/12/2026</p>
        </div>
      </section>
      <section className="ds-sec-light ds-sec-tight">
        <div className="tm-wrap ds-art-g">
          <article className="ds-art-main">
            <section aria-labelledby="sb-cos">
              <h2 id="sb-cos">Che cos’è</h2>
              <p>{c.cosE}</p>
              <p>
                <b>Come si trova:</b> {c.forme}
              </p>
            </section>
            <section aria-labelledby="sb-att">
              <h2 id="sb-att">
                <TriangleAlert aria-hidden className="tm-ic ds-warn-ic" /> A che cosa fare attenzione
              </h2>
              <ul className="ds-dots ds-dots-warn">
                <li>{c.attenzione}</li>
                {INTEGRATORI_PRIMA_DI_TUTTO.slice(1).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
            {COME_CAPIRE[c.id] ? (
              <section aria-labelledby="sb-capire">
                <h2 id="sb-capire">
                  <Hourglass aria-hidden className="tm-ic" /> Come capire se ha senso
                </h2>
                <p>{COME_CAPIRE[c.id]}</p>
              </section>
            ) : null}
            <FrasiUE categorie={[c]} />
            <section aria-labelledby="sb-faq">
              <h2 id="sb-faq">
                <CircleHelp aria-hidden className="tm-ic" /> Domande frequenti
              </h2>
              <dl className="ds-faq">
                {faq.map((x) => (
                  <div key={x.d}>
                    <dt>{x.d}</dt>
                    <dd>{x.r}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </article>
          <aside className="ds-aside" aria-label="Prima di tutto">
            <div className="ds-box">
              <b>Prima di tutto</b>
              <ul className="ds-dots ds-dots-sm">
                {INTEGRATORI_PRIMA_DI_TUTTO.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <SoloFuoriDalReferto altrimenti={null}>
              <Link prefetch={false} href={`/market/${c.id}`} className="ds-box ds-box-link">
                <Package aria-hidden className="tm-ic" />
                <span>
                  Dopo aver capito: tre prodotti a confronto nel Market <ArrowRight aria-hidden className="tm-ic" />
                </span>
              </Link>
            </SoloFuoriDalReferto>
          </aside>
        </div>
      </section>
    </div>
  );
}
