"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { CalendarPlus, Check, Pencil, Plus, Printer, Trash2 } from "lucide-react";
import { oggiIso, useLocale, useOggi } from "@/components/strumenti-salute/memoria";
import { salvaFile } from "@/components/diari/file";
import {
  BUSTA_VUOTA,
  CASA_STANZE,
  CASA_VOCI,
  CHIAVI_GENITORE,
  DIMISSIONE_VOCI,
  FASCE_STANCHEZZA,
  FOGLIO_VUOTO,
  MOMENTI,
  STANCHEZZA_DOMANDE,
  STANCHEZZA_RISPOSTE,
  TIPI_APPUNTAMENTO,
  avanzamento,
  buildGenitoreIcs,
  bustaMancanze,
  dataValida,
  fasciaStanchezza,
  giorniA,
  medicinaValida,
  oraValida,
  ordina,
  perMomento,
  pulisci,
  quandoTesto,
  type Appuntamento,
  type Busta,
  type FoglioMedicine,
  type Medicina,
  type Momento,
  type TipoAppuntamento,
  type VoceLista,
} from "@/domain/genitore/strumenti";
import type { GenitoreStrumento } from "@/content/genitore";

/**
 * Gli strumenti della sezione «Segui un genitore» (12/12/2026): foglio delle medicine, busta per il pronto soccorso,
 * lista del dopo-ricovero, calendario del genitore, casa sicura, «come stai tu?». Tutti nel browser di questo telefono
 * (localStorage), senza account e senza invio a noi; lo dicono in pagina.
 */

const nuovoId = () => Math.random().toString(36).slice(2, 10);
const dataIt = (s: string) => (dataValida(s) ? new Date(`${s}T12:00:00`).toLocaleDateString("it-IT", { weekday: "short", day: "numeric", month: "long", year: "numeric" }) : s);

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

/* ------------------------------------------------------------------ Foglio delle medicine */

const MED_VUOTA = (): Medicina => ({ id: "", nome: "", aCheServe: "", momenti: [], quando: "", chi: "" });

function FormMedicina({ iniziale, onSalva, onAnnulla }: { iniziale: Medicina; onSalva: (m: Medicina) => void; onAnnulla?: () => void }) {
  const id = useId();
  const [m, setM] = useState(iniziale);
  const ok = medicinaValida(m);
  const tocca = (x: Momento) => setM({ ...m, momenti: m.momenti.includes(x) ? m.momenti.filter((y) => y !== x) : [...m.momenti, x] });
  return (
    <form
      className="ge-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (ok) onSalva({ ...m, nome: pulisci(m.nome), aCheServe: pulisci(m.aCheServe), quando: pulisci(m.quando), chi: pulisci(m.chi, 50) });
      }}
      data-testid="medicina-form"
    >
      <label htmlFor={`${id}-n`} className="scr-lab">
        Nome sulla scatola
        <input id={`${id}-n`} value={m.nome} maxLength={80} autoComplete="off" onChange={(e) => setM({ ...m, nome: e.target.value })} placeholder="Come è scritto sulla confezione" data-testid="medicina-nome" />
      </label>
      <label htmlFor={`${id}-a`} className="scr-lab">
        A che serve, detto semplice
        <input id={`${id}-a`} value={m.aCheServe} maxLength={80} autoComplete="off" onChange={(e) => setM({ ...m, aCheServe: e.target.value })} placeholder="Pressione, stomaco, cuore…" />
      </label>
      <fieldset className="ge-fs">
        <legend className="scr-lab">Quando</legend>
        <div className="ge-chips">
          {MOMENTI.map((x) => (
            <button key={x.id} type="button" className="st-chip" aria-pressed={m.momenti.includes(x.id)} onClick={() => tocca(x.id)} data-testid={`momento-${x.id}`}>
              {x.t}
            </button>
          ))}
        </div>
      </fieldset>
      <label htmlFor={`${id}-q`} className="scr-lab">
        Altro, a parole (facoltativo)
        <input id={`${id}-q`} value={m.quando} maxLength={80} autoComplete="off" onChange={(e) => setM({ ...m, quando: e.target.value })} placeholder="A giorni alterni, al bisogno, a stomaco pieno…" />
      </label>
      <label htmlFor={`${id}-c`} className="scr-lab">
        Chi l&apos;ha prescritta (facoltativo)
        <input id={`${id}-c`} value={m.chi} maxLength={50} autoComplete="off" onChange={(e) => setM({ ...m, chi: e.target.value })} placeholder="Medico di famiglia, cardiologo, ospedale…" />
      </label>
      <div className="scr-az-b">
        <button type="submit" className="ss-btn" disabled={!ok} data-testid="medicina-salva">
          <Check aria-hidden /> {iniziale.nome ? "Salva" : "Aggiungi al foglio"}
        </button>
        {onAnnulla ? (
          <button type="button" className="ss-link" onClick={onAnnulla}>
            Annulla
          </button>
        ) : null}
      </div>
      {!ok && m.nome ? <p className="ss-nota">Scegli almeno un momento della giornata, o scrivilo a parole.</p> : null}
    </form>
  );
}

