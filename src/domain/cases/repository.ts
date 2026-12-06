import "server-only";
import { createHash, randomUUID } from "node:crypto";
import { audit, withPhysician, withSystem, withUser, type Queryable } from "@/db/client";
import type { ExtractedDocument } from "@/domain/extraction/schema";
import { refundForRef } from "@/domain/orders/repository";
import { caseUpdateEmail, opinionReadyEmail, publicUrl, sendEmail } from "@/lib/email";
import { ALLEGATI_ESEMPIO } from "@/domain/secondo-parere/esempi";
import { normalizza, quesito, testoParere, type Parere, type Racconto } from "@/domain/secondo-parere/parere";
import { CHIARIMENTO_GIORNI, GIORNI_MAX, onorarioValido, quotaCents } from "@/domain/secondo-parere/prezzi";
import { specialita } from "@/domain/secondo-parere/specialita";
import { displayName } from "@/domain/physicians/repository";
import { registraAccesso, registraOnorario, toAccesso, type AccessoDocumenti } from "./scadenze";

/**
 * Casi di secondo parere (6/12/2026: piattaforma di secondo parere con specialisti, tutto per iscritto).
 *
 * Percorso:
 *   triage (solo con «Scegliete voi»: un medico che smista sceglie lo specialista)
 *   → submitted (lo specialista legge racconto e documenti: accetta, chiede un'integrazione o rifiuta)
 *   → info-requested ⇄ submitted (il paziente risponde e può aggiungere documenti)
 *   → accepted + awaiting_payment (il paziente vede nome, prezzo e tempi; paga solo ora)
 *   → pagato: parte il tempo (due_at, giorni lavorativi) → answered (parere in cinque parti, firmato)
 *   → una domanda di chiarimento entro 7 giorni → closed.
 * Rifiuto in qualunque momento prima del parere: nessun addebito, o rimborso se già pagato.
 *
 * Finché il gate `medicalSecondOpinion` è chiuso ogni caso è una SIMULAZIONE su documenti inventati.
 * RLS: il paziente vede i propri casi; il medico quelli assegnati a lui come specialista o come medico che smista.
 */
export type CaseStatus = "triage" | "submitted" | "info-requested" | "accepted" | "declined" | "answered" | "closed";
export const OPEN_STATUSES: CaseStatus[] = ["triage", "submitted", "info-requested", "accepted"];

export interface CaseRow {
  id: string;
  userId: string;
  documentId: string | null;
  physicianId: string | null;
  triagePhysicianId: string | null;
  specialty: string;
  specialtySlug: string | null;
  question: string;
  story: Racconto | null;
  chosenBy: "patient" | "triage";
  triageNote: string | null;
  status: CaseStatus;
  answer: string | null;
  answerHash: string | null;
  opinion: Parere | null;
  declineReason: string | null;
  infoRequest: string | null;
  infoReply: string | null;
  feeCents: number | null;
  serviceFeeCents: number | null;
  totalCents: number | null;
  responseDays: number | null;
  acceptedAt: string | null;
  dueAt: string | null;
  followupQuestion: string | null;
  followupAskedAt: string | null;
  followupAnswer: string | null;
  followupAnsweredAt: string | null;
  followupOpen: boolean;
  publishConsent: boolean;
  rating: number | null;
  isSimulated: boolean;
  awaitingPayment: boolean;
  createdAt: string;
  updatedAt: string;
  answeredAt: string | null;
  /** 6/12/2026: chiusa da sola per tempo scaduto (parere non firmato o richiesta non letta). */
  expiredAt: string | null;
}

export interface PhysicianRow {
  id: string;
  userId: string;
  fullName: string;
  title: string | null;
  kind: "specialist" | "triage";
  specialty: string;
  specialtySlug: string | null;
  registrationRef: string | null;
  status: "pending" | "verified" | "suspended";
  isExample: boolean;
  verifiedAt: string | null;
  createdAt: string;
}

export interface CaseEvent {
  id: string;
  kind: string;
  detail: string | null;
  createdAt: string;
}

export interface CaseAttachment {
  id: string;
  documentId: string | null;
  title: string;
  kind: "referto" | "lettera" | "immagine" | "altro";
  summary: string | null;
  synthetic: boolean;
  addedAfterRequest: boolean;
  createdAt: string;
}

export interface CasePhysician {
  id: string;
  slug: string | null;
  displayName: string;
  specialty: string;
  isExample: boolean;
  hasPhoto: boolean;
  photoVersion: string | null;
}

const iso = (v: unknown) => (v ? new Date(v as string).toISOString() : null);

function storyOf(v: unknown): Racconto | null {
  if (!v || typeof v !== "object") return null;
  const o = v as Record<string, unknown>;
  return { detto: String(o.detto ?? ""), proposto: String(o.proposto ?? ""), farmaci: String(o.farmaci ?? ""), domande: Array.isArray(o.domande) ? o.domande.map(String) : [] };
}

