import type { Metadata } from "next";
import Link from "next/link";
import { TemaPage } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import { Ic } from "@/components/home-b/simboli";
import { Fonti } from "@/components/sonno/pagina";
import { MovimentoPorte } from "@/components/movimento/pagina";
import { MovimentoSimboli } from "@/components/movimento/simboli";
import { SchedeEsercizi } from "@/components/movimento/esercizi";
import { PromemoriaMovimento, QuantoSeduto, SettimanaMovimento, TestDelParlare } from "@/components/movimento/strumenti";
import { SezioneStrumento } from "@/components/strumenti-salute/sezione";
import { movimentoHref } from "@/content/movimento";
import "@/components/stress/stress.css";
import "@/components/movimento/movimento.css";

export const metadata: Metadata = {
  title: "Movimento: da dove partire, percorso ed esercizi",
  description: "Da dove partire, un percorso gratuito di otto settimane, esercizi disegnati e il movimento con pressione alta, diabete, mal di schiena.",
  alternates: { canonical: "/prenditi-cura-di-te/movimento" },
};

/**
 * Movimento (12/12/2026, «sezione più debole», 20 punti; prima versione 5/12/2026). In cima da dove partire; poi le porte
 * per situazione, il percorso di otto settimane, «Movimento con…», gli strumenti (la settimana con «che cosa conta» e i
 * passi, il test del parlare, le ore seduti, gli esercizi disegnati, i promemoria), perché funziona, il movimento nella
 * giornata, dove muoversi vicino a te, le domande frequenti, le fonti. Bozza finché un medico dello sport o un fisiatra
 * non firma.
 */

const AGGIORNATO = "2026-12-12";

const PERCHE: { ico: string; t: string; d: string; href: string; go: string }[] = [
  { ico: "mo-cuore", t: "Cuore e pressione", d: "Il cuore pompa più sangue a ogni battito e i vasi diventano più elastici: la pressione scende un poco.", href: movimentoHref("con-la-pressione-alta"), go: "Con la pressione alta" },
  { ico: "mo-glicemia", t: "Glicemia", d: "I muscoli che lavorano usano lo zucchero del sangue, anche per ore dopo una camminata.", href: movimentoHref("con-il-diabete"), go: "Con il diabete" },
  { ico: "mo-perche", t: "Umore e stress", d: "Il movimento consuma gli ormoni dello stress: dopo venti minuti molte persone si sentono più calme.", href: "/prenditi-cura-di-te/stress", go: "Stress e respiro" },
  { ico: "mo-settimane", t: "Sonno", d: "Chi si muove di giorno si addormenta prima e dorme più profondo, purché non a ridosso del letto.", href: "/prenditi-cura-di-te/sonno", go: "Il sonno" },
  { ico: "mo-ossa", t: "Ossa e muscoli", d: "Il carico e la forza rallentano la perdita di muscoli e ossa che comincia dopo i trent'anni.", href: movimentoHref("con-l-osteoporosi"), go: "Ossa fragili" },
  { ico: "mo-equilibrio", t: "Equilibrio e autonomia", d: "Forza ed equilibrio allenati riducono le cadute, la prima causa di perdita di autonomia dopo i 65 anni.", href: movimentoHref("equilibrio-e-cadute"), go: "Equilibrio e cadute" },
];

const GIORNATA: { t: string; d: string; href: string }[] = [
  { t: "Se lavori seduto", d: "Alzati ogni 30–60 minuti, telefonate in piedi, le scale per un piano. Dieci minuti a piedi a pranzo.", href: movimentoHref("lavoro-seduto") },
  { t: "Se hai figli piccoli", d: "Al parco cammini o giochi invece di sederti; il passeggino a passo svelto conta come attività moderata.", href: movimentoHref("ho-poco-tempo") },
  { t: "Se esci poco di casa", d: "Marcia sul posto con la musica, le scale del condominio, gli esercizi con la sedia.", href: movimentoHref("non-esco-di-casa") },
  { t: "D'inverno", d: "Cammina nelle ore di luce, in un centro commerciale quando piove; la forza si fa in casa tutto l'anno.", href: movimentoHref("non-esco-di-casa") },
];

const COLLEGATI = [
  { href: "/lettura-referti", t: "Dopo un referto", d: "Glicemia, colesterolo o pressione alti? Il movimento è tra le prime cose da chiedere al medico." },
  { href: "/malattie/pressione-alta", t: "Pressione alta", d: "Come misurarla bene a casa e il diario, accanto a quello del movimento." },
  { href: "/prevenzione/alimentazione", t: "Alimentazione", d: "Il percorso in dodici tappe: muoversi e mangiare bene vanno insieme." },
];

