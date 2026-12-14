import Link from "next/link";
import { ArrowLeft, ListChecks } from "lucide-react";
import { categoriaMarket } from "@/content/market";
import { prodottiDellaCategoria } from "@/content/scaffale";
import { COME_CAPIRE, FAQ_CATEGORIA, FAQ_GENERALI } from "@/content/market-guida";
import { CategoriaBlocco } from "@/components/market/categoria";
import { Breadcrumbs } from "@/components/guide/breadcrumbs";
import { PageLd } from "@/components/site/page-ld";
import { absoluteUrl, jsonLd } from "@/lib/seo";
import "@/components/market/market.css";

function titolo(nome: string) {
  return `Come scegliere: ${nome.toLowerCase()}`;
}

const CRITERI = [
  "Che cosa c'è dentro per dose, scritto in chiaro sull'etichetta (ceppi, microgrammi, milligrammi).",
  "Il costo al giorno alla dose scritta sulla confezione, non il prezzo della scatola.",
  "Le diciture che servono a te: senza glutine, senza lattosio, vegano.",
  "Le avvertenze dell'etichetta, soprattutto se prendi farmaci.",
  "Le frasi sulla salute: valgono solo quelle autorizzate dall'Unione europea per la sostanza.",
];

// Spostato dalla pagina il 5/12/2026: la pagina legge i parametri, qui il contenuto (lo usa anche l'anteprima).
/** Il contenuto della pagina, senza la lettura dei parametri (lo usa anche l'anteprima navigabile). */
export function CategoriaMarketContenuto({ c }: { c: NonNullable<ReturnType<typeof categoriaMarket>> }) {
  const prodotti = prodottiDellaCategoria(c.id);
  const faq = FAQ_CATEGORIA[c.id] ?? FAQ_GENERALI;
  const path = `/market/${c.id}`;
  const meta = { title: titolo(c.nome), description: c.invito };
  const elenco = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${c.nome}: tre prodotti a confronto`,
    itemListElement: prodotti.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: `${p.marca} ${p.nome}`, url: absoluteUrl(`${path}#${c.id}`) })),
  };
  return (
    <div className="mk mk-pagina" data-testid="market-categoria-pagina">
      <PageLd path={path} meta={meta} name={c.nome} trail={[{ name: "Il Market", path: "/market" }]} faq={faq.map((x) => ({ q: x.d, a: x.r }))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(elenco) }} />
      <header className="mk-hero mk-hero-s">
        <div className="mk-wrap">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Il Market", path: "/market" },
              { name: c.nome, path },
            ]}
          />
          <h1 className="mk-h1">
            {titolo(c.nome)}.
            <em>Tre prodotti, regole pubbliche.</em>
          </h1>
          <p className="mk-lead">{c.cosE}</p>
          {COME_CAPIRE[c.id] ? <p className="mk-promise">{COME_CAPIRE[c.id]}</p> : null}
        </div>
      </header>
      <section className="mk-sez" aria-labelledby="mk-crit-h">
        <div className="mk-wrap">
          <div className="mk-criteri">
            <h2 id="mk-crit-h" className="mk-h3">
              <ListChecks aria-hidden /> Cinque cose da guardare prima di comprare
            </h2>
            <ol>
              {CRITERI.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
          </div>
          <CategoriaBlocco c={c} pagina />
          <p className="mk-sez-fine">
            <Link href={`/market#${c.id}`}>
              <ArrowLeft aria-hidden /> Tutto il Market
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
