import type { Metadata } from "next";
import Link from "next/link";
import { TemaPage } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import { Ic } from "@/components/home-b/simboli";
import { Fonti } from "@/components/sonno/pagina";
import { SezioneStrumento } from "@/components/strumenti-salute/sezione";
import { GenitoreCapire, GenitorePorte, GenitoreStrumenti } from "@/components/genitore/pagina";
import { GenitoreSimboli } from "@/components/genitore/simboli";
import { MalattieSimboli } from "@/components/malattie/simboli";
import { DueCase } from "@/components/genitore/disegni";
import { genitoreHref } from "@/content/genitore";
import { AIFA_ANZIANI, CAMERA_CAREGIVER, GIUSTIZIA_ADS, INPS_104, ISS_CADUTE, LOMBARDIA_ONLINE, NHS_PAUSA } from "@/content/genitore/fonti";
import { FAMIGLIA_CAPISCI_INCLUSI, PIANO_FAMIGLIA_STATO, famigliaPrice } from "@/domain/famiglia/piano";
import "@/components/stress/stress.css";
import "@/components/screening/screening.css";
import "@/components/genitore/genitore.css";

export const metadata: Metadata = {
  title: "Segui la salute di un genitore, anche da lontano",
  description: "Seguire la salute di un genitore anziano: medicine, cadute, ricoveri, memoria, carte e diritti, aiuti a casa. Strumenti gratuiti da usare subito.",
  alternates: { canonical: "/famiglia/segui-un-genitore" },
};

/**
 * Segui un genitore (12/12/2026, quinta «sezione più debole», 20 punti; prima versione 27/11/2026, fase 6). In cima le
 * due case e le sette porte; poi i sette passi (corretto: prima diceva «sei» con sette passi), i sei strumenti, le
 * pagine per capire, il piano Famiglia spiegato con un esempio inventato, «se abiti lontano», le domande frequenti,
 * le fonti. Bozza: il medico rivede tutto il sito prima della pubblicazione.
 */

const AGGIORNATO = "2026-12-12";

const PASSI = [
  { t: "Chiedi il suo permesso", d: "Sono i suoi dati. Parlane con lui o con lei prima di cominciare: che cosa vuoi tenere in ordine, chi lo vedrà, che può dirti di smettere quando vuole. Quando crei la scheda ti chiediamo di dichiarare perché puoi gestire i suoi dati.", href: genitoreHref("non-vuole-farsi-aiutare"), l: "Se non vuole farsi aiutare" },
  { t: "Crea la sua scheda", d: "Nel tuo spazio aggiungi una scheda con il suo nome. I suoi referti, i suoi diari e i suoi promemoria restano separati dai tuoi. Non deve registrarsi.", href: "/accedi?next=/area-personale/famiglia", l: "Apri il tuo spazio" },
  { t: "Metti in fila le medicine", d: "Con le scatole davanti, un foglio con nome, motivo, orario e chi l'ha prescritta. Si stampa e si porta a ogni visita.", href: `${genitoreHref("prende-molte-medicine")}#strumento`, l: "Il foglio delle medicine" },
  { t: "Prepara la busta per le emergenze", d: "Medicine, allergie, contatti e ultimi referti in un foglio solo, vicino alla porta.", href: `${genitoreHref("busta-per-il-pronto-soccorso")}#strumento`, l: "La busta per il pronto soccorso" },
  { t: "Raccogli i referti, guardali nel tempo", d: "Una foto dritta del foglio va bene. Ogni referto nuovo si mette in fila con i precedenti, con l'intervallo del laboratorio accanto. Non diciamo se un andamento va bene o male: lo guardate con il medico.", href: "/area-personale/nel-tempo", l: "I numeri nel tempo" },
  { t: "Un calendario solo", d: "Visite, esami, ricette e piani terapeutici in fila, con il promemoria. Per gli screening c'è il registro con le date dei prossimi inviti.", href: `${genitoreHref("abita-lontano")}#strumento`, l: "Il calendario del genitore" },
  { t: "Prepara la visita, insieme", d: "Prima di andare dal medico scrivete insieme che cosa è cambiato e che cosa volete chiedere. Il foglio sta in una pagina.", href: "/strumenti/preparati-alla-visita", l: "Preparati alla visita" },
];

const FAQ = [
  { q: "Gli strumenti di questa pagina si pagano?", a: "No. Il foglio delle medicine, la busta, il calendario, le liste e «come stai tu?» sono gratuiti e restano sul tuo telefono, senza account. Il piano Famiglia serve quando vuoi tenere i referti del genitore nel tuo spazio e farteli spiegare." },
  { q: "Mio padre deve registrarsi?", a: "No. Crei tu la sua scheda nel tuo spazio, dopo avergli chiesto il permesso. Ti chiediamo di dichiarare su che base gestisci i suoi dati, e la dichiarazione resta registrata con la data." },
  { q: "Che cosa vede il medico di famiglia?", a: "Niente, finché non glielo mostri tu. Puoi stampare il foglio delle medicine, la busta o il foglio per la visita, o mostrarli dal telefono." },
  { q: "Cura Privata può dirmi se mia madre sta peggiorando?", a: "No. Non facciamo diagnosi e non giudichiamo gli andamenti. Mettiamo in ordine le carte e i numeri e vi aiutiamo a fare le domande giuste al medico." },
  { q: "E se il genitore non è più in grado di decidere?", a: "Si parla con il medico di famiglia e, se serve, si valuta l'amministratore di sostegno, nominato dal giudice tutelare. La pagina sulle carte e i diritti lo spiega in parole semplici." },
];

