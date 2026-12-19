"use client";

/** Chiamate alle API dell'area personale: sempre JSON, mai cache, errori con messaggio leggibile. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

export async function api<T>(path: string, init?: { method?: string; body?: unknown }): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, {
      method: init?.method ?? "GET",
      headers: init?.body !== undefined ? { "Content-Type": "application/json" } : undefined,
      body: init?.body !== undefined ? JSON.stringify(init.body) : undefined,
      cache: "no-store",
      credentials: "same-origin",
    });
  } catch {
    // 19/12/2026: senza rete il messaggio lo dice, invece di un errore generico.
    throw new ApiError(0, "offline", "Sei senza rete. Quando torna la connessione, riprova.");
  }
  // 19/12/2026 (lo spazio personale come app): la risposta viene dalla copia sul telefono (public/sw.js).
  const copia = res.headers.get("x-cp-copia");
  if (copia && typeof window !== "undefined") window.dispatchEvent(new CustomEvent("cp-copia", { detail: copia }));
  const data = (await res.json().catch(() => ({}))) as { error?: string; message?: string } & T;
  if (!res.ok) {
    if (res.status === 401 && typeof window !== "undefined") {
      // Sessione scaduta: si torna alla pagina di accesso (navigazione completa, lo stato locale non è più valido).
      const target = `/accedi?next=${encodeURIComponent(window.location.pathname)}`;
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- navigazione completa voluta: la sessione non è più valida
      window.location.href = target;
    }
    throw new ApiError(res.status, data.error ?? "error", data.message ?? "Si è verificato un errore. Riprova.");
  }
  return data;
}

export const STATUS_LABEL: Record<string, { label: string; tone: "muted" | "teal" | "sage" | "warn" | "danger" }> = {
  queued: { label: "In coda", tone: "muted" },
  extracting: { label: "Lettura in corso", tone: "teal" },
  processing: { label: "In elaborazione", tone: "teal" },
  "needs-verification": { label: "Da verificare", tone: "warn" },
  verified: { label: "Verificato", tone: "teal" },
  ready: { label: "Pronto", tone: "sage" },
  error: { label: "Errore", tone: "danger" },
};

export const ORDER_STATUS_LABEL: Record<string, { label: string; tone: "muted" | "teal" | "sage" | "warn" | "danger" }> = {
  pending: { label: "In attesa di pagamento", tone: "warn" },
  paid: { label: "Pagato", tone: "sage" },
  failed: { label: "Non riuscito", tone: "danger" },
  cancelled: { label: "Annullato", tone: "muted" },
  refunded: { label: "Rimborsato", tone: "muted" },
};

export function formatEuro(cents: number) {
  return new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(cents / 100);
}

export function formatDateTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("it-IT", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-");
  return `${d}/${m}/${y}`;
}
