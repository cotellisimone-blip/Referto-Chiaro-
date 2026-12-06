import { beforeAll, describe, expect, it } from "vitest";
import { randomUUID } from "node:crypto";
import { resetDatabaseForTests, withSystem, withUser } from "@/db/client";
import { createCase, getCase, getPhysicianCase, listCases, listPhysicianCases, patientAct, physicianAct } from "@/domain/cases/repository";
import { createServiceOrder, getOrderForRef, markOrderPaid } from "@/domain/orders/repository";
import { adminSetCheck, adminVerify, applyAsPhysician, getPublicPhysician, listPublicSpecialists, photoMime } from "@/domain/physicians/repository";
import { adminCreateQaDraft, adminSetQaStatus, getPublishedQa, physicianApproveQa } from "@/domain/qa/repository";
import { LIMITI_DEFAULT, partiDaSistemare, raccontoValido, type Parere } from "@/domain/secondo-parere/parere";
import { daLabel, forchettaLabel, onorarioValido, quotaCents, scadenzaLavorativa, totaleCents, totaleMaxCents, totaleMinCents, vociLabel } from "@/domain/secondo-parere/prezzi";
import { SPECIALITA, SPECIALITA_SLUGS } from "@/domain/secondo-parere/specialita";
import { PARERE_ESEMPIO, QA_ESEMPIO, MEDICI_ESEMPIO } from "@/domain/secondo-parere/esempi";
import { priceCents, priceLabel } from "@/domain/offerta";

/** 6/12/2026: la piattaforma del secondo parere (Simone: «la sezione più straordinaria»). */

describe("prezzo in due voci", () => {
  it("onorario dentro la forchetta più quota di servizio: da 99 a 249 €", () => {
    expect(quotaCents({})).toBe(2900);
    expect(totaleMinCents({})).toBe(9900);
    expect(totaleMaxCents({})).toBe(24900);
    expect(daLabel({}).replace(/\s/g, " ")).toBe("da 99 €");
    expect(forchettaLabel({}).replace(/\s/g, " ")).toBe("da 99 a 249 €");
    expect(onorarioValido(5000, {})).toBe(7000);
    expect(onorarioValido(90000, {})).toBe(22000);
    expect(totaleCents(12000, {})).toBe(14900);
    expect(vociLabel(12000, {}).replace(/\s/g, " ")).toBe("120 € di onorario dello specialista + 29 € di servizio");
  });
  it("l'offerta legge il prezzo dalla stessa fonte: «da 99 €»", () => {
    expect(priceCents("secondo-parere", {})).toBe(9900);
    expect(priceLabel("secondo-parere", {}).replace(/\s/g, " ")).toBe("da 99 €");
  });
  it("le variabili d'ambiente cambiano quota e forchetta", () => {
    const env = { PRICE_QUOTA_PARERE_CENTS: "3900", PARERE_ONORARIO_MIN_CENTS: "8000", PARERE_ONORARIO_MAX_CENTS: "30000" };
    expect(totaleMinCents(env)).toBe(11900);
    expect(totaleMaxCents(env)).toBe(33900);
  });
  it("la data promessa salta sabato e domenica", () => {
    // Venerdì 4 dicembre 2026 + 2 giorni lavorativi = martedì 8.
    const d = scadenzaLavorativa(new Date("2026-12-04T10:00:00Z"), 2);
    expect(d.getUTCDay()).toBe(2);
    expect(d.getUTCDate()).toBe(8);
  });
});