const FONTI = [ISS_CADUTE, AIFA_ANZIANI, INPS_104, GIUSTIZIA_ADS, CAMERA_CAREGIVER, LOMBARDIA_ONLINE, NHS_PAUSA];

/** Che cosa è gratis e che cosa è nel piano (punto 19): una tabella sola, senza promettere niente che non c'è. */
const CONFRONTO: { t: string; gratis: boolean; piano: boolean }[] = [
  { t: "Gli strumenti di questa pagina (medicine, busta, calendario, liste)", gratis: true, piano: true },
  { t: "Le pagine per capire, le domande per il medico", gratis: true, piano: true },
  { t: "I tuoi referti, i tuoi numeri nel tempo, i tuoi promemoria", gratis: true, piano: true },
  { t: "La scheda del genitore, con i suoi referti separati dai tuoi", gratis: false, piano: true },
  { t: "I suoi diari (pressione, glicemia, peso…) e i suoi promemoria", gratis: false, piano: true },
  { t: `I suoi referti spiegati, fino a ${FAMIGLIA_CAPISCI_INCLUSI} l'anno per tutta la famiglia`, gratis: false, piano: true },
];

export default function SeguiUnGenitorePage() {
  const fam = famigliaPrice();
  return (
    <>
      <PageLd path="/famiglia/segui-un-genitore" meta={metadata} name="Segui la salute di un genitore" trail={[{ name: "Famiglia", path: "/famiglia" }]} faq={FAQ} />
      <TemaPage
        tono="vi"
        icona="ge-genitore"
        genitore={{ href: "/famiglia", label: "Famiglia" }}
        kicker="Segui un genitore"
        titolo="Segui la salute di un genitore,"
        em="anche da lontano."
        lead="Le medicine in fila, la casa che non fa inciampare, i giorni dopo un ricovero, la memoria che cambia, le carte da fare, la tua stanchezza. Sette situazioni, sei strumenti gratuiti, e sempre il suo permesso al primo posto."
        bozzaTesto="Bozza: questi testi li rivede un medico prima della pubblicazione. Regole e requisiti di INPS, ASL e Comuni sono quelli letti il 12 dicembre 2026: per il vostro caso chiedete all'ente o a un patronato."
        inCima={
          <div className="ht-azioni st-cima-azioni">
            <a href="#porte" className="ht-btn" data-testid="genitore-comincia">
              Da dove parti? <Ic id="go" className="ht-ic" />
            </a>
            <a href="#strumenti" className="ht-btn ht-btn-line">
              Gli strumenti gratis
            </a>
          </div>
        }
        sezioni={[]}
        prima={
          <div className="ml sn ge">
            <GenitoreSimboli />
            <MalattieSimboli />
            <section className="ht-sec ge-testata" aria-label="Due case, un filo">
              <div className="ht-wrap">
                <DueCase />
              </div>
            </section>
            <GenitorePorte />
          </div>
        }
        dopo={
          <div className="ml sn ge">
            <section id="passi" className="ht-sec" aria-labelledby="passi-t">
              <div className="ht-wrap">
                <div className="ht-sec-h">
                  <p className="ht-kicker">Il percorso</p>
                  <h2 id="passi-t">Sette passi, in quest’ordine</h2>
                  <p>Non serve farli tutti in un giorno. Ognuno porta a uno strumento o a una pagina che c’è già.</p>
                </div>
                <ol className="ge-passi" data-testid="genitore-passi">
                  {PASSI.map((x) => (
                    <li key={x.t} className="ge-passo">
                      <p className="ge-passo-t">{x.t}</p>
                      <p className="ge-passo-d">{x.d}</p>
                      <Link prefetch={false} href={x.href}>
                        {x.l} <Ic id="go" className="ht-ic" />
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            <GenitoreStrumenti />
            <GenitoreCapire />

            {PIANO_FAMIGLIA_STATO === "attivo" ? (
              <section id="piano" className="ht-sec" aria-labelledby="piano-t" data-testid="genitore-piano">
                <div className="ht-wrap">
                  <div className="ht-sec-h">
                    <p className="ht-kicker">Il piano Famiglia</p>
                    <h2 id="piano-t">Che cosa è gratis, e che cosa è nel piano</h2>
                    <p>
                      Il piano costa {fam.amount} l’anno, oppure {fam.monthPass} per un mese, senza rinnovo automatico. Serve quando vuoi tenere le carte del genitore nel tuo spazio.
                    </p>
                    {/* 19/12/2026 (persone simulate): chi legge il prezzo trova subito dove cominciare, senza scorrere tabella ed esempio. */}
                    <p className="mt-3">
                      <Link prefetch={false} href="/famiglia#piano" className="link font-bold" data-testid="genitore-piano-subito">
                        Attiva il piano o provalo un mese
                      </Link>
                    </p>
                  </div>
                  <div className="ge-piano">
                    <table className="ge-confronto">
                      <thead>
                        <tr>
                          <th scope="col">Che cosa</th>
                          <th scope="col">Gratis</th>
                          <th scope="col">Piano</th>
                        </tr>
                      </thead>
                      <tbody>
                        {CONFRONTO.map((r) => (
                          <tr key={r.t}>
                            <td>{r.t}</td>
                            <td>{r.gratis ? "Sì" : "—"}</td>
                            <td>{r.piano ? "Sì" : "—"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <div className="ge-esempio" aria-label="Esempio di scheda, con dati inventati">
                      <p className="ge-esempio-k">Esempio · dati inventati</p>
                      <p className="ge-esempio-n">La scheda di «Mamma Rita», 81 anni</p>
                      <ul>
                        <li>
                          <Ic id="ge-carte" /> <span>6 referti in fila dal 2024, con l’intervallo del laboratorio accanto</span>
                        </li>
                        <li>
                          <Ic id="ge-calendario" /> <span>Prossima visita: cardiologo, giovedì; promemoria tre giorni prima</span>
                        </li>
                        <li>
                          <Ic id="ge-medicine" /> <span>Diario della pressione: 14 misure nell’ultimo mese</span>
                        </li>
                        <li>
                          <Ic id="domande" /> <span>Il foglio per la visita, con le domande e gli ultimi numeri</span>
                        </li>
                      </ul>
                      <p className="ge-esempio-nota">Un esempio per far vedere com’è: Rita è un personaggio inventato. La scheda vera si prova nella demo, con referti inventati.</p>
                      <div className="ht-azioni">
                        <Link prefetch={false} href="/famiglia#piano" className="ht-btn">
                          Scopri il piano <Ic id="go" className="ht-ic" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            ) : null}

            <section id="lontano" className="ht-sec" aria-labelledby="lontano-t">
              <div className="ht-wrap">
                <div className="ht-sec-h">
                  <p className="ht-kicker">Da lontano</p>
                  <h2 id="lontano-t">Se abiti in un’altra città</h2>
                  <p>Il Fascicolo con delega, le visite in collegamento, chi c’è sul posto e come dividersi i compiti.</p>
                </div>
                <ul className="st-collegati">
                  <li>
                    <Link prefetch={false} href={genitoreHref("abita-lontano")} className="sn-vai">
                      <span className="sn-vai-t">Seguirlo da lontano</span>
                      <span className="sn-vai-d">Delega sul Fascicolo, visite al telefono, una tabella di chi fa che cosa, il calendario.</span>
                      <span className="sn-vai-go" aria-hidden="true">
                        <Ic id="go" />
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link prefetch={false} href="/vicino-a-te#regione" className="sn-vai">
                      <span className="sn-vai-t">I servizi nella sua Regione</span>
                      <span className="sn-vai-d">ASL, CUP, Fascicolo sanitario e guardia medica di dove vive lui o lei.</span>
                      <span className="sn-vai-go" aria-hidden="true">
                        <Ic id="go" />
                      </span>
                    </Link>
                  </li>
                </ul>
                <div className="ml-allarme ge-112" data-testid="genitore-112">
                  <div className="ml-allarme-c ml-sos">
                    <p className="ml-allarme-h">
                      <span className="ml-allarme-ico" aria-hidden="true">
                        <Ic id="allarme" />
                      </span>
                      <span>Quando non aspettare</span>
                    </p>
                    <p className="ml-p">Se ti dice, o qualcuno ti racconta, che ha un dolore al petto, che fa fatica a parlare o a muovere un braccio, che è confuso all’improvviso o che respira male: chiama subito il 112, anche da lontano, e dai il suo indirizzo. Non scrivere a noi e non aspettare il medico di famiglia.</p>
                    <a className="ml-chiama" href="tel:112">
                      Chiama il 112
                    </a>
                  </div>
                </div>
              </div>
            </section>

            <SezioneStrumento id="domande" kicker="Domande frequenti" titolo="Le domande di chi segue un genitore">
              <div className="dr-faq ml-faq">
                {FAQ.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </SezioneStrumento>

            <Fonti fonti={FONTI} aggiornato={AGGIORNATO} regole="Questa sezione non fa diagnosi e non consiglia di cambiare medicine: tiene in ordine le carte e aiuta a fare le domande giuste. Regole e requisiti li decidono INPS, ASL, Comuni e giudice." />
          </div>
        }
        azioni={[
          { href: "#strumenti", label: "Gli strumenti", primary: true },
          { href: "/famiglia", label: "Il piano Famiglia" },
          { href: "/vicino-a-te", label: "I servizi vicino a te" },
        ]}
      />
    </>
  );
}
