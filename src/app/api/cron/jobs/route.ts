import { timingSafeEqual } from "node:crypto";
import { json } from "@/lib/api";
import { runPendingJobs, usersWithPendingJobs } from "@/domain/pipeline/worker";
import { sendDueReminderEmails } from "@/domain/famiglia/reminder-emails";
import { sendRelazioneEmails } from "@/domain/famiglia/relazione-emails";
import { processaScadenze } from "@/domain/cases/scadenze";
import { sendDueReminderPushes } from "@/lib/notifiche-push";
import { todayIso } from "@/domain/famiglia/promemoria";

/**
 * Cron (Vercel Cron, ogni 5 minuti — vedi vercel.json): riprende i lavori rimasti in coda o interrotti
 * quando nessuno sta guardando la pagina. Protetto da CRON_SECRET (header Authorization: Bearer …).
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  const got = req.headers.get("authorization") ?? "";
  const expected = `Bearer ${secret}`;
  if (!secret || got.length !== expected.length || !timingSafeEqual(Buffer.from(got), Buffer.from(expected))) {
    return json({ error: "unauthorized" }, { status: 401 });
  }
  const started = Date.now();
  let jobs = 0;
  for (const userId of await usersWithPendingJobs(20)) {
    if (Date.now() - started > 45_000) break;
    jobs += await runPendingJobs(userId, 3);
  }
  // Promemoria: un'email tre giorni prima, senza dettagli sanitari.
  const reminders = Date.now() - started < 45_000 ? await sendDueReminderEmails().catch(() => 0) : 0;
  // 19/12/2026: la stessa cosa come notifica sul telefono, solo con le chiavi VAPID e solo a chi l'ha chiesta.
  const notifiche = Date.now() - started < 45_000 ? await sendDueReminderPushes(todayIso()).catch(() => 0) : 0;
  // 3/12/2026: email di relazione, solo con il consenso «Novità via email» e senza dati sanitari.
  const relazione = Date.now() - started < 45_000 ? await sendRelazioneEmails().catch(() => 0) : 0;
  // 6/12/2026: le scadenze del secondo parere (promemoria allo specialista, rimborso automatico, richieste non lette).
  const scadenze = await processaScadenze().catch(() => null);
  return json({ ok: true, jobs, reminders, notifiche, relazione, scadenze });
}
