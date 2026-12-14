import { z } from "zod";
import { isUuid, readJson, requireUser } from "@/lib/auth/guard";
import { createCase, listCases } from "@/domain/cases/repository";
import { isCapabilityEnabled } from "@/lib/feature-flags";
import { getDocument } from "@/domain/pipeline/repository";
import { json } from "@/lib/api";
import { RACCONTO_LIMITI, raccontoValido } from "@/domain/secondo-parere/parere";
import { SPECIALITA_SLUGS } from "@/domain/secondo-parere/specialita";
import { ALLEGATI_ESEMPIO } from "@/domain/secondo-parere/esempi";

const Body = z
  .object({
    specialtySlug: z.enum(SPECIALITA_SLUGS as [string, ...string[]]).nullable(),
    story: z
      .object({
        detto: z.string().max(RACCONTO_LIMITI.detto[1]),
        proposto: z.string().max(RACCONTO_LIMITI.proposto[1]),
        farmaci: z.string().max(RACCONTO_LIMITI.farmaci[1]),
        domande: z.array(z.string().max(RACCONTO_LIMITI.domanda[1])).max(RACCONTO_LIMITI.domandeMax),
      })
      .strict(),
    /** null = «Scegliete voi». */
    physicianId: z.string().nullable(),
    documentIds: z.array(z.string()).max(12),
    exampleKeys: z.array(z.string()).max(12),
    acknowledgeSimulation: z.boolean(),
    /** Consenso esplicito a condividere documenti e racconto con i medici del caso (art. 9). */
    consentToShare: z.literal(true),
  })
  .strict();

export async function GET() {
  const g = await requireUser();
  if ("response" in g) return g.response;
  return json({ cases: await listCases(g.user.id) });
}

/**
 * Nuova richiesta di secondo parere (6/12/2026). Non si paga qui: si paga solo dopo che lo specialista ha accettato.
 * Con il gate `medicalSecondOpinion` chiuso (sempre, in demo) il caso è una SIMULAZIONE: documenti solo inventati.
 */
export async function POST(req: Request) {
  const g = await requireUser();
  if ("response" in g) return g.response;
  const b = await readJson(req, 16_384);
  if ("response" in b) return b.response;
  const parsed = Body.safeParse(b.body);
  if (!parsed.success) return json({ error: "invalid-request", message: "Dati non validi." }, { status: 400 });
  const d = parsed.data;
  if (!raccontoValido(d.story)) return json({ error: "invalid-story", message: "Racconta che cosa ti hanno detto e scrivi almeno una domanda." }, { status: 400 });
  if (d.physicianId !== null && !isUuid(d.physicianId)) return json({ error: "invalid-request" }, { status: 400 });
  if (!d.documentIds.every(isUuid) || !d.exampleKeys.every((k) => ALLEGATI_ESEMPIO.some((e) => e.key === k))) return json({ error: "invalid-request" }, { status: 400 });
  const real = isCapabilityEnabled("medicalSecondOpinion");
  if (!real && !d.acknowledgeSimulation) return json({ error: "simulation-ack-required", message: "In questa versione il secondo parere è una simulazione: serve la conferma esplicita." }, { status: 400 });
  if (real && d.exampleKeys.length) return json({ error: "invalid-request", message: "I documenti di esempio esistono solo nella prova." }, { status: 400 });
  for (const id of d.documentIds) {
    const doc = await getDocument(g.user.id, id);
    if (!doc) return json({ error: "not-found", message: "Documento non trovato." }, { status: 404 });
    if (!real && doc.sourceKind !== "synthetic") return json({ error: "capability-disabled", message: "Il secondo parere su documenti reali non è attivo." }, { status: 403 });
  }
  const r = await createCase(g.user.id, { specialtySlug: d.specialtySlug, story: d.story, physicianId: d.physicianId, documentIds: [...new Set(d.documentIds)], exampleKeys: [...new Set(d.exampleKeys)], isSimulated: !real });
  if ("error" in r) {
    const msg = {
      "limit-reached": "Hai già 5 richieste aperte.",
      "physician-unavailable": "Lo specialista scelto non accetta richieste in questo momento: scegline un altro o lascia scegliere a noi.",
      "no-documents": "Aggiungi almeno un documento.",
      "document-not-found": "Documento non trovato.",
    }[r.error];
    return json({ error: r.error, message: msg }, { status: 409 });
  }
  return json({ id: r.id, status: r.status }, { status: 201 });
}
