import "server-only";
import { randomInt } from "node:crypto";
import { audit, withSystem, withUser, type Queryable } from "@/db/client";
import { INVITI_PREMI_ANNO } from "@/domain/convenienza";

/**
 * Regali e inviti (3/12/2026, Simone: «fai tutto»).
 *
 * Il regalo: chi compra «Regala tre referti» riceve un codice REGALO-XXXX-XXXX. Chi lo usa nel proprio spazio riceve i
 * referti tra i suoi crediti (non scadono). Un codice vale una volta sola.
 *
 * L'invito: ogni cliente ha un codice AMICO-XXXXXX. Chi lo scrive al primo referto lo ha gratis (vale come primo
 * referto, una volta per persona); chi ha invitato riceve un referto, fino a 5 l'anno. Nessun dato dell'amico
 * arriva a chi ha invitato: vede solo quanti referti ha ricevuto.
 */

/** Senza 0/O, 1/I/L: si legge e si detta al telefono senza errori. */
const ALFABETO = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
function pezzo(n: number): string {
  let s = "";
  for (let i = 0; i < n; i++) s += ALFABETO[randomInt(ALFABETO.length)];
  return s;
}

export const GIFT_RE = /^REGALO-[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}$/;
export const INVITE_RE = /^AMICO-[2-9A-HJKMNP-Z]{6}$/;
export const AMICO_PROMO_PREFIX = "amico:";

export const normalizeCode = (c: string) => c.trim().toUpperCase().replace(/\s+/g, "");
export const isGiftCode = (c: string) => GIFT_RE.test(normalizeCode(c));
export const isInviteCode = (c: string) => INVITE_RE.test(normalizeCode(c));

/** Al pagamento del regalo: crea il codice (idempotente sull'ordine). */
export async function createGiftIn(tx: Queryable, buyerId: string, orderId: string, referti: number): Promise<void> {
  for (let i = 0; i < 5; i++) {
    const code = `REGALO-${pezzo(4)}-${pezzo(4)}`;
    const r = await tx.query("INSERT INTO gift_codes(code, order_id, buyer_id, referti) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING RETURNING code", [code, orderId, buyerId, referti]);
    if (r.rows[0]) return;
    const exists = await tx.query("SELECT 1 FROM gift_codes WHERE order_id = $1", [orderId]);
    if (exists.rows[0]) return;
  }
  throw new Error("gift-code-collision");
}

export interface RegaloComprato {
  code: string;
  referti: number;
  createdAt: string;
  usato: boolean;
}

/** I regali comprati da questa persona (solo i suoi, per RLS). Il nome di chi l'ha usato non si vede mai. */
export async function listMyGifts(userId: string): Promise<RegaloComprato[]> {
  return withUser(userId, async (tx) => {
    const r = await tx.query<{ code: string; referti: number; created_at: Date | string; redeemed_at: unknown }>("SELECT code, referti, created_at, redeemed_at FROM gift_codes ORDER BY created_at DESC");
    return r.rows.map((x) => ({ code: x.code, referti: Number(x.referti), createdAt: new Date(x.created_at).toISOString(), usato: Boolean(x.redeemed_at) }));
  });
}

export type RiscattoEsito = { ok: true; referti: number } | { ok: false; error: "non-valido" | "gia-usato" | "tuo" };

/** Usa un codice regalo: i referti vanno tra i crediti di chi lo usa. Una volta sola, mai il proprio. */
export async function redeemGift(userId: string, raw: string): Promise<RiscattoEsito> {
  const code = normalizeCode(raw);
  if (!GIFT_RE.test(code)) return { ok: false, error: "non-valido" };
  return withSystem(async (tx) => {
    const g = await tx.query<{ buyer_id: string; referti: number; redeemed_at: unknown }>("SELECT buyer_id, referti, redeemed_at FROM gift_codes WHERE code = $1 FOR UPDATE", [code]);
    const row = g.rows[0];
    if (!row) return { ok: false as const, error: "non-valido" as const };
    if (row.redeemed_at) return { ok: false as const, error: "gia-usato" as const };
    if (row.buyer_id === userId) return { ok: false as const, error: "tuo" as const };
    await tx.query("UPDATE gift_codes SET redeemed_by = $2, redeemed_at = now() WHERE code = $1 AND redeemed_at IS NULL", [code, userId]);
    await tx.query(
      "INSERT INTO referto_credits(user_id, credits) VALUES ($1, $2) ON CONFLICT (user_id) DO UPDATE SET credits = referto_credits.credits + $2, updated_at = now()",
      [userId, Number(row.referti)],
    );
    await audit(tx, { userId, actor: "user", action: "gift-redeemed", target: code.slice(0, 7) });
    return { ok: true as const, referti: Number(row.referti) };
  });
}

/** Il codice «Invita un amico» della persona: lo crea la prima volta. */
export async function myInviteCode(userId: string): Promise<{ code: string; premiati: number; premiAnno: number }> {
  return withSystem(async (tx) => {
    let r = await tx.query<{ code: string }>("SELECT code FROM invite_codes WHERE user_id = $1", [userId]);
    for (let i = 0; !r.rows[0] && i < 5; i++) {
      await tx.query("INSERT INTO invite_codes(user_id, code) VALUES ($1, $2) ON CONFLICT DO NOTHING", [userId, `AMICO-${pezzo(6)}`]);
      r = await tx.query<{ code: string }>("SELECT code FROM invite_codes WHERE user_id = $1", [userId]);
    }
    const p = await tx.query<{ n: number }>("SELECT count(*)::int AS n FROM invite_rewards WHERE inviter_id = $1 AND rewarded AND created_at > now() - interval '365 days'", [userId]);
    return { code: r.rows[0]!.code, premiati: Number(p.rows[0]?.n ?? 0), premiAnno: INVITI_PREMI_ANNO };
  });
}

export async function findInviterIn(tx: Queryable, raw: string): Promise<string | null> {
  const r = await tx.query<{ user_id: string }>("SELECT user_id FROM invite_codes WHERE code = $1", [normalizeCode(raw)]);
  return r.rows[0]?.user_id ?? null;
}

/** Al pagamento del primo referto dell'amico: un referto in regalo a chi ha invitato, fino a 5 in 365 giorni. */
export async function rewardInviterIn(tx: Queryable, code: string, inviteeId: string, orderId: string): Promise<void> {
  const inviter = await findInviterIn(tx, code);
  if (!inviter || inviter === inviteeId) return;
  const n = await tx.query<{ n: number }>("SELECT count(*)::int AS n FROM invite_rewards WHERE inviter_id = $1 AND rewarded AND created_at > now() - interval '365 days'", [inviter]);
  const rewarded = Number(n.rows[0]?.n ?? 0) < INVITI_PREMI_ANNO;
  const ins = await tx.query("INSERT INTO invite_rewards(order_id, inviter_id, rewarded) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING RETURNING order_id", [orderId, inviter, rewarded]);
  if (ins.rows[0] && rewarded) {
    await tx.query("INSERT INTO referto_credits(user_id, credits) VALUES ($1, 1) ON CONFLICT (user_id) DO UPDATE SET credits = referto_credits.credits + 1, updated_at = now()", [inviter]);
  }
}