function opinionOf(v: unknown): Parere | null {
  if (!v || typeof v !== "object") return null;
  const o = v as Record<string, unknown>;
  return { domanda: String(o.domanda ?? ""), documenti: String(o.documenti ?? ""), valutazione: String(o.valutazione ?? ""), perIlTuoMedico: String(o.perIlTuoMedico ?? ""), limiti: String(o.limiti ?? "") };
}

/** La domanda di chiarimento si può fare una volta, entro 7 giorni dal parere. */
export function followupOpen(status: string, answeredAt: string | null, asked: string | null, now = Date.now()): boolean {
  if (status !== "answered" || asked || !answeredAt) return false;
  return now - new Date(answeredAt).getTime() <= CHIARIMENTO_GIORNI * 86_400_000;
}

export function toCase(r: Record<string, unknown>): CaseRow {
  const fee = r.fee_cents == null ? null : Number(r.fee_cents);
  const svc = r.service_fee_cents == null ? null : Number(r.service_fee_cents);
  const answeredAt = iso(r.answered_at);
  const followupQuestion = (r.followup_question as string | null) ?? null;
  return {
    id: String(r.id),
    userId: String(r.user_id),
    documentId: (r.document_id as string | null) ?? null,
    physicianId: (r.physician_id as string | null) ?? null,
    triagePhysicianId: (r.triage_physician_id as string | null) ?? null,
    specialty: String(r.specialty),
    specialtySlug: specialita(String(r.specialty).toLowerCase())?.slug ?? SPECIALTY_BY_NAME.get(String(r.specialty)) ?? null,
    question: String(r.question),
    story: storyOf(r.story),
    chosenBy: (r.chosen_by as "patient" | "triage") ?? "patient",
    triageNote: (r.triage_note as string | null) ?? null,
    status: r.status as CaseStatus,
    answer: (r.answer as string | null) ?? null,
    answerHash: (r.answer_hash as string | null) ?? null,
    opinion: opinionOf(r.opinion),
    declineReason: (r.decline_reason as string | null) ?? null,
    infoRequest: (r.info_request as string | null) ?? null,
    infoReply: (r.info_reply as string | null) ?? null,
    feeCents: fee,
    serviceFeeCents: svc,
    totalCents: fee == null ? null : fee + (svc ?? 0),
    responseDays: r.response_days == null ? null : Number(r.response_days),
    acceptedAt: iso(r.accepted_at),
    dueAt: iso(r.due_at),
    followupQuestion,
    followupAskedAt: iso(r.followup_asked_at),
    followupAnswer: (r.followup_answer as string | null) ?? null,
    followupAnsweredAt: iso(r.followup_answered_at),
    followupOpen: followupOpen(String(r.status), answeredAt, followupQuestion),
    publishConsent: Boolean(r.publish_consent),
    rating: r.rating == null ? null : Number(r.rating),
    isSimulated: Boolean(r.is_simulated),
    awaitingPayment: Boolean(r.awaiting_payment),
    createdAt: iso(r.created_at)!,
    updatedAt: iso(r.updated_at)!,
    answeredAt,
    expiredAt: iso(r.expired_at),
  };
}

const SPECIALTY_BY_NAME = new Map<string, string>([
  ["Cardiologia", "cardiologia"],
  ["Endocrinologia", "endocrinologia"],
  ["Oncologia", "oncologia"],
  ["Ortopedia", "ortopedia"],
  ["Gastroenterologia", "gastroenterologia"],
]);

export function toPhysician(r: Record<string, unknown>): PhysicianRow {
  return {
    id: String(r.id),
    userId: String(r.user_id),
    fullName: String(r.full_name),
    title: (r.title as string | null) ?? null,
    kind: (r.kind as "specialist" | "triage") ?? "specialist",
    specialty: String(r.specialty),
    specialtySlug: (r.specialty_slug as string | null) ?? null,
    registrationRef: (r.registration_ref as string | null) ?? null,
    status: r.status as PhysicianRow["status"],
    isExample: Boolean(r.is_example),
    verifiedAt: iso(r.verified_at),
    createdAt: iso(r.created_at)!,
  };
}

const toEvent = (r: Record<string, unknown>): CaseEvent => ({ id: String(r.id), kind: String(r.kind), detail: (r.detail as string | null) ?? null, createdAt: iso(r.created_at)! });

const toAttachment = (r: Record<string, unknown>): CaseAttachment => ({
  id: String(r.id),
  documentId: (r.document_id as string | null) ?? null,
  title: String(r.title),
  kind: r.kind as CaseAttachment["kind"],
  summary: (r.summary as string | null) ?? null,
  synthetic: Boolean(r.synthetic),
  addedAfterRequest: Boolean(r.added_after_request),
  createdAt: iso(r.created_at)!,
});

async function addEvent(tx: Queryable, caseId: string, actorUserId: string | null, kind: string, detail?: string) {
  await tx.query("INSERT INTO case_events(id, case_id, actor_user_id, kind, detail) VALUES ($1, $2, $3, $4, $5)", [randomUUID(), caseId, actorUserId, kind, detail ?? null]);
}

