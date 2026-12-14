import type { Metadata } from "next";
import Link from "next/link";
import { ProssimoPasso } from "@/components/site/prossimo-passo";
import { TemaPage } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import { Ic } from "@/components/home-b/simboli";
import { Fonti } from "@/components/sonno/pagina";
import { SezioneStrumento } from "@/components/strumenti-salute/sezione";
import { EsamiCapire, EsamiPorte, EsamiSchede, EsamiStrumenti } from "@/components/esami/pagina";
import { EsamiSimboli } from "@/components/esami/simboli";
import { Provette } from "@/components/esami/disegni";
import { PianoEsami } from "@/components/esami/strumenti";
import { GenitoreSimboli } from "@/components/genitore/simboli";
import { MalattieSimboli } from "@/components/malattie/simboli";
import { esamiHref } from "@/content/esami";
import { CW_PERIODICI, ISS_CARTA_RISCHIO, LTO_INTERVALLI, NHS_HEALTH_CHECK, SALUTE_RICETTA, SALUTE_TICKET, USPSTF_DIABETE } from "@/content/esami/fonti";
import "@/components/stress/stress.css";
import "@/components/screening/screening.css";
import "@/components/genitore/genitore.css";
import "@/components/esami/esami.css";

export const metadata: Metadata = {
  title: "Esami di base per la tua età: quali chiedere",
  description: "Gli esami del sangue e delle urine di un controllo generale, per età e famiglia: che cosa misurano, digiuno, costi, prenotazione. Da decidere con il medico.",
  alternates: { canonical: "/prevenzione/esami-di-base" },
};

/**
 * Esami di base, il passo 2 del percorso (14/12/2026, sesta «sezione più debole», 20 punti; prima versione
 * 19/11/2026, un elenco di link uguale per tutti). In cima il piano per la tua età (prima «Prenota esami» prometteva
 * «l'elenco per la tua età» e non c'era) e le porte; poi la scheda di ogni esame, gli strumenti, prima-durante-dopo,
 * la prenotazione con i laboratori partner (riquadro, non più una pagina vuota a parte), le domande frequenti, le fonti.
 * Bozza: il medico rivede tutto il sito prima della pubblicazione.
 */

const AGGIORNATO = "2026-12-14";

const FAQ = [
  { q: "Quali esami del sangue fare ogni anno?", a: "Non c'è una lista uguale per tutti né una regola «ogni anno». In un controllo generale da adulti i medici partono spesso da emocromo, glicemia, colesterolo, creatinina, transaminasi ed esame delle urine; poi tolgono o aggiungono in base a età, famiglia e salute. Lo strumento in cima prepara l'elenco di cui parlare." },
  { q: "Posso fare gli esami senza ricetta?", a: "Sì, in molti laboratori privati, a pagamento. Il risultato va comunque letto con il medico, che lo mette insieme alla tua storia: un esame senza una domanda dietro spesso porta solo dubbi." },
  { q: "Serve il digiuno?", a: "Per la glicemia sì, di solito 8–12 ore bevendo solo acqua; per colesterolo e trigliceridi dipende dal laboratorio. Il caffè rompe il digiuno. Lo strumento «Prima del prelievo» fa la lista sui tuoi esami." },
  { q: "Quanto costano?", a: "Con la ricetta si paga il ticket (al massimo 36,15 euro per ricetta, più eventuali quote regionali), salvo esenzioni. Senza ricetta, un gruppo di esami di base costa di solito qualche decina di euro. Sono indicazioni datate dicembre 2026." },
  { q: "Un valore con l'asterisco è un problema?", a: "Non per forza: l'intervallo del laboratorio comprende circa 95 persone sane su 100, quindi una su venti è un po' fuori per caso. Lo guardi con il medico, insieme agli altri valori." },
];

const FONTI = [NHS_HEALTH_CHECK, ISS_CARTA_RISCHIO, USPSTF_DIABETE, CW_PERIODICI, LTO_INTERVALLI, SALUTE_TICKET, SALUTE_RICETTA];

