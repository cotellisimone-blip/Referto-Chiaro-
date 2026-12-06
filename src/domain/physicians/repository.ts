import "server-only";
import { randomUUID } from "node:crypto";
import { audit, withSystem, type Queryable } from "@/db/client";
import { readFlags } from "@/lib/feature-flags";
import { MEDICI_ESEMPIO, type MedicoEsempio } from "@/domain/secondo-parere/esempi";
import { specialita } from "@/domain/secondo-parere/specialita";
import { GIORNI_MAX, onorarioValido, totaleCents } from "@/domain/secondo-parere/prezzi";
import type { PublicPhysician } from "@/domain/secondo-parere/pubblico";
import { slugifyNome } from "@/domain/secondo-parere/slug";

/**
 * Gli specialisti della piattaforma di secondo parere (6/12/2026).
 * - Candidatura dal sito: utente con ruolo «physician» e profilo `pending`, invisibile finché l'amministrazione non
 *   ha controllato iscrizione all'Albo, assicurazione e contratto (`checks`).
 * - Profilo pubblico: solo `verified`, non in pausa per le richieste nuove. La foto la carica il medico (Simone).
 * - Versione dimostrativa: profili di esempio (`is_example`), sempre etichettati; mai mostrati fuori da DEMO_MODE.
 */
export type { PublicPhysician };

export interface PhysicianDetail extends PublicPhysician {
  userId: string;
  email: string;
  status: "pending" | "verified" | "suspended";
  registrationRef: string | null;
  vatNumber: string | null;
  insurance: string | null;
  phone: string | null;
  weeklyCapacity: number;
  checks: Partial<Record<CheckKey, string>>;
  /** 6/12/2026: le condizioni accettate online (versione e data); null finché non le accetta. */
  contract: { version: string; acceptedAt: string } | null;
  openCases: number;
  createdAt: string;
}

export type CheckKey = "albo" | "assicurazione" | "contratto";
export const CHECKS: readonly { key: CheckKey; label: string }[] = [
  { key: "albo", label: "Iscrizione verificata sull'Albo nazionale (FNOMCeO)" },
  { key: "assicurazione", label: "Assicurazione professionale controllata" },
  { key: "contratto", label: "Condizioni accettate online dallo specialista (si spunta da sola)" },
];

const iso = (v: unknown) => (v ? new Date(v as string).toISOString() : null);

function cvOf(v: unknown): PublicPhysician["cv"] {
  const o = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  const arr = (x: unknown) => (Array.isArray(x) ? x.map(String).filter(Boolean).slice(0, 8) : []);
  return { formazione: arr(o.formazione), esperienze: arr(o.esperienze), temi: arr(o.temi) };
}

export function displayName(title: string | null, fullName: string): string {
  return [title, fullName].filter(Boolean).join(" ");
}

function toPublic(r: Record<string, unknown>): PublicPhysician {
  const checks = (r.checks ?? {}) as Record<string, string>;
  const fee = onorarioValido(r.fee_cents as number | null);
  const title = (r.title as string | null) ?? null;
  const fullName = String(r.full_name);
  return {
    id: String(r.id),
    slug: String(r.slug ?? r.id),
    title,
    fullName,
    displayName: displayName(title, fullName),
    kind: (r.kind as "specialist" | "triage") ?? "specialist",
    specialty: String(r.specialty),
    specialtySlug: (r.specialty_slug as string | null) ?? null,
    city: (r.city as string | null) ?? null,
    workplace: (r.workplace as string | null) ?? null,
    years: r.years_experience == null ? null : Number(r.years_experience),
    bio: (r.bio as string | null) ?? null,
    cv: cvOf(r.cv),
    feeCents: fee,
    totalCents: totaleCents(fee),
    responseDays: Number(r.response_days ?? GIORNI_MAX),
    paused: Boolean(r.paused),
    hasPhoto: Boolean(r.has_photo),
    photoVersion: r.photo_updated_at ? String(new Date(r.photo_updated_at as string).getTime()) : null,
    isExample: Boolean(r.is_example),
    ordine: checks.albo && r.ordine ? String(r.ordine) : null,
    verifiedAt: iso(r.verified_at),
  };
}

const PUBLIC_COLS = "p.*, (p.photo IS NOT NULL) AS has_photo";

/** In DEMO_MODE mostra anche i profili di esempio; fuori dalla demo, mai. */
function exampleFilter(): string {
  return readFlags().demoMode ? "" : " AND p.is_example = false";
}

export const slugify = slugifyNome;

async function uniqueSlug(tx: Queryable, base: string, selfId?: string): Promise<string> {
  const root = slugify(base) || "medico";
  for (let i = 0; i < 50; i++) {
    const s = i === 0 ? root : `${root}-${i + 1}`;
    const r = await tx.query("SELECT id FROM physicians WHERE slug = $1", [s]);
    if (!r.rows[0] || String(r.rows[0].id) === selfId) return s;
  }
  return `${root}-${randomUUID().slice(0, 6)}`;
}