/** Specialisti verificati (per chi crea un caso). Nome e specialità sono pubblici. */
export async function listVerifiedPhysicians(userId: string): Promise<Pick<PhysicianRow, "id" | "fullName" | "specialty">[]> {
  return withUser(userId, async (tx) =>
    (await tx.query("SELECT id, title, full_name, specialty FROM physicians WHERE status = 'verified' AND kind = 'specialist' ORDER BY specialty, full_name")).rows.map((r) => ({
      id: String(r.id),
      fullName: displayName((r.title as string | null) ?? null, String(r.full_name)),
      specialty: String(r.specialty),
    })),
  );
}

// ---------- Paziente ----------

export async function listCases(userId: string): Promise<(CaseRow & { physicianName: string | null })[]> {
  return withUser(userId, async (tx) =>
    (await tx.query("SELECT c.*, p.title AS p_title, p.full_name AS p_name FROM cases c LEFT JOIN physicians p ON p.id = c.physician_id ORDER BY c.created_at DESC")).rows.map((r) => ({
      ...toCase(r),
      physicianName: r.p_name ? displayName((r.p_title as string | null) ?? null, String(r.p_name)) : null,
    })),
  );
}

async function physicianFor(tx: Queryable, id: string | null): Promise<CasePhysician | null> {
  if (!id) return null;
  const p = await tx.query("SELECT id, slug, title, full_name, specialty, is_example, (photo IS NOT NULL) AS has_photo, photo_updated_at FROM physicians WHERE id = $1", [id]);
  const r = p.rows[0];
  if (!r) return null;
  return {
    id: String(r.id),
    slug: (r.slug as string | null) ?? null,
    displayName: displayName((r.title as string | null) ?? null, String(r.full_name)),
    specialty: String(r.specialty),
    isExample: Boolean(r.is_example),
    hasPhoto: Boolean(r.has_photo),
    photoVersion: r.photo_updated_at ? String(new Date(r.photo_updated_at as string).getTime()) : null,
  };
}

export async function getCase(
  userId: string,
  caseId: string,
): Promise<{ case: CaseRow; events: CaseEvent[]; attachments: CaseAttachment[]; physician: CasePhysician | null; triage: CasePhysician | null } | null> {
  return withUser(userId, async (tx) => {
    const r = await tx.query("SELECT * FROM cases WHERE id = $1", [caseId]);
    if (!r.rows[0]) return null;
    const c = toCase(r.rows[0]);
    const ev = await tx.query("SELECT * FROM case_events WHERE case_id = $1 ORDER BY created_at", [caseId]);
    const at = await tx.query("SELECT * FROM case_attachments WHERE case_id = $1 ORDER BY created_at", [caseId]);
    return { case: c, events: ev.rows.map(toEvent), attachments: at.rows.map(toAttachment), physician: await physicianFor(tx, c.physicianId), triage: await physicianFor(tx, c.triagePhysicianId) };
  });
}

export interface NewCase {
  specialtySlug: string | null;
  story: Racconto;
  /** null = «Scegliete voi»: il caso va a un medico che smista. */
  physicianId: string | null;
  documentIds: string[];
  exampleKeys: string[];
  isSimulated: boolean;
}

export type CreateCaseError = "limit-reached" | "physician-unavailable" | "no-documents" | "document-not-found";

