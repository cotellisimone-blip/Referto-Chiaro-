import Link from "next/link";
import type { Metadata } from "next";
import { TemaPage, type TemaSezione } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import "@/components/strumenti-salute/strumenti.css";
import { ContaFibre } from "@/components/strumenti-salute/fibre";
import { Programma14 } from "@/components/strumenti-salute/programma";
import { FaqVisibili, SezioneStrumento } from "@/components/strumenti-salute/sezione";

const FAQ = [
  { q: "Quante fibre servono in un giorno?", a: "Per un adulto le linee guida indicano almeno 25 grammi al giorno. In Italia molte persone ne mangiano meno: legumi, cereali integrali, verdura e frutta sono il modo più semplice per arrivarci." },
  { q: "Se aumento le fibre, devo farlo piano?", a: "Sì: aumentarle all'improvviso può dare gonfiore. Meglio una porzione in più ogni pochi giorni, bevendo abbastanza acqua." },
  { q: "Prebiotici, probiotici, simbiotici e postbiotici: che differenza c'è?", a: "I prebiotici sono fibre che nutrono i batteri; i probiotici sono microrganismi vivi; i simbiotici mettono insieme i due; i postbiotici sono sostanze prodotte dai batteri o batteri non più vivi. Gli studi sono diversi per ognuno." },
  { q: "Lo yogurt basta come probiotico?", a: "Lo yogurt contiene fermenti vivi ed è un buon alimento. Un probiotico in senso stretto è un ceppo preciso, studiato, in quantità definita: se ti serve, chiedilo al medico o al farmacista." },
  { q: "Quando è il caso di sentire il medico?", a: "Con sangue nelle feci, diarrea o stitichezza che durano settimane, dolore che non passa o perdita di peso senza volerlo. Con feci nere come catrame o sangue abbondante, il 112." },
];

export const metadata: Metadata = {
  title: "Intestino: fibre, fermentati, probiotici",
  description: "Che cos’è il microbiota, che cosa dice la ricerca su fibre, fermentati e probiotici, e quali segnali portare al medico. Informazioni generali, senza promesse.",
  alternates: { canonical: "/prevenzione/intestino-e-microbiota" },
};

/**
 * Tessera «Intestino e microbiota» della home «chiara e scura» (19/11/2026). Il titolo è la frase prudente approvata da
 * Simone: «Equilibrio intestinale: fibre, fermentati, probiotici». Niente promesse sul microbiota (molti legami sono
 * osservati, non dimostrati), niente dosi, e i segnali per cui sentire il medico ben in vista.
 */
const SEZIONI: TemaSezione[] = [
  {
    id: "microbiota",
    kicker: "Il microbiota",
    titolo: "Un ecosistema che la ricerca studia da poco",
    testo: "Nell’intestino vivono moltissimi microrganismi: insieme formano il microbiota. Se ne sa sempre di più, e molte domande sono ancora aperte.",
    voci: [
      { titolo: "Che cos’è", testo: "L’insieme di batteri e altri microrganismi che vivono nell’intestino. Cambia da persona a persona, e nel corso della vita." },
      { titolo: "Che cosa lo cambia", testo: "Quello che mangi, alcuni farmaci come gli antibiotici, l’età, il sonno, il movimento." },
      { titolo: "Che cosa non sappiamo ancora", testo: "Molti legami tra microbiota e salute sono stati osservati, ma non ancora dimostrati. Diffida di chi promette risultati." },
    ],
  },
  {
    id: "a-tavola",
    kicker: "A tavola",
    titolo: "Fibre e cibi fermentati",
    testo: "Le linee guida italiane per una sana alimentazione mettono le fibre tra le basi di una dieta varia.",
    voci: [
      { titolo: "Fibre", testo: "Si trovano in verdura, frutta, legumi, cereali integrali e frutta secca." },
      { titolo: "Cibi fermentati", testo: "Yogurt, kefir e altri alimenti fermentati contengono microrganismi vivi. Gli studi sono interessanti, ma ancora limitati." },
      { titolo: "Acqua e movimento", testo: "Bere a sufficienza e muoversi ogni giorno aiutano anche la regolarità dell’intestino." },
    ],
  },
  {
    id: "probiotici",
    kicker: "Probiotici",
    titolo: "Probiotici: che cosa sono, e quando parlarne",
    testo: "Sono microrganismi vivi che si trovano in alcuni integratori e alimenti. Non sono tutti uguali: ogni ceppo ha i suoi studi.",
    voci: [
      { titolo: "Probiotici", testo: "Che cosa dice la ricerca, ceppo per ceppo, e quando chiedere al medico o al farmacista.", href: "/integratori/probiotici", go: "Leggi la scheda" },
      { titolo: "Prebiotici", testo: "Sono fibre che fanno da nutrimento ai batteri dell’intestino. Si trovano per esempio in cipolle, porri, asparagi." },
      { titolo: "Durante un antibiotico", testo: "Se ti chiedi se prendere un probiotico durante o dopo una terapia, chiedilo al medico o al farmacista: dipende dal farmaco e da te." },
    ],
  },
  {
    id: "segnali",
    kicker: "Quando sentire il medico",
    titolo: "Segnali da non rimandare",
    testo: "Se noti uno di questi segnali, parlane con il tuo medico senza aspettare.",
    voci: [
      { titolo: "Sangue nelle feci", testo: "Anche poco: parlane con il medico. Se invece le feci sono nere come catrame, o il sangue è abbondante, chiama subito il 112." },
      { titolo: "Cambiamenti che durano", testo: "Diarrea o stitichezza che vanno avanti per settimane, senza un motivo chiaro." },
      { titolo: "Dolore e peso", testo: "Un dolore alla pancia che non passa, o una perdita di peso senza volerlo." },
    ],
  },
  {
    id: "esami",
    kicker: "Gli esami dell’intestino",
    titolo: "Quando li chiede il medico",
    voci: [
      { titolo: "Sangue occulto nelle feci", tag: "Screening", testo: "L’esame dello screening del colon retto: gratuito, su invito, dai 50 anni.", href: "/guide/sangue-occulto-nelle-feci" },
      { titolo: "Calprotectina fecale", testo: "Un esame delle feci che il medico può chiedere per capire se c’è un’infiammazione dell’intestino.", href: "/guide/calprotectina-fecale" },
      { titolo: "Esami per la celiachia", testo: "Si fanno mentre si mangia ancora il glutine, non dopo averlo tolto: parlane prima con il medico.", href: "/guide/esami-per-la-celiachia" },
      { titolo: "Helicobacter pylori", testo: "Un batterio dello stomaco: come si cerca, e perché.", href: "/guide/helicobacter-pylori" },
      { titolo: "Colonscopia", testo: "Come si prepara, come si svolge e che cosa dice il referto.", href: "/guide/colonscopia" },
    ],
  },
];

