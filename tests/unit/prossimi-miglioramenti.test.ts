import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { randomUUID } from "node:crypto";
import { createServer, type Server } from "node:net";
import { deflateSync } from "node:zlib";
import { resetDatabaseForTests, withSystem } from "@/db/client";
import { createCase, getCase, getPhysicianCase, listDocumentAccess, physicianAct } from "@/domain/cases/repository";
import { giorniLavorativiTra, payoutsCsv, processaScadenze, adminListPayouts, adminSegnaPagato } from "@/domain/cases/scadenze";
import { createServiceOrder, getOrderForRef, markOrderPaid } from "@/domain/orders/repository";
import { acceptContract, getOwnProfile } from "@/domain/physicians/repository";
import { LIMITI_DEFAULT, type Parere } from "@/domain/secondo-parere/parere";
import { CONDIZIONI_VERSIONE } from "@/content/condizioni-specialisti";
import { checkUpload, decodePdfNames } from "@/providers/upload/validate";
import { clamdScan, scanUpload } from "@/providers/upload/antivirus";
import { betaCodici, betaCookieFor, betaLibero, betaTester } from "@/lib/beta";

/** 6/12/2026, «prossimi miglioramenti»: scadenze, onorari, accessi, condizioni, file, antivirus, beta chiusa. */

const story = { detto: "Mi hanno detto che il nodulo va tolto subito.", proposto: "Intervento.", farmaci: "", domande: ["Ci sono alternative all'intervento?"] };
const parere: Parere = {
  domanda: "Chiede se ci sono alternative all'intervento.",
  documenti: "Ecografia e agoaspirato di esempio.",
  valutazione: "Sulla base dei documenti di esempio le strade discusse di solito sono più di una e conviene parlarne con calma.",
  perIlTuoMedico: "Chieda quali alternative sono state considerate.",
  limiti: LIMITI_DEFAULT,
};

