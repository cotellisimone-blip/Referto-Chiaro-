import "server-only";
import { GIORNI_MAX, scadenzaLavorativa } from "@/domain/secondo-parere/prezzi";
import { SERVICES } from "@/domain/catalog";
import { capisciPriceCents, firstPromoEnabled, orderAmountCents, serviceForOrder, upgradeEnabled } from "@/domain/offerta";
import { FIRST_REFERTO, claimFirstReferto, isFirstRefertoEligible } from "./promo";
import { ANNO_PERSONA_GIORNI, ANNO_PERSONA_REFERTI, PACCHETTO_REFERTI, annoPersonaCents, annoPersonaEnabled, findPartnerCode, pacchettoCents, pacchettoEnabled, partnerPromo, regaloCents, regaloEnabled, rimborsoAncoraPossibile, rimborsoEnabled } from "@/domain/convenienza";
import { AMICO_PROMO_PREFIX, createGiftIn, findInviterIn, isInviteCode, rewardInviterIn } from "./regali";
import { FAMIGLIA_SCONTO_VISITA_CENTS, PIANO_FAMIGLIA_STATO, famigliaOffer, type FamigliaDurata } from "@/domain/famiglia/piano";
import { mediciEnabled } from "@/lib/medici";
import { orderPaidEmail, publicUrl, sendEmail } from "@/lib/email";
import { randomUUID } from "node:crypto";
import { audit, withSystem, withUser, type Queryable } from "@/db/client";
import { createReportIn } from "@/domain/pipeline/repository";
import type { ProviderKind } from "@/lib/payments/types";

export type OrderStatus = "pending" | "paid" | "failed" | "cancelled" | "refunded";
export type OrderService = "essenziale" | "completo" | "secondo-parere" | "videoconsulto" | ProductService;
/** 2/12/2026: prodotti senza documento (pacchetto da 3 referti, piano Famiglia per un anno o un mese). */
/** 3/12/2026: anche il regalo (tre referti da regalare) e «Il tuo anno» per una persona. */
export type ProductService = "pacchetto3" | "famiglia-anno" | "famiglia-mese" | "regalo3" | "anno-persona";
export const PRODUCT_SERVICES: readonly ProductService[] = ["pacchetto3", "famiglia-anno", "famiglia-mese", "regalo3", "anno-persona"];

export const PRODUCT_NAMES: Record<ProductService, string> = {
  pacchetto3: "Pacchetto da 3 referti",
  "famiglia-anno": "Piano Famiglia, un anno",
  "famiglia-mese": "Piano Famiglia, un mese",
  regalo3: "Regalo: tre referti spiegati",
  "anno-persona": "Il tuo anno",
};

/** Promozioni interne registrate su orders.promo (oltre a «primo-referto» e «partner:CODICE»). */
export const PROMO_PACCHETTO = "pacchetto";
export const PROMO_FAMIGLIA = "famiglia";
export const PROMO_ANNO = "anno-persona";

export interface OrderRow {
  id: string;
  service: OrderService;
  documentId: string | null;
  /** Caso di secondo parere o appuntamento a cui l'ordine si riferisce. */
  refId: string | null;
  amountCents: number;
  currency: string;
  status: OrderStatus;
  provider: ProviderKind;
  createdAt: string;
  paidAt: string | null;
  /** Promozione applicata (es. «primo-referto»), se c'è. */
  promo: string | null;
  /** Rimborso del primo referto chiesto dalla persona (garanzia di 14 giorni). */
  refundRequestedAt: string | null;
  /** Il rimborso del primo referto si può ancora chiedere adesso. */
  refundable: boolean;
}

/** Prezzi in centesimi: unica fonte src/domain/offerta.ts (configurabile da variabili d'ambiente). */
export const PRICE_CENTS: Record<"essenziale" | "completo", number> = { essenziale: orderAmountCents("essenziale"), completo: orderAmountCents("completo") };

const iso = (v: unknown) => (v ? new Date(v as string).toISOString() : null);

