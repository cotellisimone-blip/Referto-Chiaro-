import type { Metadata } from "next";
import Link from "next/link";
import { TemaPage } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import { Ic } from "@/components/home-b/simboli";
import { Fonti } from "@/components/sonno/pagina";
import { AiutoBox, AiutoSubito, StressPorte } from "@/components/stress/pagina";
import { StressSimboli } from "@/components/stress/simboli";
import { GuidaTempo, PAUSA, PromemoriaPausa, RILASSAMENTO, RespiroGuidato } from "@/components/stress/strumenti";
import { SezioneStrumento } from "@/components/strumenti-salute/sezione";
import { stressHref } from "@/content/stress";
import "@/components/stress/stress.css";

export const metadata: Metadata = {
  title: "Come gestire lo stress: respiro, percorso e aiuto",
  description: "Come gestire lo stress: respiro guidato, rilassamento, un percorso di due settimane, il diario e quando chiedere aiuto per ansia o burnout. Gratis.",
  alternates: { canonical: "/prenditi-cura-di-te/stress" },
};

/**
 * Stress (11/12/2026, «sezione più debole», 20 punti; prima versione 5/12/2026). In cima l'aiuto subito; poi le porte
 * per problema, il percorso «Rallentare» di due settimane, gli strumenti (respiro completo, rilassamento muscolare,
 * pausa in ufficio con promemoria nel calendario), che cosa aiuta e perché, chi chiamare, le domande frequenti, le fonti.
 * Il numero di Telefono Amico non è scritto qui: rimandiamo al sito, che ha numero e orari aggiornati.
 */

const AGGIORNATO = "2026-12-11";

const GESTI: { ico: string; t: string; quanto: string; d: string; href?: string; go?: string }[] = [
  {
    ico: "st-respiro",
    t: "Respirare piano",
    quanto: "Due minuti, quando serve",
    d: "Un’espirazione più lunga dell’inspirazione rallenta il battito: è il freno naturale del corpo. Funziona nel momento, anche in coda o prima di una visita.",
    href: "#respiro",
    go: "Prova adesso",
  },
  {
    ico: "st-batteria",
    t: "Muoversi",
    quanto: "Venti minuti, quasi ogni giorno",
    d: "Una camminata a passo svelto consuma gli ormoni dello stress e migliora il sonno. Non serve la palestra: conta la regolarità.",
    href: "/prenditi-cura-di-te/movimento",
    go: "Il movimento",
  },
  {
    ico: "st-pensieri",
    t: "Dormire con orari regolari",
    quanto: "Sette ore, stessa sveglia",
    d: "Lo stress ruba sonno e il sonno corto alza lo stress. Spezzare il giro parte dalla sveglia alla stessa ora, anche nel fine settimana.",
    href: "/prenditi-cura-di-te/sonno",
    go: "Il sonno",
  },
  {
    ico: "st-mano",
    t: "Parlarne con qualcuno",
    quanto: "Una telefonata, un caffè",
    d: "Dire ad alta voce che cosa pesa lo rende più piccolo. Una persona di fiducia, il medico di famiglia, uno psicologo: non serve aspettare di stare molto male.",
    href: "#aiuto",
    go: "Chi chiamare",
  },
  {
    ico: "st-vasetto",
    t: "Scegliere che cosa lasciare",
    quanto: "Una cosa a settimana",
    d: "Lo stress cresce quando le richieste superano le forze. Scrivere le cose da fare e toglierne o rimandarne una è un gesto concreto, non una sconfitta.",
    href: stressHref("non-riesco-a-staccare"),
    go: "Quando non riesci a staccare",
  },
  {
    ico: "st-onda",
    t: "Meno caffè, alcol e schermi la sera",
    quanto: "Dal pomeriggio in poi",
    d: "Caffeina e alcol sembrano aiutare ma agitano il sonno; le notizie e i messaggi a letto tengono la mente accesa. Un’ora senza schermo prima di dormire fa differenza.",
    href: stressHref("penso-troppo-la-sera"),
    go: "Quando pensi troppo la sera",
  },
];

const COLLEGATI = [
  { href: "/malattie/mal-di-testa", t: "Mal di testa", d: "La cefalea tensiva è la più legata allo stress. Il diario aiuta a vedere il legame." },
  { href: "/malattie/pressione-alta", t: "Pressione alta", d: "Lo stress la alza nel momento: misurarla bene a casa evita falsi allarmi." },
  { href: "/prenditi-cura-di-te/sonno", t: "Sonno", d: "Porte per problema, autovalutazioni e un percorso di due settimane." },
];

