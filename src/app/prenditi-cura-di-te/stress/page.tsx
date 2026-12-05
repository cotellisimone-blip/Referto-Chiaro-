import type { Metadata } from "next";
import { TemaPage, type TemaSezione } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import "@/components/strumenti-salute/strumenti.css";
import { Respiro } from "@/components/strumenti-salute/respiro";
import { FaqVisibili, SezioneStrumento } from "@/components/strumenti-salute/sezione";

export const metadata: Metadata = {
  title: "Stress: respiro guidato, pause e quando chiedere aiuto",
  description: "Che cosa aiuta davvero con lo stress di tutti i giorni, un respiro guidato di due minuti gratis e i segnali per cui parlarne con il medico.",
  alternates: { canonical: "/prenditi-cura-di-te/stress" },
};

/**
 * Stress (5/12/2026, «60 miglioramenti» 1.11). Le basi su cui la ricerca è d'accordo, un respiro guidato (4 secondi
 * dentro, 6 fuori) e una sezione «quando chiedere aiuto» ben in vista, con il 112. Il numero di Telefono Amico non è
 * scritto qui: rimandiamo al sito, che ha numero e orari aggiornati.
 */
const SEZIONI: TemaSezione[] = [
  {
    id: "che-cosa-aiuta",
    kicker: "Che cosa aiuta",
    titolo: "Le basi, quelle su cui la ricerca è d’accordo",
    testo: "Lo stress fa parte della vita. Quando dura a lungo, pesa su sonno, umore e corpo: questi gesti aiutano quasi tutti.",
    voci: [
      { titolo: "Muoversi", testo: "Anche una camminata di venti minuti abbassa la tensione.", href: "/prenditi-cura-di-te/movimento", go: "Il movimento" },
      { titolo: "Dormire", testo: "Orari regolari e una pausa dagli schermi prima di dormire.", href: "/prenditi-cura-di-te/sonno", go: "Il sonno" },
      { titolo: "Respirare piano", testo: "Un’espirazione più lunga dell’inspirazione aiuta il corpo a rallentare. Prova qui sotto." },
      { titolo: "Parlarne", testo: "Con una persona di fiducia, con il medico di famiglia, con uno psicologo." },
    ],
  },
];

const FAQ = [
  { q: "Il respiro lento serve davvero?", a: "Per molte persone sì: respirare piano, con l'espirazione più lunga, aiuta a calmare il battito e la tensione nel momento. Non sostituisce un aiuto quando lo stress dura o pesa molto." },
  { q: "Quando lo stress diventa un problema da portare al medico?", a: "Quando dura da settimane e toglie il sonno, l'appetito o la voglia di fare le cose di sempre, o quando compaiono attacchi di ansia, palpitazioni o pensieri che spaventano." },
  { q: "Gli integratori per lo stress funzionano?", a: "Per le sostanze vendute contro lo stress l'Unione europea non ha autorizzato frasi sulla salute, salvo poche vitamine e minerali per la stanchezza. Prima di prenderle, chiedi al medico o al farmacista: alcune interferiscono con i farmaci." },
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
        lead="Che cosa aiuta con lo stress di tutti i giorni, un respiro guidato da fare adesso e i segnali per cui chiedere aiuto. Gratis, senza registrarti."
        sezioni={SEZIONI}
        dopo={
          <>
            <SezioneStrumento id="respiro" kicker="Due minuti" titolo="Respira con il cerchio" testo="Quattro secondi dentro mentre il cerchio si allarga, sei secondi fuori mentre si stringe. Due minuti in tutto: puoi fermarti quando vuoi.">
              <Respiro />
            </SezioneStrumento>
            <SezioneStrumento id="aiuto" kicker="Quando chiedere aiuto" titolo="Non devi farcela da solo">
              <div className="ss-medico">
                <ul>
                  <li>
                    Se pensi di farti del male, o sei in pericolo adesso: chiama il <b>112</b>.
                  </li>
                  <li>Se lo stress dura da settimane, ti toglie il sonno o la voglia di fare le cose di sempre: parlane con il tuo medico di famiglia, che può indicarti uno psicologo del servizio pubblico.</li>
                  <li>
                    Se hai bisogno di parlare con qualcuno: <a href="https://www.telefonoamico.it" rel="noopener noreferrer" target="_blank">Telefono Amico Italia</a> ascolta per telefono e in chat; numero e orari sono sul suo sito.
                  </li>
                </ul>
              </div>
            </SezioneStrumento>
            <SezioneStrumento id="domande" kicker="Domande frequenti" titolo="Le domande sullo stress">
              <FaqVisibili faq={FAQ} />
            </SezioneStrumento>
          </>
        }
        azioni={[
          { href: "/prenditi-cura-di-te/sonno", label: "Il percorso del sonno", primary: true },
          { href: "/prenditi-cura-di-te/movimento", label: "Movimento" },
          { href: "/prenditi-cura-di-te", label: "Tutto Prenditi cura di te" },
        ]}
      />
    </>
  );
}
