import "server-only";
import { randomUUID } from "node:crypto";
import { audit, withSystem, type Queryable } from "@/db/client";
import { refundForRef } from "@/domain/orders/repository";
import { caseUpdateEmail, publicUrl, sendEmail } from "@/lib/email";
import { CHIARIMENTO_GIORNI } from "@/domain/secondo-parere/prezzi";

/**
 * Le promesse del secondo parere mantenute da sole (6/12/2026, «prossimi miglioramenti», punto 2).
 *
 * - Il giorno prima della scadenza lo specialista riceve un promemoria (una volta sola).
 * - Se la data promessa passa senza parere firmato: il caso si chiude, il paziente è rimborsato per intero e avvisato.
 *   È la frase che il paziente legge prima di pagare (PROMESSA_TEMPI): qui diventa automatica.
 * - Una richiesta che lo specialista non apre per {@link GIORNI_LETTURA} giorni lavorativi si chiude senza addebito,
 *   così il paziente non resta in attesa: può rifarla, anche con «Scegliete voi».
 * - Un caso accettato e non pagato per {@link GIORNI_PAGAMENTO} giorni si chiude da solo (nessun addebito).
 *
 * Gira nel cron (src/app/api/cron/jobs). Tutte le email sono senza dati sanitari.
 */
export const GIORNI_LETTURA = 3;
export const GIORNI_PAGAMENTO = 7;

/** Giorni lavorativi (lunedì–venerdì) interi trascorsi tra due istanti. */
export function giorniLavorativiTra(da: Date, a: Date): number {
  if (a <= da) return 0;
  let n = 0;
  const d = new Date(da.getTime());
  for (;;) {
    d.setUTCDate(d.getUTCDate() + 1);
    if (d > a) return n;
    const wd = d.getUTCDay();
    if (wd !== 0 && wd !== 6) n++;
  }
}

export interface EsitoScadenze {
  promemoria: number;
  scaduti: number;
  nonLetti: number;
  nonPagati: number;
}

async function emailPaziente(tx: Queryable, caseId: string): Promise<string | null> {
  const r = await tx.query<{ email: string; is_demo: boolean; is_simulated: boolean }>("SELECT u.email, u.is_demo, c.is_simulated FROM cases c JOIN users u ON u.id = c.user_id WHERE c.id = $1", [caseId]);
  const row = r.rows[0];
  return row && !row.is_demo && !row.is_simulated ? String(row.email) : null;
}

async function emailMedico(tx: Queryable, caseId: string): Promise<string | null> {
  const r = await tx.query<{ email: string; is_demo: boolean; is_simulated: boolean }>(
    "SELECT u.email, u.is_demo, c.is_simulated FROM cases c JOIN physicians p ON p.id = c.physician_id JOIN users u ON u.id = p.user_id WHERE c.id = $1",
    [caseId],
  );
  const row = r.rows[0];
  return row && !row.is_demo && !row.is_simulated ? String(row.email) : null;
}

async function evento(tx: Queryable, caseId: string, kind: string, detail: string) {
  await tx.query("INSERT INTO case_events(id, case_id, actor_user_id, kind, detail) VALUES ($1, $2, NULL, $3, $4)", [randomUUID(), caseId, kind, detail]);
}