function toOrder(r: Record<string, unknown>): OrderRow {
  return {
    id: String(r.id),
    service: r.service as OrderService,
    documentId: (r.document_id as string | null) ?? null,
    refId: (r.ref_id as string | null) ?? null,
    amountCents: Number(r.amount_cents),
    currency: String(r.currency),
    status: r.status as OrderStatus,
    provider: r.provider as ProviderKind,
    createdAt: iso(r.created_at)!,
    paidAt: iso(r.paid_at),
    promo: (r.promo as string | null) ?? null,
    refundRequestedAt: iso(r.refund_requested_at),
    refundable:
      rimborsoEnabled() && r.status === "paid" && r.service === "essenziale" && r.promo === FIRST_REFERTO && Number(r.amount_cents) > 0 && !r.refund_requested_at && rimborsoAncoraPossibile(iso(r.paid_at)),
  };
}

/**
 * Come paga questo cliente «Capisci il tuo referto» adesso. In ordine (2/12/2026, «Battere i concorrenti»):
 *  1. piano Famiglia attivo con referti ancora inclusi → 0 €;
 *  2. un referto del pacchetto da 3 ancora da usare → 0 €;
 *  1b. (3/12/2026) «Il tuo anno» attivo con referti ancora inclusi → 0 €;
 *  3. codice partner, o codice «Invita un amico», valido sul primo referto → 0 € (vale come primo referto: una volta per persona);
 *  4. primo referto in promozione → 2,90 €;
 *  5. prezzo standard → 7,90 €.
 */
export type CapisciVia = "famiglia" | "anno" | "pacchetto" | "partner" | "amico" | "primo" | "standard";
export interface CapisciQuote {
  amountCents: number;
  first: boolean;
  via: CapisciVia;
  promo: string | null;
  credits: number;
  famiglia: { activeUntil: string; rimasti: number } | null;
  partnerLabel: string | null;
  /** Il codice partner scritto non è valido o non vale più (solo se ne è stato scritto uno). */
  partnerError: "non-valido" | "gia-usato" | null;
}

export interface Entitlements {
  credits: number;
  famiglia: { activeUntil: string; rimasti: number; limit: number; used: number } | null;
  /** 3/12/2026: «Il tuo anno». */
  anno: { activeUntil: string; rimasti: number; limit: number; used: number } | null;
}

export async function entitlementsIn(tx: Queryable, userId: string): Promise<Entitlements> {
  const c = await tx.query<{ credits: number }>("SELECT credits FROM referto_credits WHERE user_id = $1", [userId]);
  const f = await tx.query<{ active_until: string; referti_used: number; referti_limit: number }>("SELECT active_until, referti_used, referti_limit FROM family_plans WHERE user_id = $1 AND active_until > now()", [userId]);
  const fam = f.rows[0];
  const a = await tx.query<{ active_until: string; referti_used: number; referti_limit: number }>("SELECT active_until, referti_used, referti_limit FROM personal_plans WHERE user_id = $1 AND active_until > now()", [userId]);
  const an = a.rows[0];
  return {
    anno: an ? { activeUntil: iso(an.active_until)!, used: Number(an.referti_used), limit: Number(an.referti_limit), rimasti: Math.max(0, Number(an.referti_limit) - Number(an.referti_used)) } : null,
    credits: Number(c.rows[0]?.credits ?? 0),
    famiglia: fam ? { activeUntil: iso(fam.active_until)!, used: Number(fam.referti_used), limit: Number(fam.referti_limit), rimasti: Math.max(0, Number(fam.referti_limit) - Number(fam.referti_used)) } : null,
  };
}

export async function getEntitlements(userId: string): Promise<Entitlements> {
  return withSystem((tx) => entitlementsIn(tx, userId));
}