describe("parere e racconto", () => {
  it("il parere di esempio ha tutte e cinque le parti", () => {
    expect(partiDaSistemare(PARERE_ESEMPIO.parere)).toEqual([]);
    expect(partiDaSistemare({ domanda: "", documenti: "x", valutazione: "", perIlTuoMedico: "", limiti: LIMITI_DEFAULT })).toContain("valutazione");
  });
  it("il racconto chiede che cosa ti hanno detto e almeno una domanda, al massimo tre", () => {
    expect(raccontoValido({ detto: "Mi hanno detto che il nodulo va tolto.", proposto: "", farmaci: "", domande: ["È davvero necessario operarsi?"] })).toBe(true);
    expect(raccontoValido({ detto: "Corto", domande: ["È davvero necessario operarsi?"] })).toBe(false);
    expect(raccontoValido({ detto: "Mi hanno detto che il nodulo va tolto.", domande: [] })).toBe(false);
    expect(raccontoValido({ detto: "Mi hanno detto che il nodulo va tolto.", domande: ["Domanda uno?", "Domanda due?", "Domanda tre?", "Domanda quattro?"] })).toBe(false);
  });
  it("cinque specialità, con esempi e documenti; gli esempi dichiarano di essere esempi", () => {
    expect(SPECIALITA_SLUGS).toEqual(["cardiologia", "endocrinologia", "oncologia", "ortopedia", "gastroenterologia"]);
    for (const s of SPECIALITA) expect(s.esempi.length && s.documenti.length).toBeTruthy();
    for (const m of MEDICI_ESEMPIO) expect(m.email).toMatch(/\.invalid$/);
    expect(QA_ESEMPIO.length).toBeGreaterThan(0);
  });
  it("le foto si riconoscono dai byte, non dal nome del file", () => {
    expect(photoMime(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))).toBe("image/jpeg");
    expect(photoMime(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]))).toBe("image/png");
    expect(photoMime(new TextEncoder().encode("<svg onload=alert(1)>"))).toBeNull();
  });
});

