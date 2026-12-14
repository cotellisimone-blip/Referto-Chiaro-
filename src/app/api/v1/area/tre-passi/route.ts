import { requireUser } from "@/lib/auth/guard";
import { json } from "@/lib/api";
import { withUser } from "@/db/client";

/** 5/12/2026 (punto 14 dei «20 punti»): quali dei tre passi dopo il primo report sono già fatti. Solo conteggi. */
export async function GET() {
  const g = await requireUser();
  if ("response" in g) return g.response;
  const id = g.user.id;
  const r = await withUser(id, async (tx) => {
    const n = async (sql: string) => Number((await tx.query<{ n: string }>(sql, [id])).rows[0]?.n ?? 0);
    return {
      familiari: await n("SELECT count(*) AS n FROM family_profiles WHERE user_id = $1"),
      promemoria: await n("SELECT count(*) AS n FROM reminders WHERE user_id = $1"),
      diari: await n("SELECT count(*) AS n FROM diary_entries WHERE user_id = $1"),
    };
  });
  return json(r);
}