export async function quoteCapisci(userId: string, opts: { partnerCode?: string | null } = {}): Promise<CapisciQuote> {
  return withSystem(async (tx) => {
    const ent = await entitlementsIn(tx, userId);
    const base = { credits: ent.credits, famiglia: ent.famiglia ? { activeUntil: ent.famiglia.activeUntil, rimasti: ent.famiglia.rimasti } : null, partnerLabel: null, partnerError: null } as const;
    if (PIANO_FAMIGLIA_STATO === "attivo" && ent.famiglia && ent.famiglia.rimasti > 0) return { ...base, amountCents: 0, first: false, via: "famiglia", promo: PROMO_FAMIGLIA };
    if (ent.anno && ent.anno.rimasti > 0) return { ...base, amountCents: 0, first: false, via: "anno", promo: PROMO_ANNO };
    if (ent.credits > 0) return { ...base, amountCents: 0, first: false, via: "pacchetto", promo: PROMO_PACCHETTO };
    const eligible = await isFirstRefertoEligible(tx, userId);
    // 3/12/2026 («Invita un amico»): il codice di un altro cliente vale come primo referto gratis.
    if (opts.partnerCode?.trim() && isInviteCode(opts.partnerCode)) {
      const inviter = await findInviterIn(tx, opts.partnerCode);
      const ok = inviter && inviter !== userId;
      if (ok && eligible) return { ...base, amountCents: 0, first: true, via: "amico", promo: `${AMICO_PROMO_PREFIX}${opts.partnerCode.trim().toUpperCase()}`, partnerLabel: "Invito di un amico" };
      const first = firstPromoEnabled() && eligible;
      return { ...base, partnerError: !ok ? "non-valido" : "gia-usato", amountCents: capisciPriceCents(first), first, via: first ? "primo" : "standard", promo: first ? FIRST_REFERTO : null };
    }
    const code = opts.partnerCode?.trim() ? findPartnerCode(opts.partnerCode) : null;
    const partnerError = opts.partnerCode?.trim() ? (!code ? "non-valido" : !eligible ? "gia-usato" : null) : null;
    if (code && eligible) return { ...base, amountCents: 0, first: true, via: "partner", promo: partnerPromo(code), partnerLabel: code.label };
    const first = firstPromoEnabled() && eligible;
    return { ...base, partnerError, amountCents: capisciPriceCents(first), first, via: first ? "primo" : "standard", promo: first ? FIRST_REFERTO : null };
  });
}

export async function createOrder(
  userId: string,
  input: { service: "essenziale" | "completo"; documentId: string; provider: ProviderKind; partnerCode?: string | null },
): Promise<OrderRow> {
  // Il prezzo lo decide sempre il server: il client non può chiedere la promozione.
  const quote = input.service === "essenziale" ? await quoteCapisci(userId, { partnerCode: input.partnerCode }) : { amountCents: PRICE_CENTS[input.service], promo: null };
  return withUser(userId, async (tx) => {
    const id = randomUUID();
    const r = await tx.query(
      "INSERT INTO orders(id, user_id, service, document_id, amount_cents, currency, status, provider, promo) VALUES ($1, $2, $3, $4, $5, 'eur', 'pending', $6, $7) RETURNING *",
      [id, userId, input.service, input.documentId, quote.amountCents, input.provider, quote.promo],
    );
    await audit(tx, { userId, actor: "user", action: "order-created", target: id });
    return toOrder(r.rows[0]);
  });
}

/** Prezzo di un prodotto senza documento (pacchetto, piano Famiglia). */
export function productCents(product: ProductService): number {
  if (product === "pacchetto3") return pacchettoCents();
  if (product === "regalo3") return regaloCents();
  if (product === "anno-persona") return annoPersonaCents();
  return famigliaOffer(product === "famiglia-anno" ? "anno" : "mese").cents;
}

export function productAvailable(product: ProductService): boolean {
  if (product === "regalo3") return regaloEnabled();
  if (product === "anno-persona") return annoPersonaEnabled();
  return product === "pacchetto3" ? pacchettoEnabled() : PIANO_FAMIGLIA_STATO === "attivo";
}

