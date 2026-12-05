"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { Bookmark, BookmarkCheck, Search, SlidersHorizontal, X } from "lucide-react";

/**
 * Strumenti del Market (5/12/2026, «60 miglioramenti», sezione 2, punti 5, 9 e 14).
 *
 * - «Salva nella mia lista»: resta solo su questo telefono (localStorage), non arriva a noi né alla farmacia.
 * - Filtri (forma, senza glutine, senza lattosio, vegano): nascondono le schede dei prodotti che non vanno bene, senza
 *   ricaricare la pagina. Le diciture vengono dalle etichette lette il 5/12/2026 (src/content/market-dati.ts).
 * - «Hai già un prodotto? Cercalo»: cerca per nome, marca o sostanza tra i prodotti e le categorie del Market.
 */

const CHIAVE = "cp-market-lista";
type Voce = { id: string; nome: string };

function leggi(): Voce[] {
  try {
    const v = JSON.parse(localStorage.getItem(CHIAVE) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => x && typeof x.id === "string" && typeof x.nome === "string").slice(0, 60) : [];
  } catch {
    return [];
  }
}

const listeners = new Set<() => void>();
let cache: Voce[] | null = null;
function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === CHIAVE) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}
function snapshot(): Voce[] {
  if (cache === null) cache = leggi();
  return cache;
}
const VUOTA: Voce[] = [];
function scrivi(v: Voce[]) {
  cache = v;
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(v));
  } catch {
    /* spazio pieno o modalità privata: la lista resta solo per questa visita */
  }
  listeners.forEach((l) => l());
}

export function useLista(): Voce[] {
  return useSyncExternalStore(subscribe, snapshot, () => VUOTA);
}

export function SalvaProdotto({ id, nome }: { id: string; nome: string }) {
  const lista = useLista();
  const salvato = lista.some((x) => x.id === id);
  return (
    <button
      type="button"
      className={`mk-salva${salvato ? " is-on" : ""}`}
      aria-pressed={salvato}
      data-testid="market-salva"
      onClick={() => scrivi(salvato ? lista.filter((x) => x.id !== id) : [...lista, { id, nome }])}
    >
      {salvato ? <BookmarkCheck aria-hidden /> : <Bookmark aria-hidden />}
      {salvato ? "Nella tua lista" : "Salva nella mia lista"}
    </button>
  );
}