describe("scadenze del secondo parere, onorari e accessi", () => {
  const anna = randomUUID();
  const specUser = randomUUID();
  const spec = randomUUID();
  const admin = randomUUID();

  beforeAll(async () => {
    await resetDatabaseForTests();
    await withSystem(async (tx) => {
      await tx.query("INSERT INTO users(id, email, role) VALUES ($1, 'anna-pm@test.invalid', 'patient'), ($2, 'spec-pm@test.invalid', 'physician'), ($3, 'admin-pm@test.invalid', 'admin')", [anna, specUser, admin]);
      await tx.query(
        `INSERT INTO physicians(id, user_id, full_name, title, specialty, kind, specialty_slug, fee_cents, response_days, status, verified_at, slug)
         VALUES ($1, $2, 'Endo Scadenze', 'Dott.ssa', 'Endocrinologia', 'specialist', 'endocrinologia', 12000, 2, 'verified', now(), 'endo-scadenze')`,
        [spec, specUser],
      );
    });
  });

  async function casoPagato(): Promise<string> {
    const c = await createCase(anna, { specialtySlug: "endocrinologia", story, physicianId: spec, documentIds: [], exampleKeys: ["eco-tiroide"], isSimulated: true });
    if ("error" in c) throw new Error(c.error);
    expect((await physicianAct(specUser, spec, c.id, { kind: "accept", responseDays: 2 })).ok).toBe(true);
    const o = await createServiceOrder(anna, { service: "secondo-parere", refId: c.id, documentIds: [], provider: "simulated" });
    await markOrderPaid(o.id);
    return c.id;
  }

  it("giorni lavorativi: da venerdì a lunedì ne passa uno", () => {
    expect(giorniLavorativiTra(new Date("2026-12-04T10:00:00Z"), new Date("2026-12-07T11:00:00Z"))).toBe(1);
    expect(giorniLavorativiTra(new Date("2026-12-04T10:00:00Z"), new Date("2026-12-04T20:00:00Z"))).toBe(0);
  });

  it("il medico apre i documenti: il paziente vede chi e quando (una riga all'ora)", async () => {
    const id = await casoPagato();
    await getPhysicianCase(specUser, spec, id);
    await getPhysicianCase(specUser, spec, id);
    const acc = await listDocumentAccess(anna, id);
    expect(acc).toHaveLength(1);
    expect(acc[0].accessorLabel).toBe("Dott.ssa Endo Scadenze");
    expect(acc[0].accessorRole).toBe("specialist");
    // Un altro utente non vede le righe di Anna (RLS).
    expect(await listDocumentAccess(specUser, id)).toHaveLength(0);
  });

  it("promemoria il giorno prima, poi tempo scaduto: caso chiuso, rimborso, nessun onorario", async () => {
    const id = await casoPagato();
    const due = new Date((await getCase(anna, id))!.case.dueAt!);
    const prima = await processaScadenze(new Date(due.getTime() - 3 * 3_600_000));
    expect(prima.promemoria).toBeGreaterThanOrEqual(1);
    expect((await processaScadenze(new Date(due.getTime() - 2 * 3_600_000))).promemoria).toBe(0); // una volta sola
    const dopo = await processaScadenze(new Date(due.getTime() + 60_000));
    expect(dopo.scaduti).toBeGreaterThanOrEqual(1);
    const c = (await getCase(anna, id))!;
    expect(c.case.status).toBe("declined");
    expect(c.case.expiredAt).toBeTruthy();
    expect(c.events.map((e) => e.kind)).toContain("expired");
    expect((await getOrderForRef(anna, id))?.status).toBe("refunded");
    // Lo specialista non può più firmare.
    expect((await physicianAct(specUser, spec, id, { kind: "answer", opinion: parere })).ok).toBe(false);
  });

  it("richiesta non letta per tre giorni lavorativi: chiusa senza addebito", async () => {
    const c = await createCase(anna, { specialtySlug: "endocrinologia", story, physicianId: spec, documentIds: [], exampleKeys: ["eco-tiroide"], isSimulated: true });
    if ("error" in c) throw new Error(c.error);
    const updated = new Date((await getCase(anna, c.id))!.case.updatedAt);
    expect((await processaScadenze(new Date(updated.getTime() + 2 * 86_400_000))).nonLetti).toBe(0);
    await processaScadenze(new Date(updated.getTime() + 6 * 86_400_000));
    expect((await getCase(anna, c.id))!.case.status).toBe("declined");
  });

  it("parere firmato: onorario e quota nel registro, pagabile dopo il chiarimento; CSV per il commercialista", async () => {
    const id = await casoPagato();
    expect((await physicianAct(specUser, spec, id, { kind: "answer", opinion: parere })).ok).toBe(true);
    const rows = (await adminListPayouts(admin)).filter((p) => p.caseId === id);
    expect(rows).toHaveLength(1);
    expect(rows[0].feeCents).toBe(12000);
    expect(rows[0].serviceFeeCents).toBe(2900);
    expect(rows[0].status).toBe("maturato");
    expect(new Date(rows[0].payableFrom).getTime()).toBeGreaterThan(Date.now() + 6 * 86_400_000);
    expect(await adminSegnaPagato(admin, rows[0].id, "bonifico 12/2026")).toBe(true);
    expect(await adminSegnaPagato(admin, rows[0].id, "doppio")).toBe(false);
    const csv = payoutsCsv(await adminListPayouts(admin));
    expect(csv).toContain("onorario specialista (€);quota servizio (€)");
    expect(csv).toContain("120,00;29,00;pagato");
  });

  it("condizioni accettate online: versione, data e verifica «contratto» spuntata da sola", async () => {
    const p = await acceptContract(specUser, spec, CONDIZIONI_VERSIONE);
    expect(p?.contract?.version).toBe(CONDIZIONI_VERSIONE);
    expect((await getOwnProfile(spec))?.checks.contratto).toBeTruthy();
  });
});

describe("controllo dei file caricati", () => {
  const pdf = (body: string) => new TextEncoder().encode(`%PDF-1.7\n${body}\n%%EOF`);
  it("un PDF pulito passa", () => {
    expect(checkUpload(pdf("1 0 obj << /Type /Catalog >> endobj")).ok).toBe(true);
  });
  it("JavaScript scritto con codici esadecimali viene trovato", () => {
    expect(decodePdfNames("/J#61vaScript")).toBe("/JavaScript");
    expect(checkUpload(pdf("1 0 obj << /S /J#61vaScript /JS (app.alert(1)) >> endobj"))).toMatchObject({ ok: false, code: "unsafe-pdf" });
  });
  it("JavaScript nascosto in un flusso compresso viene trovato", () => {
    const hidden = deflateSync(Buffer.from("<< /S /JavaScript /JS (x) >>"));
    const head = Buffer.from("%PDF-1.7\n5 0 obj << /Type /ObjStm /Filter /FlateDecode /Length " + hidden.length + " >>\nstream\n", "latin1");
    const tail = Buffer.from("\nendstream\nendobj\n%%EOF", "latin1");
    expect(checkUpload(new Uint8Array(Buffer.concat([head, hidden, tail])))).toMatchObject({ ok: false, code: "unsafe-pdf" });
  });
  it("un'immagine con una pagina web nascosta viene rifiutata", () => {
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new TextEncoder().encode("xx<script>alert(1)</script>"), 0xff, 0xd9]);
    expect(checkUpload(jpeg).ok).toBe(false);
  });
});