export default function EsamiDiBasePage() {
  return (
    <>
      <PageLd path="/prevenzione/esami-di-base" meta={metadata} name="Esami di base" trail={[{ name: "Prevenzione", path: "/prevenzione" }]} faq={FAQ} />
      <TemaPage
        tono="es"
        icona="es"
        kicker="Esami di base · Passo 2"
        titolo="L’elenco degli"
        em="esami di base, per te."
        lead="Quali esami del sangue e delle urine chiedere al medico per la tua età e la tua famiglia, che cosa misura ciascuno, come prepararsi, quanto costano e come si prenotano. Quali fare, e ogni quanto, lo decidi con il tuo medico."
        bozzaTesto="Bozza: questi testi li rivede un medico prima della pubblicazione. Sono informazioni generali, non indicazioni per il tuo caso. Prezzi e regole del ticket letti il 14 dicembre 2026."
        inCima={
          <div className="ht-azioni st-cima-azioni">
            <a href="#i-tuoi-esami" className="ht-btn" data-testid="esami-comincia">
              I tuoi esami <Ic id="go" className="ht-ic" />
            </a>
            <Link prefetch={false} href={`${esamiHref("il-giorno-del-prelievo")}#strumento`} className="ht-btn ht-btn-line">
              Prima del prelievo
            </Link>
          </div>
        }
        sezioni={[]}
        prima={
          <div className="ml sn ge ea">
            <EsamiSimboli />
            <GenitoreSimboli />
            <MalattieSimboli />
            <SezioneStrumento id="i-tuoi-esami" kicker="Per la tua età · gratis" titolo="I tuoi esami di base" testo="Scrivi l'anno di nascita, e se vuoi qualche risposta in più: vedi gli esami di cui parlare con il medico, divisi in tre gruppi, con il perché di ognuno. Segna quando li hai fatti l'ultima volta e stampa il foglio per la visita.">
              <PianoEsami />
            </SezioneStrumento>
            <EsamiPorte />
          </div>
        }
        dopo={
          <div className="ml sn ge ea">
            <EsamiSchede />
            <section className="ht-sec ge-testata" aria-label="Le provette">
              <div className="ht-wrap">
                <Provette />
              </div>
            </section>
            <EsamiStrumenti />
            <EsamiCapire />

            <section className="ht-sec" id="prenota" aria-labelledby="prenota-t">
              <div className="ht-wrap">
                <div className="ea-prenota" data-testid="esami-prenota">
                  <p className="ea-prenota-k">Presto · in preparazione</p>
                  <p className="ea-prenota-t" id="prenota-t">
                    Prenotare da qui, con il referto già spiegato
                  </p>
                  <p>Stiamo cercando laboratori partner: prenoti da Cura Privata e quando arriva il referto la prima lettura è inclusa. Oggi non ci sono ancora laboratori partner: intanto puoi prenotare come spiegato qui sotto, e lasciarci la tua email.</p>
                  <div className="ht-azioni">
                    <Link prefetch={false} href={esamiHref("come-si-prenota")} className="ht-btn">
                      Come si prenota oggi <Ic id="go" className="ht-ic" />
                    </Link>
                    <Link prefetch={false} href="/prevenzione/prenota-esami#avvisami-esami" className="ht-btn ht-btn-line">
                      Avvisami quando parte
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            <section className="ht-sec" aria-label="Ricetta e prezzi">
              <div className="ht-wrap">
                <div className="ht-nota" id="senza-ricetta">
                  <p>
                    <b>* Senza ricetta.</b> In molti laboratori privati gli esami di base si fanno a pagamento anche senza ricetta. Con la ricetta del tuo medico, molti sono a carico del servizio sanitario, con il ticket quando è dovuto. Le regole cambiano da Regione a Regione: chiedi quando prenoti, o leggi <Link prefetch={false} href={esamiHref("quanto-costano")}>quanto costano</Link>.
                  </p>
                  <p>
                    <b>Un elenco, non una prescrizione.</b> È in bozza e lo firma un medico prima della pubblicazione. Portalo al tuo medico e decidete insieme. Quando hai i risultati, <Link prefetch={false} href="/lettura-referti">li capisci in parole semplici</Link>.
                  </p>
                </div>
              </div>
            </section>

            <SezioneStrumento id="domande" kicker="Domande frequenti" titolo="Quello che ci si chiede sugli esami">
              <div className="dr-faq ml-faq">
                {FAQ.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </SezioneStrumento>

            <Fonti fonti={FONTI} aggiornato={AGGIORNATO} regole="Questa sezione spiega e non prescrive: quali esami fare, e ogni quanto, lo decide il tuo medico. Niente valori «giusti»: conta l'intervallo stampato dal laboratorio. Prezzi e regole del ticket sono indicativi e datati." />
          </div>
        }
        azioni={[
          { href: "/lettura-referti", label: "Ho già un referto", primary: true },
          { href: "/prevenzione/calendario", label: "Gli screening gratuiti" },
          { href: "/guide", label: "Tutte le guide agli esami" },
        ]}
      />
      <ProssimoPasso passo={3} />
    </>
  );
}
