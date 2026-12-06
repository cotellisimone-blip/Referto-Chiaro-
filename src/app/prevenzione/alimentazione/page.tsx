import type { Metadata } from "next";
import { TemaPage, type TemaSezione } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import "@/components/strumenti-salute/strumenti.css";
import { CalcolaProteine } from "@/components/strumenti-salute/proteine";
import { GirovitaBmi } from "@/components/strumenti-salute/girovita";
import { FaqVisibili, SezioneStrumento } from "@/components/strumenti-salute/sezione";
import { MENU_STAGIONE } from "@/content/benessere";
import { PerStagione } from "@/components/strumenti-salute/per-stagione";

const GIORNI = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"];

/** Le porzioni «con la mano» (5/12/2026, punto 1.14): un modo pratico, senza bilancia, per un piatto vario. */
const MANO = [
  { t: "Il pugno chiuso", d: "Una porzione di pasta, riso o cereali cotti. Meglio se integrali." },
  { t: "Il palmo della mano", d: "Una porzione di carne o pesce: spessore e grandezza del palmo, senza le dita." },
  { t: "Due mani aperte", d: "Verdura, cruda o cotta: è la parte del piatto che può essere più grande." },
  { t: "Il pollice", d: "Un cucchiaio di olio extravergine o una porzione di formaggio stagionato." },
  { t: "Una manciata", d: "Frutta secca: quella che sta nel palmo chiuso, senza sale." },
  { t: "Mezzo piatto di verdura", d: "Il «piatto sano»: metà verdura e frutta, un quarto cereali integrali, un quarto proteine (legumi, pesce, uova, carne)." },
];

const FAQ = [
  { q: "Il BMI basta per capire se il peso va bene?", a: "No. È un numero semplice, ma non distingue muscoli e grasso e non dice dove si trova il grasso. Il girovita aggiunge un'informazione importante. Il quadro completo lo fa il medico." },
  { q: "Quante proteine servono a un adulto?", a: "Per un adulto sano circa 0,9 grammi per chilo di peso al giorno; dai 60 anni in su le indicazioni salgono a circa 1,1. Con una malattia dei reni o una dieta prescritta valgono le indicazioni del medico." },
  { q: "Come si misura il girovita?", a: "In piedi, con un metro da sarta, a metà tra l'ultima costola e la cresta dell'anca (di solito poco sopra l'ombelico), dopo aver espirato normalmente." },
  { q: "Servono gli integratori di proteine?", a: "Di solito no: il cibo ne porta abbastanza. Per anziani che mangiano poco, o per chi si allena molto, se ne può parlare con il medico o con un dietista." },
];

export const metadata: Metadata = {
  title: "Alimentazione, peso e forma",
  description: "Le basi di una sana alimentazione dalle linee guida pubbliche, e le schede in preparazione su diete, proteine e aminoacidi, recupero dopo lo sport.",
  alternates: { canonical: "/prevenzione/alimentazione" },
};

/**
 * Tessera «Alimentazione, peso e forma» della home «chiara e scura» (19/11/2026): «Diete, proteine e aminoacidi,
 * recupero». Le schede vere sono in preparazione e la pagina lo dice; intanto le basi delle linee guida pubbliche
 * (CREA, Organizzazione mondiale della sanità), nessuna dieta su misura, nessuna dose.
 */
const SEZIONI: TemaSezione[] = [
  {
    id: "basi",
    kicker: "Le basi",
    titolo: "Quello che vale per quasi tutti gli adulti",
    testo: "Sono le indicazioni generali delle linee guida italiane per una sana alimentazione e dell’Organizzazione mondiale della sanità. Se hai una condizione seguita da un medico, contano le sue indicazioni.",
    voci: [
      { titolo: "Varietà nel piatto", testo: "Verdura e frutta ogni giorno, legumi più volte a settimana, cereali meglio se integrali." },
      { titolo: "Meno sale e zuccheri aggiunti", testo: "Ci sono anche dove non si vedono, nei prodotti confezionati: l’etichetta aiuta a capire." },
      { titolo: "Acqua", testo: "È la bevanda di ogni giorno. Per l’alcol, meno se ne beve e meglio è." },
      { titolo: "Movimento", testo: "Per gli adulti, l’Organizzazione mondiale della sanità indica almeno 150 minuti a settimana di attività moderata, come camminare a passo svelto." },
    ],
  },
  {
    id: "diete",
    kicker: "Diete",
    titolo: "Prima di cominciare una dieta",
    testo: "Se una dieta toglie interi gruppi di alimenti, o promette molti chili in poche settimane, è meglio parlarne prima con il medico o con un dietista.",
    voci: [
      { titolo: "Peso e girovita", testo: "Che cosa dicono l’indice di massa corporea e la circonferenza della vita, e i loro limiti. Calcolali qui sotto.", href: "#girovita", go: "Calcola" },
      { titolo: "Le diete più note, in breve", tag: "In preparazione", testo: "Mediterranea, chetogenica, digiuno intermittente: che cosa sappiamo, e che cosa no." },
      { titolo: "Senza glutine, senza lattosio", testo: "Toglierli ha senso quando lo indica il medico. Per la celiachia, gli esami si fanno prima di togliere il glutine.", href: "/guide/esami-per-la-celiachia" },
    ],
  },
  {
    id: "proteine",
    kicker: "Proteine e aminoacidi",
    titolo: "Proteine, anche per chi fa sport",
    testo: "Di solito il cibo ne porta abbastanza; per alcune persone, come gli anziani o chi si allena molto, i bisogni cambiano. Prima di un integratore proteico chiedi al medico o al farmacista, soprattutto se hai problemi ai reni.",
    voci: [
      { titolo: "Dove si trovano", testo: "Legumi, pesce, uova, latte e latticini, carne, frutta secca, cereali." },
      { titolo: "Aminoacidi", tag: "In preparazione", testo: "Sono i mattoni delle proteine. La scheda sugli integratori di aminoacidi, con le prove a favore e quelle che mancano." },
      { titolo: "Prodotti per lo sport", tag: "In preparazione", testo: "Creatina, barrette, bevande: che cosa dicono gli studi, a chi possono servire, quando evitarli." },
    ],
  },
  {
    id: "recupero",
    kicker: "Recupero",
    titolo: "Il recupero dopo lo sport",
    testo: "Sonno, acqua e un pasto vario dopo l’allenamento: sono le basi su cui la ricerca è più d’accordo.",
    voci: [
      { titolo: "Sonno", testo: "Per la maggior parte degli adulti, almeno 7 ore a notte." },
      { titolo: "Acqua e sali", testo: "Dopo uno sforzo lungo, o al caldo, si perdono acqua e sali: si recuperano bevendo e mangiando." },
      { titolo: "Un dolore che non passa", testo: "Se dura, o peggiora, fallo vedere al medico." },
    ],
  },
  {
    id: "con-i-tuoi-esami",
    kicker: "Con i tuoi esami",
    titolo: "Quando il referto parla di alimentazione",
    testo: "Alcuni valori del referto dipendono anche da quello che mangi. La tua guida personale, inclusa nel report, li mette in fila per parlarne con il medico.",
    voci: [
      { titolo: "Colesterolo LDL", testo: "Il colesterolo che il medico guarda di più per il cuore e i vasi.", href: "/guide/colesterolo-ldl" },
      { titolo: "Glicemia", testo: "Lo zucchero nel sangue, di solito misurato a digiuno.", href: "/guide/glicemia" },
      { titolo: "La tua guida personale", tag: "Nel report", testo: "Costruita sui tuoi esami: per preparare il tuo piano insieme al medico o al farmacista.", href: "/lettura-referti#guida-personale", go: "Come funziona" },
    ],
  },
];

