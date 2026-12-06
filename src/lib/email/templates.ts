import type { EmailMessage } from "./types";

/**
 * Modelli delle email transazionali. Regola: MAI dati sanitari nelle email (né nomi di esami,
 * né valori, né titoli dei documenti). Solo il fatto che qualcosa è pronto, con un link all'area personale.
 */

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function layout(title: string, bodyHtml: string): string {
  return `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(title)}</title></head>
<body style="margin:0;background:#F5FAF8;font-family:Arial,Helvetica,sans-serif;color:#15313C;font-size:17px;line-height:1.55">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" style="max-width:560px;background:#ffffff;border:1px solid #DBE6E5;border-radius:16px" cellpadding="0" cellspacing="0"><tr><td style="padding:32px">
<p style="margin:0 0 24px;font-size:20px;font-weight:bold;color:#00756F">Cura Privata</p>
${bodyHtml}
<p style="margin:32px 0 0;font-size:14px;color:#4F676E">Spiegazioni informative: non sostituiscono il medico. In caso di urgenza chiama il 112.</p>
</td></tr></table></td></tr></table></body></html>`;
}

function button(href: string, label: string): string {
  return `<p style="margin:28px 0"><a href="${esc(href)}" style="display:inline-block;background:#00756F;color:#ffffff;text-decoration:none;font-weight:bold;padding:16px 28px;border-radius:12px;font-size:18px">${esc(label)}</a></p>`;
}

export function magicLinkEmail(to: string, link: string): EmailMessage {
  return {
    to,
    tag: "magic-link",
    subject: "Il tuo link per accedere a Cura Privata",
    text: `Ciao,\n\nper accedere a Cura Privata apri questo link (vale 15 minuti e si usa una sola volta):\n\n${link}\n\nSe non hai chiesto tu l'accesso, ignora questa email: senza il link nessuno può entrare.\n\nCura Privata`,
    html: layout(
      "Accedi a Cura Privata",
      `<p style="margin:0 0 12px">Ciao,</p><p style="margin:0">per accedere premi il pulsante. Il link vale <strong>15 minuti</strong> e si usa una sola volta.</p>
${button(link, "Accedi a Cura Privata")}
<p style="margin:0;font-size:15px;color:#4F676E">Se il pulsante non funziona, copia questo indirizzo nel browser:<br><span style="word-break:break-all">${esc(link)}</span></p>
<p style="margin:20px 0 0;font-size:15px;color:#4F676E">Se non hai chiesto tu l'accesso, ignora questa email: senza il link nessuno può entrare.</p>`,
    ),
  };
}

export function orderPaidEmail(to: string, areaUrl: string, serviceName: string, amount: string): EmailMessage {
  return {
    to,
    tag: "order-paid",
    subject: "Pagamento ricevuto — Cura Privata",
    text: `Abbiamo ricevuto il pagamento di ${amount} per «${serviceName}».\n\nTrovi l'ordine e la ricevuta nella tua area personale: ${areaUrl}\n\nCura Privata`,
    html: layout(
      "Pagamento ricevuto",
      `<p style="margin:0">Abbiamo ricevuto il pagamento di <strong>${esc(amount)}</strong> per «${esc(serviceName)}».</p>${button(areaUrl, "Vai ai tuoi ordini")}`,
    ),
  };
}

export function reportReadyEmail(to: string, areaUrl: string): EmailMessage {
  return {
    to,
    tag: "report-ready",
    subject: "La tua spiegazione è pronta — Cura Privata",
    text: `La spiegazione che hai richiesto è pronta. Per motivi di riservatezza non la inviamo per email: la trovi nella tua area personale.\n\n${areaUrl}\n\nCura Privata`,
    html: layout(
      "La tua spiegazione è pronta",
      `<p style="margin:0">La spiegazione che hai richiesto è pronta. Per riservatezza non la inviamo per email: la trovi nella tua area personale.</p>${button(areaUrl, "Apri la tua area")}`,
    ),
  };
}

export function opinionReadyEmail(to: string, areaUrl: string): EmailMessage {
  return {
    to,
    tag: "opinion-ready",
    subject: "Il parere del medico è disponibile — Cura Privata",
    text: `Il medico ha completato il parere che hai richiesto. Lo trovi nella tua area personale: ${areaUrl}\n\nCura Privata`,
    html: layout(
      "Il parere del medico è disponibile",
      `<p style="margin:0">Il medico ha completato il parere che hai richiesto. Lo trovi nella tua area personale.</p>${button(areaUrl, "Leggi il parere")}`,
    ),
  };
}

