"use client";

import Link from "next/link";
import { useId } from "react";
import { CalendarPlus, Printer } from "lucide-react";
import { useLocale, useOggi } from "@/components/strumenti-salute/memoria";
import { salvaFile } from "@/components/diari/file";
import {
  CHIAVI_ESAMI,
  ESAMI_PRELIEVO,
  GRUPPI,
  PROFILO_VUOTO,
  buildEsamiIcs,
  buildPrelievoIcs,
  eta,
  meseValido,
  mesiDa,
  notePiano,
  pianoEsami,
  preparazione,
  quandoTesto,
  type Profilo,
  type Sesso,
  type Storico,
  type UltimoControllo,
} from "@/domain/esami/strumenti";
import type { EsamiStrumento } from "@/content/esami";

/**
 * Gli strumenti della sezione «Esami di base» (14/12/2026): il piano (i tuoi esami, lo storico, il foglio per il
 * medico) e «prima del prelievo». Tutto nel browser di questo telefono (localStorage), senza account; lo dicono in
 * pagina.
 */

type Piano = { profilo: Profilo; storico: Storico; domande: string; famigliaNote: string };
const PIANO_VUOTO = (): Piano => ({ profilo: PROFILO_VUOTO(), storico: {}, domande: "", famigliaNote: "" });
type Prelievo = { scelti: string[]; data: string };

function Privato() {
  return <p className="ss-nota ge-privato">Resta solo su questo telefono: non lo vediamo noi e non viaggia su internet.</p>;
}

function Testata({ k, t }: { k: string; t: string }) {
  return (
    <div className="ge-st-h">
      <p className="ht-kicker">{k}</p>
      <p className="ge-st-t">{t}</p>
    </div>
  );
}

const SESSI: { id: Sesso; t: string }[] = [
  { id: "donna", t: "Donna" },
  { id: "uomo", t: "Uomo" },
  { id: "nd", t: "Non dico" },
];
const ULTIMI: { id: UltimoControllo; t: string }[] = [
  { id: "meno-1", t: "Meno di un anno fa" },
  { id: "1-2", t: "1–2 anni fa" },
  { id: "3-5", t: "3–5 anni fa" },
  { id: "oltre-5", t: "Più di 5 anni fa" },
  { id: "mai", t: "Non ricordo, o mai" },
];
const RISPOSTE: { id: "famiglia" | "peso" | "pressione" | "stanco" | "farmaci"; t: string }[] = [
  { id: "famiglia", t: "Diabete, colesterolo alto o infarto giovane in famiglia" },
  { id: "peso", t: "Il medico mi ha detto che il peso è alto" },
  { id: "pressione", t: "Ho la pressione alta" },
  { id: "stanco", t: "Mi sento stanco da settimane" },
  { id: "farmaci", t: "Prendo medicine ogni giorno" },
];

/* ------------------------------------------------------------------ Il piano esami */

