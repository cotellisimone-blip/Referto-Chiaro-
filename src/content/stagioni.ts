/**
 * Il tema del mese (5/12/2026, punto 17 dei «20 punti»): un motivo concreto per tornare. Ogni mese un argomento di
 * stagione, in home e nell'email del mese (solo con il consenso «Novità via email»). Informazioni generali, mai consigli
 * su misura: rimandano alle pagine del sito e al medico. Le frasi vietate le controlla tests/unit/stagioni.test.ts.
 */
export interface TemaMese {
  /** 1 = gennaio. */
  mesi: number[];
  titolo: string;
  testo: string;
  link: { href: string; label: string }[];
}

export const TEMI: TemaMese[] = [
  {
    mesi: [12, 1, 2],
    titolo: "Inverno: vitamina D e influenza",
    testo: "D'inverno si sta poco al sole e la vitamina D tende a scendere; è anche il periodo dell'influenza. Se negli esami c'è la vitamina D, ti spieghiamo come si legge. Sul vaccino antinfluenzale, chiedi al tuo medico o al farmacista.",
    link: [
      { href: "/valori/vitamina-d-bassa", label: "Vitamina D bassa: che cosa vuol dire" },
      { href: "/prevenzione/calendario", label: "Il calendario della prevenzione" },
    ],
  },
  {
    mesi: [3, 4, 5],
    titolo: "Primavera: il controllo dell'anno",
    testo: "La primavera è un buon momento per gli esami di base dell'anno: emocromo, glicemia, colesterolo. Ti diciamo quali sono e come prepararti al prelievo, così arrivi dal medico con le domande giuste.",
    link: [
      { href: "/prevenzione/esami-di-base", label: "Gli esami di base" },
      { href: "/guide/prima-del-prelievo", label: "Prima del prelievo" },
    ],
  },
  {
    mesi: [6, 7, 8],
    titolo: "Estate: caldo e pressione",
    testo: "Con il caldo la pressione può scendere e si perde più acqua, soprattutto dopo i 65 anni. Se misuri la pressione a casa, il diario ti aiuta a portare al medico i numeri di tutta la settimana.",
    link: [
      { href: "/diari/pressione", label: "Il diario della pressione" },
      { href: "/malattie/pressione-alta", label: "Pressione alta, spiegata" },
    ],
  },
  {
    mesi: [9, 10, 11],
    titolo: "Autunno: si ricomincia dai controlli",
    testo: "Dopo l'estate si riprendono le visite rimandate. Prepara le domande prima di andare dal medico: in due minuti sai che cosa portare e che cosa chiedere.",
    link: [
      { href: "/strumenti/preparati-alla-visita", label: "Preparati alla visita" },
      { href: "/prevenzione/screening", label: "Gli screening gratuiti" },
    ],
  },
];

export function temaDelMese(d = new Date()): TemaMese {
  const m = d.getMonth() + 1;
  return TEMI.find((t) => t.mesi.includes(m)) ?? TEMI[0];
}

/** «2026-12»: un'email del mese per persona, una volta sola. */
export function chiaveMese(d = new Date()): string {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}
