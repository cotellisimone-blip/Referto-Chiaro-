import { z } from "zod";
import { readJson, requireUser } from "@/lib/auth/guard";
import { json } from "@/lib/api";
import { haReport, miaRecensione, salvaRecensione } from "@/domain/recensioni/repository";

/** 5/12/2026 (punto 16): la recensione di chi ha ricevuto almeno un report. */
const Body = z
  .object({
    stelle: z.number().int().min(1).max(5),
    testo: z.string().trim().min(10).max(600),
    nome: z.string().trim().max(40).nullable(),
    pubblicabile: z.boolean(),
  })
  .strict();

export async function GET() {
  const g = await requireUser();
  if ("response" in g) return g.response;
  const [puo, mia] = await Promise.all([haReport(g.user.id), miaRecensione(g.user.id)]);
  return json({ puoScrivere: puo, mia: g.user.isDemo ? null : mia, demo: g.user.isDemo });
}

export async function POST(req: Request) {
  const g = await requireUser();
  if ("response" in g) return g.response;
  const r = await readJson(req, 4_096);
  if ("response" in r) return r.response;
  const p = Body.safeParse(r.body);
  if (!p.success) return json({ error: "invalid-request", message: "Scrivi almeno dieci caratteri e scegli un voto." }, { status: 400 });
  // L'account dimostrativo è condiviso: la prova non salva nulla (e una recensione demo non sarebbe comunque pubblicata).
  if (g.user.isDemo) return json({ ok: true, demo: true }, { status: 201 });
  if (!(await haReport(g.user.id))) return json({ error: "no-report", message: "Puoi scrivere dopo aver ricevuto il tuo primo report." }, { status: 409 });
  const nome = p.data.nome ? p.data.nome.split(/\s+/)[0]!.slice(0, 40) : null;
  const esito = await salvaRecensione(g.user.id, { ...p.data, nome });
  if (esito === "gia-scritta") return json({ error: "already", message: "Ci hai già scritto: grazie." }, { status: 409 });
  return json({ ok: true }, { status: 201 });
}