/** Ordine per il pacchetto da 3 referti o per il piano Famiglia: nessun documento, si paga e si usa quando si vuole. */
export async function createProductOrder(userId: string, input: { product: ProductService; provider: ProviderKind }): Promise<OrderRow> {
  return withUser(userId, async (tx) => {
    const id = randomUUID();
    const r = await tx.query(
      "INSERT INTO orders(id, user_id, service, document_id, amount_cents, currency, status, provider) VALUES ($1, $2, $3, NULL, $4, 'eur', 'pending', $5) RETURNING *",
      [id, userId, input.product, productCents(input.product), input.provider],
    );
    await audit(tx, { userId, actor: "user", action: "order-created", target: id });
    return toOrder(r.rows[0]);
  });
}

/** Al pagamento di un prodotto: referti del pacchetto aggiunti, oppure piano Famiglia attivato o allungato. */
async function applyProductIn(tx: Queryable, userId: string, service: OrderService, orderId: string): Promise<void> {
  if (service === "regalo3") {
    await createGiftIn(tx, userId, orderId, PACCHETTO_REFERTI);
    return;
  }
  if (service === "anno-persona") {
    // Come il piano Famiglia: scaduto si riparte da oggi; attivo si allunga e si sommano i referti.
    await tx.query(
      `INSERT INTO personal_plans(user_id, started_at, active_until, referti_used, referti_limit) VALUES ($1, now(), now() + make_interval(days => $2), 0, $3)
       ON CONFLICT (user_id) DO UPDATE SET
         started_at = CASE WHEN personal_plans.active_until > now() THEN personal_plans.started_at ELSE now() END,
         referti_used = CASE WHEN personal_plans.active_until > now() THEN personal_plans.referti_used ELSE 0 END,
         referti_limit = CASE WHEN personal_plans.active_until > now() THEN personal_plans.referti_limit + $3 ELSE $3 END,
         active_until = GREATEST(personal_plans.active_until, now()) + make_interval(days => $2),
         updated_at = now()`,
      [userId, ANNO_PERSONA_GIORNI, ANNO_PERSONA_REFERTI],
    );
    return;
  }
  if (service === "pacchetto3") {
    await tx.query(
      "INSERT INTO referto_credits(user_id, credits) VALUES ($1, $2) ON CONFLICT (user_id) DO UPDATE SET credits = referto_credits.credits + $2, updated_at = now()",
      [userId, PACCHETTO_REFERTI],
    );
    return;
  }
  if (service !== "famiglia-anno" && service !== "famiglia-mese") return;
  const o = famigliaOffer((service === "famiglia-anno" ? "anno" : "mese") as FamigliaDurata);
  // Piano scaduto (o mai attivo): si riparte da oggi con i referti del nuovo periodo. Piano attivo: si allunga e si sommano.
  await tx.query(
    `INSERT INTO family_plans(user_id, started_at, active_until, referti_used, referti_limit) VALUES ($1, now(), now() + make_interval(days => $2), 0, $3)
     ON CONFLICT (user_id) DO UPDATE SET
       started_at = CASE WHEN family_plans.active_until > now() THEN family_plans.started_at ELSE now() END,
       referti_used = CASE WHEN family_plans.active_until > now() THEN family_plans.referti_used ELSE 0 END,
       referti_limit = CASE WHEN family_plans.active_until > now() THEN family_plans.referti_limit + $3 ELSE $3 END,
       active_until = GREATEST(family_plans.active_until, now()) + make_interval(days => $2),
       updated_at = now()`,
    [userId, o.giorni, o.referti],
  );
}

/**
 * Garanzia P5: la persona chiede il rimborso del primo referto entro 14 giorni, senza domande. Con il pagamento
 * simulato l'ordine diventa subito «rimborsato»; con un pagamento reale si registra la richiesta e l'amministrazione
 * esegue il rimborso dal fornitore (come per i casi non accettati dal medico). Il report resta alla persona.
 */
