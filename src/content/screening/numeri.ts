import type { Numeri } from "./schema";
import { UK_COLON, UK_COLONSCOPIA, UK_SENO } from "./fonti";

/**
 * Le figure a pallini della sezione screening (12/12/2026). Ogni numero viene da una fonte letta il 12/12/2026 e
 * citata sotto la figura; la somma dei gruppi è sempre uguale a «su» (controllato in tests/unit/screening.test.ts).
 * I dati sono del programma inglese, l'unico che li pubblica in questa forma per i cittadini: in Italia l'ordine di
 * grandezza è simile, ma intervalli ed età cambiano un poco, e lo diciamo nella nota.
 */

export const NUMERI_RICHIAMO_SENO: Numeri = {
  id: "richiamo-seno",
  titolo: "100 donne fanno la mammografia di screening",
  su: 100,
  gruppi: [
    { n: 96, etichetta: "Esame senza niente da approfondire: prossimo invito alla scadenza", tono: "base" },
    { n: 3, etichetta: "Richiamate per un controllo in più, che non trova un tumore", tono: "richiamo" },
    { n: 1, etichetta: "Richiamata, e il controllo trova un tumore", tono: "trovato" },
  ],
  nota: "Su 4 donne richiamate, 3 tornano agli inviti normali. Dati del programma inglese; in Italia al primo esame le richiamate sono un po' di più, perché non c'è ancora un'immagine precedente con cui confrontare.",
  fonte: { ente: UK_SENO.ente, url: UK_SENO.url },
};

export const NUMERI_SENO_BENEFICI: Numeri = {
  id: "seno-benefici-limiti",
  titolo: "1.000 donne fanno la mammografia di screening dai 50 ai 71 anni",
  su: 1000,
  gruppi: [
    { n: 5, etichetta: "Evitano di morire di tumore al seno grazie allo screening", tono: "trovato" },
    { n: 15, etichetta: "Scoprono un tumore che non avrebbe mai dato problemi", tono: "attenzione" },
    { n: 980, etichetta: "Tutte le altre: per loro lo screening non cambia il corso delle cose", tono: "base" },
  ],
  nota: "La «sovradiagnosi» è il limite più discusso degli screening: oggi nessuno sa dire quali di questi tumori sarebbero rimasti fermi, per cui si curano tutti. Dati inglesi con un esame ogni 3 anni; in Italia l'invito è ogni 2 anni.",
  fonte: { ente: UK_SENO.ente, url: UK_SENO.url },
};

export const NUMERI_FIT: Numeri = {
  id: "colon-fit",
  titolo: "100 persone fanno il test del sangue occulto nelle feci",
  su: 100,
  gruppi: [
    { n: 97, etichetta: "Risultato negativo: prossimo invito fra due anni", tono: "base" },
    { n: 3, etichetta: "Risultato positivo: viene proposta la colonscopia (da 2 a 3 su 100)", tono: "richiamo" },
  ],
  nota: "Positivo vuol dire che nelle feci c'è una traccia di sangue, non che c'è un tumore: la causa più frequente sono emorroidi, piccole ferite o polipi. Dati del programma inglese, con un test simile a quello italiano.",
  fonte: { ente: UK_COLON.ente, url: UK_COLON.url },
};

export const NUMERI_COLONSCOPIA: Numeri = {
  id: "colonscopia-dopo-fit",
  titolo: "100 persone fanno la colonscopia dopo un test positivo",
  su: 100,
  gruppi: [
    { n: 11, etichetta: "Intestino senza niente da segnalare", tono: "base" },
    { n: 18, etichetta: "Altro, come emorroidi o diverticoli", tono: "base" },
    { n: 50, etichetta: "Polipi tolti durante l'esame, senza bisogno di altri controlli", tono: "richiamo" },
    { n: 11, etichetta: "Polipi tolti, con una colonscopia di controllo negli anni dopo", tono: "richiamo" },
    { n: 10, etichetta: "Un tumore, spesso in fase iniziale (da 7 a 10 su 100)", tono: "trovato" },
  ],
  nota: "Togliere i polipi è il modo in cui lo screening del colon evita che un tumore si formi. La colonscopia ha rischi piccoli: una trasfusione circa ogni 2.500 esami, una perforazione circa ogni 1.700.",
  fonte: { ente: UK_COLONSCOPIA.ente, url: UK_COLONSCOPIA.url },
};

export const NUMERI_TUTTI: Numeri[] = [NUMERI_RICHIAMO_SENO, NUMERI_SENO_BENEFICI, NUMERI_FIT, NUMERI_COLONSCOPIA];