describe("percorso completo, con smistamento e controlli di accesso", () => {
  const anna = randomUUID();
  const bruno = randomUUID();
  const specUser = randomUUID();
  const spec = randomUUID();
  const otherUser = randomUUID();
  const other = randomUUID();
  const triUser = randomUUID();
  const tri = randomUUID();
  const story = { detto: "Mi hanno trovato un nodulo alla tiroide di 2 cm.", proposto: "Togliere metà tiroide.", farmaci: "Nessuno", domande: ["Ci sono alternative all'intervento?", "Serve ripetere l'agoaspirato?"] };
  const parere: Parere = {
    domanda: "Mi chiede se ci sono alternative all'intervento per un nodulo TIR 3.",
    documenti: "Ecografia della tiroide e referto dell'agoaspirato.",
    valutazione: "La classe TIR 3 indica un risultato incerto. Le strade di solito discusse sono ripetere l'agoaspirato, un esame molecolare o l'intervento, e conta l'aspetto all'ecografia.",
    perIlTuoMedico: "Chieda perché è stata preferita una strada rispetto alle altre e se si può ripetere l'esame.",
    limiti: LIMITI_DEFAULT,
  };

  beforeAll(async () => {
    await resetDatabaseForTests();
    await withSystem(async (tx) => {
      await tx.query("INSERT INTO users(id, email, role) VALUES ($1, 'anna@test.invalid', 'patient'), ($2, 'bruno@test.invalid', 'patient'), ($3, 'spec@test.invalid', 'physician'), ($4, 'altro@test.invalid', 'physician'), ($5, 'tri@test.invalid', 'physician')", [anna, bruno, specUser, otherUser, triUser]);
      await tx.query(
        `INSERT INTO physicians(id, user_id, full_name, specialty, kind, specialty_slug, fee_cents, response_days, status, verified_at, slug) VALUES
         ($1, $2, 'Endo Prova', 'Endocrinologia', 'specialist', 'endocrinologia', 11000, 3, 'verified', now(), 'endo-prova'),
         ($3, $4, 'Altro Prova', 'Cardiologia', 'specialist', 'cardiologia', 9000, 2, 'verified', now(), 'altro-prova'),
         ($5, $6, 'Smista Prova', 'Medicina generale', 'triage', NULL, NULL, 5, 'verified', now(), 'smista-prova')`,
        [spec, specUser, other, otherUser, tri, triUser],
      );
    });
  });

  it("«Scegliete voi»: va a chi smista, che la affida allo specialista; il paziente paga solo dopo il sì", async () => {
    const c = await createCase(anna, { specialtySlug: null, story, physicianId: null, documentIds: [], exampleKeys: ["eco-tiroide", "agoaspirato"], isSimulated: true });
    if ("error" in c) throw new Error(c.error);
    expect(c.status).toBe("triage");
    // Chi smista lo vede, gli altri specialisti no.
    expect((await listPhysicianCases(triUser, tri)).map((x) => x.id)).toContain(c.id);
    expect(await listPhysicianCases(specUser, spec)).toHaveLength(0);
    expect(await getPhysicianCase(otherUser, other, c.id)).toBeNull();
    // Un altro paziente non lo vede.
    expect(await getCase(bruno, c.id)).toBeNull();
    expect(await listCases(bruno)).toHaveLength(0);

    expect((await physicianAct(triUser, tri, c.id, { kind: "assign", specialistId: spec, note: "Nodulo tiroideo: endocrinologia." })).ok).toBe(true);
    // Affidato: chi smista non lo vede più, lo specialista sì, con i documenti di esempio.
    expect(await getPhysicianCase(triUser, tri, c.id)).toBeNull();
    const seen = await getPhysicianCase(specUser, spec, c.id);
    expect(seen?.attachments.map((a) => a.title)).toHaveLength(2);
    expect(seen?.case.feeCents).toBe(11000);

    // Chiede un documento, il paziente risponde, poi accetta.
    expect((await physicianAct(specUser, spec, c.id, { kind: "request-info", request: "Mi serve l'ecografia completa con le immagini." })).ok).toBe(true);
    expect((await patientAct(anna, c.id, { kind: "reply-info", reply: "Ecco l'ecografia completa.", exampleKeys: [], documentIds: [] })).ok).toBe(true);
    expect((await physicianAct(specUser, spec, c.id, { kind: "accept", responseDays: 2 })).ok).toBe(true);
    const accepted = (await getCase(anna, c.id))!.case;
    expect(accepted.status).toBe("accepted");
    expect(accepted.awaitingPayment).toBe(true);
    expect(accepted.totalCents).toBe(13900);

    // Non pagato: la firma è rifiutata.
    expect(await physicianAct(specUser, spec, c.id, { kind: "answer", opinion: parere })).toEqual({ ok: false, error: "not-paid" });
    const o = await createServiceOrder(anna, { service: "secondo-parere", refId: c.id, documentIds: [], provider: "simulated" });
    expect(o.amountCents).toBe(13900);
    expect(await markOrderPaid(o.id)).toBe(true);
    const paid = (await getCase(anna, c.id))!.case;
    expect(paid.dueAt).toBeTruthy();
    expect(paid.awaitingPayment).toBe(false);

    const signed = await physicianAct(specUser, spec, c.id, { kind: "answer", opinion: parere });
    expect(signed.ok).toBe(true);
    const done = (await getCase(anna, c.id))!.case;
    expect(done.status).toBe("answered");
    expect(done.opinion?.valutazione).toContain("TIR 3");
    expect(done.answerHash).toMatch(/^[0-9a-f]{64}$/);
    expect(done.followupOpen).toBe(true);

    // Un chiarimento, compreso.
    expect((await patientAct(anna, c.id, { kind: "followup", question: "Quanto tempo posso aspettare prima di decidere?" })).ok).toBe(true);
    expect((await patientAct(anna, c.id, { kind: "followup", question: "E una seconda domanda di chiarimento?" })).ok).toBe(false);
    expect((await physicianAct(specUser, spec, c.id, { kind: "followup-answer", answer: "Non c'è fretta: ne parli con il suo endocrinologo nelle prossime settimane." })).ok).toBe(true);

    // Permesso di pubblicare → bozza anonima → approvazione dello specialista → pubblicazione.
    expect((await patientAct(anna, c.id, { kind: "publish-consent", value: true })).ok).toBe(true);
    expect((await patientAct(anna, c.id, { kind: "rate", rating: 5 })).ok).toBe(true);
    const admin = randomUUID();
    await withSystem((tx) => tx.query("INSERT INTO users(id, email, role) VALUES ($1, 'admin-sp@test.invalid', 'admin')", [admin]));
    const d = await adminCreateQaDraft(admin, { caseId: c.id, title: "Nodulo TIR 3: ci sono alternative all'intervento?", question: "Una persona con un nodulo tiroideo TIR 3 chiede se ci sono alternative all'intervento.", answer: parere.valutazione });
    if (!d.ok) throw new Error(d.error);
    expect(await adminSetQaStatus(admin, d.id, "published")).toBe(false); // prima l'approvazione dello specialista
    expect(await physicianApproveQa(otherUser, other, d.id)).toBe(false); // non è suo
    expect(await physicianApproveQa(specUser, spec, d.id)).toBe(true);
    expect(await adminSetQaStatus(admin, d.id, "published")).toBe(true);
    const slug = await withSystem(async (tx) => String((await tx.query("SELECT slug FROM qa_entries WHERE id = $1", [d.id])).rows[0].slug));
    expect((await getPublishedQa(slug))?.physician?.displayName).toContain("Endo Prova");
  });

  it("senza permesso di pubblicare non si crea nessuna voce", async () => {
    const c = await createCase(bruno, { specialtySlug: "cardiologia", story: { ...story, domande: ["Il farmaco per la pressione serve davvero?"] }, physicianId: other, documentIds: [], exampleKeys: ["holter"], isSimulated: true });
    if ("error" in c) throw new Error(c.error);
    const admin = randomUUID();
    await withSystem((tx) => tx.query("INSERT INTO users(id, email, role) VALUES ($1, 'admin-sp2@test.invalid', 'admin')", [admin]));
    expect(await adminCreateQaDraft(admin, { caseId: c.id, title: "Titolo abbastanza lungo", question: "Una domanda abbastanza lunga per passare.", answer: "Una risposta abbastanza lunga per passare il controllo della lunghezza." })).toEqual({ ok: false, error: "no-consent" });
  });

  it("lo specialista scelto deve essere della specialità chiesta e non in pausa; il ritiro prima di pagare non costa nulla", async () => {
    expect(await createCase(bruno, { specialtySlug: "endocrinologia", story, physicianId: other, documentIds: [], exampleKeys: ["eco"], isSimulated: true })).toEqual({ error: "physician-unavailable" });
    expect(await createCase(bruno, { specialtySlug: "cardiologia", story, physicianId: other, documentIds: [], exampleKeys: [], isSimulated: true })).toEqual({ error: "no-documents" });
    const c = await createCase(bruno, { specialtySlug: "cardiologia", story, physicianId: other, documentIds: [], exampleKeys: ["eco"], isSimulated: true });
    if ("error" in c) throw new Error(c.error);
    expect((await physicianAct(otherUser, other, c.id, { kind: "accept" })).ok).toBe(true);
    expect((await patientAct(bruno, c.id, { kind: "withdraw" })).ok).toBe(true);
    expect((await getCase(bruno, c.id))!.case.status).toBe("closed");
    expect(await getOrderForRef(bruno, c.id)).toBeNull();
  });

  it("un medico vero compare sul sito solo dopo le tre verifiche", async () => {
    const r = await applyAsPhysician({ title: "Dott.ssa", fullName: "Nuova Candidata", email: "nuova@test.invalid", phone: "3330000000", specialtySlug: "ortopedia", ordine: "Ordine di Brescia n. 1", city: "Brescia", workplace: "", years: 12, vatNumber: "12345678901", insurance: "Polizza 1", bio: "", feeCents: 13000, responseDays: 3 });
    if (!r.ok) throw new Error(r.error);
    expect(await getPublicPhysician(r.id)).toBeNull();
    const admin = randomUUID();
    await withSystem((tx) => tx.query("INSERT INTO users(id, email, role) VALUES ($1, 'admin-sp3@test.invalid', 'admin')", [admin]));
    expect(await adminVerify(admin, r.id)).toEqual({ ok: false, missing: ["albo", "assicurazione", "contratto"] });
    for (const k of ["albo", "assicurazione", "contratto"] as const) expect(await adminSetCheck(admin, r.id, k, true)).toBe(true);
    expect(await adminVerify(admin, r.id)).toEqual({ ok: true });
    const pub = await getPublicPhysician(r.id);
    expect(pub?.displayName).toBe("Dott.ssa Nuova Candidata");
    expect(pub?.totalCents).toBe(15900);
    expect(JSON.stringify(pub)).not.toContain("12345678901");
    expect((await listPublicSpecialists("ortopedia")).map((p) => p.id)).toContain(r.id);
    expect(await applyAsPhysician({ title: "Dott.", fullName: "Doppione", email: "nuova@test.invalid", phone: "3330000000", specialtySlug: "ortopedia", ordine: "x", city: "x", workplace: "", years: 1, vatNumber: "12345678901", insurance: "x", bio: "", feeCents: 9000, responseDays: 2 })).toEqual({ ok: false, error: "exists" });
  });

  it("i dati del caso restano del paziente anche a livello di database (RLS)", async () => {
    const rows = await withUser(bruno, async (tx) => (await tx.query("SELECT id FROM case_attachments")).rows);
    const all = await withSystem(async (tx) => (await tx.query("SELECT id FROM case_attachments")).rows);
    expect(rows.length).toBeLessThan(all.length);
  });
});
