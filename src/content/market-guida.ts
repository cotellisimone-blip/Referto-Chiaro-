/**
 * Le informazioni che aiutano a scegliere, per categoria (5/12/2026, «60 miglioramenti», sezione 2, punti 8, 12, 13, 15).
 * Informazioni generali, mai consigli su misura: quanto e per quanto lo decide il medico o il farmacista. Le frasi
 * vietate le controlla tests/unit/market-dati.test.ts.
 */

/** Come capire se ha senso, per categoria: che cosa aspettarsi e quando chiedersi se continuare. */
export const COME_CAPIRE: Record<string, string> = {
  prebiotici: "Le fibre agiscono sull'intestino in qualche giorno o settimana. Annota nel diario dell'intestino come va: dopo 2–4 settimane hai qualcosa di concreto da guardare, o da mostrare al medico.",
  probiotici: "Gli studi sui probiotici durano di solito qualche settimana. Dopo circa 4 settimane chiediti se è cambiato qualcosa, con il diario dell'intestino in mano: se non è cambiato niente, parlane con il farmacista prima di continuare.",
  simbiotici: "Come per i probiotici: dai qualche settimana e annota come va nel diario dell'intestino, così la scelta di continuare si basa su fatti.",
  postbiotici: "Sono prodotti recenti e gli studi sono ancora pochi: annota come va e decidi con il farmacista se continuare.",
  "vitamina-d": "La vitamina D non si «sente». Se ti serve e se basta lo dice l'esame del sangue (25-OH vitamina D), quando il medico decide di ripeterlo.",
  "vitamina-b12": "Non si «sente» in pochi giorni. Se serviva e se basta lo dicono gli esami che il medico decide di ripetere.",
  "acido-folico": "Non si «sente». Chi lo prende per una gravidanza lo fa per indicazione del medico, che decide anche quanto a lungo.",
  "vitamina-c": "Con un'alimentazione con frutta e verdura di solito basta il cibo: chiedi al farmacista se nel tuo caso ha senso.",
  "complesso-b": "Non si «sente» in pochi giorni: se c'era una carenza lo dicono gli esami.",
  ferro: "Il ferro si prende solo se gli esami lo indicano: è il medico a dire se serve e quando ricontrollare (di solito ferritina ed emocromo).",
  magnesio: "Alcune persone notano differenze sui crampi o sull'intestino; molte no. Annota come va e decidi con il farmacista.",
  zinco: "Non si «sente». Prenderlo a lungo senza motivo non serve, e troppo zinco abbassa il rame: chiedi al farmacista.",
  "magnesio-potassio": "Si usano soprattutto d'estate o con lo sport. Con malattie dei reni o farmaci per la pressione chiedi prima al medico.",
  "omega-3": "Gli effetti, quando ci sono, si vedono negli esami del sangue (trigliceridi), non nelle sensazioni. Con farmaci anticoagulanti chiedi prima al medico.",
  "coenzima-q10": "Gli studi danno risultati diversi. Se lo prendi con una statina, dillo al medico.",
  melatonina: "Si valuta in poche notti. Annota nel diario del sonno come va: se dopo due settimane non cambia niente, parlane con il medico.",
  collagene: "Gli studi sono piccoli e finanziati spesso da chi lo vende: aspettati poco, e non spendere troppo.",
  multivitaminici: "Non si «sente». Con un'alimentazione varia spesso non serve: chiedi al medico, e non sommarlo ad altri integratori.",
  liposomiali: "La forma liposomiale non si «sente» diversa: conta la sostanza contenuta.",
  "film-orali": "Conta la sostanza contenuta: il film cambia solo il modo di prenderla.",
  gommose: "Conta la sostanza contenuta, che nelle gommose è spesso poca.",
};

