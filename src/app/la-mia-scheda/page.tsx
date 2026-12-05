import type { Metadata } from "next";
import { TemaPage } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import "@/components/strumenti-salute/strumenti.css";
import { SezioneStrumento } from "@/components/strumenti-salute/sezione";
import { SchedaPersonale } from "@/components/strumenti-salute/scheda-personale";

export const metadata: Metadata = {
  title: "La mia scheda: la salute in una pagina",
  description: "Allergie, farmaci e integratori, malattie, medico e contatto di emergenza in una pagina da mostrare al pronto soccorso o in vacanza. Gratis, resta sul tuo telefono.",
  alternates: { canonical: "/la-mia-scheda" },
};

/** «La mia scheda» (5/12/2026, «60 miglioramenti» 3.15 e 3.16). Pagina pubblica, dati solo sul dispositivo. */
export default function LaMiaSchedaPage() {
  return (
    <>
      <PageLd path="/la-mia-scheda" meta={metadata} name="La mia scheda" trail={[{ name: "Vicino a te", path: "/vicino-a-te" }]} />
      <TemaPage
        tono="vi"
        icona="vi"
        kicker="La mia scheda"
        titolo="La tua salute"
        em="in una pagina."
        lead="Allergie, farmaci e integratori, malattie, il tuo medico e chi avvisare. Da mostrare al pronto soccorso, alla guardia medica o in vacanza, senza dover ricordare niente."
        bozza={false}
        sezioni={[]}
        dopo={
          <SezioneStrumento id="scheda" kicker="Gratis, senza registrarti" titolo="Compila una volta, mostrala quando serve" testo="Scrivi solo quello che vuoi. Si salva mentre scrivi, su questo telefono.">
            <SchedaPersonale />
          </SezioneStrumento>
        }
        azioni={[
          { href: "/vicino-a-te", label: "Vicino a te", primary: true },
          { href: "/integratori#sommali", label: "Sommare gli integratori" },
          { href: "/famiglia", label: "La salute della famiglia" },
        ]}
      />
    </>
  );
}