/** Esegue tutte le scadenze. `now` serve alle prove. Ogni caso cambia stato una sola volta (condizione nello UPDATE). */
export async function processaScadenze(now: Date = new Date()): Promise<EsitoScadenze> {
  const esito: EsitoScadenze = { promemoria: 0, scaduti: 0, nonLetti: 0, nonPagati: 0 };
  const email: { to: string; url: string; kind: "scaduto" | "non-letto" | "medico-scadenza" }[] = [];
  const rimborsi: { caseId: string; userId: string }[] = [];

  await withSystem(async (tx) => {
    // 1. Promemoria allo specialista: scade entro 24 ore, pagato, non ancora firmato.
    const pr = await tx.query(
      `UPDATE cases SET physician_reminded_at = $1 WHERE status = 'accepted' AND awaiting_payment = false AND due_at IS NOT NULL
         AND due_at > $1 AND due_at <= $1::timestamptz + interval '24 hours' AND physician_reminded_at IS NULL RETURNING id`,
      [now.toISOString()],
    );
    for (const r of pr.rows) {
      esito.promemoria++;
      const to = await emailMedico(tx, String(r.id));
      if (to) email.push({ to, url: publicUrl(`/medico/casi/${r.id}`), kind: "medico-scadenza" });
    }

    // 2. Tempo scaduto: rimborso totale.
    const sc = await tx.query(
      `UPDATE cases SET status = 'declined', expired_at = $1, awaiting_payment = false, updated_at = $1,
         decline_reason = 'Il parere non è arrivato entro la data promessa: ti rimborsiamo tutto.'
       WHERE status = 'accepted' AND awaiting_payment = false AND due_at IS NOT NULL AND due_at < $1 RETURNING id, user_id`,
      [now.toISOString()],
    );
    for (const r of sc.rows) {
      esito.scaduti++;
      await evento(tx, String(r.id), "expired", "Il tempo promesso è scaduto senza parere: rimborso totale, nessuna azione da parte tua.");
      await audit(tx, { userId: null, actor: "system", action: "case-expired", target: String(r.id) });
      rimborsi.push({ caseId: String(r.id), userId: String(r.user_id) });
      const to = await emailPaziente(tx, String(r.id));
      if (to) email.push({ to, url: publicUrl(`/area-personale/secondo-parere/${r.id}`), kind: "scaduto" });
    }

    // 3. Richieste non lette dallo specialista entro GIORNI_LETTURA giorni lavorativi.
    const nl = await tx.query("SELECT id, updated_at FROM cases WHERE status = 'submitted'");
    for (const r of nl.rows) {
      if (giorniLavorativiTra(new Date(r.updated_at as string), now) < GIORNI_LETTURA) continue;
      const u = await tx.query(
        `UPDATE cases SET status = 'declined', expired_at = $2, updated_at = $2,
           decline_reason = 'Lo specialista non ha potuto leggere la richiesta in tempo. Nessun addebito: puoi rifarla, anche con «Scegliete voi».'
         WHERE id = $1 AND status = 'submitted' RETURNING id`,
        [r.id, now.toISOString()],
      );
      if (!u.rows[0]) continue;
      esito.nonLetti++;
      await evento(tx, String(r.id), "expired", "Lo specialista non ha letto la richiesta in tempo: chiusa senza addebito.");
      await audit(tx, { userId: null, actor: "system", action: "case-unread-expired", target: String(r.id) });
      const to = await emailPaziente(tx, String(r.id));
      if (to) email.push({ to, url: publicUrl(`/area-personale/secondo-parere/${r.id}`), kind: "non-letto" });
    }

    // 4. Accettati e mai pagati: si chiudono senza addebito (lo specialista non tiene il posto per sempre).
    const np = await tx.query(
      `UPDATE cases SET status = 'closed', awaiting_payment = false, updated_at = $1
       WHERE status = 'accepted' AND awaiting_payment = true AND accepted_at IS NOT NULL AND accepted_at < $1::timestamptz - ($2 || ' days')::interval RETURNING id`,
      [now.toISOString(), String(GIORNI_PAGAMENTO)],
    );
    for (const r of np.rows) {
      esito.nonPagati++;
      await evento(tx, String(r.id), "closed", `Chiusa da sola dopo ${GIORNI_PAGAMENTO} giorni senza pagamento: nessun addebito.`);
    }
  });

  // Fuori dalla transazione: rimborsi (ognuno nella sua) ed email (un errore non annulla nulla).
  for (const x of rimborsi) await refundForRef(x.caseId, x.userId).catch(() => undefined);
  for (const e of email) await sendEmail(caseUpdateEmail(e.to, e.url, e.kind)).catch(() => undefined);
  return esito;
}

// ---------- Registro degli onorari ----------

export interface PayoutRow {
  id: string;
  caseId: string;
  physicianId: string;
  physicianName?: string;
  feeCents: number;
  serviceFeeCents: number;
  status: "maturato" | "pagato" | "annullato";
  payableFrom: string;
  paidAt: string | null;
  transferRef: string | null;
  isSimulated: boolean;
  createdAt: string;
}

const iso = (v: unknown) => (v ? new Date(v as string).toISOString() : null);

export function toPayout(r: Record<string, unknown>): PayoutRow {
  return {
    id: String(r.id),
    caseId: String(r.case_id),
    physicianId: String(r.physician_id),
    ...(r.physician_name ? { physicianName: String(r.physician_name) } : {}),
    feeCents: Number(r.fee_cents),
    serviceFeeCents: Number(r.service_fee_cents),
    status: r.status as PayoutRow["status"],
    payableFrom: iso(r.payable_from)!,
    paidAt: iso(r.paid_at),
    transferRef: (r.transfer_ref as string | null) ?? null,
    isSimulated: Boolean(r.is_simulated),
    createdAt: iso(r.created_at)!,
  };
}

/**
 * Al parere firmato: una riga nel registro con onorario e quota separati, pagabile dopo la finestra del chiarimento.
 * Idempotente (UNIQUE su case_id). Se il caso viene poi rimborsato la riga passa ad «annullato».
 */
