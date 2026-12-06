import type { Metadata } from "next";
import { Jar } from "@/components/wow/jar";
import Link from "next/link";
import { PercorsoSezioni } from "@/components/sezioni/parts";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { INTEGRATORI, INTEGRATORI_COLORS, INTEGRATORI_GROUPS, INTEGRATORI_PRIMA_DI_TUTTO, type IntegratoreGroup } from "@/content/integratori";
import { NOINDEX_DRAFT, indexingEnabled } from "@/lib/seo";
import "@/components/sezioni/tre-momenti.css";
import "@/components/sezioni/sezioni.css";
import { PageLd } from "@/components/site/page-ld";
import "@/components/strumenti-salute/strumenti.css";
import { CercaIntegratore, type VoceIntegratore } from "@/components/strumenti-salute/cerca-integratore";
import { Sommali, type Precompilato } from "@/components/strumenti-salute/sommali";
import { CATEGORIE_MARKET, PRODOTTI_MARKET, schedeBrevi } from "@/content/market";
import { DATI_PRODOTTI } from "@/content/market-dati";

/** Voci per «Che cosa stai prendendo?»: le categorie del Market, con la scheda completa o quella breve. */
const VOCI_INT: VoceIntegratore[] = CATEGORIE_MARKET.map((c) => {
  const i = c.scheda ? INTEGRATORI.find((x) => x.slug === c.scheda) : undefined;
  return { slug: c.scheda ?? c.id, nome: c.nome, alias: [...(i?.aka ?? []), i?.name ?? ""].join(" "), riga: c.invito, frasiUE: c.frasiUE.length, attenzione: c.attenzione };
});
/** «Sommali»: i prodotti di esempio del Market che contengono vitamina D, con la quantità per dose letta in farmacia. */
const PRE_SOMMALI: Record<string, Precompilato[]> = {
  vitD: PRODOTTI_MARKET.filter((p) => DATI_PRODOTTI[p.id]?.vitD).map((p) => ({ nome: `${p.marca} ${p.nome}`, q: DATI_PRODOTTI[p.id]!.vitD! })),
};

export const metadata: Metadata = {
  title: "Guide agli integratori",
  description: "Vitamina D, ferro, B12, acido folico, magnesio, omega-3, probiotici e multivitaminici: che cosa sono, quale esame li riguarda e che cosa chiedere al medico.",
  alternates: { canonical: "/integratori" },
  // Schede in bozza: fuori dai motori finché un medico non le ha riviste (come le guide in bozza).
  ...(indexingEnabled() ? { robots: NOINDEX_DRAFT } : {}),
};

/** Guide agli integratori (sezione Prevenzione, 15/11/2026). Bozze da revisione medica: spiegano, non consigliano. */
export default function IntegratoriPage() {
  const groups = Object.keys(INTEGRATORI_GROUPS) as IntegratoreGroup[];
  return (
    <div className="tm ds">
      <PageLd path="/integratori" meta={metadata} name="Guide agli integratori" trail={[{ name: "Prenditi cura di te", path: "/prenditi-cura-di-te" }]} />
      <section className="ds-ph ds-ph-1 ds-ph-short" aria-labelledby="int-titolo">
        <div className="tm-wrap">
          <PercorsoSezioni current={5} />
          <p className="ds-sec-tag ds-sec-tag-1">
            <span>5</span> Prenditi cura di te · Integratori
          </p>
          <h1 id="int-titolo">
            Integratori: <em>prima capire,</em> poi chiedere.
          </h1>
          <p className="tm-lead ds-ph-lead">
            {INTEGRATORI.length} schede in parole semplici: che cos’è, dove si trova, perché se ne parla, quale esame del referto lo riguarda e che cosa chiedere al
            medico. Mai quanto prenderne: quello lo decide il medico.
          </p>
          <div className="ds-rule ds-rule-in">
            <ShieldAlert aria-hidden className="tm-ic" />
            <div>
              <h2>Prima di tutto</h2>
              <ul>
                {INTEGRATORI_PRIMA_DI_TUTTO.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section id="cerca" className="ds-sec-light ds-sec-tight" aria-labelledby="int-cerca">
        <div className="tm-wrap">
          <h2 id="int-cerca" className="ds-h3">
            Lo stai già prendendo? Cercalo
          </h2>
          <p className="tm-note">Scrivi la sostanza dell’etichetta: vedi subito se l’Unione europea ha autorizzato frasi sulla salute, a che cosa fare attenzione e la scheda.</p>
          <CercaIntegratore voci={VOCI_INT} />
        </div>
      </section>
      {groups.map((g) => (
        <section key={g} className="ds-sec-light ds-sec-tight" aria-labelledby={`int-${g}`}>
          <div className="tm-wrap">
            <h2 id={`int-${g}`} className="ds-h3">
              {INTEGRATORI_GROUPS[g]}
            </h2>
            <ul className="ds-ints ds-ints-list">
              {INTEGRATORI.filter((i) => i.group === g).map((i) => {
                const [c, d] = INTEGRATORI_COLORS[i.slug] ?? ["#F6B98E", "#A4471F"];
                return (
                  <li key={i.slug}>
                    <Link href={`/integratori/${i.slug}`} className="ds-int">
                      <Jar c={c} d={d} />
                      <span className="ds-int-t">{i.name}</span>
                      <span className="ds-int-d">{i.oneLine}</span>
                      <span className="ds-int-go">
                        Leggi la scheda <ArrowRight aria-hidden className="tm-ic" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}
      <section className="ds-sec-light ds-sec-tight" aria-labelledby="int-brevi">
        <div className="tm-wrap">
          <h2 id="int-brevi" className="ds-h3">
            Le schede brevi
          </h2>
          <p className="tm-note">Le altre sostanze di cui si parla, in poche righe: che cos’è, a che cosa fare attenzione, che cosa dice l’Unione europea.</p>
          <ul className="ds-ints ds-ints-list">
            {schedeBrevi().map((c) => (
              <li key={c.id}>
                <Link href={`/integratori/${c.id}`} className="ds-int">
                  <Jar c={c.colori[0]} d={c.colori[1]} />
                  <span className="ds-int-t">{c.nome}</span>
                  <span className="ds-int-d">{c.invito}</span>
                  <span className="ds-int-go">
                    Leggi la scheda breve <ArrowRight aria-hidden className="tm-ic" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="sommali" className="ds-sec-light ds-sec-tight" aria-labelledby="int-sommali">
        <div className="tm-wrap">
          <h2 id="int-sommali" className="ds-h3">
            Ne prendi più di uno? Sommali
          </h2>
          <p className="tm-note">
            Un multivitaminico e le gocce di vitamina D possono contenere la stessa sostanza. Scrivi le quantità delle etichette, per giorno: ti diciamo se il totale
            supera il limite massimo per gli adulti fissato dall’EFSA. Il limite non è una dose da raggiungere; resta tutto su questo telefono.
          </p>
          <Sommali precompilati={PRE_SOMMALI} />
        </div>
      </section>
      <section className="ds-sec-light ds-sec-tight">
        <div className="tm-wrap">
          <p className="tm-note">Schede in bozza, in attesa della revisione di un medico. Le fonti sono indicate in ogni scheda.</p>
        </div>
      </section>
    </div>
  );
}