// ---------- Profili di esempio (solo DEMO_MODE) ----------

let examplesReady: Promise<void> | null = null;

/** Crea (una volta per processo) i profili di esempio. Idempotente anche fra processi: cerca per email. */
export function ensureExamplePhysicians(): Promise<void> {
  if (!readFlags().demoMode) return Promise.resolve();
  if (!examplesReady) examplesReady = withSystem(async (tx) => {
    for (const m of MEDICI_ESEMPIO) await upsertExample(tx, m);
  }).catch((e) => {
    examplesReady = null;
    throw e;
  });
  return examplesReady;
}

async function upsertExample(tx: Queryable, m: MedicoEsempio) {
  let u = await tx.query("SELECT id FROM users WHERE email = $1", [m.email]);
  if (!u.rows[0]) {
    const id = randomUUID();
    await tx.query("INSERT INTO users(id, email, display_name, is_demo, role) VALUES ($1, $2, $3, true, 'physician')", [id, m.email, `${displayName(m.title, m.fullName)} (profilo di esempio)`]);
    u = { rows: [{ id }], rowCount: 1 };
  }
  const userId = String(u.rows[0].id);
  const p = await tx.query("SELECT id, slug FROM physicians WHERE user_id = $1", [userId]);
  const fields = [m.fullName, m.specialty, m.kind, m.title, m.specialtySlug, m.city, m.workplace, m.years, m.bio, JSON.stringify(m.cv), m.feeCents || null, m.responseDays];
  if (p.rows[0]) {
    const slug = p.rows[0].slug ? String(p.rows[0].slug) : await uniqueSlug(tx, `${m.fullName} ${m.specialty}`, String(p.rows[0].id));
    await tx.query(
      `UPDATE physicians SET full_name = $2, specialty = $3, kind = $4, title = $5, specialty_slug = $6, city = $7, workplace = $8, years_experience = $9, bio = $10, cv = $11::jsonb,
       fee_cents = $12, response_days = $13, status = 'verified', verified_at = COALESCE(verified_at, now()), is_example = true, registration_ref = 'PROFILO DI ESEMPIO', slug = $14 WHERE id = $1`,
      [p.rows[0].id, ...fields, slug],
    );
  } else {
    const id = randomUUID();
    const slug = await uniqueSlug(tx, `${m.fullName} ${m.specialty}`);
    await tx.query(
      `INSERT INTO physicians(id, user_id, full_name, specialty, kind, title, specialty_slug, city, workplace, years_experience, bio, cv, fee_cents, response_days, status, verified_at, is_example, registration_ref, slug, weekly_capacity)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12::jsonb, $13, $14, 'verified', now(), true, 'PROFILO DI ESEMPIO', $15, 20)`,
      [id, userId, ...fields, slug],
    );
  }
}

// ---------- Pubblico ----------

export async function listPublicSpecialists(specialtySlug?: string | null): Promise<PublicPhysician[]> {
  await ensureExamplePhysicians();
  return withSystem(async (tx) => {
    const args: unknown[] = [];
    let where = `p.status = 'verified' AND p.kind = 'specialist'${exampleFilter()}`;
    if (specialtySlug) {
      args.push(specialtySlug);
      where += ` AND p.specialty_slug = $${args.length}`;
    }
    const r = await tx.query(`SELECT ${PUBLIC_COLS} FROM physicians p WHERE ${where} ORDER BY p.paused ASC, p.is_example ASC, p.verified_at ASC, p.full_name ASC`, args);
    return r.rows.map(toPublic);
  });
}

/** I medici che smistano i casi (Sara, Elena e Riccardo quando i loro profili sono completi e verificati). */
export async function listPublicTriage(): Promise<PublicPhysician[]> {
  await ensureExamplePhysicians();
  return withSystem(async (tx) => (await tx.query(`SELECT ${PUBLIC_COLS} FROM physicians p WHERE p.status = 'verified' AND p.kind = 'triage'${exampleFilter()} ORDER BY p.full_name`)).rows.map(toPublic));
}

export async function getPublicPhysician(slugOrId: string): Promise<PublicPhysician | null> {
  await ensureExamplePhysicians();
  return withSystem(async (tx) => {
    const r = await tx.query(`SELECT ${PUBLIC_COLS} FROM physicians p WHERE (p.slug = $1 OR p.id::text = $1) AND p.status = 'verified'${exampleFilter()}`, [slugOrId]);
    return r.rows[0] ? toPublic(r.rows[0]) : null;
  });
}

