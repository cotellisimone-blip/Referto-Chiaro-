import type { Metadata } from "next";
import { TemaPage, type TemaSezione } from "@/components/temi/tema";
import { PageLd } from "@/components/site/page-ld";
import "@/components/strumenti-salute/strumenti.css";
import { CalcolaProteine } from "@/components/strumenti-salute/proteine";
import { GirovitaBmi } from "@/components/strumenti-salute/girovita";
import { FaqVisibili, SezioneStrumento } from "@/components/strumenti-salute/sezione";
import { MENU_STAGIONE } from "@/content/benessere";
import { PerStagione } from "@/components/strumenti-salute/per-stagione";
import Link from "next/link";
import { Ic } from "@/components/home-b/simboli";
import { AlimSimboli } from "@/components/alimentazione/simboli";
import { MappaPercorso } from "@/components/alimentazione/progresso";
import { DIETE, PROVE_TESTO, TAPPE, alimHref } from "@/content/alimentazione";
import "@/components/malattie/malattie.css";
import "@/components/sonno/sonno.css";
import "@/components/alimentazione/alimentazione.css";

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
  title: "Alimentazione: il percorso e le diete",
  description: "Un percorso gratuito in 12 tappe per imparare a mangiare bene, e 13 diete spiegate con le prove: mediterranea, chetogenica, digiuno intermittente, vegana e altre.",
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
        titolo="Imparare a mangiare,"
        em="una settimana alla volta."
        lead="Un percorso gratuito in 12 tappe per costruire abitudini che restano, e 13 diete e regimi alimentari spiegati con quello che dicono davvero gli studi, dalla mediterranea alla chetogenica."
        sezioni={SEZIONI}
        prima={<PercorsoEDiete />}
        dopo={<Strumenti />}
        azioni={[
          { href: alimHref("da-dove-parti"), label: "Comincia il percorso", primary: true },
          { href: "/lettura-referti#guida-personale", label: "La tua guida personale" },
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

const FACILE: Record<string, string> = { facile: "Facile", media: "Un po' di impegno", impegnativa: "Impegnativa" };

/** 11/12/2026: il percorso in 12 tappe e le 13 schede delle diete, subito sotto il titolo. */
function PercorsoEDiete() {
  const tappe = TAPPE.map((t) => ({ slug: t.slug, numero: t.numero, porta: t.porta, riga: t.riga, icona: t.icona, href: alimHref(t.slug) }));
  return (
    <>
      <AlimSimboli />
      <section id="percorso" className="ht-sec al" aria-labelledby="percorso-titolo">
        <div className="ht-wrap">
          <div className="ht-sec-h">
            <p className="ht-kicker">Il percorso · 12 settimane · Gratis</p>
            <h2 id="percorso-titolo">Dodici tappe, una a settimana</h2>
            <p>Cinque minuti di lettura, un piccolo impegno, alcune cose da provare e spuntare. Niente calorie da contare e niente divieti: abitudini piccole che restano. Le spunte restano solo sul tuo telefono.</p>
          </div>
          <MappaPercorso tappe={tappe} />
        </div>
      </section>

      <section id="diete" className="ht-sec al sn" aria-labelledby="diete-titolo">
        <div className="ht-wrap">
          <div className="ht-sec-h">
            <p className="ht-kicker">Diete e regimi alimentari</p>
            <h2 id="diete-titolo">Tredici diete, messe alla prova</h2>
            <p>Per ognuna le stesse voci: che cosa si mangia, che cosa si toglie, quanto sono solide le prove, quanto è facile seguirla e chi deve parlarne prima con il medico.</p>
          </div>
          <ul className="al-diete">
            {DIETE.map((d) => (
              <li key={d.slug}>
                <Link prefetch={false} href={alimHref(d.slug)} className="al-dieta">
                  <span className="al-dieta-h">
                    <Ic id={d.icona} />
                    <span className="al-dieta-t">{d.porta}</span>
                  </span>
                  <span className="al-dieta-d">{d.riga}</span>
                  <span className="al-badge-r">
                    <span className="al-badge" data-prove={d.scheda.prove}>
                      {PROVE_TESTO[d.scheda.prove]}
                    </span>
                    <span className="al-badge al-badge-line">{FACILE[d.scheda.facile]}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="sn-tab-w" id="confronto">
            <div className="ml-numeri sn-tab" data-colonne={3}>
              <table>
                <caption className="sr-only">Le diete a confronto</caption>
                <thead>
                  <tr>
                    <th scope="col">Dieta</th>
                    <th scope="col">Prove</th>
                    <th scope="col">Che cosa si toglie</th>
                  </tr>
                </thead>
                <tbody>
                  {DIETE.map((d) => (
                    <tr key={d.slug}>
                      <th scope="row" data-label="Dieta">
                        <Link prefetch={false} href={alimHref(d.slug)}>{d.porta}</Link>
                      </th>
                      <td data-label="Prove">{PROVE_TESTO[d.scheda.prove]}</td>
                      <td data-label="Che cosa si toglie">{d.scheda.tolti}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="sn-riquadro sn-riquadro-attenzione al-avviso" role="note">
            <span className="sn-riquadro-ico" aria-hidden="true">
              <Ic id="allarme" />
            </span>
            <div>
              <p className="sn-riquadro-t">Prima di cambiare dieta</p>
              <p className="sn-riquadro-d">
                Se una dieta toglie interi gruppi di alimenti o promette molti chili in poche settimane, parlane prima con il medico o con un dietista. Vale soprattutto con il diabete, malattie dei reni o del fegato, in gravidanza, per ragazzi e anziani, e per chi ha avuto disturbi alimentari.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
