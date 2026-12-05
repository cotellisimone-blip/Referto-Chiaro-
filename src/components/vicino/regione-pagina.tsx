import { TemaPage } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import "@/components/strumenti-salute/strumenti.css";
import "@/components/vicino/vicino.css";
import { SezioneStrumento } from "@/components/strumenti-salute/sezione";
import { RegioneBox } from "@/components/vicino/regione-box";
import { Esenzioni, Fascicolo, FonteRegioni, Mappa, ProntoSoccorso, Tempi } from "@/components/vicino/blocchi";
import { REGIONI_VERIFICA, type Regione } from "@/content/regioni";

// Spostato dalla pagina il 5/12/2026: la pagina legge i parametri, qui il contenuto (lo usa anche l'anteprima).
/** Il contenuto della pagina, senza la lettura dei parametri (lo usa anche l'anteprima navigabile). */
export function RegioneContenuto({ r }: { r: Regione }) {
  const meta = { title: `Prenotare esami ${r.in}`, description: `CUP online, Fascicolo sanitario e guardia medica ${r.in}.` };
  return (
    <>
      <PageLd path={`/vicino-a-te/${r.slug}`} meta={meta} name={`Vicino a te: ${r.nome}`} trail={[{ name: "Vicino a te", path: "/vicino-a-te" }]} />
      <TemaPage
        tono="vi"
        icona="vi"
        kicker={`Vicino a te · ${r.nome}`}
        titolo={`Il servizio pubblico ${r.in},`}
        em="spiegato."
        lead={`Dove prenotare esami e visite online, come entrare nel Fascicolo sanitario, chi chiamare di notte. Più le regole che valgono in tutta Italia: tempi d’attesa, esenzioni, pronto soccorso.`}
        bozzaTesto={`Gli indirizzi ${r.in} sono stati verificati il ${REGIONI_VERIFICA}. Per i dettagli della tua zona conta il sito della tua ${r.asl}.`}
        sezioni={[]}
        dopo={
          <>
            <SezioneStrumento id="regione" kicker={r.nome} titolo={`Prenotare e il Fascicolo ${r.in}`}>
              <RegioneBox r={r} pagina={false} />
              <FonteRegioni data={REGIONI_VERIFICA} />
            </SezioneStrumento>
            <Mappa />
            <Tempi />
            <Esenzioni />
            <Fascicolo />
            <ProntoSoccorso />
          </>
        }
        azioni={[
          { href: "/vicino-a-te", label: "Tutto Vicino a te", primary: true },
          { href: "/prevenzione/screening", label: "Gli screening gratuiti" },
          { href: "/lettura-referti", label: "Ho già un referto" },
        ]}
      />
    </>
  );
}