const FAQ = [
  { q: "Quanto movimento serve davvero?", a: "Per l'OMS gli adulti dovrebbero fare da 150 a 300 minuti a settimana di attività moderata, oppure da 75 a 150 di attività intensa, più due giorni di esercizi per i muscoli. Dopo i 65 anni si aggiungono esercizi di equilibrio tre volte a settimana. Ma anche meno di così porta benefici: ogni minuto conta." },
  { q: "Camminare basta?", a: "Sì, camminare a passo svelto è attività moderata: 30 minuti per 5 giorni fanno i 150 minuti indicati. Per i muscoli e l'equilibrio servono anche esercizi di forza, che si fanno a casa con una sedia." },
  { q: "Devo fare 30 minuti di fila?", a: "No. Le linee guida del 2020 dicono che anche pochi minuti alla volta contano: tre camminate da dieci minuti valgono come una da trenta." },
  { q: "Quanti passi al giorno servono?", a: "Non c'è un numero ufficiale. Gli studi più recenti vedono benefici importanti già intorno ai 7.000 passi al giorno rispetto ai 2.000, e il guadagno più grande lo ha chi parte da pochi passi." },
  { q: "Come capisco se sto andando abbastanza forte?", a: "Con il test del parlare: se parli in frasi intere ma non riesci a cantare, l'attività è moderata. Se dici solo poche parole alla volta, è intensa e ogni minuto vale doppio." },
  { q: "Devo fare una visita prima di cominciare?", a: "Per camminare e aumentare piano, chi sta bene di solito no. Con una malattia del cuore, dei polmoni o dei reni, il diabete in cura, la pressione non controllata, sintomi sotto sforzo o in gravidanza, è bene parlarne prima con il medico." },
  { q: "Ho più di 65 anni: cambia qualcosa?", a: "Le indicazioni sono le stesse, con in più gli esercizi di equilibrio e di forza almeno tre volte a settimana. Con una malattia cronica, parti da quello che il medico ti consiglia." },
  { q: "Che cosa sono l'AFA e i gruppi di cammino?", a: "I gruppi di cammino sono camminate gratuite guidate da volontari, organizzate da molte ASL e ATS. L'attività fisica adattata (AFA) è un corso in palestre convenzionate per chi ha disturbi cronici come mal di schiena o artrosi. Chiedi al medico o al distretto della tua ASL." },
];

const FONTI = [
  { ente: "Organizzazione mondiale della sanità (OMS)", titolo: "Guidelines on physical activity and sedentary behaviour (2020)", url: "https://www.who.int/publications/i/item/9789240015128" },
  { ente: "Ministero della Salute", titolo: "Prime linee di indirizzo nazionali sull'attività fisica", url: "https://www.salute.gov.it/new/it/news-e-media/notizie/prime-linee-di-indirizzo-nazionali-sullattivita-fisica/" },
  { ente: "Istituto superiore di sanità (EpiCentro)", titolo: "Linee di indirizzo 2021 sull'attività fisica", url: "https://www.epicentro.iss.it/attivita_fisica/linee-indirizzo-2021" },
  { ente: "CDC", titolo: "How to measure physical activity intensity", url: "https://www.cdc.gov/physical-activity-basics/measuring/index.html" },
  { ente: "The Lancet Public Health (PubMed)", titolo: "Daily steps and health outcomes in adults: dose-response meta-analysis (2025)", url: "https://pubmed.ncbi.nlm.nih.gov/40713949/" },
  { ente: "NHS", titolo: "Why we should sit less", url: "https://www.nhs.uk/live-well/exercise/why-sitting-too-much-is-bad-for-us/" },
  { ente: "NHS", titolo: "Physical activity guidelines for older adults", url: "https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-older-adults/" },
];