export async function requestFirstRefund(userId: string, orderId: string): Promise<{ ok: true; order: OrderRow } | { ok: false; error: "not-found" | "not-refundable" }> {
  const row = await withUser(userId, async (tx) => {
    const r = await tx.query("SELECT * FROM orders WHERE id = $1", [orderId]);
    return r.rows[0] ? toOrder(r.rows[0]) : null;
  });
  if (!row) return { ok: false, error: "not-found" };
  if (!row.refundable) return { ok: false, error: "not-refundable" };
  const updated = await withSystem(async (tx) => {
    const simulated = row.provider === "simulated";
    const r = await tx.query(
      `UPDATE orders SET refund_requested_at = now(), status = CASE WHEN $3 THEN 'refunded' ELSE status END, updated_at = now() WHERE id = $1 AND user_id = $2 AND refund_requested_at IS NULL RETURNING *`,
      [orderId, userId, simulated],
    );
    if (!r.rows[0]) return null;
    await audit(tx, { userId, actor: "user", action: simulated ? "order-refunded" : "order-refund-required", target: orderId });
    return toOrder(r.rows[0]);
  });
  return updated ? { ok: true, order: updated } : { ok: false, error: "not-refundable" };
}

/**
 * Ordine per un caso di secondo parere o un videoconsulto. L'importo viene dall'offerta (src/domain/offerta.ts).
 * Upgrade: se il gate commerciale è acceso e l'utente ha già pagato «Capisci» per uno dei documenti condivisi,
 * paga solo la differenza. Nessun dato già fornito viene richiesto di nuovo.
 */
export async function createServiceOrder(
  userId: string,
  input: { service: "secondo-parere" | "videoconsulto"; refId: string; documentIds: string[]; provider: ProviderKind },
): Promise<OrderRow> {
  return withUser(userId, async (tx) => {
    let amount = orderAmountCents(input.service);
    // 6/12/2026: il secondo parere costa l'onorario dello specialista scelto + la quota di servizio, fissati sul caso.
    if (input.service === "secondo-parere") {
      const c = await tx.query("SELECT fee_cents, service_fee_cents FROM cases WHERE id = $1", [input.refId]);
      if (c.rows[0]?.fee_cents != null) amount = Number(c.rows[0].fee_cents) + Number(c.rows[0].service_fee_cents ?? 0);
    }
    // Piano Famiglia attivo (P2): 10 € in meno su ogni videoconsulto.
    if (input.service === "videoconsulto" && mediciEnabled() && PIANO_FAMIGLIA_STATO === "attivo") {
      const f = await tx.query("SELECT 1 FROM family_plans WHERE user_id = $1 AND active_until > now()", [userId]);
      if (f.rows.length) amount = Math.max(0, amount - FAMIGLIA_SCONTO_VISITA_CENTS);
    }
    if (upgradeEnabled() && input.service === "videoconsulto" && input.documentIds.length) {
      const paid = await tx.query("SELECT amount_cents FROM orders WHERE status = 'paid' AND service = 'essenziale' AND document_id = ANY($1::uuid[]) ORDER BY paid_at DESC LIMIT 1", [input.documentIds]);
      if (paid.rows[0]) amount = Math.max(0, amount - Number(paid.rows[0].amount_cents));
    }
    const id = randomUUID();
    const r = await tx.query(
      "INSERT INTO orders(id, user_id, service, document_id, ref_id, amount_cents, currency, status, provider) VALUES ($1, $2, $3, NULL, $4, $5, 'eur', 'pending', $6) RETURNING *",
      [id, userId, input.service, input.refId, amount, input.provider],
    );
    await audit(tx, { userId, actor: "user", action: "order-created", target: id });
    return toOrder(r.rows[0]);
  });
}

/** Ultimo ordine collegato a un caso o appuntamento (per mostrare stato e «riprova»). */
export async function getOrderForRef(userId: string, refId: string): Promise<OrderRow | null> {
  return withUser(userId, async (tx) => {
    const r = await tx.query("SELECT * FROM orders WHERE ref_id = $1 ORDER BY created_at DESC LIMIT 1", [refId]);
    return r.rows[0] ? toOrder(r.rows[0]) : null;
  });
}

/**
 * Il medico non accetta un caso già pagato: un pagamento simulato diventa «rimborsato»; per un pagamento
 * reale si registra la necessità di rimborso, che l'amministrazione esegue dal fornitore.
 */