/** Domande frequenti per categoria, con risposte prudenti. Valgono per l'etichetta del prodotto che hai in mano. */
export const FAQ_CATEGORIA: Record<string, { d: string; r: string }[]> = {
  probiotici: [
    { d: "Si prendono a stomaco vuoto o pieno?", r: "Dipende dal prodotto: lo dice l'etichetta. Alcuni vanno presi lontano dai pasti, altri dopo." },
    { d: "Insieme all'antibiotico?", r: "Di solito a qualche ora di distanza dall'antibiotico: molte confezioni indicano almeno 2–3 ore. Chiedi al farmacista." },
    { d: "Vanno in frigorifero?", r: "Alcuni sì, altri no: lo dice la confezione. Se è scritto «conservare in frigorifero», anche dopo l'acquisto." },
  ],
  prebiotici: [
    { d: "Perché mi gonfio all'inizio?", r: "Le fibre fermentano nell'intestino: all'inizio può succedere. Per questo di solito si comincia con poco e si beve acqua." },
    { d: "Posso prenderli con i farmaci?", r: "Molte confezioni dicono di prenderli lontano dai farmaci, perché la fibra può rallentarne l'assorbimento." },
  ],
  "vitamina-d": [
    { d: "Gocce, capsule o fiale: cambia qualcosa?", r: "Cambia il modo di prenderla e quanta ce n'è per dose: confronta sempre i microgrammi (µg) o le unità (UI) scritte in etichetta." },
    { d: "Si può prendere tutto l'anno?", r: "Quantità e durata le decide il medico, che di solito controlla anche il calcio. È una vitamina che si accumula." },
  ],
  ferro: [
    { d: "Perché si prende lontano dal caffè e dal tè?", r: "Caffè, tè e latte riducono l'assorbimento del ferro. Molte confezioni consigliano di prenderlo a distanza." },
    { d: "Con i farmaci per la tiroide?", r: "Il ferro può ridurre l'assorbimento della levotiroxina: di solito si prendono a qualche ora di distanza. Chiedi al medico." },
  ],
  magnesio: [
    { d: "Perché mi scioglie l'intestino?", r: "Il magnesio può avere un effetto lassativo, soprattutto in dosi alte o in certe forme come l'ossido. Lo scrivono anche molte etichette." },
  ],
  melatonina: [
    { d: "Quando si prende?", r: "Di solito poco prima di andare a letto, come indica la confezione. Non va presa se poi devi guidare." },
    { d: "Dà dipendenza?", r: "Non è un sonnifero, ma se dopo un paio di settimane il sonno non migliora parlane con il medico invece di continuare da solo." },
  ],
  "omega-3": [
    { d: "Pesce o capsule?", r: "Due porzioni di pesce a settimana sono la fonte di base. Le capsule sono un'aggiunta: se ti servono lo dice il medico." },
  ],
  zinco: [{ d: "Si può prendere a lungo?", r: "Troppo zinco per mesi può abbassare il rame nel sangue: chiedi al farmacista prima di continuare." }],
  multivitaminici: [{ d: "Posso prenderlo con la vitamina D in gocce?", r: "Molti multivitaminici contengono già vitamina D: somma le quantità con «Sommali» e chiedi al farmacista." }],
};

/** Domande che valgono per tutti gli integratori: in fondo a ogni categoria che non ne ha di sue. */
export const FAQ_GENERALI: { d: string; r: string }[] = [
  { d: "Posso prenderlo se prendo farmaci?", r: "Chiedi sempre al farmacista o al medico, con l'elenco di quello che prendi: anche un integratore può interferire." },
  { d: "Come so quanto prenderne?", r: "Segui l'etichetta e, se il medico ti ha dato un'indicazione, la sua. Non sommare prodotti con la stessa sostanza." },
];

/** In home, la striscia del Market segue la stagione (punto 8): le categorie da mostrare per mese. */
export const MARKET_STAGIONE: { mesi: number[]; titolo: string; categorie: string[] }[] = [
  { mesi: [12, 1, 2], titolo: "D'inverno", categorie: ["vitamina-d", "vitamina-c", "probiotici"] },
  { mesi: [3, 4, 5], titolo: "In primavera", categorie: ["prebiotici", "probiotici", "complesso-b"] },
  { mesi: [6, 7, 8], titolo: "D'estate", categorie: ["magnesio-potassio", "magnesio", "probiotici"] },
  { mesi: [9, 10, 11], titolo: "In autunno", categorie: ["probiotici", "vitamina-d", "melatonina"] },
];

export function categorieDiStagione(d = new Date()): { titolo: string; categorie: string[] } {
  const m = d.getMonth() + 1;
  return MARKET_STAGIONE.find((s) => s.mesi.includes(m)) ?? MARKET_STAGIONE[0]!;
}

/** Punto 13: la notifica al Ministero vale per ogni integratore venduto in Italia. Non la verifichiamo prodotto per prodotto. */
export const NOTIFICA_MINISTERO = {
  testo: "In Italia ogni integratore va notificato al Ministero della Salute prima di essere venduto, con l'etichetta. Il Ministero pubblica l'elenco dei prodotti notificati nella sezione dedicata agli integratori.",
  href: "https://www.salute.gov.it/new/it/tema/alimenti-fini-medici-speciali-ed-integratori/integratori-alimentari-e-linee-guida-ministeriali",
  link: "Integratori alimentari sul sito del Ministero",
};

/** Punto 11: sempre accanto al pulsante. Finché i prodotti sono esempi, nessuna commissione. */
export const AVVISO_COMMISSIONE_ESEMPIO = "Per ora nessuna commissione: sono esempi e il link porta alla pagina normale della farmacia.";