/**
 * Secondo parere (6/12/2026): ogni passaggio che chiede qualcosa arriva per email, senza dati sanitari. Né la
 * specialità, né la domanda, né il nome del medico: solo che c'è una novità e il link all'area protetta.
 */
const CASE_UPDATE: Record<"accettato" | "integrazione" | "rifiutato" | "chiarimento" | "medico" | "scaduto" | "non-letto" | "medico-scadenza", { subject: string; title: string; text: string; cta: string }> = {
  accettato: { subject: "Lo specialista ha accettato la tua richiesta", title: "La tua richiesta è stata accettata", text: "Lo specialista ha letto la tua richiesta e l'ha accettata. Nella tua area trovi il prezzo e la data entro cui risponde: paghi solo ora.", cta: "Vedi e conferma" },
  integrazione: { subject: "Lo specialista ti chiede un'informazione", title: "Serve un'informazione in più", text: "Lo specialista ha letto la tua richiesta e ti chiede un'informazione o un documento in più. La domanda è nella tua area.", cta: "Rispondi" },
  rifiutato: { subject: "Aggiornamento sulla tua richiesta", title: "Aggiornamento sulla tua richiesta", text: "Lo specialista non può accettare questa richiesta. Nella tua area trovi il motivo. Non ti è stato addebitato nulla, o ti rimborsiamo quanto pagato.", cta: "Apri la richiesta" },
  chiarimento: { subject: "La risposta alla tua domanda di chiarimento", title: "Lo specialista ti ha risposto", text: "Lo specialista ha risposto alla tua domanda di chiarimento. La trovi nella tua area.", cta: "Leggi la risposta" },
  // 6/12/2026 (prossimi miglioramenti): scadenze automatiche, sempre senza dati sanitari.
  scaduto: { subject: "Ti rimborsiamo il secondo parere", title: "Il parere non è arrivato in tempo", text: "Lo specialista non ha firmato il parere entro la data promessa. Come scritto prima del pagamento, ti rimborsiamo tutto. Nella tua area puoi chiedere un altro specialista.", cta: "Apri la richiesta" },
  "non-letto": { subject: "Aggiornamento sulla tua richiesta", title: "Possiamo affidarla a un altro specialista", text: "Lo specialista scelto non ha potuto leggere la tua richiesta in tempo. Non ti è stato addebitato nulla. Nella tua area puoi rifarla in pochi tocchi, anche con «Scegliete voi».", cta: "Apri la richiesta" },
  "medico-scadenza": { subject: "Un parere scade domani", title: "Un parere scade domani", text: "Hai un parere da firmare entro domani. Se il tempo scade, il paziente viene rimborsato e il caso si chiude. Per riservatezza non mettiamo dettagli nell'email.", cta: "Apri l'area del medico" },
  medico: { subject: "Una richiesta di secondo parere ti aspetta", title: "Una richiesta ti aspetta", text: "C'è una richiesta di secondo parere da leggere, o una risposta del paziente. Per riservatezza non mettiamo dettagli nell'email.", cta: "Apri l'area del medico" },
};

export function caseUpdateEmail(to: string, url: string, kind: keyof typeof CASE_UPDATE): EmailMessage {
  const c = CASE_UPDATE[kind];
  return {
    to,
    tag: `case-${kind}`,
    subject: `${c.subject} — Cura Privata`,
    text: `${c.text}\n${url}\n\nCura Privata`,
    html: layout(c.title, `<p style="margin:0">${esc(c.text)}</p>${button(url, c.cta)}`),
  };
}

/** Promemoria (13/11/2026): solo che c'è un promemoria e quando. Niente titolo, niente persona, niente esami. */
export function reminderEmail(to: string, areaUrl: string, whenText: string): EmailMessage {
  return {
    to,
    tag: "reminder",
    subject: "Hai un promemoria — Cura Privata",
    text: `Hai un promemoria nella tua area personale di Cura Privata: ${whenText}.\n\nPer riservatezza non scriviamo qui di che cosa si tratta: lo trovi entrando.\n\n${areaUrl}\n\nCura Privata`,
    html: layout(
      "Hai un promemoria",
      `<p style="margin:0">Hai un promemoria nella tua area personale: <strong>${esc(whenText)}</strong>.</p><p style="margin:12px 0 0">Per riservatezza non scriviamo qui di che cosa si tratta: lo trovi entrando.</p>${button(areaUrl, "Apri i promemoria")}`,
    ),
  };
}

