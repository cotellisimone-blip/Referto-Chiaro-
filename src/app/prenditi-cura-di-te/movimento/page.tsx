import type { Metadata } from "next";
import { TemaPage, type TemaSezione } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import "@/components/strumenti-salute/strumenti.css";
import { ContaMinuti } from "@/components/strumenti-salute/movimento";
import { Programma14 } from "@/components/strumenti-salute/programma";
import { FaqVisibili, SezioneStrumento } from "@/components/strumenti-salute/sezione";

export const metadata: Metadata = {
  title: "Movimento: quanto muoversi, partendo da zero",
  description:
    "Quanta attività fisica serve secondo l’Organizzazione mondiale della sanità, come cominciare se parti da zero e un contatore gratis dei minuti della settimana.",
  alternates: { canonical: "/prenditi-cura-di-te/movimento" },
};

/**
 * Movimento (5/12/2026, «60 miglioramenti» 1.10). Le indicazioni dell'OMS 2020 per gli adulti, un contatore dei minuti
 * che resta sul telefono e un programma di 14 giorni. Niente schede di allenamento: con una malattia del cuore o dei
 * polmoni si parte dal medico.
 */
const SEZIONI: TemaSezione[] = [
  {
    id: "conta",
    kicker: "Quanto conta",
    titolo: "150 minuti a settimana: che cosa vuol dire",
    testo: "Per gli adulti l’Organizzazione mondiale della sanità indica da 150 a 300 minuti a settimana di attività moderata, oppure da 75 a 150 di attività intensa, più due giorni di esercizi per i muscoli.",
    voci: [
      { titolo: "Moderata", testo: "Ti scalda e ti fa respirare più in fretta, ma riesci ancora a parlare: camminare a passo svelto, andare in bici in piano, ballare." },
      { titolo: "Intensa", testo: "Riesci a dire solo poche parole: corsa, bici in salita, nuoto veloce. Un minuto intenso vale circa due moderati." },
      { titolo: "Muscoli", testo: "Due volte a settimana: esercizi con il peso del corpo, elastici, salire le scale, lavori in giardino." },
      { titolo: "Ogni minuto conta", testo: "Anche dieci minuti alla volta vanno bene. Stare meno seduti, alzandosi spesso, aiuta già." },
    ],
  },
  {
    id: "prima",
    kicker: "Prima di cominciare",
    titolo: "Se parti da zero",
    testo: "Comincia piano e aumenta un po’ alla volta. Con alcune condizioni è meglio sentire prima il medico.",
    voci: [
      { titolo: "Senti il medico prima se…", testo: "hai una malattia del cuore, dei polmoni o dei reni, il diabete in terapia, la pressione alta non controllata, o se sei in gravidanza." },
      { titolo: "Fermati e chiedi aiuto se…", testo: "durante lo sforzo senti dolore al petto, mancanza di fiato fuori misura, capogiri o battito molto irregolare. Se il dolore al petto non passa, chiama il 112." },
      { titolo: "Con più di 65 anni", testo: "Contano anche gli esercizi di equilibrio, tre volte a settimana: aiutano a prevenire le cadute." },
    ],
  },
];

const FAQ = [
  { q: "Camminare basta?", a: "Sì, camminare a passo svelto è attività moderata. 30 minuti per 5 giorni fanno i 150 minuti indicati dall'Organizzazione mondiale della sanità." },
  { q: "Devo fare 30 minuti di fila?", a: "No. Anche pochi minuti alla volta contano: tre passeggiate da dieci minuti valgono come una da trenta." },
  { q: "Quanti passi al giorno servono?", a: "Non c'è un numero ufficiale. Gli studi vedono benefici già sotto i 10.000 passi, e i benefici crescono con i passi in più, soprattutto per chi parte da poco." },
  { q: "Ho più di 65 anni: cambia qualcosa?", a: "Le indicazioni sono le stesse, con in più gli esercizi di equilibrio e di forza almeno tre volte a settimana. Se hai una malattia cronica, parti da quello che il medico ti consiglia." },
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
        lead="Quanto muoversi secondo l’Organizzazione mondiale della sanità, come cominciare se parti da zero e un contatore dei minuti della settimana. Gratis, e resta sul tuo telefono."
        sezioni={SEZIONI}
        dopo={
          <>
            <SezioneStrumento id="contatore" kicker="Strumento gratis" titolo="Quanti minuti questa settimana?" testo="Aggiungi i minuti quando ti muovi: il contatore riparte ogni lunedì. Resta su questo telefono.">
              <ContaMinuti />
            </SezioneStrumento>
            <SezioneStrumento id="quattordici-giorni" kicker="Due settimane" titolo="Due settimane per cominciare" testo="Un piccolo passo ogni due giorni, da segnare con un tocco.">
              <Programma14
                chiave="movimento"
                titolo="14 giorni di movimento"
                gesti={[
                  "Dieci minuti a piedi, a passo normale.",
                  "Dieci minuti a passo svelto, e le scale al posto dell’ascensore.",
                  "Quindici minuti a passo svelto; alzati dalla sedia ogni ora.",
                  "Venti minuti a passo svelto, più dieci alzate dalla sedia.",
                  "Venti minuti, e qualche esercizio con un elastico o con il peso del corpo.",
                  "Venticinque minuti, anche in due volte.",
                  "Trenta minuti: sei al ritmo dei 150 a settimana.",
                ]}
              />
            </SezioneStrumento>
            <SezioneStrumento id="domande" kicker="Domande frequenti" titolo="Le domande sul movimento">
              <FaqVisibili faq={FAQ} />
            </SezioneStrumento>
          </>
        }
        azioni={[
          { href: "/prenditi-cura-di-te/sonno", label: "Il percorso del sonno", primary: true },
          { href: "/prevenzione/alimentazione", label: "Alimentazione" },
          { href: "/prenditi-cura-di-te/stress", label: "Stress e respiro" },
        ]}
      />
    </>
  );
}