export async function createCase(userId: string, args: NewCase): Promise<{ id: string; status: CaseStatus } | { error: CreateCaseError }> {
  if (!args.documentIds.length && !args.exampleKeys.length) return { error: "no-documents" };
  return withUser(userId, async (tx) => {
    const n = await tx.query("SELECT count(*)::int AS n FROM cases WHERE status = ANY($1::text[])", [OPEN_STATUSES]);
    if (Number(n.rows[0].n) >= 5) return { error: "limit-reached" as const };
    const docs = args.documentIds.length ? (await tx.query("SELECT id, title FROM documents WHERE id = ANY($1::uuid[])", [args.documentIds])).rows : [];
    if (docs.length !== new Set(args.documentIds).size) return { error: "document-not-found" as const };
    const sp = specialita(args.specialtySlug);
    let physicianId: string | null = null;
    let fee: number | null = null;
    let days: number | null = null;
    let specialtyName = sp?.nome ?? "Da scegliere";
    if (args.physicianId) {
      const p = await tx.query("SELECT id, specialty, specialty_slug, fee_cents, response_days, paused FROM physicians WHERE id = $1 AND status = 'verified' AND kind = 'specialist'", [args.physicianId]);
      const row = p.rows[0];
      if (!row || row.paused || (sp && row.specialty_slug && row.specialty_slug !== sp.slug)) return { error: "physician-unavailable" as const };
      physicianId = String(row.id);
      fee = onorarioValido(row.fee_cents as number | null);
      days = Number(row.response_days ?? GIORNI_MAX);
      specialtyName = String(row.specialty);
    }
    // «Scegliete voi»: il medico che smista con meno casi aperti (verificato e non in pausa). Il paziente non lo sceglie.
    let triageId: string | null = null;
    if (!physicianId) {
      const t = await tx.query(
        `SELECT p.id FROM physicians p WHERE p.status = 'verified' AND p.kind = 'triage' AND p.paused = false
         ORDER BY (SELECT count(*) FROM cases c WHERE c.triage_physician_id = p.id AND c.status = 'triage') ASC, p.created_at ASC LIMIT 1`,
      );
      triageId = t.rows[0] ? String(t.rows[0].id) : null;
    }
    const id = randomUUID();
    const status: CaseStatus = physicianId ? "submitted" : "triage";
    await tx.query(
      `INSERT INTO cases(id, user_id, document_id, physician_id, triage_physician_id, specialty, question, story, chosen_by, status, is_simulated, awaiting_payment, fee_cents, service_fee_cents, response_days)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, $10, $11, false, $12, $13, $14)`,
      [id, userId, args.documentIds[0] ?? null, physicianId, triageId, specialtyName, quesito(args.story), JSON.stringify(args.story), physicianId ? "patient" : "triage", status, args.isSimulated, fee, quotaCents(), days],
    );
    for (const d of docs) {
      await tx.query("INSERT INTO case_attachments(id, case_id, user_id, document_id, title, kind, synthetic) VALUES ($1, $2, $3, $4, $5, 'referto', $6)", [randomUUID(), id, userId, d.id, String(d.title).slice(0, 140), args.isSimulated]);
    }
    for (const key of args.exampleKeys) {
      const e = ALLEGATI_ESEMPIO.find((x) => x.key === key);
      if (e) await tx.query("INSERT INTO case_attachments(id, case_id, user_id, title, kind, summary, synthetic) VALUES ($1, $2, $3, $4, $5, $6, true)", [randomUUID(), id, userId, e.title, e.kind, e.summary]);
    }
    await tx.query("INSERT INTO consents(id, user_id, kind, version, granted) VALUES (gen_random_uuid(), $1, 'second-opinion', $2, true)", [userId, `caso:${id}`]);
    await addEvent(
      tx,
      id,
      userId,
      "submitted",
      physicianId ? "Richiesta inviata allo specialista: la legge e ti dice se la accetta. Non paghi nulla finché non accetta." : "Richiesta inviata: un medico sceglie lo specialista giusto per te, di solito entro un giorno lavorativo.",
    );
    await audit(tx, { userId, actor: "user", action: "case-created", target: id });
    return { id, status };
  });
}

type PatientAction =
  | { kind: "reply-info"; reply: string; exampleKeys: string[]; documentIds: string[] }
  | { kind: "followup"; question: string }
  | { kind: "publish-consent"; value: boolean }
  | { kind: "rate"; rating: number }
  | { kind: "close" }
  | { kind: "withdraw" };

export async function patientAct(userId: string, caseId: string, a: PatientAction): Promise<{ ok: true } | { ok: false; error: "not-found" | "invalid-state" }> {
  const res = await withUser(userId, async (tx) => {
    const r = await tx.query("SELECT * FROM cases WHERE id = $1", [caseId]);
    if (!r.rows[0]) return { ok: false as const, error: "not-found" as const };
    const c = toCase(r.rows[0]);
    if (a.kind === "reply-info") {
      if (c.status !== "info-requested") return { ok: false as const, error: "invalid-state" as const };
      await tx.query("UPDATE cases SET status = 'submitted', info_reply = $2, updated_at = now() WHERE id = $1", [caseId, a.reply]);
      const docs = a.documentIds.length ? (await tx.query("SELECT id, title FROM documents WHERE id = ANY($1::uuid[])", [a.documentIds])).rows : [];
      for (const d of docs) await tx.query("INSERT INTO case_attachments(id, case_id, user_id, document_id, title, kind, synthetic, added_after_request) VALUES ($1, $2, $3, $4, $5, 'referto', $6, true)", [randomUUID(), caseId, userId, d.id, String(d.title).slice(0, 140), c.isSimulated]);
      for (const key of a.exampleKeys) {
        const e = ALLEGATI_ESEMPIO.find((x) => x.key === key);
        if (e) await tx.query("INSERT INTO case_attachments(id, case_id, user_id, title, kind, summary, synthetic, added_after_request) VALUES ($1, $2, $3, $4, $5, $6, true, true)", [randomUUID(), caseId, userId, e.title, e.kind, e.summary]);
      }
      await addEvent(tx, caseId, userId, "info-replied", "Hai risposto allo specialista: torna a leggere la richiesta.");
    } else if (a.kind === "followup") {
      if (!c.followupOpen) return { ok: false as const, error: "invalid-state" as const };
      await tx.query("UPDATE cases SET followup_question = $2, followup_asked_at = now(), updated_at = now() WHERE id = $1", [caseId, a.question]);
      await addEvent(tx, caseId, userId, "followup-asked", "Hai fatto la tua domanda di chiarimento.");
    } else if (a.kind === "publish-consent") {
      if (!["answered", "closed"].includes(c.status)) return { ok: false as const, error: "invalid-state" as const };
      await tx.query("UPDATE cases SET publish_consent = $2, updated_at = now() WHERE id = $1", [caseId, a.value]);
      await tx.query("INSERT INTO consents(id, user_id, kind, version, granted) VALUES (gen_random_uuid(), $1, 'second-opinion', $2, $3)", [userId, `pubblicazione:${caseId}`, a.value]);
    } else if (a.kind === "rate") {
      if (!["answered", "closed"].includes(c.status)) return { ok: false as const, error: "invalid-state" as const };
      await tx.query("UPDATE cases SET rating = $2, updated_at = now() WHERE id = $1", [caseId, a.rating]);
    } else if (a.kind === "close") {
      if (!["answered", "declined"].includes(c.status)) return { ok: false as const, error: "invalid-state" as const };
      await tx.query("UPDATE cases SET status = 'closed', updated_at = now() WHERE id = $1", [caseId]);
      await addEvent(tx, caseId, userId, "closed");
    } else {
      // Ritiro prima di pagare: nessun addebito. Dopo il pagamento si scrive all'assistenza (rimborso manuale).
      if (!["triage", "submitted", "info-requested"].includes(c.status) && !(c.status === "accepted" && c.awaitingPayment)) return { ok: false as const, error: "invalid-state" as const };
      await tx.query("UPDATE cases SET status = 'closed', updated_at = now() WHERE id = $1", [caseId]);
      await addEvent(tx, caseId, userId, "withdrawn", "Hai ritirato la richiesta prima di pagare: nessun addebito.");
    }
    await audit(tx, { userId, actor: "user", action: `case-${a.kind}`, target: caseId });
    return { ok: true as const };
  });
  if (res.ok && (a.kind === "reply-info" || a.kind === "followup")) await notifyPhysician(caseId);
  return res;
}

