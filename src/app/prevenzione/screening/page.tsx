import type { Metadata } from "next";
import Link from "next/link";
import { TemaPage } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import { Ic } from "@/components/home-b/simboli";
import { Fonti } from "@/components/sonno/pagina";
import { ScreeningCapire, ScreeningPorte, ScreeningProgrammi } from "@/components/screening/pagina";
import { ScreeningSimboli } from "@/components/screening/simboli";
import { FigurePallini } from "@/components/screening/pallini";
import { CheCosaMiSpetta } from "@/components/screening/strumenti";
import { SezioneStrumento } from "@/components/strumenti-salute/sezione";
import { screeningHref } from "@/content/screening";
import { NUMERI_FIT, NUMERI_RICHIAMO_SENO } from "@/content/screening/numeri";
import { ISS_SCREENING, ISS_SCREENING_2023, LOMBARDIA_PROSTATA, LOMBARDIA_SCREENING, RISP, UE_2022, UK_SENO } from "@/content/screening/fonti";
import "@/components/stress/stress.css";
import "@/components/screening/screening.css";

export const metadata: Metadata = {
  title: "Screening gratuiti: che cosa ti spetta e quando",
  description: "Mammografia, test HPV, sangue occulto, PSA, TAC del polmone, epatite C: per chi, ogni quanto, com'è l'esame. Scopri che cosa ti spetta, con il promemoria.",
  alternates: { canonical: "/prevenzione/screening" },
};

/**
 * Screening (12/12/2026, quarta «sezione più debole», 20 punti; prima versione 19/11/2026). In cima «che cosa mi
 * spetta»; poi le porte per situazione, lo strumento con il registro, i sei programmi, i numeri a pallini, la tua
 * Regione, le pagine per capire, i collegamenti, le domande frequenti, le fonti. Età e intervalli: nazionali (ISS) e
 * Regione Lombardia, letti il 12/12/2026. Bozza: il medico rivede tutto il sito prima della pubblicazione.
 */

const AGGIORNATO = "2026-12-12";

const COLLEGATI = [
  { href: "/lettura-referti", t: "Hai il referto in mano?", d: "Mammografia, Pap test, sangue occulto, PSA: te lo spieghiamo in parole semplici, con le domande per il medico." },
  { href: "/prenditi-cura-di-te/stress/aspettare-un-referto", t: "L'attesa dopo un richiamo", d: "Che cosa aiuta nei giorni tra un esame e il risultato." },
  { href: "/famiglia/segui-un-genitore", t: "Gli screening di un genitore", d: "Inviti, referti e scadenze di chi segui, tenuti in ordine." },
  { href: "/prenditi-cura-di-te/movimento", t: "Oltre lo screening", d: "Movimento, fumo, alimentazione: la prevenzione che si fa ogni giorno." },
];

const FAQ = [
  { q: "Gli screening si pagano?", a: "No. Mammografia, Pap test o test HPV e sangue occulto nelle feci, dentro i programmi organizzati, sono gratuiti e senza ricetta, così come gli esami in più se servono. Sono nei Livelli essenziali di assistenza dal 2017." },
  { q: "Perché non mi è arrivata la lettera?", a: "Può essere un indirizzo vecchio, un cambio di medico o di Regione, o un ritardo del programma. Chiama il centro screening della tua ATS o ASL, chiedi al medico di famiglia o, per il colon in Lombardia, ritira il kit in farmacia anche senza lettera." },
  { q: "Ho fatto l'esame in privato: vado lo stesso all'invito?", a: "Dillo al centro screening: di solito ti spostano l'invito, così l'intervallo resta quello giusto. Porta il referto al prossimo appuntamento." },
  { q: "Un richiamo vuol dire che c'è qualcosa?", a: "Vuol dire che serve un altro esame per chiarire. Su 100 donne che fanno la mammografia, circa 4 vengono richiamate e 3 di loro non hanno un tumore." },
  { q: "Ho un disturbo: aspetto lo screening?", a: "No. Lo screening è per chi sta bene. Un nodulo, sangue nelle feci, perdite di sangue insolite o un neo che cambia si raccontano al medico di famiglia, senza aspettare la lettera." },
  { q: "Con un familiare malato cambia qualcosa?", a: "Spesso sì: i controlli possono cominciare prima o essere diversi. Raccogli chi, quale tumore e a che età, e parlane con il medico di famiglia." },
  { q: "E dopo i 70 anni?", a: "Alcuni screening continuano fino ai 74 anni in molte Regioni. Dopo, si decide con il medico, guardando la salute e le preferenze della persona." },
  { q: "Il PSA è uno screening?", a: "In Lombardia sì, con un programma per gli uomini dai 50 ai 69 anni. Nelle altre Regioni farlo o no si decide con il medico, conoscendo pro e contro." },
];

const FONTI = [ISS_SCREENING, ISS_SCREENING_2023, LOMBARDIA_SCREENING, LOMBARDIA_PROSTATA, UE_2022, RISP, UK_SENO];

