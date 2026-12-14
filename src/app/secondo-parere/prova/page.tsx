import type { Metadata } from "next";
import { SpHero } from "@/components/secondo-parere/pagine";
import { ProvaRuoli } from "@/components/secondo-parere/prova";
import { readFlags } from "@/lib/feature-flags";
import "@/components/sezioni/tre-momenti.css";
import "@/components/sezioni/sezioni.css";

export const metadata: Metadata = {
  title: "Prova il secondo parere",
  robots: { index: false, follow: false },
  alternates: { canonical: "/secondo-parere/prova" },
};

export default function ProvaParerePage() {
  const demo = readFlags().demoMode;
  return (
    <div className="tm ds sp-page">
      <SpHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/secondo-parere", label: "Un secondo parere" },
        ]}
        kicker="Prova"
        title={
          <>
            Prova il percorso, <em>da tutti i lati.</em>
          </>
        }
        lead={demo ? "Quattro ruoli, con account dimostrativi e documenti inventati. Nessun medico reale legge le richieste e nessun addebito parte. Consiglio: inizia come paziente, poi entra come specialista e accetta il tuo caso." : "La prova esiste solo nella versione dimostrativa del sito."}
      />
      {demo ? (
        <section className="sp-sec" aria-label="Ruoli">
          <div className="tm-wrap">
            <ProvaRuoli />
            <p className="tm-note mt-8">Per entrare come specialista, smistamento o amministrazione serve il secondo codice di verifica: in questa versione lo vedi sullo schermo.</p>
          </div>
        </section>
      ) : null}
    </div>
  );
}