export async function getPhysicianPhoto(id: string): Promise<{ bytes: Uint8Array; mime: string } | null> {
  return withSystem(async (tx) => {
    const r = await tx.query(`SELECT photo, photo_mime FROM physicians p WHERE p.id = $1 AND p.status = 'verified' AND p.photo IS NOT NULL${exampleFilter()}`, [id]);
    if (!r.rows[0]) return null;
    return { bytes: new Uint8Array(r.rows[0].photo as Buffer), mime: String(r.rows[0].photo_mime) };
  });
}

// ---------- Candidatura ----------

export interface Candidatura {
  title: "Dott." | "Dott.ssa" | "Prof." | "Prof.ssa";
  fullName: string;
  email: string;
  phone: string;
  specialtySlug: string;
  ordine: string;
  city: string;
  workplace: string;
  years: number;
  vatNumber: string;
  insurance: string;
  bio: string;
  feeCents: number;
  responseDays: number;
}

export async function applyAsPhysician(c: Candidatura): Promise<{ ok: true; id: string } | { ok: false; error: "exists" | "invalid-specialty" }> {
  const sp = specialita(c.specialtySlug);
  if (!sp) return { ok: false, error: "invalid-specialty" };
  const email = c.email.trim().toLowerCase();
  return withSystem(async (tx) => {
    const u = await tx.query("SELECT id FROM users WHERE email = $1", [email]);
    if (u.rows[0]) return { ok: false as const, error: "exists" as const };
    const userId = randomUUID();
    await tx.query("INSERT INTO users(id, email, display_name, is_demo, role) VALUES ($1, $2, $3, false, 'physician')", [userId, email, displayName(c.title, c.fullName)]);
    const id = randomUUID();
    const slug = await uniqueSlug(tx, `${c.fullName} ${sp.nome}`);
    await tx.query(
      `INSERT INTO physicians(id, user_id, full_name, specialty, kind, title, specialty_slug, ordine, registration_ref, city, workplace, years_experience, vat_number, insurance, phone, bio, fee_cents, response_days, status, slug)
       VALUES ($1, $2, $3, $4, 'specialist', $5, $6, $7, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, 'pending', $17)`,
      [id, userId, c.fullName.trim(), sp.nome, c.title, sp.slug, c.ordine.trim(), c.city.trim(), c.workplace.trim(), c.years, c.vatNumber.trim(), c.insurance.trim(), c.phone.trim(), c.bio.trim(), onorarioValido(c.feeCents), Math.min(GIORNI_MAX, Math.max(1, c.responseDays)), slug],
    );
    await audit(tx, { userId, actor: "user", action: "physician-applied", target: id });
    return { ok: true as const, id };
  });
}

// ---------- Il medico sul proprio profilo ----------

export interface ProfiloModificabile {
  bio: string;
  workplace: string;
  city: string;
  years: number;
  cv: PublicPhysician["cv"];
  feeCents: number;
  responseDays: number;
  weeklyCapacity: number;
  paused: boolean;
}

export async function getOwnProfile(physicianId: string): Promise<PhysicianDetail | null> {
  return withSystem(async (tx) => {
    const r = await tx.query(
      `SELECT ${PUBLIC_COLS}, u.email, (SELECT count(*)::int FROM cases c WHERE c.physician_id = p.id AND c.status IN ('submitted','info-requested','accepted')) AS open_cases
       FROM physicians p JOIN users u ON u.id = p.user_id WHERE p.id = $1`,
      [physicianId],
    );
    return r.rows[0] ? toDetail(r.rows[0]) : null;
  });
}

export async function updateOwnProfile(userId: string, physicianId: string, p: ProfiloModificabile): Promise<PhysicianDetail | null> {
  await withSystem(async (tx) => {
    await tx.query(
      `UPDATE physicians SET bio = $2, workplace = $3, city = $4, years_experience = $5, cv = $6::jsonb, fee_cents = $7, response_days = $8, weekly_capacity = $9, paused = $10 WHERE id = $1`,
      [physicianId, p.bio.trim() || null, p.workplace.trim() || null, p.city.trim() || null, p.years, JSON.stringify(p.cv), onorarioValido(p.feeCents), Math.min(GIORNI_MAX, Math.max(1, p.responseDays)), p.weeklyCapacity, p.paused],
    );
    await audit(tx, { userId, actor: "physician", action: "physician-profile-updated", target: physicianId });
  });
  return getOwnProfile(physicianId);
}

const PHOTO_MAX = 1_500_000;

/** Riconosce JPEG, PNG e WEBP dai primi byte, non dal nome del file. */
export function photoMime(b: Uint8Array): "image/jpeg" | "image/png" | "image/webp" | null {
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b.length > 12 && String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP") return "image/webp";
  return null;
}