/** Chi ha aperto i documenti del paziente (tutti i casi, o uno solo). Solo le righe del paziente stesso (RLS). */
export async function listDocumentAccess(userId: string, caseId?: string): Promise<AccessoDocumenti[]> {
  return withUser(userId, async (tx) =>
    (
      await tx.query(caseId ? "SELECT * FROM document_access WHERE case_id = $1 ORDER BY created_at DESC LIMIT 100" : "SELECT * FROM document_access ORDER BY created_at DESC LIMIT 100", caseId ? [caseId] : [])
    ).rows.map(toAccesso),
  );
}

// ---------- Medico ----------

export async function getPhysicianByUser(userId: string): Promise<PhysicianRow | null> {
  return withUser(userId, async (tx) => {
    const r = await tx.query("SELECT * FROM physicians WHERE user_id = $1", [userId]);
    return r.rows[0] ? toPhysician(r.rows[0]) : null;
  });
}

/** Lo specialista vede i casi assegnati a lui; chi smista vede i casi in attesa di uno specialista. */
export async function listPhysicianCases(userId: string, physicianId: string): Promise<(CaseRow & { role: "specialist" | "triage" })[]> {
  return withPhysician(userId, physicianId, async (tx) =>
    (
      await tx.query(
        "SELECT * FROM cases WHERE physician_id = $1 OR (triage_physician_id = $1 AND status = 'triage') ORDER BY (status IN ('triage','submitted','info-requested','accepted')) DESC, created_at DESC",
        [physicianId],
      )
    ).rows.map((r) => ({ ...toCase(r), role: String(r.physician_id) === physicianId ? ("specialist" as const) : ("triage" as const) })),
  );
}

export interface PhysicianCaseView {
  case: CaseRow;
  role: "specialist" | "triage";
  events: CaseEvent[];
  attachments: (CaseAttachment & { extracted: ExtractedDocument | null })[];
  /** Compatibilità con il portale precedente: il primo referto dell'archivio, se c'è. */
  document: { title: string; extracted: ExtractedDocument | null } | null;
}

/**
 * Dettaglio per il medico: i documenti del paziente si leggono SOLO dopo aver verificato (sotto RLS) che il caso è
 * assegnato a questo medico, e ogni accesso viene registrato. Il contenuto dei referti resta leggibile finché il caso
 * è aperto o in attesa del chiarimento.
 */
