import "server-only";
import { randomUUID } from "node:crypto";
import { audit, withSystem } from "@/db/client";
import { readFlags } from "@/lib/feature-flags";
import { QA_ESEMPIO, MEDICI_ESEMPIO } from "@/domain/secondo-parere/esempi";
import { displayName, ensureExamplePhysicians, slugify } from "@/domain/physicians/repository";

/**
 * «Domande e risposte» (6/12/2026, al posto del forum: decisione di Simone). Ogni voce è la versione anonima e
 * riscritta di un parere chiuso, con il consenso del paziente: l'amministrazione la prepara, lo specialista la rilegge e
 * la approva con il suo nome, poi l'amministrazione la pubblica. Niente commenti, niente discussioni.
 * Nella versione dimostrativa compaiono anche voci di esempio (inventate, etichettate).
 */
export interface QaEntry {
  id: string;
  slug: string;
  specialtySlug: string;
  title: string;
  question: string;
  answer: string;
  status: "draft" | "approved" | "published" | "withdrawn";
  physician: { id: string; slug: string | null; displayName: string; specialty: string; isExample: boolean } | null;
  isExample: boolean;
  publishedAt: string | null;
  createdAt: string;
}

const iso = (v: unknown) => (v ? new Date(v as string).toISOString() : null);

function toEntry(r: Record<string, unknown>): QaEntry {
  return {
    id: String(r.id),
    slug: String(r.slug),
    specialtySlug: String(r.specialty_slug),
    title: String(r.title),
    question: String(r.question),
    answer: String(r.answer),
    status: r.status as QaEntry["status"],
    physician: r.p_id
      ? { id: String(r.p_id), slug: (r.p_slug as string | null) ?? null, displayName: displayName((r.p_title as string | null) ?? null, String(r.p_name)), specialty: String(r.p_specialty), isExample: Boolean(r.p_example) }
      : null,
    isExample: Boolean(r.p_example) && !r.case_id,
    publishedAt: iso(r.published_at),
    createdAt: iso(r.created_at)!,
  };
}

const SELECT = `SELECT q.*, p.id AS p_id, p.slug AS p_slug, p.title AS p_title, p.full_name AS p_name, p.specialty AS p_specialty, p.is_example AS p_example
  FROM qa_entries q LEFT JOIN physicians p ON p.id = q.physician_id`;

let examplesReady: Promise<void> | null = null;

function ensureExampleQa(): Promise<void> {
  if (!readFlags().demoMode) return Promise.resolve();
  if (!examplesReady) examplesReady = (async () => {
    await ensureExamplePhysicians();
    await withSystem(async (tx) => {
      for (const q of QA_ESEMPIO) {
        const m = MEDICI_ESEMPIO.find((x) => x.key === q.medicoKey)!;
        const p = await tx.query("SELECT p.id FROM physicians p JOIN users u ON u.id = p.user_id WHERE u.email = $1", [m.email]);
        await tx.query(
          `INSERT INTO qa_entries(id, slug, physician_id, specialty_slug, title, question, answer, status, approved_at, published_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, 'published', now(), now()) ON CONFLICT (slug) DO NOTHING`,
          [randomUUID(), q.slug, p.rows[0]?.id ?? null, q.specialtySlug, q.title, q.question, q.answer],
        );
      }
    });
  })().catch((e) => {
    examplesReady = null;
    throw e;
  });
  return examplesReady;
}

/** Fuori dalla demo, le voci firmate da un profilo di esempio non esistono. */
const notExample = () => (readFlags().demoMode ? "" : " AND (p.is_example IS NOT TRUE)");

export async function listPublishedQa(specialtySlug?: string | null): Promise<QaEntry[]> {
  await ensureExampleQa();
  return withSystem(async (tx) => {
    const args: unknown[] = [];
    let where = `q.status = 'published'${notExample()}`;
    if (specialtySlug) {
      args.push(specialtySlug);
      where += ` AND q.specialty_slug = $${args.length}`;
    }
    return (await tx.query(`${SELECT} WHERE ${where} ORDER BY q.published_at DESC LIMIT 200`, args)).rows.map(toEntry);
  });
}

