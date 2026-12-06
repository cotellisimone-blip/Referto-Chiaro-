import { MEDICI_ESEMPIO, QA_ESEMPIO, type MedicoEsempio } from "./esempi";
import { onorarioValido, totaleCents } from "./prezzi";
import { slugifyNome } from "./slug";

/**
 * Lo specialista come lo vede il pubblico (6/12/2026). Tipo condiviso fra server (src/domain/physicians/repository.ts),
 * pagine e anteprima. Mai dati privati: niente email, partita IVA, telefono, assicurazione.
 */
export interface PublicPhysician {
  id: string;
  slug: string;
  title: string | null;
  fullName: string;
  displayName: string;
  kind: "specialist" | "triage";
  specialty: string;
  specialtySlug: string | null;
  city: string | null;
  workplace: string | null;
  years: number | null;
  bio: string | null;
  cv: { formazione: string[]; esperienze: string[]; temi: string[] };
  feeCents: number;
  totalCents: number;
  responseDays: number;
  paused: boolean;
  hasPhoto: boolean;
  photoVersion: string | null;
  isExample: boolean;
  /** «Ordine dei Medici di Brescia n. 1234»: compare solo dopo la verifica sull'Albo. */
  ordine: string | null;
  verifiedAt: string | null;
}

export interface PublicQa {
  slug: string;
  specialtySlug: string;
  title: string;
  question: string;
  answer: string;
  physician: { slug: string | null; displayName: string; specialty: string; isExample: boolean } | null;
  isExample: boolean;
  publishedAt: string | null;
}

export function photoUrl(p: Pick<PublicPhysician, "id" | "hasPhoto" | "photoVersion">): string | null {
  return p.hasPhoto ? `/api/v1/public/medici/${p.id}/foto?v=${p.photoVersion ?? "1"}` : null;
}

export function iniziali(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/** Un profilo di esempio come lo mostrerebbe il server (per l'anteprima e per le prove). */
export function esempioPubblico(m: MedicoEsempio, i = 0): PublicPhysician {
  const fee = onorarioValido(m.feeCents || null);
  return {
    id: `00000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`,
    slug: slugifyNome(`${m.fullName} ${m.specialty}`),
    title: m.title,
    fullName: m.fullName,
    displayName: `${m.title} ${m.fullName}`,
    kind: m.kind,
    specialty: m.specialty,
    specialtySlug: m.specialtySlug,
    city: m.city,
    workplace: m.workplace,
    years: m.years,
    bio: m.bio,
    cv: m.cv,
    feeCents: fee,
    totalCents: totaleCents(fee),
    responseDays: m.responseDays,
    paused: false,
    hasPhoto: false,
    photoVersion: null,
    isExample: true,
    ordine: null,
    verifiedAt: null,
  };
}

export const SPECIALISTI_ESEMPIO: PublicPhysician[] = MEDICI_ESEMPIO.map(esempioPubblico).filter((p) => p.kind === "specialist");
export const SMISTAMENTO_ESEMPIO: PublicPhysician[] = MEDICI_ESEMPIO.map(esempioPubblico).filter((p) => p.kind === "triage");

export const QA_PUBBLICHE_ESEMPIO: PublicQa[] = QA_ESEMPIO.map((q) => {
  const i = MEDICI_ESEMPIO.findIndex((m) => m.key === q.medicoKey);
  const p = esempioPubblico(MEDICI_ESEMPIO[i], i);
  return { slug: q.slug, specialtySlug: q.specialtySlug, title: q.title, question: q.question, answer: q.answer, physician: { slug: p.slug, displayName: p.displayName, specialty: p.specialty, isExample: true }, isExample: true, publishedAt: null };
});