export default function AlimentazionePage() {
  return (
    <>
      <PageLd path="/prevenzione/alimentazione" meta={metadata} name="Alimentazione" trail={[{ name: "Prevenzione", path: "/prevenzione" }]} faq={FAQ} />
      <TemaPage
        tono="al"
        icona="al"
        kicker="Alimentazione, peso e forma"
        stato="In preparazione"
        titolo="Mangiare bene,"
        em="senza mode."
        lead="Diete, proteine e aminoacidi, recupero dopo lo sport: stiamo preparando le schede, scritte sulle linee guida pubbliche e riviste da un medico. Qui trovi già le basi."
        sezioni={SEZIONI}
        dopo={<Strumenti />}
        azioni={[
          { href: "/lettura-referti#guida-personale", label: "La tua guida personale", primary: true },
          { href: "/integratori", label: "Integratori, spiegati" },
          { href: "/guide", label: "Le guide agli esami" },
        ]}
      />
    </>
  );
}

function Menu({ ora }: { ora: (typeof MENU_STAGIONE)[number] }) {
  return (
    <SezioneStrumento id="menu" kicker={`Una settimana di ${ora.nome.toLowerCase()}`} titolo="Idee per la settimana, con la verdura di stagione" testo="Pranzo e cena, solo idee: non è una dieta. Con una condizione seguita dal medico contano le sue indicazioni.">
      <ol className="ss-menu">
        {ora.giorni.map((g, i) => (
          <li key={g}>
            <b>{GIORNI[i]}</b> <span>{g}</span>
          </li>
        ))}
      </ol>
      {MENU_STAGIONE.filter((m) => m.nome !== ora.nome).map((m) => (
        <details key={m.nome} className="ss-altre">
          <summary>La settimana di {m.nome.toLowerCase()}</summary>
          <ol className="ss-menu">
            {m.giorni.map((g, i) => (
              <li key={g}>
                <b>{GIORNI[i]}</b> <span>{g}</span>
              </li>
            ))}
          </ol>
        </details>
      ))}
    </SezioneStrumento>
  );
}

function Strumenti() {
  return (
    <>
      <SezioneStrumento id="calcola-proteine" kicker="Strumento gratis" titolo="Quante proteine ti servono?" testo="Scrivi peso ed età: ti diciamo i grammi al giorno indicati per un adulto sano, e a che cosa corrispondono nel piatto.">
        <CalcolaProteine />
      </SezioneStrumento>
      <SezioneStrumento id="girovita" kicker="Strumento gratis" titolo="Girovita e indice di massa corporea" testo="Due numeri che il medico guarda insieme. Scrivi le tue misure: restano su questo telefono.">
        <GirovitaBmi />
      </SezioneStrumento>
      <SezioneStrumento id="piatto" kicker="Senza bilancia" titolo="Le porzioni con la mano" testo="La mano cresce con te: è un metro comodo per fare un piatto vario, senza pesare niente.">
        <ul className="ss-mano">
          {MANO.map((m) => (
            <li key={m.t}>
              <b>{m.t}.</b> {m.d}
            </li>
          ))}
        </ul>
      </SezioneStrumento>
      <PerStagione voci={MENU_STAGIONE.map((ora) => ({ mesi: ora.mesi, node: <Menu ora={ora} /> }))} />
      <SezioneStrumento id="domande" kicker="Domande frequenti" titolo="Peso, proteine, girovita">
        <FaqVisibili faq={FAQ} />
      </SezioneStrumento>
    </>
  );
}