export async function getPhysicianCase(userId: string, physicianId: string, caseId: string): Promise<PhysicianCaseView | null> {
  const found = await withPhysician(userId, physicianId, async (tx) => {
    const r = await tx.query("SELECT * FROM cases WHERE id = $1 AND (physician_id = $2 OR (triage_physician_id = $2 AND status = 'triage'))", [caseId, physicianId]);
    if (!r.rows[0]) return null;
    const ev = await tx.query("SELECT * FROM case_events WHERE case_id = $1 ORDER BY created_at", [caseId]);
    const at = await tx.query("SELECT * FROM case_attachments WHERE case_id = $1 ORDER BY created_at", [caseId]);
    return { case: toCase(r.rows[0]), role: String(r.rows[0].physician_id) === physicianId ? ("specialist" as const) : ("triage" as const), events: ev.rows.map(toEvent), attachments: at.rows.map(toAttachment) };
  });
  if (!found) return null;
  const readable = ["triage", "submitted", "info-requested", "accepted"].includes(found.case.status) || (found.case.status === "answered" && found.case.followupQuestion && !found.case.followupAnswer);
  const ids = found.attachments.map((a) => a.documentId).filter((x): x is string => Boolean(x));
  const extracted = readable && ids.length
    ? await withSystem(async (tx) => {
        const d = await tx.query("SELECT id, title, extracted FROM documents WHERE id = ANY($1::uuid[])", [ids]);
        await audit(tx, { userId, actor: "physician", action: "case-document-viewed", target: caseId });
        return new Map(d.rows.map((x) => [String(x.id), { title: String(x.title), extracted: (x.extracted as ExtractedDocument | null) ?? null }]));
      })
    : new Map<string, { title: string; extracted: ExtractedDocument | null }>();
  // 6/12/2026: il paziente vede chi ha aperto i suoi documenti (nome del medico e ruolo), nella sua area personale.
  if (readable && found.attachments.length) {
    await withSystem(async (tx) => {
      const who = await tx.query("SELECT title, full_name FROM physicians WHERE id = $1", [physicianId]);
      const label = who.rows[0] ? displayName((who.rows[0].title as string | null) ?? null, String(who.rows[0].full_name)) : "Un medico di Cura Privata";
      await registraAccesso(tx, { patientUserId: found.case.userId, caseId, accessorLabel: label, accessorRole: found.role, documents: found.attachments.length });
    });
  }
  const attachments = found.attachments.map((a) => ({ ...a, summary: readable ? a.summary : null, extracted: a.documentId ? extracted.get(a.documentId)?.extracted ?? null : null }));
  const firstDoc = found.attachments.find((a) => a.documentId);
  return { case: found.case, role: found.role, events: found.events, attachments, document: firstDoc?.documentId && extracted.get(firstDoc.documentId) ? extracted.get(firstDoc.documentId)! : null };
}

export type PhysicianAction =
  | { kind: "accept"; responseDays?: number }
  | { kind: "request-info"; request: string }
  | { kind: "decline"; reason: string }
  | { kind: "answer"; opinion: Parere }
  | { kind: "answer"; answer: string }
  | { kind: "followup-answer"; answer: string }
  | { kind: "assign"; specialistId: string; note: string };