const FAQ = [
  { q: "Come gestire lo stress di tutti i giorni?", a: "Le basi su cui la ricerca è d'accordo sono poche e semplici: muoversi quasi ogni giorno, dormire con orari regolari, respirare piano quando la tensione sale, parlarne con qualcuno e togliere qualcosa dalla lista quando è troppo piena. Il percorso di due settimane le mette in fila, un gesto al giorno." },
  { q: "Il respiro lento serve davvero?", a: "Per molte persone sì: respirare piano, con l'espirazione più lunga, aiuta a calmare il battito e la tensione nel momento. Non sostituisce un aiuto quando lo stress dura o pesa molto." },
  { q: "Che differenza c'è tra stress, ansia e burnout?", a: "Lo stress è la risposta a una pressione e di solito cala quando la pressione passa. L'ansia è una preoccupazione che resta anche senza un motivo chiaro e può diventare un disturbo da curare. Il burnout, per l'OMS, riguarda il lavoro: esaurimento, distacco e senso di non farcela. Solo un medico o uno psicologo può dire di che cosa si tratta." },
  { q: "Ansia: che cosa fare nel momento?", a: "Fermarsi, appoggiare i piedi a terra, respirare piano con l'espirazione più lunga per due minuti, guardare intorno e nominare cinque cose che vedi. Se l'ansia torna spesso, toglie il sonno o arrivano attacchi improvvisi con palpitazioni, parlane con il medico." },
  { q: "Quali sono i segni del burnout?", a: "Stanchezza che il riposo non toglie, distacco dal lavoro e dalle persone, senso di non riuscire più a fare bene le cose. Il test sul lavoro in questa sezione aiuta a raccontarlo al medico; non è una diagnosi." },
  { q: "Quando lo stress diventa un problema da portare al medico?", a: "Quando dura da settimane e toglie il sonno, l'appetito o la voglia di fare le cose di sempre, o quando compaiono attacchi di ansia, palpitazioni o pensieri che spaventano. Se pensi di farti del male, chiama subito il 112." },
  { q: "Gli integratori per lo stress funzionano?", a: "Per le sostanze vendute contro lo stress l'Unione europea non ha autorizzato frasi sulla salute, salvo poche vitamine e minerali per la stanchezza. Alcune, come l'ashwagandha, hanno dato problemi al fegato in casi rari. Prima di prenderle chiedi al medico o al farmacista: alcune interferiscono con i farmaci." },
  { q: "Lo psicologo si può avere con il servizio pubblico?", a: "Sì: il medico di famiglia può indirizzarti al consultorio o al Centro di salute mentale della tua ASL. Quando il bando INPS è aperto, il bonus psicologo aiuta a pagare le sedute private, secondo l'ISEE." },
];

const FONTI = [
  { ente: "Organizzazione mondiale della sanità (OMS)", titolo: "Stress: domande e risposte", url: "https://www.who.int/news-room/questions-and-answers/item/stress" },
  { ente: "Organizzazione mondiale della sanità (OMS)", titolo: "Doing What Matters in Times of Stress: guida illustrata", url: "https://www.who.int/publications/i/item/9789240003927" },
  { ente: "NHS", titolo: "10 stress busters", url: "https://www.nhs.uk/conditions/stress-anxiety-depression/ways-relieve-stress/" },
  { ente: "NHS", titolo: "Breathing exercises for stress", url: "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/" },
  { ente: "NHS inform (Scozia)", titolo: "Progressive muscle relaxation", url: "https://www.nhsinform.scot/healthy-living/mental-wellbeing/breathing-and-relaxation-exercises/progressive-muscle-relaxation" },
  { ente: "Organizzazione mondiale della sanità (OMS)", titolo: "Burn-out an «occupational phenomenon»: ICD-11", url: "https://www.who.int/news-room/detail/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases" },
  { ente: "INPS", titolo: "Contributo per le spese di psicoterapia (bonus psicologo)", url: "https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.contributo-per-sostenere-le-spese-relative-a-sessioni-di-psicoterapia-bonus-psicologo.html" },
];

