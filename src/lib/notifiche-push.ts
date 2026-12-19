import "server-only";
import { randomUUID } from "node:crypto";
import { withSystem, withUser } from "@/db/client";

/**
 * Notifiche sul telefono (19/12/2026, punto 6: lo spazio personale come app). Si accendono solo con le chiavi VAPID
 * (.env.example). Il testo non contiene mai dati sanitari: né il titolo del promemoria né il nome dell'esame, perché
 * la notifica si vede anche a telefono bloccato. Dice solo che c'è un promemoria e quando.
 */
export function pushConfigured(env: NodeJS.ProcessEnv = process.env): boolean {
  return Boolean(env.NEXT_PUBLIC_VAPID_PUBLIC_KEY && env.VAPID_PRIVATE_KEY);
}

export interface PushSubscriptionInput {
  endpoint: string;
  keys: { p256dh: string; auth: string };
}

export function isValidSubscription(s: unknown): s is PushSubscriptionInput {
  if (!s || typeof s !== "object") return false;
  const x = s as PushSubscriptionInput;
  if (typeof x.endpoint !== "string" || x.endpoint.length < 10 || x.endpoint.length > 1000) return false;
  try {
    if (new URL(x.endpoint).protocol !== "https:") return false;
  } catch {
    return false;
  }
  return typeof x.keys?.p256dh === "string" && x.keys.p256dh.length <= 200 && typeof x.keys?.auth === "string" && x.keys.auth.length <= 100;
}

export async function saveSubscription(userId: string, s: PushSubscriptionInput): Promise<void> {
  await withUser(userId, (tx) =>
    tx.query(
      `INSERT INTO push_subscriptions (id, user_id, endpoint, p256dh, auth) VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (endpoint) DO UPDATE SET p256dh = EXCLUDED.p256dh, auth = EXCLUDED.auth`,
      [randomUUID(), userId, s.endpoint, s.keys.p256dh, s.keys.auth],
    ),
  );
}

export async function deleteSubscriptions(userId: string, endpoint?: string): Promise<void> {
  await withUser(userId, (tx) =>
    endpoint ? tx.query("DELETE FROM push_subscriptions WHERE endpoint = $1", [endpoint]) : tx.query("DELETE FROM push_subscriptions"),
  );
}

/** Il testo della notifica: solo il quando. Puro, provato in tests/unit/notifiche.test.ts. */
export function testoNotifica(giorni: number): { title: string; body: string } {
  const quando = giorni <= 0 ? "oggi" : giorni === 1 ? "domani" : `tra ${giorni} giorni`;
  return { title: "Cura Privata", body: `Hai un promemoria per ${quando}. Tocca per vederlo.` };
}

/** Cron: una notifica per promemoria entro tre giorni, una volta sola, mai agli account demo. */
export async function sendDueReminderPushes(today: string, limit = 100): Promise<number> {
  if (!pushConfigured()) return 0;
  const webpush = (await import("web-push")).default;
  webpush.setVapidDetails(process.env.VAPID_SUBJECT || "mailto:assistenza@curaprivata.it", process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!, process.env.VAPID_PRIVATE_KEY!);
  const due = await withSystem(async (tx) =>
    (
      await tx.query<{ id: string; user_id: string; days: number }>(
        `SELECT r.id, r.user_id, (r.due_date - $1::date) AS days FROM reminders r JOIN users u ON u.id = r.user_id
         WHERE r.done_at IS NULL AND r.push_sent_at IS NULL AND u.deleted_at IS NULL AND u.is_demo = false
           AND r.due_date BETWEEN $1::date AND ($1::date + 3)
           AND EXISTS (SELECT 1 FROM push_subscriptions p WHERE p.user_id = r.user_id)
         ORDER BY r.due_date LIMIT $2`,
        [today, limit],
      )
    ).rows,
  );
  let sent = 0;
  for (const r of due) {
    // Si segna prima di inviare: meglio una notifica persa che due uguali.
    await withSystem((tx) => tx.query("UPDATE reminders SET push_sent_at = now() WHERE id = $1 AND push_sent_at IS NULL", [r.id]));
    const subs = await withSystem(async (tx) => (await tx.query<{ endpoint: string; p256dh: string; auth: string }>("SELECT endpoint, p256dh, auth FROM push_subscriptions WHERE user_id = $1", [r.user_id])).rows);
    const payload = JSON.stringify({ ...testoNotifica(Number(r.days)), url: "/area-personale/promemoria", tag: `promemoria-${r.id}` });
    for (const s of subs) {
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 86_400 });
        sent++;
      } catch (e) {
        // 404/410: il telefono ha tolto il permesso o l'app è stata disinstallata. L'indirizzo non serve più.
        const code = (e as { statusCode?: number }).statusCode;
        if (code === 404 || code === 410) await withSystem((tx) => tx.query("DELETE FROM push_subscriptions WHERE endpoint = $1", [s.endpoint]));
      }
    }
  }
  return sent;
}