export function FoglioDelleMedicine() {
  const id = useId();
  const [f, setF, pronto] = useLocale<FoglioMedicine>(CHIAVI_GENITORE.medicine, FOGLIO_VUOTO());
  const [modifica, setModifica] = useState<string | null>(null);
  const [nuova, setNuova] = useState(false);
  const oggi = useOggi();
  const salva = (medicine: Medicina[]) => setF({ ...f, medicine, aggiornato: oggi ? oggiIso(oggi) : f.aggiornato });
  const gruppi = perMomento(f.medicine);

  return (
    <div className="ge-st" data-testid="strumento-medicine" data-pronto={pronto ? "1" : "0"}>
      <div className="ss-box ge-noprint">
        <Testata k="Strumento · gratis" t="Il foglio delle medicine" />
        <label htmlFor={`${id}-chi`} className="scr-lab">
          Di chi è il foglio
          <input id={`${id}-chi`} value={f.perChi} maxLength={30} onChange={(e) => setF({ ...f, perChi: e.target.value })} placeholder="Mamma, papà, nonna Rita…" data-testid="medicine-per-chi" />
        </label>

        {f.medicine.length ? (
          <ul className="ge-med-l" aria-label="Le medicine nel foglio">
            {f.medicine.map((m) => (
              <li key={m.id} className="ge-med" data-testid="medicina">
                {modifica === m.id ? (
                  <FormMedicina iniziale={m} onAnnulla={() => setModifica(null)} onSalva={(x) => { salva(f.medicine.map((y) => (y.id === m.id ? x : y))); setModifica(null); }} />
                ) : (
                  <>
                    <p className="ge-med-n">{m.nome}</p>
                    {m.aCheServe ? <p className="ge-med-a">{m.aCheServe}</p> : null}
                    <p className="ge-med-q">{quandoTesto(m)}</p>
                    {m.chi ? <p className="ge-med-c">Prescritta da: {m.chi}</p> : null}
                    <div className="ge-med-az">
                      <button type="button" className="ss-link" onClick={() => setModifica(m.id)} aria-label={`Modifica ${m.nome}`}>
                        <Pencil aria-hidden /> Modifica
                      </button>
                      <button type="button" className="ss-link" onClick={() => salva(f.medicine.filter((y) => y.id !== m.id))} aria-label={`Togli ${m.nome}`}>
                        <Trash2 aria-hidden /> Togli
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="ss-nota">Il foglio è vuoto. Prendi le scatole e aggiungi una medicina alla volta, anche gocce, pomate, colliri e integratori.</p>
        )}

        {nuova || !f.medicine.length ? (
          <FormMedicina key={f.medicine.length} iniziale={MED_VUOTA()} onAnnulla={f.medicine.length ? () => setNuova(false) : undefined} onSalva={(x) => { salva([...f.medicine, { ...x, id: nuovoId() }]); setNuova(false); }} />
        ) : (
          <button type="button" className="ss-btn ss-btn-line" onClick={() => setNuova(true)} data-testid="medicina-nuova">
            <Plus aria-hidden /> Aggiungi una medicina
          </button>
        )}

        {gruppi.length ? (
          <div className="ge-porta" aria-label="Il portapillole">
            <p className="ss-k">Il portapillole, momento per momento</p>
            <ul className="ge-porta-l">
              {gruppi.map((g) => (
                <li key={g.momento}>
                  <span className="ge-porta-t">{g.t}</span>
                  <span>{g.nomi.join(" · ")}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="scr-az-b">
          <button type="button" className="ss-btn" onClick={() => window.print()} disabled={!f.medicine.length} data-testid="medicine-stampa">
            <Printer aria-hidden /> Stampa il foglio
          </button>
        </div>
        <p className="ss-nota">Le medicine si cambiano solo con il medico. Il foglio serve a portare a ogni visita la lista giusta.</p>
        <Privato />
      </div>

      <div className="ge-foglio" aria-hidden="true">
        <p className="ge-foglio-k">Cura Privata · Il foglio delle medicine</p>
        <p className="ge-foglio-t">{f.perChi ? `Le medicine di ${f.perChi}` : "Le medicine"}</p>
        <p>Aggiornato il {f.aggiornato ? dataIt(f.aggiornato) : "—"}. Scritto dalla famiglia: le prescrizioni originali restano il riferimento.</p>
        <table>
          <thead>
            <tr>
              <th>Medicina</th>
              <th>A che serve</th>
              <th>Quando</th>
              <th>Chi l&apos;ha prescritta</th>
            </tr>
          </thead>
          <tbody>
            {f.medicine.map((m) => (
              <tr key={m.id}>
                <td>{m.nome}</td>
                <td>{m.aCheServe || "—"}</td>
                <td>{quandoTesto(m)}</td>
                <td>{m.chi || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="ge-foglio-k">Domande per il medico</p>
        <ul>
          <li>Tutte queste medicine servono ancora?</li>
          <li>Qualcuna può dare capogiri o sonnolenza?</li>
          <li>Che cosa facciamo se salta una dose?</li>
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Busta per il pronto soccorso */

export function BustaProntoSoccorso() {
  const id = useId();
  const [b, setB, pronto] = useLocale<Busta>(CHIAVI_GENITORE.busta, BUSTA_VUOTA());
  const [f] = useLocale<FoglioMedicine>(CHIAVI_GENITORE.medicine, FOGLIO_VUOTO());
  const oggi = useOggi();
  const cambia = (x: Partial<Busta>) => setB({ ...b, ...x, aggiornato: oggi ? oggiIso(oggi) : b.aggiornato });
  const manca = bustaMancanze(b, f.medicine.length);
  const campo = (k: "nome" | "nascita" | "medico" | "telMedico" | "allergie" | "malattie" | "dove" | "note", label: string, ph: string, lungo = false) => (
    <label htmlFor={`${id}-${k}`} className="scr-lab">
      {label}
      {lungo ? (
        <textarea id={`${id}-${k}`} rows={3} maxLength={400} value={b[k]} onChange={(e) => cambia({ [k]: e.target.value })} placeholder={ph} data-testid={`busta-${k}`} />
      ) : (
        <input id={`${id}-${k}`} maxLength={80} value={b[k]} onChange={(e) => cambia({ [k]: e.target.value })} placeholder={ph} data-testid={`busta-${k}`} inputMode={k === "telMedico" ? "tel" : undefined} />
      )}
    </label>
  );

  return (
    <div className="ge-st" data-testid="strumento-busta" data-pronto={pronto ? "1" : "0"}>
      <div className="ss-box ge-noprint">
        <Testata k="Strumento · gratis" t="Il foglio per la busta" />
        <div className="ge-due">
          {campo("nome", "Nome e cognome", "Come sulla tessera sanitaria")}
          {campo("nascita", "Data di nascita", "Per esempio 3 maggio 1941")}
          {campo("medico", "Medico di famiglia", "Nome e cognome")}
          {campo("telMedico", "Telefono dello studio", "Numero dello studio")}
        </div>
        <fieldset className="ge-fs">
          <legend className="scr-lab">Chi chiamare</legend>
          {b.contatti.map((c, i) => (
            <div className="ge-due" key={i}>
              <label htmlFor={`${id}-c${i}`} className="scr-lab">
                Nome
                <input id={`${id}-c${i}`} maxLength={40} value={c.nome} onChange={(e) => cambia({ contatti: b.contatti.map((x, j) => (j === i ? { ...x, nome: e.target.value } : x)) })} placeholder={i === 0 ? "Figlia, Laura" : "Vicino, Mario"} data-testid={`busta-contatto-${i}`} />
              </label>
              <label htmlFor={`${id}-t${i}`} className="scr-lab">
                Telefono
                <input id={`${id}-t${i}`} maxLength={24} inputMode="tel" value={c.tel} onChange={(e) => cambia({ contatti: b.contatti.map((x, j) => (j === i ? { ...x, tel: e.target.value } : x)) })} placeholder="Numero di cellulare" data-testid={`busta-tel-${i}`} />
              </label>
            </div>
          ))}
        </fieldset>
        {campo("allergie", "Allergie ai farmaci o ad altro", "Scrivi «nessuna nota» se non ce ne sono", true)}
        {campo("malattie", "Malattie note e interventi passati", "Con le date, se le sai", true)}
        <div className="ge-med-rif">
          <p className="ss-k">Medicine</p>
          {f.medicine.length ? (
            <p className="ss-nota">
              {f.medicine.length} {f.medicine.length === 1 ? "medicina" : "medicine"} dal foglio delle medicine{f.perChi ? ` di ${f.perChi}` : ""}: compaiono nel foglio stampato.
            </p>
          ) : (
            <p className="ss-nota">
              Nessuna medicina ancora. <Link prefetch={false} href="/famiglia/segui-un-genitore/prende-molte-medicine#strumento">Compila il foglio delle medicine</Link>: compariranno qui.
            </p>
          )}
        </div>
        {campo("dove", "Dove sono gli ultimi referti e la lettera di dimissione", "Nella busta, nel cassetto della cucina…")}
        {campo("note", "Altro da sapere", "Pacemaker, apparecchi acustici, volontà sulle cure, amministratore di sostegno…", true)}

        {manca.length ? (
          <p className="ge-manca" data-testid="busta-manca">
            Per un&apos;emergenza mancano ancora: {manca.join(", ")}.
          </p>
        ) : (
          <p className="ge-ok" data-testid="busta-ok">
            <Check aria-hidden /> Ci sono le cose che servono per prime.
          </p>
        )}
        <div className="scr-az-b">
          <button type="button" className="ss-btn" onClick={() => window.print()} data-testid="busta-stampa">
            <Printer aria-hidden /> Stampa il foglio
          </button>
        </div>
        <Privato />
      </div>

      <div className="ge-foglio" aria-hidden="true">
        <p className="ge-foglio-k">Per il pronto soccorso · aggiornato il {b.aggiornato ? dataIt(b.aggiornato) : "—"}</p>
        <p className="ge-foglio-t">{b.nome || "Nome e cognome"}</p>
        <p>Nato/a: {b.nascita || "—"} · Medico di famiglia: {b.medico || "—"} {b.telMedico ? `(${b.telMedico})` : ""}</p>
        <p className="ge-foglio-k">Chi chiamare</p>
        <p>{b.contatti.filter((c) => c.nome || c.tel).map((c) => `${c.nome} ${c.tel}`.trim()).join(" · ") || "—"}</p>
        <p className="ge-foglio-k">Allergie</p>
        <p>{b.allergie || "—"}</p>
        <p className="ge-foglio-k">Malattie note e interventi</p>
        <p>{b.malattie || "—"}</p>
        <p className="ge-foglio-k">Medicine</p>
        {f.medicine.length ? (
          <ul>
            {f.medicine.map((m) => (
              <li key={m.id}>
                {m.nome} — {quandoTesto(m)}
                {m.aCheServe ? ` (${m.aCheServe})` : ""}
              </li>
            ))}
          </ul>
        ) : (
          <p>—</p>
        )}
        <p className="ge-foglio-k">Referti e lettera di dimissione</p>
        <p>{b.dove || "—"}</p>
        {b.note ? (
          <>
            <p className="ge-foglio-k">Altro</p>
            <p>{b.note}</p>
          </>
        ) : null}
        <div className="ge-foglio-taglio">
          <p className="ge-foglio-k">Da ritagliare e tenere nel portafoglio</p>
          <p>
            {b.nome || "—"} · Allergie: {b.allergie || "—"} · Chiamare: {b.contatti.find((c) => c.tel)?.tel || "—"}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Liste da spuntare */

function ListaSpunta({ chiave, voci, gruppi, k, t, testid, nota }: { chiave: string; voci: VoceLista[]; gruppi: { id: string; t: string; n?: number }[]; k: string; t: string; testid: string; nota?: string }) {
  const [fatte, setFatte, pronto] = useLocale<string[]>(chiave, []);
  const { fatte: n, tot } = avanzamento(voci, fatte);
  const tocca = (id: string) => setFatte(fatte.includes(id) ? fatte.filter((x) => x !== id) : [...fatte, id]);
  return (
    <div className="ge-st" data-testid={testid} data-pronto={pronto ? "1" : "0"}>
      <div className="ss-box">
        <Testata k={k} t={t} />
        <div className="ge-av" aria-live="polite">
          <span className="ss-bar" aria-hidden="true">
            <i style={{ width: `${Math.round((n / tot) * 100)}%` }} />
          </span>
          <span className="ge-av-t" data-testid={`${testid}-conto`}>
            {n} di {tot}
          </span>
        </div>
        {gruppi.map((g) => {
          const vg = voci.filter((v) => v.gruppo === g.id);
          if (!vg.length) return null;
          return (
            <fieldset key={g.id} className="ge-fs">
              <legend className="ge-gr">
                {g.n ? (
                  <span className="ge-gr-n" aria-hidden="true">
                    {g.n}
                  </span>
                ) : null}
                {g.t}
              </legend>
              <ul className="ge-spunta">
                {vg.map((v) => (
                  <li key={v.id}>
                    <label className="ge-sp">
                      <input type="checkbox" checked={fatte.includes(v.id)} onChange={() => tocca(v.id)} data-testid={`spunta-${v.id}`} />
                      <span>{v.t}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          );
        })}
        {n > 0 ? (
          <button type="button" className="ss-link" onClick={() => setFatte([])}>
            <Trash2 aria-hidden /> Ricomincia da capo
          </button>
        ) : null}
        {nota ? <p className="ss-nota">{nota}</p> : null}
        <Privato />
      </div>
    </div>
  );
}

export function DopoIlRicovero() {
  const gruppi = [...new Set(DIMISSIONE_VOCI.map((v) => v.gruppo))].map((g) => ({ id: g, t: g }));
  return <ListaSpunta chiave={CHIAVI_GENITORE.dimissione} voci={DIMISSIONE_VOCI} gruppi={gruppi} k="Strumento · gratis" t="I primi giorni a casa" testid="strumento-dimissione" nota="Se una voce non si può spuntare, è una domanda da fare al reparto o al medico di famiglia." />;
}

export function CasaSicuraLista() {
  return <ListaSpunta chiave={CHIAVI_GENITORE.casa} voci={CASA_VOCI} gruppi={CASA_STANZE.map((s) => ({ id: s.id, t: s.t, n: s.n || undefined }))} k="Strumento · gratis" t="La casa sicura, da spuntare" testid="strumento-casa" nota="I numeri sono gli stessi del disegno. Le scelte sulla casa restano sue: meglio un passo accettato che una discussione." />;
}

/* ------------------------------------------------------------------ Calendario del genitore */

interface Calendario {
  perChi: string;
  app: Appuntamento[];
}

export function CalendarioGenitore() {
  const id = useId();
  const [c, setC, pronto] = useLocale<Calendario>(CHIAVI_GENITORE.calendario, { perChi: "", app: [] });
  const oggiD = useOggi();
  const oggi = oggiD ? oggiIso(oggiD) : null;
  const [n, setN] = useState<Omit<Appuntamento, "id">>({ data: "", ora: "", tipo: "visita", cosa: "", chi: "" });
  const [discreto, setDiscreto] = useState(true);
  const [fatto, setFatto] = useState<"ok" | "no" | null>(null);
  const ok = dataValida(n.data) && oraValida(n.ora) && pulisci(n.cosa).length >= 2;
  const { prossimi, passati } = oggi ? ordina(c.app, oggi) : { prossimi: [] as Appuntamento[], passati: [] as Appuntamento[] };

  async function esporta() {
    try {
      await salvaFile("calendario-genitore-cura-privata.ics", new Blob([buildGenitoreIcs(prossimi, c.perChi, discreto)], { type: "text/calendar;charset=utf-8" }));
      setFatto("ok");
    } catch {
      setFatto("no");
    }
  }

  const riga = (a: Appuntamento, passato = false) => {
    const g = oggi ? giorniA(a.data, oggi) : null;
    return (
      <li key={a.id} className={`ge-app${passato ? " ge-app-pass" : ""}`} data-testid="appuntamento">
        <span className="ge-app-d">
          <span className="ge-app-g">{new Date(`${a.data}T12:00:00`).getDate()}</span>
          <span className="ge-app-m">{new Date(`${a.data}T12:00:00`).toLocaleDateString("it-IT", { month: "short" })}</span>
        </span>
        <span className="ge-app-x">
          <span className="ge-app-tipo">{TIPI_APPUNTAMENTO.find((t) => t.id === a.tipo)?.t}</span>
          <span className="ge-app-t">{a.cosa}</span>
          <span className="ge-app-q">
            {dataIt(a.data)}
            {a.ora ? `, ore ${a.ora}` : ""}
            {a.chi ? ` · ${a.chi}` : ""}
            {g !== null && !passato ? (g === 0 ? " · oggi" : g === 1 ? " · domani" : ` · tra ${g} giorni`) : ""}
          </span>
        </span>
        <button type="button" className="ss-link ge-app-x-b" onClick={() => setC({ ...c, app: c.app.filter((x) => x.id !== a.id) })} aria-label={`Togli ${a.cosa}`}>
          <Trash2 aria-hidden />
        </button>
      </li>
    );
  };

  return (
    <div className="ge-st" data-testid="strumento-calendario" data-pronto={pronto ? "1" : "0"}>
      <div className="ss-box">
        <Testata k="Strumento · gratis" t="Il calendario del genitore" />
        <label htmlFor={`${id}-chi`} className="scr-lab">
          Di chi è il calendario
          <input id={`${id}-chi`} value={c.perChi} maxLength={24} onChange={(e) => setC({ ...c, perChi: e.target.value })} placeholder="Mamma, papà…" data-testid="calendario-per-chi" />
        </label>
        <form
          className="ge-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!ok) return;
            setC({ ...c, app: [...c.app, { ...n, id: nuovoId(), cosa: pulisci(n.cosa, 60), chi: pulisci(n.chi, 40) }] });
            setN({ ...n, data: "", ora: "", cosa: "", chi: "" });
            setFatto(null);
          }}
        >
          <div className="ge-chips" role="radiogroup" aria-label="Che cosa">
            {TIPI_APPUNTAMENTO.map((t) => (
              <button key={t.id} type="button" role="radio" aria-checked={n.tipo === t.id} className="st-chip" onClick={() => setN({ ...n, tipo: t.id as TipoAppuntamento })} data-testid={`tipo-${t.id}`}>
                {t.t}
              </button>
            ))}
          </div>
          <label htmlFor={`${id}-cosa`} className="scr-lab">
            Che cosa
            <input id={`${id}-cosa`} value={n.cosa} maxLength={60} onChange={(e) => setN({ ...n, cosa: e.target.value })} placeholder="Visita cardiologica, esami del sangue, ricetta della pressione…" data-testid="app-cosa" />
          </label>
          <div className="ge-due">
            <label htmlFor={`${id}-data`} className="scr-lab">
              Giorno
              <input id={`${id}-data`} type="date" value={n.data} onChange={(e) => setN({ ...n, data: e.target.value })} data-testid="app-data" />
            </label>
            <label htmlFor={`${id}-ora`} className="scr-lab">
              Ora (facoltativa)
              <input id={`${id}-ora`} type="time" value={n.ora} onChange={(e) => setN({ ...n, ora: e.target.value })} data-testid="app-ora" />
            </label>
          </div>
          <label htmlFor={`${id}-acc`} className="scr-lab">
            Chi lo accompagna (facoltativo)
            <input id={`${id}-acc`} value={n.chi} maxLength={40} onChange={(e) => setN({ ...n, chi: e.target.value })} placeholder="Laura, il vicino…" />
          </label>
          <button type="submit" className="ss-btn" disabled={!ok} data-testid="app-aggiungi">
            <Plus aria-hidden /> Aggiungi
          </button>
        </form>

        {prossimi.length ? (
          <ul className="ge-app-l" aria-label="Prossimi appuntamenti">
            {prossimi.map((a) => riga(a))}
          </ul>
        ) : (
          <p className="ss-nota">Nessun appuntamento in arrivo. Per le ricette e i piani terapeutici, segna il giorno in cui scadono: il promemoria arriva una settimana prima.</p>
        )}
        {passati.length ? (
          <details className="ge-pass">
            <summary>Passati da poco ({passati.length})</summary>
            <ul className="ge-app-l">{passati.map((a) => riga(a, true))}</ul>
          </details>
        ) : null}

        {prossimi.length ? (
          <div className="scr-az">
            <label className="st-toggle">
              <input type="checkbox" checked={!discreto} onChange={(e) => { setDiscreto(!e.target.checked); setFatto(null); }} />
              Scrivi che cosa è nel calendario del telefono
            </label>
            <button type="button" className="ss-btn ss-btn-line" onClick={esporta} data-testid="calendario-esporta">
              <CalendarPlus aria-hidden /> Metti nel calendario del telefono
            </button>
            <p className="ss-nota" aria-live="polite">
              {fatto === "ok"
                ? "Fatto: apri il file e conferma. Un avviso il giorno prima, una settimana prima per ricette e piani terapeutici."
                : fatto === "no"
                  ? "Questo browser non ha preparato il file: puoi segnare le date a mano."
                  : discreto
                    ? "Nel calendario compare solo «Appuntamento» e il nome che hai scelto, senza dettagli sanitari."
                    : "Nel calendario compare anche che cosa è l'appuntamento."}
            </p>
          </div>
        ) : null}
        <p className="ss-nota">
          Gli screening hanno un loro registro, con le date dei prossimi inviti: <Link prefetch={false} href="/prevenzione/screening#che-cosa-mi-spetta">aggiungi lì il genitore</Link>.
        </p>
        <Privato />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Come stai tu? */

export function ComeStaiTu() {
  const [r, setR] = useState<(number | null)[]>(STANCHEZZA_DOMANDE.map(() => null));
  const [ultima, setUltima] = useLocale<{ data: string; fascia: string } | null>(CHIAVI_GENITORE.stanchezza, null);
  const oggi = useOggi();
  const ris = fasciaStanchezza(r);
  const fascia = ris ? FASCE_STANCHEZZA[ris.fascia] : null;
  return (
    <div className="ge-st" data-testid="strumento-stanchezza">
      <div className="ss-box">
        <Testata k="Due minuti · per te" t="Come stai tu?" />
        <p className="ss-nota">Pensa alle ultime due settimane. Sono domande nostre, non un questionario ufficiale: non danno una diagnosi, aiutano a fermarsi un momento.</p>
        <ol className="ge-dom">
          {STANCHEZZA_DOMANDE.map((d, i) => (
            <li key={d}>
              <fieldset className="ge-fs">
                <legend className="ge-dom-t">{d}</legend>
                <div className="ge-chips">
                  {STANCHEZZA_RISPOSTE.map((x) => (
                    <button key={x.v} type="button" className="st-chip" aria-pressed={r[i] === x.v} onClick={() => setR(r.map((y, j) => (j === i ? x.v : y)))} data-testid={`stanchezza-${i}-${x.v}`}>
                      {x.t}
                    </button>
                  ))}
                </div>
              </fieldset>
            </li>
          ))}
        </ol>
        {ris && fascia ? (
          <div className={`ss-ris${ris.fascia === "pesante" ? " ss-ris-alto" : ""}`} data-testid="stanchezza-esito" data-fascia={ris.fascia}>
            <p className="ss-k">{fascia.titolo}</p>
            <p className="ss-nota">{fascia.testo}</p>
            <div className="scr-az-b">
              <Link prefetch={false} className="ss-btn ss-btn-line" href="/famiglia/segui-un-genitore/assistenza-a-casa">
                Gli aiuti a casa
              </Link>
              <Link prefetch={false} className="ss-btn ss-btn-line" href="/prenditi-cura-di-te/stress">
                Lo stress, per te
              </Link>
              {oggi && ultima?.data !== oggiIso(oggi) ? (
                <button type="button" className="ss-link" onClick={() => setUltima({ data: oggiIso(oggi), fascia: ris.fascia })}>
                  Ricorda la data di oggi
                </button>
              ) : null}
            </div>
            <p className="ss-nota">Se pensi di farti del male o di non farcela più, chiama subito il 112.</p>
          </div>
        ) : (
          <p className="ss-nota">Rispondi a tutte e sette le domande per vedere che cosa dicono.</p>
        )}
        {ultima ? <p className="ss-nota">L&apos;ultima volta: {dataIt(ultima.data)}. Puoi rifarlo tra qualche settimana e confrontare.</p> : null}
        <Privato />
      </div>
    </div>
  );
}

export function StrumentoGenitore({ id }: { id: GenitoreStrumento }) {
  return (
    <div id="strumento" className="ge-st-wrap">
      {id === "medicine" ? <FoglioDelleMedicine /> : id === "busta" ? <BustaProntoSoccorso /> : id === "dimissione" ? <DopoIlRicovero /> : id === "calendario" ? <CalendarioGenitore /> : id === "casa" ? <CasaSicuraLista /> : <ComeStaiTu />}
    </div>
  );
}
