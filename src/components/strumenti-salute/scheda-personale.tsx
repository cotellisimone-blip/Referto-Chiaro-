"use client";

import { useState } from "react";
import { Check, Copy, Plus, X } from "lucide-react";
import { useLocale } from "./memoria";

/**
 * «La mia scheda» (5/12/2026, «60 miglioramenti» 3.15 e 3.16): la salute in una pagina, da mostrare al pronto
 * soccorso, alla guardia medica o in vacanza. Farmaci e integratori come li scrive la persona (nome e quando), allergie,
 * contatti. Resta SOLO su questo telefono: niente account, niente invio. Non la leggiamo e non la valutiamo.
 */
type Riga = { nome: string; quando: string };
interface Scheda {
  nome: string;
  nascita: string;
  gruppo: string;
  allergie: string;
  malattie: string;
  farmaci: Riga[];
  integratori: Riga[];
  medico: string;
  emergenza: string;
  note: string;
}
const VUOTA: Scheda = { nome: "", nascita: "", gruppo: "", allergie: "", malattie: "", farmaci: [{ nome: "", quando: "" }], integratori: [{ nome: "", quando: "" }], medico: "", emergenza: "", note: "" };

function testo(s: Scheda): string {
  const r = (xs: Riga[]) => xs.filter((x) => x.nome.trim()).map((x) => `- ${x.nome.trim()}${x.quando.trim() ? `: ${x.quando.trim()}` : ""}`);
  return [
    `LA MIA SCHEDA${s.nome ? ` · ${s.nome}` : ""}`,
    s.nascita && `Nato/a il: ${s.nascita}`,
    s.gruppo && `Gruppo sanguigno: ${s.gruppo}`,
    `Allergie: ${s.allergie || "nessuna nota"}`,
    s.malattie && `Malattie e interventi: ${s.malattie}`,
    "Farmaci:",
    ...(r(s.farmaci).length ? r(s.farmaci) : ["- nessuno scritto"]),
    "Integratori:",
    ...(r(s.integratori).length ? r(s.integratori) : ["- nessuno scritto"]),
    s.medico && `Medico di famiglia: ${s.medico}`,
    s.emergenza && `In caso di emergenza avvisare: ${s.emergenza}`,
    s.note && `Note: ${s.note}`,
  ]
    .filter(Boolean)
    .join("\n");
}

function Righe({ etichetta, righe, onChange, ph }: { etichetta: string; righe: Riga[]; onChange: (r: Riga[]) => void; ph: string }) {
  return (
    <fieldset className="ss-fs">
      <legend className="ss-k">{etichetta}</legend>
      <ul className="ss-righe">
        {righe.map((r, i) => (
          <li key={i}>
            <input aria-label={`${etichetta}: nome`} value={r.nome} placeholder={ph} onChange={(e) => onChange(righe.map((x, j) => (j === i ? { ...x, nome: e.target.value } : x)))} />
            <input aria-label={`${etichetta}: quando`} value={r.quando} placeholder="Quando (es. 1 al mattino)" onChange={(e) => onChange(righe.map((x, j) => (j === i ? { ...x, quando: e.target.value } : x)))} />
            <button type="button" aria-label="Togli la riga" onClick={() => onChange(righe.length > 1 ? righe.filter((_, j) => j !== i) : [{ nome: "", quando: "" }])}>
              <X aria-hidden />
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="ss-btn ss-btn-line" onClick={() => onChange([...righe, { nome: "", quando: "" }])}>
        <Plus aria-hidden /> Aggiungi
      </button>
    </fieldset>
  );
}

export function SchedaPersonale() {
  const [s, setS] = useLocale<Scheda>("cp-la-mia-scheda", VUOTA);
  const [copiato, setCopiato] = useState(false);
  const campo = (k: keyof Scheda, label: string, ph = "", lungo = false) => (
    <label className="ss-lab">
      {label}
      {lungo ? (
        <textarea rows={2} value={s[k] as string} placeholder={ph} onChange={(e) => setS({ ...s, [k]: e.target.value })} />
      ) : (
        <input value={s[k] as string} placeholder={ph} onChange={(e) => setS({ ...s, [k]: e.target.value })} />
      )}
    </label>
  );
  async function copia() {
    try {
      await navigator.clipboard.writeText(testo(s));
      setCopiato(true);
      setTimeout(() => setCopiato(false), 2500);
    } catch {
      setCopiato(false);
    }
  }
  return (
    <div className="ss-scheda" data-testid="scheda-personale">
      <div className="ss-box">
        <div className="ss-form ss-form-2">
          {campo("nome", "Nome e cognome")}
          {campo("nascita", "Data di nascita", "gg/mm/aaaa")}
          {campo("gruppo", "Gruppo sanguigno", "se lo sai, es. A+")}
          {campo("allergie", "Allergie", "farmaci, cibi, lattice…", true)}
          {campo("malattie", "Malattie e interventi", "es. diabete, protesi all’anca", true)}
        </div>
        <Righe etichetta="Farmaci che prendi" righe={s.farmaci} onChange={(farmaci) => setS({ ...s, farmaci })} ph="Nome del farmaco" />
        <Righe etichetta="Integratori" righe={s.integratori} onChange={(integratori) => setS({ ...s, integratori })} ph="Nome dell’integratore" />
        <div className="ss-form ss-form-2">
          {campo("medico", "Medico di famiglia", "nome e telefono")}
          {campo("emergenza", "In caso di emergenza avvisare", "nome e telefono")}
          {campo("note", "Altre note", "pacemaker, anticoagulanti, gravidanza…", true)}
        </div>
      </div>
      <div className="ss-box ss-anteprima" aria-label="La scheda pronta">
        <p className="ss-k">La tua scheda, pronta da mostrare</p>
        <pre className="ss-pre" data-testid="scheda-testo">{testo(s)}</pre>
        <button type="button" className="ss-btn" onClick={copia} data-testid="scheda-copia">
          {copiato ? <Check aria-hidden /> : <Copy aria-hidden />} {copiato ? "Copiata" : "Copia il testo"}
        </button>
        <p className="ss-nota">Incollala nelle note del telefono o in un messaggio a un familiare. Per stamparla usa «Stampa» dal menu del browser.</p>
      </div>
      <p className="ss-nota">Resta solo su questo telefono: non la riceviamo e non la leggiamo. Se il telefono è condiviso, ricordati che chi lo usa può vederla.</p>
    </div>
  );
}