export async function refundForRef(refId: string, actorUserId: string): Promise<void> {
  await withSystem(async (tx) => {
    const r = await tx.query<{ id: string; provider: string }>("SELECT id, provider FROM orders WHERE ref_id = $1 AND status = 'paid'", [refId]);
    for (const o of r.rows) {
      if (o.provider === "simulated") await tx.query("UPDATE orders SET status = 'refunded', updated_at = now() WHERE id = $1", [o.id]);
      await audit(tx, { userId: actorUserId, actor: "system", action: o.provider === "simulated" ? "order-refunded" : "order-refund-required", target: o.id });
    }
  });
}

export async function setProviderRef(userId: string, orderId: string, providerRef: string): Promise<void> {
  await withUser(userId, (tx) => tx.query("UPDATE orders SET provider_ref = $1, updated_at = now() WHERE id = $2", [providerRef, orderId]));
}

export async function getOrder(userId: string, id: string): Promise<OrderRow | null> {
  return withUser(userId, async (tx) => {
    const r = await tx.query("SELECT * FROM orders WHERE id = $1", [id]);
    return r.rows[0] ? toOrder(r.rows[0]) : null;
  });
}

export async function listOrders(userId: string): Promise<OrderRow[]> {
  return withUser(userId, async (tx) => (await tx.query("SELECT * FROM orders ORDER BY created_at DESC")).rows.map(toOrder));
}

/**
 * Pending → paid, una sola volta (idempotente). Senza contesto utente (webhook): withSystem.
 * Dopo il pagamento mette in coda la generazione del report, se l'ordine ha un documento.
 * Ritorna true solo se questa chiamata ha cambiato lo stato.
 */
export async function markOrderPaid(orderId: string, providerRef?: string): Promise<boolean> {
  const row = await withSystem(async (tx) => {
    const r = await tx.query<{ user_id: string; service: OrderService; document_id: string | null; ref_id: string | null; amount_cents: number; promo: string | null; email?: string }>(
      "UPDATE orders SET status = 'paid', paid_at = now(), updated_at = now(), provider_ref = COALESCE($2, provider_ref) WHERE id = $1 AND status = 'pending' RETURNING user_id, service, document_id, ref_id, amount_cents, promo, (SELECT email FROM users WHERE users.id = orders.user_id) AS email",
      [orderId, providerRef ?? null],
    );
    if (!r.rows[0]) return null;
    await audit(tx, { userId: r.rows[0].user_id, actor: "system", action: "order-paid", target: orderId });
    const promo = r.rows[0].promo;
    // Il codice partner vale come primo referto: si registra la stessa impronta, così non si riottiene.
    if (promo === FIRST_REFERTO || promo?.startsWith("partner:")) await claimFirstReferto(tx, r.rows[0].user_id, orderId);
    if (promo === PROMO_PACCHETTO) await tx.query("UPDATE referto_credits SET credits = credits - 1, updated_at = now() WHERE user_id = $1 AND credits > 0", [r.rows[0].user_id]);
    if (promo === PROMO_FAMIGLIA) await tx.query("UPDATE family_plans SET referti_used = referti_used + 1, updated_at = now() WHERE user_id = $1", [r.rows[0].user_id]);
    if (promo === PROMO_ANNO) await tx.query("UPDATE personal_plans SET referti_used = referti_used + 1, updated_at = now() WHERE user_id = $1", [r.rows[0].user_id]);
    // «Invita un amico»: vale come primo referto, e chi ha invitato riceve un referto (fino a 5 l'anno).
    if (promo?.startsWith(AMICO_PROMO_PREFIX)) {
      await claimFirstReferto(tx, r.rows[0].user_id, orderId);
      await rewardInviterIn(tx, promo.slice(AMICO_PROMO_PREFIX.length), r.rows[0].user_id, orderId);
    }
    await applyProductIn(tx, r.rows[0].user_id, r.rows[0].service, orderId);
    // Stessa transazione: se la richiesta del report fallisce, l'ordine non resta «pagato» senza report.
    if (r.rows[0].document_id && (r.rows[0].service === "essenziale" || r.rows[0].service === "completo")) {
      await createReportIn(tx, r.rows[0].user_id, r.rows[0].document_id, r.rows[0].service);
    }
    // Pagato: il caso o l'appuntamento diventa visibile al medico assegnato.
    if (r.rows[0].ref_id && r.rows[0].service === "secondo-parere") {
      // 6/12/2026: si paga dopo che lo specialista ha accettato; da qui parte il tempo per la risposta (giorni lavorativi).
      const c = await tx.query("SELECT response_days FROM cases WHERE id = $1", [r.rows[0].ref_id]);
      const due = scadenzaLavorativa(new Date(), Number(c.rows[0]?.response_days ?? GIORNI_MAX)).toISOString();
      await tx.query("UPDATE cases SET awaiting_payment = false, due_at = $3, updated_at = now() WHERE id = $1 AND user_id = $2", [r.rows[0].ref_id, r.rows[0].user_id, due]);
      await tx.query("INSERT INTO case_events(id, case_id, actor_user_id, kind, detail) VALUES ($1, $2, NULL, 'paid', 'Pagamento registrato: lo specialista ha iniziato a scrivere il parere.')", [randomUUID(), r.rows[0].ref_id]);
    }
    if (r.rows[0].ref_id && r.rows[0].service === "videoconsulto") {
      await tx.query("UPDATE appointments SET awaiting_payment = false, updated_at = now() WHERE id = $1 AND user_id = $2", [r.rows[0].ref_id, r.rows[0].user_id]);
    }
    return r.rows[0];
  });
  if (row?.email && !String(row.email).endsWith(".invalid")) {
    const name = PRODUCT_NAMES[row.service as ProductService] ?? serviceForOrder(row.service)?.name ?? SERVICES.find((x) => x.id === row.service)?.name ?? row.service;
    const amount = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(Number(row.amount_cents) / 100);
    await sendEmail(orderPaidEmail(String(row.email), publicUrl(`/area-personale/ordini/${orderId}`), name, amount));
  }
  return Boolean(row);
}

