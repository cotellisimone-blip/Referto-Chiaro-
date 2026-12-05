import "server-only";
import { withSystem } from "@/db/client";
import { publicUrl, relazioneEmail, sendEmail, type EmailRelazione } from "@/lib/email";
import { chiaveMese, temaDelMese } from "@/content/stagioni";

/** Testo e collegamento che cambiano con il referto (a metà) o con il mese (tema di stagione). */
export function overrideFor(kind: EmailRelazione, ref: string, now = new Date()) {
  if (kind === "a-meta" && /^[0-9a-f-]{36}$/i.test(ref)) return { path: `/area-personale/documenti/${ref}` };
  if (kind === "stagione") {
    const t = temaDelMese(now);
    return { subject: `${t.titolo} — Cura Privata`, title: t.titolo, body: t.testo, path: t.link[0]?.href ?? "/" };
  }
  return {};
}

/**
 * Cron (3/12/2026, punti B4 e B5, Simone: «sì consenso»): le email che fanno tornare, SOLO a chi ha il consenso
 * «marketing» attivo (l'ultimo registrato è «sì»), mai agli account demo e mai con dati sanitari.
 *  - 7 e 30 giorni dopo il primo referto spiegato: le domande per il medico, poi il prossimo controllo;
 *  - il lunedì, a chi ha scritto nei diari nella settimana: «il riepilogo è pronto» (nessun numero nell'email).
 * Ogni email parte una volta sola (email_log). Restituisce quante ne sono partite.
 */
const CONSENSO = `(SELECT c.granted FROM consents c WHERE c.user_id = u.id AND c.kind = 'marketing' ORDER BY c.recorded_at DESC LIMIT 1) IS TRUE`;

export function settimanaIso(d = new Date()): string {
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const w = Math.ceil(((t.getTime() - y.getTime()) / 864e5 + 1) / 7);
  return `${t.getUTCFullYear()}-W${String(w).padStart(2, "0")}`;
}

export async function sendRelazioneEmails(now = new Date(), limit = 40): Promise<number> {
  const lunedi = now.getUTCDay() === 1;
  const week = settimanaIso(now);
  const todo = await withSystem(async (tx) => {
    const out: { userId: string; email: string; kind: EmailRelazione; ref: string }[] = [];
    for (const [kind, giorni] of [["serie-7", 7], ["serie-30", 30]] as const) {
      const r = await tx.query<{ id: string; email: string }>(
        `SELECT u.id, u.email FROM users u
         WHERE u.deleted_at IS NULL AND u.is_demo = false AND ${CONSENSO}
           AND (SELECT min(r.generated_at) FROM reports r WHERE r.user_id = u.id AND r.status = 'ready') BETWEEN $1::timestamptz - make_interval(days => $2 + 3) AND $1::timestamptz - make_interval(days => $2)
           AND NOT EXISTS (SELECT 1 FROM email_log l WHERE l.user_id = u.id AND l.kind = $3)
         LIMIT $4`,
        [now.toISOString(), giorni, kind, limit],
      );
      for (const x of r.rows) out.push({ userId: x.id, email: x.email, kind, ref: "" });
    }
    // 5/12/2026 (punto 11): chi ha confermato i valori da 1 a 48 ore fa e non ha ancora un ordine pagato per quel
    // referto. Un'email per referto, senza dati sanitari: il collegamento porta al referto nell'area protetta.
    {
      const r = await tx.query<{ id: string; email: string; doc: string }>(
        `SELECT u.id, u.email, d.id AS doc FROM users u JOIN documents d ON d.user_id = u.id
         WHERE u.deleted_at IS NULL AND u.is_demo = false AND ${CONSENSO}
           AND d.status = 'verified'
           AND (d.verification->>'verifiedAt')::timestamptz BETWEEN $1::timestamptz - interval '48 hours' AND $1::timestamptz - interval '1 hour'
           AND NOT EXISTS (SELECT 1 FROM orders o WHERE o.document_id = d.id AND o.status = 'paid')
           AND NOT EXISTS (SELECT 1 FROM reports rp WHERE rp.document_id = d.id)
           AND NOT EXISTS (SELECT 1 FROM email_log l WHERE l.user_id = u.id AND l.kind = 'a-meta' AND l.ref = d.id::text)
         LIMIT $2`,
        [now.toISOString(), limit],
      );
      for (const x of r.rows) out.push({ userId: x.id, email: x.email, kind: "a-meta", ref: x.doc });
    }
    // 5/12/2026 (punto 16): una volta sola, da 3 a 6 giorni dopo il primo report, a chi non ha ancora scritto.
    {
      const r = await tx.query<{ id: string; email: string }>(
        `SELECT u.id, u.email FROM users u
         WHERE u.deleted_at IS NULL AND u.is_demo = false AND ${CONSENSO}
           AND (SELECT min(r.generated_at) FROM reports r WHERE r.user_id = u.id AND r.status = 'ready') BETWEEN $1::timestamptz - interval '6 days' AND $1::timestamptz - interval '3 days'
           AND NOT EXISTS (SELECT 1 FROM reviews v WHERE v.user_id = u.id)
           AND NOT EXISTS (SELECT 1 FROM email_log l WHERE l.user_id = u.id AND l.kind = 'recensione')
         LIMIT $2`,
        [now.toISOString(), limit],
      );
      for (const x of r.rows) out.push({ userId: x.id, email: x.email, kind: "recensione", ref: "" });
    }
    // 5/12/2026 (punto 17): il tema del mese, nei primi sette giorni del mese, a chi ha già ricevuto un report.
    if (now.getUTCDate() <= 7) {
      const mese = chiaveMese(now);
      const r = await tx.query<{ id: string; email: string }>(
        `SELECT u.id, u.email FROM users u
         WHERE u.deleted_at IS NULL AND u.is_demo = false AND ${CONSENSO}
           AND EXISTS (SELECT 1 FROM reports r WHERE r.user_id = u.id AND r.status = 'ready')
           AND NOT EXISTS (SELECT 1 FROM email_log l WHERE l.user_id = u.id AND l.kind = 'stagione' AND l.ref = $1)
         LIMIT $2`,
        [mese, limit],
      );
      for (const x of r.rows) out.push({ userId: x.id, email: x.email, kind: "stagione", ref: mese });
    }
    if (lunedi) {
      const r = await tx.query<{ id: string; email: string }>(
        `SELECT u.id, u.email FROM users u
         WHERE u.deleted_at IS NULL AND u.is_demo = false AND ${CONSENSO}
           AND EXISTS (SELECT 1 FROM diary_entries d WHERE d.user_id = u.id AND d.created_at > $1::timestamptz - interval '7 days')
           AND NOT EXISTS (SELECT 1 FROM email_log l WHERE l.user_id = u.id AND l.kind = 'diari-settimana' AND l.ref = $2)
         LIMIT $3`,
        [now.toISOString(), week, limit],
      );
      for (const x of r.rows) out.push({ userId: x.id, email: x.email, kind: "diari-settimana", ref: week });
    }
    return out;
  });
  let sent = 0;
  for (const t of todo) {
    // Si segna prima di inviare: meglio un'email persa che due uguali.
    const ok = await withSystem(async (tx) => (await tx.query("INSERT INTO email_log(user_id, kind, ref) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING RETURNING kind", [t.userId, t.kind, t.ref])).rows.length > 0);
    if (!ok || String(t.email).endsWith(".invalid")) continue;
    if (await sendEmail(relazioneEmail(t.email, t.kind, (p) => publicUrl(p), overrideFor(t.kind, t.ref, now)))) sent++;
  }
  return sent;
}