export default function ScreeningPage() {
  return (
    <>
      <PageLd path="/prevenzione/screening" meta={metadata} name="Screening" trail={[{ name: "Prevenzione", path: "/prevenzione" }]} faq={FAQ} />
      <TemaPage
        tono="sc"
        icona="sc"
        genitore={{ href: "/prevenzione", label: "Prevenzione" }}
        kicker="Screening"
        titolo="Gli screening gratuiti,"
        em="per chi e quando."
        lead="Seno, collo dell’utero e colon retto arrivano con una lettera in tutta Italia; in Lombardia anche la prostata. Poi la TAC per i forti fumatori e l’epatite C. Scopri in trenta secondi che cosa spetta a te o a un familiare, com’è ogni esame e che cosa succede dopo."
        bozzaTesto="Bozza: questi testi li rivede un medico prima della pubblicazione. Età e intervalli sono quelli dei programmi pubblici citati; conta sempre quello che scrive la lettera della tua ATS o ASL."
        inCima={
          <div className="ht-azioni st-cima-azioni">
            <a href="#che-cosa-mi-spetta" className="ht-btn" data-testid="screening-comincia">
              Che cosa mi spetta? <Ic id="go" className="ht-ic" />
            </a>
            <Link prefetch={false} href={screeningHref("mi-e-arrivata-la-lettera")} className="ht-btn ht-btn-line">
              Mi è arrivata la lettera
            </Link>
          </div>
        }
        sezioni={[]}
        prima={
          <div className="ml sn scr">
            <ScreeningSimboli />
            <SezioneStrumento id="che-cosa-mi-spetta" kicker="Gratis · trenta secondi · resta sul tuo telefono" titolo="Che cosa mi spetta, e quando" testo="Anno di nascita, Regione e sesso: vedi gli screening gratuiti che ti riguardano adesso e quelli che arriveranno. Segna l’ultimo esame per sapere quando torna l’invito, aggiungi i familiari, stampa il foglio per il medico.">
              <CheCosaMiSpetta />
            </SezioneStrumento>
            <ScreeningPorte />
          </div>
        }
        dopo={
          <div className="ml sn scr">
            <ScreeningProgrammi />

            <section id="numeri" className="ht-sec" aria-labelledby="numeri-t">
              <div className="ht-wrap">
                <div className="ht-sec-h">
                  <p className="ht-kicker">I numeri, onesti</p>
                  <h2 id="numeri-t">Che cosa succede, su 100 persone</h2>
                  <p>Ogni figura è una persona. La grande maggioranza non ha niente da approfondire; un richiamo è quasi sempre un falso allarme.</p>
                </div>
                <FigurePallini numeri={[NUMERI_RICHIAMO_SENO, NUMERI_FIT]} id="numeri-figure" />
                <p className="ht-azioni">
                  <Link prefetch={false} href={screeningHref("numeri-onesti")} className="ht-btn ht-btn-line">
                    Benefici e limiti, tutti i numeri
                  </Link>
                </p>
              </div>
            </section>

            <section id="regione" className="ht-sec" aria-labelledby="regione-t">
              <div className="ht-wrap">
                <div className="ht-sec-h">
                  <p className="ht-kicker">Nella tua Regione</p>
                  <h2 id="regione-t">A chi chiedere</h2>
                  <p>Gli inviti arrivano dal centro screening della ATS o ASL dove hai il medico di famiglia. Il numero è nella lettera; se non l’hai, lo sanno il medico e il sito della Regione.</p>
                </div>
                <ul className="st-collegati">
                  <li>
                    <Link prefetch={false} href="/vicino-a-te#regione" className="sn-vai">
                      <span className="sn-vai-t">Il Fascicolo e i servizi della tua Regione</span>
                      <span className="sn-vai-d">CUP, Fascicolo sanitario, guardia medica: scegli la Regione e trovi dove si fa.</span>
                      <span className="sn-vai-go" aria-hidden="true">
                        <Ic id="go" />
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link prefetch={false} href={screeningHref("l-invito-non-arriva")} className="sn-vai">
                      <span className="sn-vai-t">L’invito non arriva</span>
                      <span className="sn-vai-d">Perché succede, a chi chiedere, come entrare nel programma senza aspettare.</span>
                      <span className="sn-vai-go" aria-hidden="true">
                        <Ic id="go" />
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </section>

            <ScreeningCapire />

            <section id="collegati" className="ht-sec" aria-labelledby="collegati-t">
              <div className="ht-wrap">
                <div className="ht-sec-h">
                  <p className="ht-kicker">Lo screening tocca anche</p>
                  <h2 id="collegati-t">Referti, attesa, famiglia</h2>
                </div>
                <ul className="st-collegati">
                  {COLLEGATI.map((c) => (
                    <li key={c.href}>
                      <Link prefetch={false} href={c.href} className="sn-vai">
                        <span className="sn-vai-t">{c.t}</span>
                        <span className="sn-vai-d">{c.d}</span>
                        <span className="sn-vai-go" aria-hidden="true">
                          <Ic id="go" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <SezioneStrumento id="domande" kicker="Domande frequenti" titolo="Le domande sugli screening">
              <div className="dr-faq ml-faq">
                {FAQ.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </SezioneStrumento>

            <Fonti fonti={FONTI} aggiornato={AGGIORNATO} regole="Questa pagina spiega e non fa diagnosi; non legge i tuoi esami. Con una storia familiare o un disturbo, i controlli li decide il medico." />
          </div>
        }
        azioni={[
          { href: "#che-cosa-mi-spetta", label: "Che cosa mi spetta", primary: true },
          { href: "/vicino-a-te", label: "I servizi vicino a te" },
          { href: "/guide", label: "Le guide agli esami" },
        ]}
      />
    </>
  );
}