export function MiaLista() {
  const lista = useLista();
  if (!lista.length) return null;
  return (
    <div className="mk-lista" data-testid="market-lista">
      <p className="mk-lista-h">
        <BookmarkCheck aria-hidden /> La tua lista <small>(resta solo su questo telefono)</small>
      </p>
      <ul>
        {lista.map((x) => (
          <li key={x.id}>
            <a href={`#p-${x.id}`} onClick={() => document.querySelector(`[data-prodotto="${x.id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" })}>
              {x.nome}
            </a>
            <a href={`/area-personale/promemoria?riordino=${x.id}`} rel="nofollow" className="mk-lista-r">
              Promemoria
            </a>
            <button type="button" aria-label={`Togli ${x.nome} dalla lista`} onClick={() => scrivi(lista.filter((y) => y.id !== x.id))}>
              <X aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export interface VoceCerca {
  id: string;
  categoria: string;
  nomeCategoria: string;
  testo: string;
  titolo: string;
}

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]+/g, " ");
}

export type Filtri = { forma: string; glutine: boolean; lattosio: boolean; vegano: boolean };

export function MarketStrumenti({ voci, categorie, forme }: { voci: VoceCerca[]; categorie: { id: string; nome: string; parole: string }[]; forme: { id: string; label: string }[] }) {
  const [q, setQ] = useState("");
  const [f, setF] = useState<Filtri>({ forma: "", glutine: false, lattosio: false, vegano: false });
  const attivi = f.forma !== "" || f.glutine || f.lattosio || f.vegano;
  const [visibili, setVisibili] = useState<number | null>(null);

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".mk [data-prodotto][data-forma]"));
    let n = 0;
    for (const c of cards) {
      const ok =
        (!f.forma || c.dataset.forma === f.forma) && (!f.glutine || c.dataset.glutine === "1") && (!f.lattosio || c.dataset.lattosio === "1") && (!f.vegano || c.dataset.vegano === "1");
      c.toggleAttribute("data-filtrato", !ok);
      if (ok) n++;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- conta le schede filtrate nel DOM
    setVisibili(attivi ? n : null);
  }, [f, attivi]);

  const risultati = useMemo(() => {
    const t = norm(q).trim();
    if (t.length < 2) return null;
    const parole = t.split(/\s+/).filter(Boolean);
    const prodotti = voci.filter((v) => parole.every((p) => norm(v.testo).includes(p))).slice(0, 6);
    const cats = categorie.filter((c) => parole.some((p) => norm(c.parole).includes(p))).slice(0, 4);
    return { prodotti, cats };
  }, [q, voci, categorie]);

  return (
    <div className="mk-tools" data-testid="market-strumenti">
      <div className="mk-cerca">
        <label htmlFor="mk-q" className="mk-tools-h">
          <Search aria-hidden /> Hai già un prodotto in casa? Cercalo
        </label>
        <input
          id="mk-q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Nome, marca o sostanza: per esempio «magnesio» o «Supradyn»"
          autoComplete="off"
          data-testid="market-cerca"
        />
        {risultati ? (
          <div className="mk-cerca-out" role="status" aria-live="polite" data-testid="market-cerca-risultati">
            {risultati.prodotti.length === 0 && risultati.cats.length === 0 ? (
              <p>
                Non è tra i nostri 63 prodotti. Guarda la sostanza principale sull&apos;etichetta e cercala qui: trovi la categoria e con che cosa confrontarlo.
              </p>
            ) : null}
            {risultati.cats.length ? (
              <p className="mk-cerca-cats">
                Categoria:{" "}
                {risultati.cats.map((c, i) => (
                  <span key={c.id}>
                    {i ? " · " : ""}
                    <a href={`#${c.id}`}>{c.nome}</a>
                  </span>
                ))}
              </p>
            ) : null}
            {risultati.prodotti.length ? (
              <ul>
                {risultati.prodotti.map((v) => (
                  <li key={v.id}>
                    <a
                      href={`#${v.categoria}`}
                      onClick={(e) => {
                        const el = document.querySelector(`[data-prodotto="${v.id}"]`);
                        if (el) {
                          e.preventDefault();
                          el.scrollIntoView({ behavior: "smooth", block: "center" });
                        }
                      }}
                    >
                      <b>{v.titolo}</b> <small>{v.nomeCategoria}: confrontalo con gli altri due</small>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>
      <fieldset className="mk-filtri" data-testid="market-filtri">
        <legend className="mk-tools-h">
          <SlidersHorizontal aria-hidden /> Mostra solo
        </legend>
        <label className="mk-sel">
          <span className="sr-only">Forma</span>
          <select value={f.forma} onChange={(e) => setF({ ...f, forma: e.target.value })} data-testid="market-forma">
            <option value="">Tutte le forme</option>
            {forme.map((x) => (
              <option key={x.id} value={x.id}>
                {x.label}
              </option>
            ))}
          </select>
        </label>
        {(
          [
            ["glutine", "Senza glutine"],
            ["lattosio", "Senza lattosio"],
            ["vegano", "Vegano"],
          ] as const
        ).map(([k, l]) => (
          <label key={k} className={`mk-chk${f[k] ? " is-on" : ""}`}>
            <input type="checkbox" checked={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.checked })} data-testid={`market-filtro-${k}`} />
            {l}
          </label>
        ))}
        {attivi ? (
          <button type="button" className="mk-filtri-x" onClick={() => setF({ forma: "", glutine: false, lattosio: false, vegano: false })}>
            <X aria-hidden /> Togli i filtri
          </button>
        ) : null}
        <p className="mk-filtri-n" role="status" aria-live="polite">
          {visibili !== null ? `${visibili} prodotti con queste diciture in etichetta. Se una dicitura non c'è, non vuol dire che il prodotto la contenga: chiedi al farmacista.` : ""}
        </p>
      </fieldset>
      <MiaLista />
    </div>
  );
}