async function transitionPending(orderId: string, to: "failed" | "cancelled", action: string): Promise<boolean> {
  return withSystem(async (tx: Queryable) => {
    const r = await tx.query<{ user_id: string }>("UPDATE orders SET status = $2, updated_at = now() WHERE id = $1 AND status = 'pending' RETURNING user_id", [orderId, to]);
    if (!r.rows[0]) return false;
    await audit(tx, { userId: r.rows[0].user_id, actor: "system", action, target: orderId });
    return true;
  });
}

export const markOrderFailed = (orderId: string) => transitionPending(orderId, "failed", "order-failed");
export const markOrderCancelled = (orderId: string) => transitionPending(orderId, "cancelled", "order-cancelled");

/** Registra un evento del fornitore. Ritorna false se già visto (idempotenza per id evento). */
export async function recordPaymentEvent(e: { provider: string; eventId: string; kind: string; orderId: string | null; payload: unknown }): Promise<boolean> {
  return withSystem(async (tx) => {
    const orderId = e.orderId && (await tx.query("SELECT 1 FROM orders WHERE id = $1", [e.orderId])).rows.length ? e.orderId : null;
    const r = await tx.query(
      "INSERT INTO payment_events(id, provider, provider_event_id, kind, order_id, payload) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (provider_event_id) DO NOTHING",
      [randomUUID(), e.provider, e.eventId, e.kind, orderId, JSON.stringify(e.payload ?? null)],
    );
    return r.rowCount > 0;
  });
}

/** Toglie un evento registrato quando la sua elaborazione è fallita, così il nuovo invio del fornitore viene rielaborato. */
export async function forgetPaymentEvent(eventId: string): Promise<void> {
  await withSystem((tx) => tx.query("DELETE FROM payment_events WHERE provider_event_id = $1", [eventId]));
}