describe("antivirus (clamd)", () => {
  let server: Server;
  let port = 0;
  beforeAll(async () => {
    // Un finto clamd: risponde FOUND se nel file c'è la firma di prova EICAR, altrimenti OK.
    server = createServer((s) => {
      let buf = Buffer.alloc(0);
      s.on("data", (d) => {
        buf = Buffer.concat([buf, d]);
        if (buf.subarray(buf.length - 4).readUInt32BE(0) === 0 && buf.length > 14) {
          s.end(buf.includes(Buffer.from("EICAR")) ? "stream: Eicar-Test-Signature FOUND\0" : "stream: OK\0");
        }
      });
    });
    await new Promise<void>((r) => server.listen(0, "127.0.0.1", () => r()));
    port = (server.address() as { port: number }).port;
  });
  afterAll(() => server.close());

  it("file pulito e file infetto", async () => {
    expect((await clamdScan(new TextEncoder().encode("ciao"), "127.0.0.1", port)).clean).toBe(true);
    expect((await clamdScan(new TextEncoder().encode("xx EICAR xx"), "127.0.0.1", port)).clean).toBe(false);
    expect(await scanUpload(new TextEncoder().encode("xx EICAR xx"), { CLAMAV_HOST: "127.0.0.1", CLAMAV_PORT: String(port) })).toMatchObject({ ok: false, reason: "infected" });
  });
  it("fail-closed: servizio irraggiungibile o non configurato con i caricamenti veri", async () => {
    expect(await scanUpload(new Uint8Array([1]), { CLAMAV_HOST: "127.0.0.1", CLAMAV_PORT: "1" })).toMatchObject({ ok: false, reason: "unavailable" });
    expect(await scanUpload(new Uint8Array([1]), { ENABLE_REAL_UPLOADS: "true", DEMO_MODE: "false" })).toMatchObject({ ok: false, reason: "not-configured" });
    expect(await scanUpload(new Uint8Array([1]), { DEMO_MODE: "true" })).toEqual({ ok: true, scanned: false });
  });
});

describe("beta chiusa", () => {
  const env = { BETA_CHIUSA: "true", BETA_CODICI: "anna-7k2p:Anna, MARCO-11", BETA_SEGRETO: "un-segreto-lungo-abbastanza" };
  it("codici con nome, cookie firmato, codice tolto = fuori", async () => {
    expect([...betaCodici(env).entries()]).toEqual([["ANNA-7K2P", "Anna"], ["MARCO-11", "MARCO-11"]]);
    const c = await betaCookieFor("anna-7k2p", env);
    expect(c).toMatch(/^ANNA-7K2P\.[0-9a-f]{64}$/);
    expect(await betaTester(c, env)).toEqual({ code: "ANNA-7K2P", name: "Anna" });
    expect(await betaTester(c!.replace(/.$/, (x) => (x === "0" ? "1" : "0")), env)).toBeNull();
    expect(await betaTester(c, { ...env, BETA_CODICI: "MARCO-11" })).toBeNull();
    expect(await betaCookieFor("SCONOSCIUTO", env)).toBeNull();
    expect(await betaCookieFor("ANNA-7K2P", { ...env, BETA_SEGRETO: "corto" })).toBeNull();
  });
  it("restano aperti solo la porta, i file e il cron", () => {
    expect(betaLibero("/beta")).toBe(true);
    expect(betaLibero("/_next/static/x.js")).toBe(true);
    expect(betaLibero("/api/cron/jobs")).toBe(true);
    expect(betaLibero("/")).toBe(false);
    expect(betaLibero("/area-personale")).toBe(false);
    expect(betaLibero("/api/v1/area/casi")).toBe(false);
  });
});
