import "server-only";
import { randomUUID } from "node:crypto";
import { audit, withSystem, withUser } from "@/db/client";

/**
 * Recensioni vere (5/12/2026, punto 16 dei «20 punti»). Regole:
 *  - le scrive solo chi ha un account e ha ricevuto almeno un report;
 *  - si pubblicano solo con il permesso esplicito della persona E dopo che l'admin le ha lette (approved_at);
 *  - in pubblico solo nome di battesimo, voto, testo e mese; mai email, mai valori o esami;
 *  - nessuna recensione inventata, nessun voto medio mostrato sotto le 5 recensioni.
 */
export interface RecensionePubblica {
  id: string;
  stelle: number;
  testo: string;
  nome: string | null;
  mese: string;
}

export const MIN_PER_MEDIA = 5;

export async function haReport(userId: string): Promise<boolean> {
  return withUser(userId, async (tx) => (await tx.query("SELECT 1 FROM reports WHERE user_id = $1 AND status = 'ready' LIMIT 1", [userId])).rows.length > 0);
}

export async function miaRecensione(userId: string): Promise<{ stelle: number; testo: string; pubblicabile: boolean; approvata: boolean } | null> {
  return withUser(userId, async (tx) => {
    const r = await tx.query<{ stars: number; body: string; publish_ok: boolean; approved_at: string | null }>("SELECT stars, body, publish_ok, approved_at FROM reviews WHERE user_id = $1 ORDER BY created_at DESC LIMIT 1", [userId]);
    const x = r.rows[0];
    return x ? { stelle: x.stars, testo: x.body, pubblicabile: x.publish_ok, approvata: Boolean(x.approved_at) } : null;
  });
}

export async function salvaRecensione(userId: string, v: { stelle: number; testo: string; nome: string | null; pubblicabile: boolean }): Promise<"ok" | "gia-scritta"> {
  return withUser(userId, async (tx) => {
    const c = await tx.query("SELECT 1 FROM reviews WHERE user_id = $1", [userId]);
    if (c.rows.length) return "gia-scritta" as const;
    await tx.query("INSERT INTO reviews(id, user_id, stars, body, first_name, publish_ok) VALUES ($1, $2, $3, $4, $5, $6)", [randomUUID(), userId, v.stelle, v.testo, v.nome, v.pubblicabile]);
    await audit(tx, { userId, actor: "user", action: "review.create" });
    return "ok" as const;
  });
}

/** Per l'admin: tutte, le più recenti per prime. */
export async function tutteLeRecensioni(): Promise<{ id: string; stelle: number; testo: string; nome: string | null; pubblicabile: boolean; approvata: boolean; data: string }[]> {
  return withSystem(async (tx) => {
    const r = await tx.query<{ id: string; stars: number; body: string; first_name: string | null; publish_ok: boolean; approved_at: string | null; created_at: string }>(
      "SELECT v.id, v.stars, v.body, v.first_name, v.publish_ok, v.approved_at, v.created_at FROM reviews v JOIN users u ON u.id = v.user_id WHERE u.deleted_at IS NULL ORDER BY v.created_at DESC LIMIT 500",
    );
    return r.rows.map((x) => ({ id: x.id, stelle: x.stars, testo: x.body, nome: x.first_name, pubblicabile: x.publish_ok, approvata: Boolean(x.approved_at), data: new Date(x.created_at).toISOString() }));
  });
}

export async function approvaRecensione(adminId: string, id: string, approva: boolean): Promise<boolean> {
  return withSystem(async (tx) => {
    const r = await tx.query("UPDATE reviews SET approved_at = CASE WHEN $2::boolean THEN now() ELSE NULL END WHERE id = $1 AND publish_ok = true RETURNING id", [id, approva]);
    if (r.rows.length) await audit(tx, { userId: adminId, actor: "admin", action: approva ? "review.approve" : "review.unapprove", target: id });
    return r.rows.length > 0;
  });
}

/** Le recensioni pubblicate: permesso della persona + lettura dell'admin, account non cancellato e non demo. */
export async function recensioniPubbliche(limit = 30): Promise<RecensionePubblica[]> {
  try {
    return await withSystem(async (tx) => {
      const r = await tx.query<{ id: string; stars: number; body: string; first_name: string | null; created_at: string }>(
        `SELECT v.id, v.stars, v.body, v.first_name, v.created_at FROM reviews v JOIN users u ON u.id = v.user_id
         WHERE v.publish_ok = true AND v.approved_at IS NOT NULL AND u.deleted_at IS NULL AND u.is_demo = false
         ORDER BY v.approved_at DESC LIMIT $1`,
        [limit],
      );
      return r.rows.map((x) => ({
        id: x.id,
        stelle: x.stars,
        testo: x.body,
        nome: x.first_name,
        mese: new Date(x.created_at).toLocaleDateString("it-IT", { month: "long", year: "numeric" }),
      }));
    });
  } catch {
    return [];
  }
}