export async function physicianAct(
  userId: string,
  physicianId: string,
  caseId: string,
  action: PhysicianAction,
): Promise<{ ok: true; case: CaseRow } | { ok: false; error: "not-found" | "invalid-state" | "not-paid" | "physician-unavailable" }> {
  const res = await withPhysician(userId, physicianId, async (tx) => {
    if (action.kind === "assign") {
      const r = await tx.query("SELECT * FROM cases WHERE id = $1 AND triage_physician_id = $2 AND status = 'triage'", [caseId, physicianId]);
      if (!r.rows[0]) return { ok: false as const, error: "not-found" as const };
      const p = await tx.query("SELECT id, specialty, fee_cents, response_days, paused FROM physicians WHERE id = $1 AND status = 'verified' AND kind = 'specialist'", [action.specialistId]);
      if (!p.rows[0] || p.rows[0].paused) return { ok: false as const, error: "physician-unavailable" as const };
      const updated = await tx.query(
        "UPDATE cases SET physician_id = $2, specialty = $3, fee_cents = $4, response_days = $5, triage_note = $6, status = 'submitted', updated_at = now() WHERE id = $1 RETURNING *",
        [caseId, p.rows[0].id, p.rows[0].specialty, onorarioValido(p.rows[0].fee_cents as number | null), Number(p.rows[0].response_days ?? GIORNI_MAX), action.note],
      );
      await addEvent(tx, caseId, userId, "assigned", `Affidata a uno specialista in ${String(p.rows[0].specialty).toLowerCase()}. Lo specialista la legge e ti dice se la accetta.`);
      await audit(tx, { userId, actor: "physician", action: "case-triaged", target: caseId });
      return { ok: true as const, case: toCase(updated.rows[0]) };
    }
    const r = await tx.query("SELECT * FROM cases WHERE id = $1 AND physician_id = $2", [caseId, physicianId]);
    if (!r.rows[0]) return { ok: false as const, error: "not-found" as const };
    const c = toCase(r.rows[0]);
    let updated;
    if (action.kind === "accept") {
      if (c.status !== "submitted") return { ok: false as const, error: "invalid-state" as const };
      const days = Math.min(GIORNI_MAX, Math.max(1, action.responseDays ?? c.responseDays ?? GIORNI_MAX));
      updated = await tx.query("UPDATE cases SET status = 'accepted', awaiting_payment = true, accepted_at = now(), response_days = $2, updated_at = now() WHERE id = $1 RETURNING *", [caseId, days]);
      await addEvent(tx, caseId, userId, "accepted", `Lo specialista ha accettato: risponde entro ${days} giorni lavorativi dal pagamento.`);
    } else if (action.kind === "request-info") {
      if (c.status !== "submitted") return { ok: false as const, error: "invalid-state" as const };
      updated = await tx.query("UPDATE cases SET status = 'info-requested', info_request = $2, updated_at = now() WHERE id = $1 RETURNING *", [caseId, action.request]);
      await addEvent(tx, caseId, userId, "info-requested", "Lo specialista ti chiede un'informazione o un documento in più.");
    } else if (action.kind === "decline") {
      if (!["submitted", "info-requested", "accepted"].includes(c.status)) return { ok: false as const, error: "invalid-state" as const };
      updated = await tx.query("UPDATE cases SET status = 'declined', decline_reason = $2, awaiting_payment = false, updated_at = now() WHERE id = $1 RETURNING *", [caseId, action.reason]);
      await addEvent(tx, caseId, userId, "declined", action.reason);
    } else if (action.kind === "answer") {
      if (c.status !== "accepted") return { ok: false as const, error: "invalid-state" as const };
      if (c.awaitingPayment) return { ok: false as const, error: "not-paid" as const };
      const opinion = "opinion" in action ? normalizza(action.opinion) : null;
      const text = opinion ? testoParere(opinion) : (action as { answer: string }).answer;
      const answeredAt = new Date().toISOString();
      // Impronta del parere: lega testo, caso, medico e momento della firma. Verificabile a posteriori.
      const hash = createHash("sha256").update(`${caseId}\n${physicianId}\n${answeredAt}\n${text}`).digest("hex");
      updated = await tx.query("UPDATE cases SET status = 'answered', answer = $2, opinion = $3::jsonb, answer_hash = $4, answered_at = $5, updated_at = now() WHERE id = $1 RETURNING *", [caseId, text, opinion ? JSON.stringify(opinion) : null, hash, answeredAt]);
      await addEvent(tx, caseId, userId, "answered", `Firmato con impronta ${hash.slice(0, 12)}`);
    } else {
      if (c.status !== "answered" || !c.followupQuestion || c.followupAnswer) return { ok: false as const, error: "invalid-state" as const };
      updated = await tx.query("UPDATE cases SET followup_answer = $2, followup_answered_at = now(), updated_at = now() WHERE id = $1 RETURNING *", [caseId, action.answer]);
      await addEvent(tx, caseId, userId, "followup-answered", "Lo specialista ha risposto alla tua domanda di chiarimento.");
    }
    await audit(tx, { userId, actor: "physician", action: `case-${action.kind}`, target: caseId });
    return { ok: true as const, case: toCase(updated.rows[0]) };
  });
  if (!res.ok) return res;
  // Rifiuto di un caso già pagato: rimborso (fuori dalla transazione del medico, che non vede gli ordini).
  if (action.kind === "decline") await refundForRef(caseId, userId);
  // Ogni passaggio che chiede qualcosa al paziente arriva per email, senza alcun dato sanitario (Simone, 3/12).
  if (action.kind === "answer") {
    // 6/12/2026: onorario e quota nel registro, pagabili dopo la finestra del chiarimento.
    await registraOnorario(caseId);
    await notifyPatient(caseId, "parere");
  }
  if (action.kind === "accept") await notifyPatient(caseId, "accettato");
  if (action.kind === "request-info") await notifyPatient(caseId, "integrazione");
  if (action.kind === "decline") await notifyPatient(caseId, "rifiutato");
  if (action.kind === "followup-answer") await notifyPatient(caseId, "chiarimento");
  if (action.kind === "assign") await notifyPhysician(caseId);
  return res;
}

async function notifyPatient(caseId: string, kind: "parere" | "accettato" | "integrazione" | "rifiutato" | "chiarimento"): Promise<void> {
  const to = await withSystem(async (tx) => {
    const r = await tx.query<{ email: string; is_demo: boolean; is_simulated: boolean }>("SELECT u.email, u.is_demo, c.is_simulated FROM cases c JOIN users u ON u.id = c.user_id WHERE c.id = $1", [caseId]);
    const row = r.rows[0];
    return row && !row.is_demo && !row.is_simulated ? String(row.email) : null;
  });
  if (!to) return;
  const url = publicUrl(`/area-personale/secondo-parere/${caseId}`);
  // Un errore dell'email non annulla il passaggio già registrato: il paziente lo trova comunque nella sua area.
  await sendEmail(kind === "parere" ? opinionReadyEmail(to, url) : caseUpdateEmail(to, url, kind)).catch(() => undefined);
}

