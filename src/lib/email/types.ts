export interface EmailMessage {
  to: string;
  subject: string;
  text: string;
  html: string;
  /** Etichetta interna per i log (mai il contenuto). */
  tag: "magic-link" | "order-paid" | "report-ready" | "opinion-ready" | "reminder" | "serie-7" | "serie-30" | "diari-settimana" | "a-meta" | "recensione" | "stagione" | "case-accettato" | "case-integrazione" | "case-rifiutato" | "case-chiarimento" | "case-medico" | "case-scaduto" | "case-non-letto" | "case-medico-scadenza";
}

export interface EmailProvider {
  readonly id: "resend" | "postmark" | "dev-outbox";
  send(msg: EmailMessage, from: string): Promise<{ id: string }>;
}

export class EmailNotConfiguredError extends Error {
  constructor(message: string) {
    super(message);
  }
}