export function PianoEsami() {
  const id = useId();
  const [pi, setPi, pronto] = useLocale<Piano>(CHIAVI_ESAMI.piano, PIANO_VUOTO());
  const oggi = useOggi();
  const p = pi.profilo;
  const setP = (x: Partial<Profilo>) => setPi({ ...pi, profilo: { ...p, ...x } });
  const e = oggi ? eta(p.anno, oggi) : null;
  const voci = oggi ? pianoEsami(p, oggi) : [];
  const note = oggi ? notePiano(p, oggi) : [];
  const segna = (esame: string, mese: string) => setPi({ ...pi, storico: { ...pi.storico, [esame]: mese } });
  const annoMax = oggi ? oggi.getFullYear() : 2026;

  return (
    <div className="ge-st ea-st" data-testid="strumento-piano" data-pronto={pronto ? "1" : "0"}>
      <div className="ss-box ge-noprint">
        <Testata k="Strumento · gratis" t="I tuoi esami di base" />
        <div className="ea-riga">
          <label htmlFor={`${id}-a`} className="scr-lab">
            Anno di nascita
            <input id={`${id}-a`} inputMode="numeric" pattern="[0-9]*" maxLength={4} value={p.anno} onChange={(ev) => setP({ anno: ev.target.value.replace(/\D/g, "").slice(0, 4) })} placeholder={`Per esempio ${annoMax - 52}`} data-testid="piano-anno" />
          </label>
          <fieldset className="ge-fs">
            <legend className="scr-lab">Sesso registrato all&apos;anagrafe sanitaria</legend>
            <div className="ge-chips">
              {SESSI.map((s) => (
                <button key={s.id} type="button" className="st-chip" aria-pressed={p.sesso === s.id} onClick={() => setP({ sesso: s.id })} data-testid={`piano-sesso-${s.id}`}>
                  {s.t}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <details className="ea-facoltativo">
          <summary>Qualche risposta in più (facoltativo)</summary>
          <div className="ge-chips ea-chips-col">
            {RISPOSTE.map((r) => (
              <button key={r.id} type="button" className="st-chip" aria-pressed={p[r.id]} onClick={() => setP({ [r.id]: !p[r.id] })} data-testid={`piano-${r.id}`}>
                {r.t}
              </button>
            ))}
          </div>
          <label htmlFor={`${id}-u`} className="scr-lab">
            L&apos;ultimo controllo dal medico con esami
            <select id={`${id}-u`} value={p.ultimo} onChange={(ev) => setP({ ultimo: ev.target.value as UltimoControllo })}>
              <option value="">—</option>
              {ULTIMI.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.t}
                </option>
              ))}
            </select>
          </label>
        </details>

        {p.anno.length === 4 && e === null ? <p className="ss-nota">Controlla l&apos;anno di nascita.</p> : null}
        {note.length ? (
          <ul className="ea-note" data-testid="piano-note">
            {note.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        ) : null}

        {voci.length ? (
          <div className="ea-piano" data-testid="piano-elenco">
            {GRUPPI.map((g) => {
              const vv = voci.filter((v) => v.gruppo === g.id);
              if (!vv.length) return null;
              return (
                <section key={g.id} className={`ea-gr ea-gr-${g.id}`} aria-label={g.t}>
                  <p className="ss-k">{g.t}</p>
                  <p className="ss-nota">{g.d}</p>
                  <ul className="ea-voci">
                    {vv.map((v) => {
                      const mese = pi.storico[v.id] ?? "";
                      const m = oggi ? mesiDa(mese, oggi) : null;
                      return (
                        <li key={v.id} className="ea-voce" data-testid={`voce-${v.id}`}>
                          <p className="ea-voce-n">
                            <Link href={v.href}>{v.nome}</Link>
                          </p>
                          <p className="ea-voce-p">{v.perche}</p>
                          {g.id !== "non-per-tutti" ? (
                            <label className="ea-ultima">
                              <span>L&apos;ultima volta</span>
                              <input type="month" value={mese} max={oggi ? `${annoMax}-${String(oggi.getMonth() + 1).padStart(2, "0")}` : undefined} onChange={(ev) => segna(v.id, ev.target.value)} aria-label={`L'ultima volta: ${v.nome}`} data-testid={`ultima-${v.id}`} />
                              {m !== null ? <b data-testid={`fa-${v.id}`}>{quandoTesto(m)}</b> : null}
                            </label>
                          ) : null}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              );
            })}
            <div className="ea-promem">
              <p className="ss-k">
                <CalendarPlus aria-hidden /> Un promemoria per risentire il medico
              </p>
              <PromemoriaMese />
            </div>
            <label htmlFor={`${id}-f`} className="scr-lab">
              Chi in famiglia, che cosa, a che età (facoltativo)
              <input id={`${id}-f`} value={pi.famigliaNote} maxLength={140} onChange={(ev) => setPi({ ...pi, famigliaNote: ev.target.value })} placeholder="Papà diabete a 55 anni, mamma colesterolo alto…" />
            </label>
            <label htmlFor={`${id}-d`} className="scr-lab">
              Le tue domande per il medico (facoltativo)
              <input id={`${id}-d`} value={pi.domande} maxLength={200} onChange={(ev) => setPi({ ...pi, domande: ev.target.value })} placeholder="Per esempio: ha senso la glicata per me?" />
            </label>
            <div className="scr-az-b">
              <button type="button" className="ss-btn" onClick={() => window.print()} data-testid="piano-stampa">
                <Printer aria-hidden /> Il foglio per il medico
              </button>
              <Link href="/prevenzione/calendario" className="ss-btn ss-btn-line">
                Gli screening che ti spettano
              </Link>
            </div>
          </div>
        ) : (
          <p className="ss-nota">{e !== null && e < 18 ? "" : "Scrivi l'anno di nascita: compare l'elenco, diviso in tre gruppi."}</p>
        )}
        <p className="ss-nota">Non è una prescrizione: è l&apos;elenco da cui partire per parlarne con il tuo medico. Le regole seguono le fonti della sezione, lette il 14/12/2026.</p>
        <Privato />
      </div>

      <div className="ge-foglio" aria-hidden="true">
        <p className="ge-foglio-k">Cura Privata · Esami da chiedere al mio medico</p>
        <p className="ge-foglio-t">I miei esami di base{e !== null ? `, ${e} anni` : ""}</p>
        <table>
          <thead>
            <tr>
              <th>Esame</th>
              <th>Perché ne parliamo</th>
              <th>L&apos;ultima volta</th>
            </tr>
          </thead>
          <tbody>
            {voci
              .filter((v) => v.gruppo !== "non-per-tutti")
              .map((v) => (
                <tr key={v.id}>
                  <td>{v.nome}</td>
                  <td>{v.perche}</td>
                  <td>{meseValido(pi.storico[v.id] ?? "") ? pi.storico[v.id] : "—"}</td>
                </tr>
              ))}
          </tbody>
        </table>
        <p className="ge-foglio-k">In famiglia</p>
        <p>{pi.famigliaNote || "—"}</p>
        <p className="ge-foglio-k">Le mie domande</p>
        <ul>
          {pi.domande ? <li>{pi.domande}</li> : null}
          <li>Quali di questi esami hanno senso per me, adesso?</li>
          <li>Ogni quanto li ripetiamo?</li>
          <li>Mi misura la pressione?</li>
        </ul>
        <p>Un elenco per parlarne, non una prescrizione. Bozza: i testi di Cura Privata li rivede un medico prima della pubblicazione.</p>
      </div>
    </div>
  );
}

function PromemoriaMese() {
  const [mese, setMese] = useLocale<string>(`${CHIAVI_ESAMI.piano}-promemoria`, "");
  return (
    <div className="ea-riga">
      <label className="scr-lab">
        Il mese
        <input type="month" value={mese} onChange={(ev) => setMese(ev.target.value)} data-testid="piano-promemoria-mese" />
      </label>
      <button type="button" className="ss-btn ss-btn-line" disabled={!meseValido(mese)} onClick={() => void salvaFile("promemoria-cura-privata.ics", new Blob([buildEsamiIcs(mese)], { type: "text/calendar;charset=utf-8" }))} data-testid="piano-promemoria">
        <CalendarPlus aria-hidden /> Aggiungi al calendario
      </button>
      <p className="ss-nota">Discreto: nel calendario compare solo «Promemoria: sentire il medico».</p>
    </div>
  );
}

/* ------------------------------------------------------------------ Prima del prelievo */

export function PrimaDelPrelievo() {
  const id = useId();
  const [pr, setPr, pronto] = useLocale<Prelievo>(CHIAVI_ESAMI.prelievo, { scelti: [], data: "" });
  const tocca = (x: string) => setPr({ ...pr, scelti: pr.scelti.includes(x) ? pr.scelti.filter((y) => y !== x) : [...pr.scelti, x] });
  const lista = preparazione(pr.scelti);
  return (
    <div className="ge-st ea-st" data-testid="strumento-prelievo" data-pronto={pronto ? "1" : "0"}>
      <div className="ss-box">
        <Testata k="Strumento · gratis" t="Prima del prelievo" />
        <fieldset className="ge-fs">
          <legend className="scr-lab">Gli esami sulla ricetta</legend>
          <div className="ge-chips">
            {ESAMI_PRELIEVO.map((x) => (
              <button key={x.id} type="button" className="st-chip" aria-pressed={pr.scelti.includes(x.id)} onClick={() => tocca(x.id)} data-testid={`prelievo-${x.id}`}>
                {x.t}
              </button>
            ))}
          </div>
        </fieldset>
        {lista.length ? (
          <ol className="ea-prep" data-testid="prelievo-lista">
            {lista.map((l) => (
              <li key={l.id} className={l.tono === "attenzione" ? "ea-prep-att" : undefined} data-testid={`prep-${l.id}`}>
                <b>{l.t}</b>
                <span>{l.d}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="ss-nota">Tocca gli esami che hai in ricetta: compare la tua lista.</p>
        )}
        <div className="ea-riga">
          <label htmlFor={`${id}-g`} className="scr-lab">
            Il giorno del prelievo
            <input id={`${id}-g`} type="date" value={pr.data} onChange={(ev) => setPr({ ...pr, data: ev.target.value })} data-testid="prelievo-data" />
          </label>
          <button type="button" className="ss-btn ss-btn-line" disabled={!buildPrelievoIcs(pr.data, new Date(0))} onClick={() => void salvaFile("promemoria-prelievo-cura-privata.ics", new Blob([buildPrelievoIcs(pr.data)], { type: "text/calendar;charset=utf-8" }))} data-testid="prelievo-promemoria">
            <CalendarPlus aria-hidden /> Promemoria la sera prima
          </button>
        </div>
        <p className="ss-nota">Regole generali: conta sempre quello che dice il tuo laboratorio. Le medicine non si cambiano senza averlo chiesto al medico.</p>
        <Privato />
      </div>
    </div>
  );
}

export function StrumentoEsami({ id }: { id: EsamiStrumento }) {
  return <div id="strumento">{id === "piano" ? <PianoEsami /> : <PrimaDelPrelievo />}</div>;
}
