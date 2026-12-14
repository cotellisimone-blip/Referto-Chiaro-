import { pageTitle } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUp, CalendarHeart, Compass, EyeOff, Gift, Package, ShieldCheck, Sparkles, Store } from "lucide-react";
import { PageLd } from "@/components/site/page-ld";
import { CategoriaBlocco } from "@/components/market/categoria";
import { DaDoveParto, type TemaParto } from "@/components/market/da-dove-parto";
import { MarketStrumenti, type VoceCerca } from "@/components/market/lista";
import { FORME } from "@/content/market-dati";
import { CATEGORIE_MARKET, OBIETTIVI_MARKET, PRODOTTI_MARKET, SEZIONI_MARKET, TESTI_MARKET, categoriaMarket, categorieDellaSezione, fraseDelTema } from "@/content/market";
import { AVVISO_AFFILIAZIONE, farmacistaSelezione, firmaSelezione } from "@/content/affiliazione";
import { inSelezione } from "@/content/scaffale";
import { annoPersonaDisplay, annoPersonaEnabled, pacchettoDisplay, pacchettoEnabled, regaloEnabled } from "@/domain/convenienza";
import "@/components/market/market.css";

/**
 * Il Market di Cura Privata (3/12/2026, Simone: «un market diviso per sezioni dove poter acquistare, fantastico e
 * premium… deve avere tutto: le fasi dell'integrazione probiotica, le vitamine, gli integratori specifici, le
 * innovazioni del settore, ognuno spiegato bene… senza aggiungerlo dopo i referti»).
 *
 * Gli integratori si comprano nella farmacia online partner (affiliazione, src/content/affiliazione.ts); regali,
 * pacchetti e «Il tuo anno» sono prodotti nostri e si pagano qui. Il Market non compare mai nel report né accanto ai
 * valori di un referto (tests/unit/market.test.ts).
 */
export const metadata: Metadata = {
  title: pageTitle("Il Market: integratori e probiotici scelti con regole pubbliche"),
  description:
    "Probiotici, vitamine, minerali, integratori specifici e novità: per ogni categoria la scelta Cura Privata e due alternative, spiegate in parole semplici.",
  alternates: { canonical: "/market" },
};

const NAV_EXTRA = [{ id: "regali", label: "Regali e pacchetti" }];

/** I temi di «Da dove parto?», con la frase autorizzata (intera) che giustifica ogni collegamento. */
const TEMI: TemaParto[] = OBIETTIVI_MARKET.map((o) => ({
  id: o.id,
  label: o.label,
  categorie: o.categorie.flatMap((id) => {
    const c = categoriaMarket(id);
    const frase = c ? fraseDelTema(o, c) : null;
    return c && frase ? [{ id: c.id, nome: c.nome, frase, colori: c.colori }] : [];
  }),
  nota: o.nota ? { testo: o.nota.testo, href: `#${o.nota.sezione}`, link: o.nota.link } : undefined,
})).filter((t) => t.categorie.length > 0);

/** «Hai già un prodotto? Cercalo» (5/12/2026): nome, marca e sostanze, per ogni prodotto. */
const VOCI_CERCA: VoceCerca[] = PRODOTTI_MARKET.map((p) => {
  const c = categoriaMarket(p.categoria);
  return { id: p.id, categoria: p.categoria, nomeCategoria: c?.nome ?? "", titolo: `${p.marca} ${p.nome}`, testo: `${p.marca} ${p.nome} ${p.formato} ${c?.nome ?? ""}` };
});
const CATEGORIE_CERCA = CATEGORIE_MARKET.map((c) => ({ id: c.id, nome: c.nome, parole: `${c.id.replace(/-/g, " ")} ${c.nome} ${c.cosE}` }));
const FORME_SEL = Object.entries(FORME).map(([id, label]) => ({ id, label }));