export async function getPublishedQa(slug: string): Promise<QaEntry | null> {
  await ensureExampleQa();
  return withSystem(async (tx) => {
    const r = await tx.query(`${SELECT} WHERE q.slug = $1 AND q.status = 'published'${notExample()}`, [slug]);
    return r.rows[0] ? toEntry(r.rows[0]) : null;
  });
}

// ---------- Amministrazione ----------

export async function adminListQa(adminId: string): Promise<QaEntry[]> {
  await ensureExampleQa();
  return withSystem(async (tx) => {
    await audit(tx, { userId: adminId, actor: "admin", action: "qa-listed" });
    return (await tx.query(`${SELECT} ORDER BY q.created_at DESC LIMIT 200`)).rows.map(toEntry);
  });
}

/** Bozza da un caso chiuso con il consenso: il testo lo scrive l'amministrazione, anonimo e riscritto. */
export async function adminCreateQaDraft(adminId: string, input: { caseId: string; title: string; question: string; answer: string }): Promise<{ ok: true; id: string } | { ok: false; error: "no-consent" }> {
  return withSystem(async (tx) => {
    const c = await tx.query("SELECT id, physician_id, specialty FROM cases WHERE id = $1 AND publish_consent = true AND status IN ('answered', 'closed')", [input.caseId]);
    if (!c.rows[0]) return { ok: false as const, error: "no-consent" as const };
    const p = await tx.query("SELECT specialty_slug FROM physicians WHERE id = $1", [c.rows[0].physician_id]);
    const id = randomUUID();
    let slug = slugify(input.title) || id.slice(0, 8);
    if ((await tx.query("SELECT 1 FROM qa_entries WHERE slug = $1", [slug])).rows[0]) slug = `${slug}-${id.slice(0, 4)}`;
    await tx.query("INSERT INTO qa_entries(id, slug, case_id, physician_id, specialty_slug, title, question, answer, status) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'draft')", [
      id,
      slug,
      input.caseId,
      c.rows[0].physician_id,
      p.rows[0]?.specialty_slug ?? "cardiologia",
      input.title,
      input.question,
      input.answer,
    ]);
    await audit(tx, { userId: adminId, actor: "admin", action: "qa-draft-created", target: id });
    return { ok: true as const, id };
  });
}

/** Si pubblica solo ciò che lo specialista ha approvato. */
export async function adminSetQaStatus(adminId: string, id: string, status: "published" | "withdrawn"): Promise<boolean> {
  return withSystem(async (tx) => {
    const r = await tx.query(
      status === "published" ? "UPDATE qa_entries SET status = 'published', published_at = now() WHERE id = $1 AND status = 'approved' RETURNING id" : "UPDATE qa_entries SET status = 'withdrawn' WHERE id = $1 RETURNING id",
      [id],
    );
    if (!r.rows[0]) return false;
    await audit(tx, { userId: adminId, actor: "admin", action: `qa-${status}`, target: id });
    return true;
  });
}

// ---------- Lo specialista approva ----------

export async function physicianListQaDrafts(physicianId: string): Promise<QaEntry[]> {
  return withSystem(async (tx) => (await tx.query(`${SELECT} WHERE q.physician_id = $1 AND q.status = 'draft' ORDER BY q.created_at DESC`, [physicianId])).rows.map(toEntry));
}

export async function physicianApproveQa(userId: string, physicianId: string, id: string): Promise<boolean> {
  return withSystem(async (tx) => {
    const r = await tx.query("UPDATE qa_entries SET status = 'approved', approved_at = now() WHERE id = $1 AND physician_id = $2 AND status = 'draft' RETURNING id", [id, physicianId]);
    if (!r.rows[0]) return false;
    await audit(tx, { userId, actor: "physician", action: "qa-approved", target: id });
    return true;
  });
}