export async function setOwnPhoto(userId: string, physicianId: string, bytes: Uint8Array | null): Promise<{ ok: true } | { ok: false; error: "too-large" | "not-image" }> {
  if (bytes && bytes.length > PHOTO_MAX) return { ok: false, error: "too-large" };
  const mime = bytes ? photoMime(bytes) : null;
  if (bytes && !mime) return { ok: false, error: "not-image" };
  await withSystem(async (tx) => {
    await tx.query("UPDATE physicians SET photo = $2, photo_mime = $3, photo_updated_at = now() WHERE id = $1", [physicianId, bytes ? Buffer.from(bytes) : null, mime]);
    await audit(tx, { userId, actor: "physician", action: bytes ? "physician-photo-set" : "physician-photo-removed", target: physicianId });
  });
  return { ok: true };
}

// ---------- Amministrazione ----------

function toDetail(r: Record<string, unknown>): PhysicianDetail {
  return {
    ...toPublic(r),
    userId: String(r.user_id),
    email: String(r.email),
    status: r.status as PhysicianDetail["status"],
    registrationRef: (r.registration_ref as string | null) ?? null,
    vatNumber: (r.vat_number as string | null) ?? null,
    insurance: (r.insurance as string | null) ?? null,
    phone: (r.phone as string | null) ?? null,
    weeklyCapacity: Number(r.weekly_capacity ?? 5),
    checks: (r.checks ?? {}) as PhysicianDetail["checks"],
    contract: r.contract_version && r.contract_accepted_at ? { version: String(r.contract_version), acceptedAt: iso(r.contract_accepted_at)! } : null,
    openCases: Number(r.open_cases ?? 0),
    createdAt: iso(r.created_at)!,
    // L'amministrazione vede l'Ordine dichiarato anche prima della verifica.
    ordine: (r.ordine as string | null) ?? null,
  };
}

export async function adminListPhysicianDetails(adminId: string): Promise<PhysicianDetail[]> {
  await ensureExamplePhysicians();
  return withSystem(async (tx) => {
    await audit(tx, { userId: adminId, actor: "admin", action: "physicians-listed" });
    const r = await tx.query(
      `SELECT ${PUBLIC_COLS}, u.email, (SELECT count(*)::int FROM cases c WHERE (c.physician_id = p.id OR c.triage_physician_id = p.id) AND c.status IN ('triage','submitted','info-requested','accepted')) AS open_cases
       FROM physicians p JOIN users u ON u.id = p.user_id ORDER BY (p.status = 'pending') DESC, p.is_example ASC, p.created_at DESC`,
    );
    return r.rows.map(toDetail);
  });
}

export async function adminSetCheck(adminId: string, physicianId: string, key: CheckKey, done: boolean): Promise<boolean> {
  return withSystem(async (tx) => {
    const r = await tx.query(
      done ? "UPDATE physicians SET checks = checks || jsonb_build_object($2::text, now()::text) WHERE id = $1 RETURNING id" : "UPDATE physicians SET checks = checks - $2::text WHERE id = $1 RETURNING id",
      [physicianId, key],
    );
    if (!r.rows[0]) return false;
    await audit(tx, { userId: adminId, actor: "admin", action: `physician-check-${key}-${done ? "set" : "unset"}`, target: physicianId });
    return true;
  });
}

/** Un medico vero si verifica solo con le tre spunte; i profili di esempio non ne hanno bisogno. */
export async function adminVerify(adminId: string, physicianId: string): Promise<{ ok: true } | { ok: false; missing: CheckKey[] }> {
  return withSystem(async (tx) => {
    const r = await tx.query("SELECT checks, is_example FROM physicians WHERE id = $1", [physicianId]);
    if (!r.rows[0]) return { ok: false as const, missing: [] };
    const checks = (r.rows[0].checks ?? {}) as Record<string, string>;
    const missing = r.rows[0].is_example ? [] : CHECKS.map((c) => c.key).filter((k) => !checks[k]);
    if (missing.length) return { ok: false as const, missing };
    await tx.query("UPDATE physicians SET status = 'verified', verified_at = now(), verified_by = $2 WHERE id = $1", [physicianId, adminId]);
    await audit(tx, { userId: adminId, actor: "admin", action: "physician-verified", target: physicianId });
    return { ok: true as const };
  });
}

/**
 * 6/12/2026: lo specialista accetta online le condizioni (versione corrente). La verifica «contratto» si spunta da sola,
 * con la data dell'accettazione, e resta nel registro.
 */
export async function acceptContract(userId: string, physicianId: string, version: string): Promise<PhysicianDetail | null> {
  await withSystem(async (tx) => {
    await tx.query(
      "UPDATE physicians SET contract_version = $2, contract_accepted_at = now(), checks = checks || jsonb_build_object('contratto', now()::text) WHERE id = $1",
      [physicianId, version],
    );
    await audit(tx, { userId, actor: "physician", action: `physician-contract-accepted:${version}`, target: physicianId });
  });
  return getOwnProfile(physicianId);
}