export default function MarketPage() {
  const affiliati = PRODOTTI_MARKET.some((p) => inSelezione(p));
  const pac = pacchettoEnabled() ? pacchettoDisplay() : null;
  const anno = annoPersonaEnabled() ? annoPersonaDisplay() : null;
  const regalo = regaloEnabled() && pac;
  return (
    <div className="mk" data-testid="market">
      <PageLd path="/market" meta={metadata} name="Il Market" />

      <header className="mk-hero" id="market-su">
        <div className="mk-wrap">
          <p className="mk-kicker">
            <Store aria-hidden /> Il Market di Cura Privata
          </p>
          <h1 className="mk-h1">
            Pochi prodotti per categoria.
            <em>Scelti con regole pubbliche.</em>
          </h1>
          <p className="mk-lead">
            Dalla fibra per l&apos;intestino alle vitamine liposomiali: ogni categoria spiegata in parole semplici, con la nostra scelta e due alternative.
            Compri nella farmacia online, al suo prezzo.
          </p>
          <ul className="mk-stats" aria-label="Il Market in numeri">
            <li>
              <b>{SEZIONI_MARKET.length}</b> sezioni
            </li>
            <li>
              <b>{CATEGORIE_MARKET.length}</b> categorie
            </li>
            <li>
              <b>{PRODOTTI_MARKET.length}</b> prodotti
            </li>
          </ul>
          <div className="mk-cta">
            <a href="#intestino" className="mk-btn mk-btn-gold">
              Comincia dall&apos;intestino <ArrowDown aria-hidden />
            </a>
            <a href="#come-scegliamo" className="mk-btn mk-btn-ghost">
              Come scegliamo
            </a>
          </div>
          <p className="mk-promise">Il Market non entra mai nei tuoi referti: lì trovi solo spiegazioni. Prima di cominciare un integratore, parlane con il medico o il farmacista.</p>
        </div>
      </header>

      <nav className="mk-nav" aria-label="Sezioni del Market">
        <ul>
          <li>
            <a href="#parto" className="mk-nav-parto">
              <Compass aria-hidden className="h-4 w-4" /> {TESTI_MARKET.partoKicker}
            </a>
          </li>
          {SEZIONI_MARKET.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>
                <span aria-hidden>{s.numero}</span> {s.titolo.replace(/,$/, "")} {s.id === "specifici" || s.id === "novita" ? s.em.replace(/\.$/, "") : ""}
              </a>
            </li>
          ))}
          {NAV_EXTRA.map((x) => (
            <li key={x.id}>
              <a href={`#${x.id}`}>
                <Gift aria-hidden className="h-4 w-4" /> {x.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <DaDoveParto temi={TEMI} testi={TESTI_MARKET} />

      <div className="mk-wrap">
        <MarketStrumenti voci={VOCI_CERCA} categorie={CATEGORIE_CERCA} forme={FORME_SEL} />
      </div>

      {SEZIONI_MARKET.map((s) => {
        const cats = categorieDellaSezione(s.id);
        return (
          <section key={s.id} id={s.id} className="mk-sez" aria-labelledby={`${s.id}-h`} data-testid={`market-sezione-${s.id}`}>
            <div className="mk-wrap">
              <div className="mk-sez-head">
                <span className="mk-num" aria-hidden>
                  {s.numero}
                </span>
                <h2 id={`${s.id}-h`} className="mk-h2">
                  {s.titolo} <em>{s.em}</em>
                </h2>
                <p className="mk-sez-lead">{s.lead}</p>
              </div>
              {s.id === "intestino" ? (
                <ol className="mk-fasi" aria-label="Le quattro fasi" data-testid="market-fasi">
                  {cats.map((c) => (
                    <li key={c.id} data-cat={c.id}>
                      <a href={`#${c.id}`}>
                        <small>{c.fase}</small>
                        <b>{c.nome}</b>
                      </a>
                    </li>
                  ))}
                </ol>
              ) : (
                <nav className="mk-sub" aria-label={`${TESTI_MARKET.sezioneCategorie}: ${s.titolo.replace(/,$/, "")} ${s.em.replace(/\.$/, "")}`} data-testid="market-sub">
                  <p aria-hidden>{TESTI_MARKET.sezioneCategorie}</p>
                  <ul>
                    {cats.map((c) => (
                      <li key={c.id} data-cat={c.id}>
                        <a href={`#${c.id}`}>{c.nome}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              {cats.map((c) => (
                <CategoriaBlocco key={c.id} c={c} compatto />
              ))}
              <p className="mk-sez-fine">
                <a href="#market-su" data-testid="market-torna-su">
                  <ArrowUp aria-hidden /> {TESTI_MARKET.tornaSu}
                </a>
              </p>
            </div>
          </section>
        );
      })}

      <p className="mk-filtro-fine" data-testid="market-filtro-fine">
        <span>{TESTI_MARKET.filtroFine}</span>{" "}
        <a href="#parto">
          {TESTI_MARKET.filtroFineLink} <ArrowUp aria-hidden />
        </a>
      </p>

      <section id="regali" className="mk-sez" aria-labelledby="regali-h" data-testid="market-regali">
        <div className="mk-wrap">
          <div className="mk-sez-head">
            <span className="mk-num" aria-hidden>
              06
            </span>
            <h2 id="regali-h" className="mk-h2">
              Regali e pacchetti, <em>da Cura Privata.</em>
            </h2>
            <p className="mk-sez-lead">I nostri servizi senza medico, da regalare o da tenere per te. Si pagano una volta: nessun rinnovo automatico.</p>
          </div>
          <ul className="mk-regali">
            {regalo ? (
              <li className="mk-regalo" data-testid="market-regalo">
                <p className="mk-regalo-k">
                  <Gift aria-hidden /> Per Natale
                </p>
                <h3>Regala tre referti spiegati</h3>
                <p className="mk-prezzo">{pac.amount}</p>
                <p className="mk-regalo-d">A un genitore, a chi fa gli esami spesso. Ricevi un codice da dare a chi vuoi: lo usa nel suo spazio e i referti non scadono.</p>
                <Link href="/regala" className="mk-btn mk-btn-gold">
                  Regala <ArrowRight aria-hidden />
                </Link>
              </li>
            ) : null}
            {anno ? (
              <li className="mk-regalo" data-testid="market-anno">
                <p className="mk-regalo-k">
                  <CalendarHeart aria-hidden /> Per te, un anno
                </p>
                <h3>Il tuo anno</h3>
                <p className="mk-prezzo">
                  {anno.amount} <small>l&apos;anno</small>
                </p>
                <p className="mk-regalo-d">{anno.note}</p>
                <Link href="/area-personale/acquisti#anno" className="mk-btn mk-btn-gold">
                  Scegli il tuo anno <ArrowRight aria-hidden />
                </Link>
              </li>
            ) : null}
            {pac ? (
              <li className="mk-regalo" data-testid="market-pacchetto">
                <p className="mk-regalo-k">
                  <Package aria-hidden /> Se fai esami spesso
                </p>
                <h3>Tre referti spiegati</h3>
                <p className="mk-prezzo">{pac.amount}</p>
                <p className="mk-regalo-d">{pac.note}</p>
                <Link href="/area-personale/acquisti" className="mk-btn mk-btn-gold">
                  Prendi il pacchetto <ArrowRight aria-hidden />
                </Link>
              </li>
            ) : null}
          </ul>
        </div>
      </section>

      <section id="come-scegliamo" className="mk-patto" aria-labelledby="patto-h">
        <div className="mk-wrap">
          <h2 id="patto-h" className="mk-h2">
            Come scegliamo, <em>e che cosa non facciamo.</em>
          </h2>
          <ul>
            <li>
              <ShieldCheck aria-hidden />
              <div>
                <b>Regole pubbliche</b>
                <p>
                  Prodotti notificati al Ministero della Salute, con l&apos;etichetta in italiano. La scelta Cura Privata si motiva con la forma e la confezione,
                  mai con un effetto su di te.
                </p>
              </div>
            </li>
            <li>
              <Sparkles aria-hidden />
              <div>
                <b>Solo frasi autorizzate</b>
                <p>Sulla salute scriviamo solo le frasi autorizzate dall&apos;Unione europea, per la sostanza. Dove non ce ne sono, lo diciamo.</p>
              </div>
            </li>
            <li>
              <EyeOff aria-hidden />
              <div>
                <b>Nessun dato a chi vende</b>
                <p>La farmacia non sa da quale pagina arrivi e non riceve i tuoi referti. Il Market non compare mai accanto ai tuoi valori.</p>
              </div>
            </li>
          </ul>
          <p className="mk-firma" data-testid="scaffale-firma">
            {firmaSelezione(farmacistaSelezione())}
          </p>
          <p className="mk-foot" data-testid="avviso-affiliazione">
            {affiliati ? AVVISO_AFFILIAZIONE : "Gli accordi con la farmacia sono in preparazione: per ora i collegamenti portano alla pagina del prodotto, senza commissione. I prodotti segnati «Esempio» sono veri, ma nessuna azienda ci paga."}{" "}
            <Link href="/integratori">Le nostre schede sugli integratori</Link> spiegano ogni sostanza senza prodotti.
          </p>
        </div>
      </section>
    </div>
  );
}