export default function MovimentoPage() {
  return (
    <>
      <PageLd path="/prenditi-cura-di-te/movimento" meta={metadata} name="Movimento" trail={[{ name: "Prenditi cura di te", path: "/prenditi-cura-di-te" }]} faq={FAQ} />
      <TemaPage
        tono="mo"
        icona="mo"
        genitore={{ href: "/prenditi-cura-di-te", label: "Prenditi cura di te" }}
        kicker="Movimento"
        titolo="Muoversi di più,"
        em="partendo da dove sei."
        lead="Due minuti per capire da dove partire, un percorso di otto settimane su tre livelli, esercizi disegnati da fare a casa e il movimento con pressione alta, diabete, schiena o ginocchio. Gratis, e resta sul tuo telefono."
        bozzaTesto="Bozza: questi testi li rileggerà e firmerà un medico dello sport o un fisiatra prima della pubblicazione. Sono informazioni generali, non una scheda di allenamento per te."
        inCima={
          <div className="ht-azioni st-cima-azioni">
            <Link prefetch={false} href={movimentoHref("autovalutazione-da-dove-parti")} className="ht-btn" data-testid="movimento-comincia">
              Da dove parto? Due minuti <Ic id="go" className="ht-ic" />
            </Link>
            <a href="#settimana" className="ht-btn ht-btn-line">
              Segna i minuti di oggi
            </a>
          </div>
        }
        sezioni={[]}
        prima={
          <div className="ml sn mo">
            <MovimentoPorte />
          </div>
        }
        dopo={
          <div className="ml sn mo">
            <MovimentoSimboli />
            <SezioneStrumento id="settimana" kicker="Strumento gratis · che cosa conta" titolo="La tua settimana di movimento" testo="Scegli che cosa hai fatto e per quanti minuti: il sito sa se è leggero, moderato o intenso e fa il conto dei 150. Ci sono anche i passi del telefono e il riepilogo della domenica.">
              <SettimanaMovimento />
            </SezioneStrumento>

            <SezioneStrumento id="intensita" kicker="Il test del parlare" titolo="Moderato o intenso? Te lo dice il fiato" testo="Prova a parlare mentre ti muovi, o segna quanta fatica senti da 0 a 10.">
              <TestDelParlare />
            </SezioneStrumento>

            <SezioneStrumento id="seduto" kicker="Quanto stai seduto" titolo="Le ore sulla sedia, sommate" testo="Lavoro, tragitti, tavola, divano, schermi: segna le ore di un giorno normale e scopri dove toglierne un po’.">
              <QuantoSeduto />
            </SezioneStrumento>

            <SchedeEsercizi id="esercizi" titolo="Sei esercizi di forza, disegnati" ids={["sedia", "muro", "punte", "ponte", "rematore", "gamba-laterale"]} />

            <SchedeEsercizi id="equilibrio" titolo="Tre esercizi di equilibrio" ids={["un-piede", "tallone-punta", "marcia"]} />

            <section id="perche" className="ht-sec" aria-labelledby="perche-t">
              <div className="ht-wrap">
                <div className="ht-sec-h">
                  <p className="ht-kicker">Perché funziona</p>
                  <h2 id="perche-t">Che cosa succede nel corpo</h2>
                  <p>Alcuni effetti arrivano subito, altri dopo settimane. Tutti partono dal primo passo.</p>
                </div>
                <ul className="st-gesti">
                  {PERCHE.map((g) => (
                    <li key={g.t} className="st-gesto">
                      <span className="st-gesto-ico" aria-hidden="true">
                        <Ic id={g.ico} />
                      </span>
                      <p className="st-gesto-t">{g.t}</p>
                      <p className="st-gesto-d">{g.d}</p>
                      <Link prefetch={false} href={g.href} className="st-gesto-a">
                        {g.go}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="ht-azioni">
                  <Link prefetch={false} href={movimentoHref("perche-funziona")} className="ht-btn ht-btn-line">
                    Perché funziona, spiegato
                  </Link>
                </p>
              </div>
            </section>

            <section id="giornata" className="ht-sec" aria-labelledby="giornata-t">
              <div className="ht-wrap">
                <div className="ht-sec-h">
                  <p className="ht-kicker">Nella giornata</p>
                  <h2 id="giornata-t">Il movimento dentro la tua vita</h2>
                </div>
                <ul className="st-collegati">
                  {GIORNATA.map((c) => (
                    <li key={c.t}>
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

            <SezioneStrumento id="promemoria" kicker="Promemoria" titolo="Un avviso nei giorni del movimento" testo="Scegli i giorni e l’ora: il promemoria va nel calendario del tuo telefono, con il riepilogo della domenica sera se vuoi.">
              <PromemoriaMovimento />
            </SezioneStrumento>

            <section id="vicino" className="ht-sec" aria-labelledby="vicino-t">
              <div className="ht-wrap">
                <div className="ht-sec-h">
                  <p className="ht-kicker">In compagnia</p>
                  <h2 id="vicino-t">Dove muoversi vicino a te</h2>
                  <p>Molte ASL e ATS organizzano gruppi di cammino gratuiti e corsi di attività fisica adattata (AFA) per chi ha mal di schiena, artrosi o altri disturbi cronici. Chi si muove in gruppo smette meno spesso.</p>
                </div>
                <div className="ht-azioni">
                  <Link prefetch={false} href="/vicino-a-te#muoversi" className="ht-btn">
                    Come trovarli nella tua Regione <Ic id="go" className="ht-ic" />
                  </Link>
                </div>
              </div>
            </section>

            <section id="collegati" className="ht-sec" aria-labelledby="collegati-t">
              <div className="ht-wrap">
                <div className="ht-sec-h">
                  <p className="ht-kicker">Il movimento tocca anche</p>
                  <h2 id="collegati-t">Referti, pressione, alimentazione</h2>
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

            <SezioneStrumento id="domande" kicker="Domande frequenti" titolo="Le domande sul movimento">
              <div className="dr-faq ml-faq">
                {FAQ.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </SezioneStrumento>

            <Fonti fonti={FONTI} aggiornato={AGGIORNATO} regole="Questa pagina spiega e non fa diagnosi; non è una scheda di allenamento né una cura. Con una malattia, il quanto e il come li decide il tuo medico o il fisioterapista." />
          </div>
        }
        azioni={[
          { href: movimentoHref("percorso-otto-settimane"), label: "Il percorso di otto settimane", primary: true },
          { href: "/area-personale/diari/movimento", label: "Diario del movimento" },
          { href: "/prenditi-cura-di-te", label: "Tutto Prenditi cura di te" },
        ]}
      />
    </>
  );
}