async function notifyPhysician(caseId: string): Promise<void> {
  const to = await withSystem(async (tx) => {
    const r = await tx.query<{ email: string; is_demo: boolean; is_simulated: boolean }>(
      "SELECT u.email, u.is_demo, c.is_simulated FROM cases c JOIN physicians p ON p.id = c.physician_id JOIN users u ON u.id = p.user_id WHERE c.id = $1",
      [caseId],
    );
    const row = r.rows[0];
    return row && !row.is_demo && !row.is_simulated ? String(row.email) : null;
  });
  if (to) await sendEmail(caseUpdateEmail(to, publicUrl(`/medico/casi/${caseId}`), "medico")).catch(() => undefined);
}

// ---------- Admin (solo dopo requireRole admin + 2FA; letture di sistema, registrate) ----------

export async function adminListCases(adminId: string): Promise<(CaseRow & { patientEmail: string; physicianName: string | null; triageName: string | null })[]> {
  return withSystem(async (tx) => {
    await audit(tx, { userId: adminId, actor: "admin", action: "cases-listed" });
    const r = await tx.query(
      `SELECT c.*, u.email AS patient_email, p.title AS p_title, p.full_name AS physician_name, t.title AS t_title, t.full_name AS triage_name FROM cases c JOIN users u ON u.id = c.user_id
       LEFT JOIN physicians p ON p.id = c.physician_id LEFT JOIN physicians t ON t.id = c.triage_physician_id ORDER BY c.created_at DESC LIMIT 200`,
    );
    return r.rows.map((row) => ({
      ...toCase(row),
      patientEmail: String(row.patient_email),
      physicianName: row.physician_name ? displayName((row.p_title as string | null) ?? null, String(row.physician_name)) : null,
      triageName: row.triage_name ? displayName((row.t_title as string | null) ?? null, String(row.triage_name)) : null,
    }));
  });
}

/** L'amministrazione affida un caso in smistamento (o non ancora letto) a uno specialista verificato. */
export async function adminAssignCase(adminId: string, caseId: string, physicianId: string): Promise<boolean> {
  return withSystem(async (tx) => {
    const p = await tx.query("SELECT id, specialty, fee_cents, response_days FROM physicians WHERE id = $1 AND status = 'verified' AND kind = 'specialist'", [physicianId]);
    if (!p.rows[0]) return false;
    const r = await tx.query(
      "UPDATE cases SET physician_id = $2, specialty = $3, fee_cents = $4, response_days = $5, status = 'submitted', updated_at = now() WHERE id = $1 AND status IN ('triage', 'submitted') RETURNING id",
      [caseId, physicianId, p.rows[0].specialty, onorarioValido(p.rows[0].fee_cents as number | null), Number(p.rows[0].response_days ?? GIORNI_MAX)],
    );
    if (!r.rows[0]) return false;
    await addEvent(tx, caseId, adminId, "assigned", "Affidata a uno specialista dall'assistenza.");
    await audit(tx, { userId: adminId, actor: "admin", action: "case-assigned", target: caseId });
    return true;
  });
}

export async function adminListPhysicians(adminId: string): Promise<(PhysicianRow & { email: string; openCases: number })[]> {
  return withSystem(async (tx) => {
    await audit(tx, { userId: adminId, actor: "admin", action: "physicians-listed" });
    const r = await tx.query(
      `SELECT p.*, u.email, (SELECT count(*)::int FROM cases c WHERE c.physician_id = p.id AND c.status IN ('submitted','info-requested','accepted')) AS open_cases
       FROM physicians p JOIN users u ON u.id = p.user_id ORDER BY p.created_at DESC`,
    );
    return r.rows.map((row) => ({ ...toPhysician(row), email: String(row.email), openCases: Number(row.open_cases) }));
  });
}

export async function adminSetPhysicianStatus(adminId: string, physicianId: string, status: "verified" | "suspended" | "pending"): Promise<boolean> {
  return withSystem(async (tx) => {
    const r = await tx.query(
      "UPDATE physicians SET status = $2, verified_at = CASE WHEN $2 = 'verified' THEN now() ELSE verified_at END, verified_by = $3 WHERE id = $1 RETURNING id",
      [physicianId, status, adminId],
    );
    if (!r.rows[0]) return false;
    await audit(tx, { userId: adminId, actor: "admin", action: `physician-${status}`, target: physicianId });
    return true;
  });
}

/** Pareri chiusi con il consenso alla pubblicazione: la materia prima di «Domande e risposte». */
export async function adminListPublishable(adminId: string): Promise<{ id: string; specialty: string; specialtySlug: string | null; question: string; answeredAt: string | null; physicianId: string | null }[]> {
  return withSystem(async (tx) => {
    await audit(tx, { userId: adminId, actor: "admin", action: "publishable-cases-listed" });
    const r = await tx.query("SELECT * FROM cases WHERE publish_consent = true AND status IN ('answered', 'closed') AND NOT EXISTS (SELECT 1 FROM qa_entries q WHERE q.case_id = cases.id) ORDER BY answered_at DESC LIMIT 100");
    return r.rows.map((x) => {
      const c = toCase(x);
      return { id: c.id, specialty: c.specialty, specialtySlug: c.specialtySlug, question: c.question, answeredAt: c.answeredAt, physicianId: c.physicianId };
    });
  });
}