export default function IntestinoPage() {
  return (
    <>
      <PageLd path="/prevenzione/intestino-e-microbiota" meta={metadata} name="Intestino e microbiota" trail={[{ name: "Prevenzione", path: "/prevenzione" }]} faq={FAQ} />
      <TemaPage
        tono="mi"
        icona="mi"
        kicker="Intestino e microbiota"
        titolo="Equilibrio intestinale:"
        em="fibre, fermentati, probiotici."
        lead="Che cos’è il microbiota, che cosa dice la ricerca su fibre, cibi fermentati e probiotici, e quali segnali portare al medico. Informazioni generali, senza promesse."
        sezioni={SEZIONI}
        dopo={
          <>
            <SezioneStrumento id="fibre" kicker="Strumento gratis" titolo="Quante fibre mangi oggi?" testo="Tocca quello che hai mangiato: contiamo i grammi di fibre e ti diciamo quanto manca ai 25 grammi del giorno. Resta su questo telefono.">
              <ContaFibre />
            </SezioneStrumento>
            <SezioneStrumento id="quattordici-giorni" kicker="Due settimane" titolo="Più fibre, piano piano" testo="Un piccolo gesto ogni due giorni. Lo segni con un tocco; se ti va, alla fine annoti come è andata nel diario della pancia.">
              <Programma14
                chiave="fibre"
                titolo="14 giorni di fibre"
                gesti={[
                  "Un frutto in più a colazione.",
                  "Pane o pasta integrale al posto di quelli bianchi, una volta al giorno.",
                  "Legumi in un pasto: ceci, lenticchie o fagioli.",
                  "Una porzione di verdura a pranzo e una a cena.",
                  "Una manciata di frutta secca come spuntino.",
                  "Uno yogurt o un kefir al giorno.",
                  "Due bicchieri d’acqua in più, e dieci minuti a piedi dopo cena.",
                ]}
              />
              <p className="ss-nota">
                Vuoi tenere traccia della pancia? C’è il <Link href="/diari/intestino">diario dell’intestino</Link>, con la scala di Bristol.
              </p>
            </SezioneStrumento>
            <SezioneStrumento id="domande" kicker="Domande frequenti" titolo="Le domande che ci fanno più spesso">
              <FaqVisibili faq={FAQ} />
            </SezioneStrumento>
          </>
        }
        azioni={[
          { href: "/integratori/probiotici", label: "La scheda sui probiotici", primary: true },
          { href: "/integratori", label: "Tutti gli integratori" },
          { href: "/prevenzione/screening", label: "Gli screening gratuiti" },
        ]}
      />
    </>
  );
}