export default function StressPage() {
  return (
    <>
      <PageLd path="/prenditi-cura-di-te/stress" meta={metadata} name="Stress" trail={[{ name: "Prenditi cura di te", path: "/prenditi-cura-di-te" }]} faq={FAQ} />
      <TemaPage
        tono="st"
        icona="st"
        kicker="Stress"
        titolo="Rallentare,"
        em="anche solo due minuti."
        lead="Come gestire lo stress di tutti i giorni: un respiro da fare adesso, un percorso di due settimane, un diario da portare al medico e chi chiamare quando pesa troppo. Gratis, senza registrarti."
        genitore={{ href: "/prenditi-cura-di-te", label: "Prenditi cura di te" }}
        bozzaTesto="Bozza: questi testi li rileggerà e firmerà uno psicologo o uno psichiatra prima della pubblicazione. Sono informazioni generali, non indicazioni per il tuo caso."
        inCima={
          <>
            <AiutoSubito href="#aiuto" />
            <div className="ht-azioni st-cima-azioni">
              <Link prefetch={false} href={stressHref("percorso-due-settimane")} className="ht-btn" data-testid="stress-comincia">
                Comincia il percorso <Ic id="go" className="ht-ic" />
              </Link>
              <a href="#respiro" className="ht-btn ht-btn-line">
                Respira due minuti
              </a>
            </div>
          </>
        }
        sezioni={[]}
        prima={
          <div className="ml sn st">
            <StressPorte />
          </div>
        }
        dopo={
          <div className="ml sn st">
            <StressSimboli />
            <section id="respiro" className="ht-sec ss-sez" aria-labelledby="respiro-titolo">
              <div className="ht-wrap st-strum">
                <div className="ht-sec-h st-strum-h">
                  <p className="ht-kicker">Due minuti · adesso</p>
                  <h2 id="respiro-titolo">Respira con il cerchio</h2>
                  <p>Il cerchio si allarga mentre inspiri e si stringe mentre espiri. Scegli il ritmo e la durata; con la vibrazione puoi farlo a occhi chiusi.</p>
                </div>
                <RespiroGuidato />
              </div>
            </section>

            <section id="che-cosa-aiuta" className="ht-sec" aria-labelledby="che-cosa-aiuta-t">
              <div className="ht-wrap">
                <div className="ht-sec-h">
                  <p className="ht-kicker">Che cosa aiuta</p>
                  <h2 id="che-cosa-aiuta-t">Sei gesti, con il perché</h2>
                  <p>Lo stress fa parte della vita. Quando dura a lungo pesa su sonno, umore e corpo: questi gesti aiutano quasi tutti, e nessuno costa niente.</p>
                </div>
                <ul className="st-gesti">
                  {GESTI.map((g) => (
                    <li key={g.t} className="st-gesto">
                      <span className="st-gesto-ico" aria-hidden="true">
                        <Ic id={g.ico} />
                      </span>
                      <p className="st-gesto-t">{g.t}</p>
                      <p className="st-gesto-q">{g.quanto}</p>
                      <p className="st-gesto-d">{g.d}</p>
                      {g.href ? (
                        g.href.startsWith("#") ? (
                          <a href={g.href} className="st-gesto-a">
                            {g.go}
                          </a>
                        ) : (
                          <Link prefetch={false} href={g.href} className="st-gesto-a">
                            {g.go}
                          </Link>
                        )
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section id="rilassamento" className="ht-sec ss-sez" aria-labelledby="rilassamento-titolo">
              <div className="ht-wrap st-strum">
                <div className="ht-sec-h st-strum-h">
                  <p className="ht-kicker">Quattro minuti · per il corpo</p>
                  <h2 id="rilassamento-titolo">Sciogliere la tensione, muscolo per muscolo</h2>
                  <p>Stringi un gruppo di muscoli per cinque secondi, poi lascia andare per dieci, dai piedi alla fronte. È il rilassamento muscolare progressivo delle guide del servizio sanitario scozzese. Se un punto fa male, saltalo.</p>
                </div>
                <GuidaTempo id="rilassamento" passi={RILASSAMENTO} titolo="Rilassamento muscolare" />
              </div>
            </section>

            <section id="pausa" className="ht-sec ss-sez" aria-labelledby="pausa-titolo">
              <div className="ht-wrap st-strum">
                <div className="ht-sec-h st-strum-h">
                  <p className="ht-kicker">Cinque minuti · in ufficio o a casa</p>
                  <h2 id="pausa-titolo">Una pausa vera, alla scrivania</h2>
                  <p>Spalle, collo, occhi, respiro e un bicchiere d’acqua: si fa seduti, senza che nessuno se ne accorga. E se vuoi, un promemoria nel calendario ti ricorda di farla.</p>
                </div>
                <GuidaTempo id="pausa" passi={PAUSA} titolo="Pausa di cinque minuti" />
                <PromemoriaPausa />
              </div>
            </section>

            <section id="collegati" className="ht-sec" aria-labelledby="collegati-t">
              <div className="ht-wrap">
                <div className="ht-sec-h">
                  <p className="ht-kicker">Lo stress tocca anche</p>
                  <h2 id="collegati-t">Testa, pressione, notti</h2>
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

            <SezioneStrumento id="aiuto" kicker="Quando chiedere aiuto" titolo="Non serve farcela da solo" testo="Chi chiamare, dal pericolo di adesso al primo passo per parlarne con qualcuno.">
              <AiutoBox />
            </SezioneStrumento>

            <SezioneStrumento id="domande" kicker="Domande frequenti" titolo="Le domande sullo stress">
              <div className="dr-faq ml-faq">
                {FAQ.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </SezioneStrumento>

            <Fonti
              fonti={FONTI}
              aggiornato={AGGIORNATO}
              regole="Questa pagina spiega e non fa diagnosi; non indica cure, farmaci, dosi né integratori. Gli esercizi sono di rilassamento, non una terapia."
            />
          </div>
        }
        azioni={[
          { href: stressHref("percorso-due-settimane"), label: "Il percorso di due settimane", primary: true },
          { href: "/area-personale/diari/stress", label: "Diario dello stress" },
          { href: "/prenditi-cura-di-te", label: "Tutto Prenditi cura di te" },
        ]}
      />
    </>
  );
}