export async function registraOnorario(caseId: string, now: Date = new Date()): Promise<void> {
  await withSystem(async (tx) => {
    const c = await tx.query("SELECT physician_id, fee_cents, service_fee_cents, is_simulated FROM cases WHERE id = $1 AND status = 'answered'", [caseId]);
    const r = c.rows[0];
    if (!r?.physician_id || r.fee_cents == null) return;
    const payable = new Date(now.getTime() + CHIARIMENTO_GIORNI * 86_400_000).toISOString();
    await tx.query(
      `INSERT INTO payouts(id, case_id, physician_id, fee_cents, service_fee_cents, payable_from, is_simulated) VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (case_id) DO NOTHING`,
      [randomUUID(), caseId, r.physician_id, Number(r.fee_cents), Number(r.service_fee_cents ?? 0), payable, Boolean(r.is_simulated)],
    );
  });
}

/** L'amministrazione segna un onorario come pagato (bonifico o trasferimento Stripe Connect). */
export async function adminSegnaPagato(adminId: string, payoutId: string, transferRef: string | null): Promise<boolean> {
  return withSystem(async (tx) => {
    const r = await tx.query("UPDATE payouts SET status = 'pagato', paid_at = now(), transfer_ref = $2 WHERE id = $1 AND status = 'maturato' RETURNING id", [payoutId, transferRef]);
    if (!r.rows[0]) return false;
    await audit(tx, { userId: adminId, actor: "admin", action: "payout-paid", target: payoutId });
    return true;
  });
}

export async function adminListPayouts(adminId: string): Promise<PayoutRow[]> {
  return withSystem(async (tx) => {
    await audit(tx, { userId: adminId, actor: "admin", action: "payouts-listed" });
    const r = await tx.query(
      `SELECT y.*, concat_ws(' ', p.title, p.full_name) AS physician_name FROM payouts y JOIN physicians p ON p.id = y.physician_id ORDER BY y.created_at DESC LIMIT 500`,
    );
    return r.rows.map(toPayout);
  });
}

/** CSV per il commercialista: una riga per parere, onorario e quota in colonne separate. */
export function payoutsCsv(rows: PayoutRow[]): string {
  const cell = (v: string) => (/[";\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  const eur = (c: number) => (c / 100).toFixed(2).replace(".", ",");
  const head = ["data parere", "specialista", "caso", "onorario specialista (€)", "quota servizio (€)", "stato", "pagabile dal", "pagato il", "riferimento", "simulato"];
  const lines = rows.map((r) =>
    [r.createdAt.slice(0, 10), r.physicianName ?? r.physicianId, r.caseId.slice(0, 8), eur(r.feeCents), eur(r.serviceFeeCents), r.status, r.payableFrom.slice(0, 10), r.paidAt?.slice(0, 10) ?? "", r.transferRef ?? "", r.isSimulated ? "sì" : "no"]
      .map(String)
      .map(cell)
      .join(";"),
  );
  // BOM: Excel in italiano apre bene accenti e punto e virgola.
  return "﻿" + [head.join(";"), ...lines].join("\r\n") + "\r\n";
}

// ---------- Chi ha aperto i documenti ----------

export interface AccessoDocumenti {
  id: string;
  caseId: string | null;
  accessorLabel: string;
  accessorRole: "specialist" | "triage" | "admin";
  documents: number;
  createdAt: string;
}

/** Registra che un medico ha aperto i documenti di un caso: il paziente lo vede nella sua area. */
export async function registraAccesso(tx: Queryable, a: { patientUserId: string; caseId: string; accessorLabel: string; accessorRole: AccessoDocumenti["accessorRole"]; documents: number }) {
  // Una riga per medico e caso ogni ora basta: chi riapre la pagina dieci volte non riempie il registro.
  const recent = await tx.query(
    "SELECT 1 FROM document_access WHERE patient_user_id = $1 AND case_id = $2 AND accessor_label = $3 AND created_at > now() - interval '1 hour'",
    [a.patientUserId, a.caseId, a.accessorLabel],
  );
  if (recent.rows[0]) return;
  await tx.query("INSERT INTO document_access(id, patient_user_id, case_id, accessor_label, accessor_role, documents) VALUES ($1, $2, $3, $4, $5, $6)", [
    randomUUID(),
    a.patientUserId,
    a.caseId,
    a.accessorLabel.slice(0, 160),
    a.accessorRole,
    a.documents,
  ]);
}

export const toAccesso = (r: Record<string, unknown>): AccessoDocumenti => ({
  id: String(r.id),
  caseId: (r.case_id as string | null) ?? null,
  accessorLabel: String(r.accessor_label),
  accessorRole: r.accessor_role as AccessoDocumenti["accessorRole"],
  documents: Number(r.documents),
  createdAt: iso(r.created_at)!,
});