/**
 * 3/12/2026 (punti B4 e B5, Simone: «sì consenso»): email di relazione, SOLO a chi ha dato il consenso «Novità via
 * email» e mai con dati sanitari. Ogni email ha il link per smettere di riceverle (Impostazioni).
 */
export type EmailRelazione = "serie-7" | "serie-30" | "diari-settimana" | "a-meta" | "recensione" | "stagione";

const RELAZIONE: Record<EmailRelazione, { subject: string; title: string; body: string; cta: string; path: string }> = {
  "serie-7": {
    subject: "Hai preparato le domande per il medico? — Cura Privata",
    title: "Le domande per il medico",
    body: "Una settimana fa hai capito il tuo primo referto. Prima della visita, scrivi le domande che vuoi fare: nel tuo spazio trovi quelle già pronte, da stampare o da mostrare dal telefono.",
    cta: "Prepara la visita",
    path: "/strumenti/preparati-alla-visita",
  },
  "serie-30": {
    subject: "Quando rifai gli esami? — Cura Privata",
    title: "Il prossimo controllo",
    body: "Se il medico ti ha detto quando ripetere gli esami, segnalo nel tuo spazio: ti avvisiamo tre giorni prima. Al prossimo referto lo mettiamo accanto a quello di oggi, nei tuoi numeri nel tempo.",
    cta: "Metti il promemoria",
    path: "/area-personale/promemoria",
  },
  "diari-settimana": {
    subject: "Il riepilogo della tua settimana è pronto — Cura Privata",
    title: "La tua settimana",
    body: "Il riepilogo della settimana dei tuoi diari è pronto nel tuo spazio. Per riservatezza non scriviamo qui nessun numero: lo trovi entrando.",
    cta: "Apri i diari",
    path: "/area-personale/diari",
  },
  // 5/12/2026 (punto 11 dei «20 punti»): chi ha controllato i valori ma non ha finito. Nessun dato sanitario.
  "a-meta": {
    subject: "Il tuo referto ti aspetta — Cura Privata",
    title: "Manca solo un passo",
    body: "Hai già controllato i valori del tuo referto: manca solo l'ultimo passo per ricevere la spiegazione. Il documento resta nel tuo spazio, protetto, finché non decidi tu.",
    cta: "Riprendi da dove eri",
    path: "/area-personale",
  },
  // 5/12/2026 (punto 16): una recensione vera, tre giorni dopo il primo report.
  recensione: {
    subject: "Ti è stato utile? Due righe per chi viene dopo di te — Cura Privata",
    title: "Com'è andata?",
    body: "Qualche giorno fa hai ricevuto la spiegazione del tuo referto. Ci dici com'è andata? Bastano un voto e due righe. Pubblichiamo solo il tuo nome di battesimo, e solo se ce lo permetti.",
    cta: "Lascia la tua opinione",
    path: "/area-personale/recensione",
  },
  // 5/12/2026 (punto 17): il tema del mese (src/content/stagioni.ts); titolo e testo arrivano dal tema.
  stagione: {
    subject: "Il tema del mese — Cura Privata",
    title: "Questo mese",
    body: "",
    cta: "Leggi il tema del mese",
    path: "/#questo-mese",
  },
};

export function relazioneEmail(
  to: string,
  kind: EmailRelazione,
  baseUrl: (p: string) => string,
  over: Partial<{ subject: string; title: string; body: string; cta: string; path: string }> = {},
): EmailMessage {
  const t = { ...RELAZIONE[kind], ...over };
  const href = baseUrl(t.path);
  const stop = baseUrl("/area-personale/impostazioni");
  return {
    to,
    tag: kind,
    subject: t.subject,
    text: `${t.body}\n\n${href}\n\nNon vuoi più queste email? Togli il consenso «Novità via email» dalle Impostazioni: ${stop}\n\nCura Privata`,
    html: layout(
      t.title,
      `<p style="margin:0">${esc(t.body)}</p>${button(href, t.cta)}<p style="margin:0;font-size:14px;color:#4F676E">Ricevi questa email perché hai scelto «Novità via email». <a href="${esc(stop)}" style="color:#00756F">Non riceverle più</a>.</p>`,
    ),
  };
}
