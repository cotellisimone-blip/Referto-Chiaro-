import { requireUser } from "@/lib/auth/guard";
import { listPublicSpecialists, listPublicTriage } from "@/domain/physicians/repository";
import { json } from "@/lib/api";
import { SPECIALITA } from "@/domain/secondo-parere/specialita";
import { isCapabilityEnabled } from "@/lib/feature-flags";

/** Specialisti verificati per la richiesta di secondo parere (in demo anche i profili di esempio, etichettati). */
export async function GET() {
  const g = await requireUser();
  if ("response" in g) return g.response;
  const physicians = await listPublicSpecialists();
  const triage = await listPublicTriage();
  return json({ specialties: SPECIALITA.map((s) => ({ slug: s.slug, nome: s.nome })), physicians, triageAvailable: triage.some((t) => !t.paused), simulated: !isCapabilityEnabled("medicalSecondOpinion") });
}
