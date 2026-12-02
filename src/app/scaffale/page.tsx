import type { Metadata } from "next";
import { TemaPage, type TemaSezione } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import { ScaffaleStrip } from "@/components/scaffale/scaffale-strip";
import { inSelezione, prodottiScaffale } from "@/content/scaffale";

export const metadata: Metadata = {
  title: "La selezione Cura Privata: come scegliamo",
  description: "Pochi integratori e probiotici in una farmacia online partner, separati dalle spiegazioni. Link di affiliazione dichiarati e criteri pubblici.",
  alternates: { canonical: "/scaffale" },
};

/**
 * Tessera «Lo Scaffale» della home «chiara e scura» (19/11/2026). Pubblica i criteri (in bozza, da far rivedere a un
 * medico e a un avvocato): pubblicità sempre segnata, separata dalle spiegazioni, nessun dato a chi vende.
 * 22/11/2026 (Simone: «metti dei prodotti che trovi online… così da provare la grafica»): sotto i criteri, prodotti veri
 * di ESEMPIO (src/content/scaffale.ts), detti come tali; niente prezzi né frasi sulla salute. Senza esempi torna «In arrivo».
 */
const SEZIONI: TemaSezione[] = [
  {
    id: "come-funziona",
    kicker: "Come funziona",
    titolo: "Una selezione, una farmacia online",
    testo: "Pochi integratori e probiotici, scelti per le schede che spieghiamo. Si comprano in una farmacia online partner, al suo prezzo.",
    voci: [
      { titolo: "Lo diciamo sempre", tag: "Affiliazione", testo: "Accanto a ogni link c’è scritto che è un link di affiliazione: se compri, la farmacia ci riconosce una piccola commissione. Per te il prezzo non cambia." },
      { titolo: "In fondo alle pagine", testo: "Mai in mezzo a una spiegazione, mai nel report, mai accanto ai tuoi valori." },
      { titolo: "Nessun dato a chi vende", testo: "La farmacia non riceve i tuoi referti né i tuoi dati e non sa da quale pagina arrivi. Contiamo solo quanti clic ci sono in un giorno." },
    ],
  },
  {
    id: "criteri",
    kicker: "Criteri pubblici",
    titolo: "Come scegliamo",
    testo: "Sono in bozza: li rivedono un farmacista, un medico e un avvocato prima che la selezione apra.",
    voci: [
      { titolo: "La firma di un farmacista", testo: "La selezione la rivede e la firma un farmacista, con nome e iscrizione all’Ordine. Nessuna azienda paga per entrare." },
      { titolo: "Prodotti in regola", testo: "Gli integratori devono essere notificati al Ministero della Salute, con l’etichetta in italiano." },
      { titolo: "Solo le frasi ammesse", testo: "Sulla salute, solo le indicazioni autorizzate dall’Unione europea, scritte come sono state autorizzate." },
      { titolo: "Avvertenze in vista", testo: "Farmaci, gravidanza, allattamento, bambini: prima leggi la scheda, dove le avvertenze stanno in chiaro." },
      { titolo: "Prezzo nella farmacia", testo: "Il prezzo lo vedi nella farmacia, prima di comprare. Nessun abbonamento." },
      { titolo: "Una farmacia autorizzata", testo: "La farmacia partner deve avere il logo del Ministero della Salute per la vendita online, verificabile sul suo sito." },
    ],
  },
  {
    id: "per-le-farmacie",
    kicker: "Per le farmacie",
    titolo: "Sei una farmacia online?",
    voci: [{ titolo: "Scrivici", testo: "Ti mandiamo i criteri e le condizioni.", href: "/per-i-partner", go: "Per i partner" }],
  },
];

export default function ScaffalePage() {
  const esempi = prodottiScaffale().length > 0;
  const selezione = prodottiScaffale().some((p) => inSelezione(p));
  return (
    <>
      <PageLd path="/scaffale" meta={metadata} name="Lo Scaffale" />
      <TemaPage
        tono="sh"
        icona="sh"
        kicker="Lo Scaffale"
        stato={esempi ? "Esempi" : "In arrivo"}
        titolo="La selezione Cura Privata:"
        em="in una farmacia, e lo diciamo."
        lead={
          esempi
            ? "Pochi integratori e probiotici, in una farmacia online partner, in fondo alle pagine e con il link di affiliazione dichiarato. Il contratto con la farmacia non c'è ancora: qui trovi i criteri e alcuni prodotti di esempio."
            : "Pochi integratori e probiotici, in una farmacia online partner, in fondo alle pagine e con il link di affiliazione dichiarato. Il contratto con la farmacia non c'è ancora: qui trovi i criteri."
        }
        bozzaTesto="Bozza: i criteri li rivedono un farmacista, un medico e un avvocato prima che la selezione apra."
        sezioni={SEZIONI}
        dopo={
          esempi ? (
            <section className="ht-sec" aria-label="Prodotti di esempio">
              <div className="ht-wrap">
                <ScaffaleStrip id="esempi" titolo={selezione ? "La selezione Cura Privata" : "Come apparirà: alcuni prodotti di esempio"} criteri={false} />
              </div>
            </section>
          ) : null
        }
        azioni={[
          { href: "/integratori", label: "Integratori, spiegati", primary: true },
          { href: "/", label: "Torna alla home" },
        ]}
      />
    </>
  );
}
