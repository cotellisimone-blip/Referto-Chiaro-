import type { Metadata } from "next";
import { BetaIngresso } from "@/components/beta/ingresso";

export const metadata: Metadata = { title: "Versione di prova", robots: { index: false, follow: false } };

/** 6/12/2026: la porta della beta chiusa. Il codice arriva con il messaggio di invito (docs/cura-privata/BETA_CHIUSA.md). */
export default function BetaPage() {
  return (
    <div className="container-rc py-12 sm:py-16">
      <div className="mx-auto max-w-xl">
        <p className="eyebrow">Versione di prova</p>
        <h1 className="area-title mt-3">Benvenuto nella prova di Cura Privata</h1>
        <p className="area-lead">Il sito è aperto solo a poche persone invitate. Scrivi il codice che hai ricevuto nel messaggio: lo chiediamo una volta sola su questo telefono.</p>
        <BetaIngresso />
        <p className="meta mt-8">Durante la prova i referti sono di esempio e i pagamenti non sono veri. In alto, su ogni pagina, trovi «Segnala»: usalo ogni volta che qualcosa non ti è chiaro.</p>
      </div>
    </div>
  );
}
