"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { CalendarPlus, Check, Plus, Printer, Trash2, UserPlus } from "lucide-react";
import { useLocale, useOggi } from "@/components/strumenti-salute/memoria";
import { salvaFile } from "@/components/diari/file";
import {
  PROFILO_VUOTO,
  PROGRAMMI,
  PROGRAMMI_ORDINE,
  buildScreeningIcs,
  cheCosaMiSpetta,
  meseValido,
  type Esito,
  type Familiare,
  type ProfiloScreening,
  type ProgrammaId,
  type Stato,
  type VoceSpetta,
} from "@/domain/screening/spetta";

/**
 * «Che cosa mi spetta» con il registro degli screening (12/12/2026, punti 2, 3, 9, 10, 15, 16): per sé e per i
 * familiari, sul telefono (localStorage «cp-screening-registro»). Dice che cosa riguarda la persona adesso, quando
 * torna il prossimo invito se si segna l'ultimo esame, prepara il promemoria per il calendario e il foglio da
 * stampare per il medico. Non chiede né conserva referti: solo mese ed «esito» a grandi linee.
 */

interface Registro {
  attivo: string;
  profili: ProfiloScreening[];
}
const REGISTRO_VUOTO: Registro = { attivo: "io", profili: [PROFILO_VUOTO()] };
export const CHIAVE_REGISTRO_SCREENING = "cp-screening-registro";

const STATO: Record<Stato, { t: string; cls: string }> = {
  richiamo: { t: "Da seguire col centro", cls: "richiamo" },
  ora: { t: "Ti spetta adesso", cls: "ora" },
  chiedi: { t: "Da chiedere o decidere", cls: "chiedi" },
  "in-regola": { t: "In regola", cls: "ok" },
  fatto: { t: "Fatto", cls: "ok" },
  "piu-avanti": { t: "Più avanti", cls: "dopo" },
};

const FAMILIARI: { id: Familiare; t: string }[] = [
  { id: "seno-ovaio", t: "Madre, sorella o figlia con tumore del seno o dell'ovaio" },
  { id: "colon", t: "Genitore, fratello, sorella o figlio con tumore del colon" },
  { id: "prostata", t: "Padre o fratello con tumore della prostata" },
];

const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
export const meseItaliano = (ym: string) => (meseValido(ym) ? `${MESI[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}` : ym);

const ESITI = (p: ProgrammaId): { v: Esito; t: string }[] =>
  p === "psa"
    ? [
        { v: "psa-sotto-1", t: "PSA sotto 1" },
        { v: "psa-1-3", t: "PSA tra 1 e 3" },
        { v: "psa-3-o-piu", t: "PSA 3 o più" },
      ]
    : [
        { v: "regolare", t: "Niente da approfondire" },
        { v: "richiamo", t: "Richiamo o controlli in corso" },
      ];
const ESITO_T: Record<Esito, string> = { regolare: "niente da approfondire", richiamo: "richiamo o controlli", "psa-sotto-1": "PSA sotto 1", "psa-1-3": "PSA tra 1 e 3", "psa-3-o-piu": "PSA 3 o più" };

function SegnaEsame({ voce, onSegna }: { voce: VoceSpetta; onSegna: (programma: ProgrammaId, data: string, esito: Esito) => void }) {
  const id = useId();
  const [aperto, setAperto] = useState(false);
  const [data, setData] = useState("");
  const [esito, setEsito] = useState<Esito>(ESITI(voce.programma)[0].v);
  if (!aperto)
    return (
      <button type="button" className="ss-link" onClick={() => setAperto(true)} data-testid={`segna-${voce.programma}`}>
        <Plus aria-hidden /> {voce.ultimo ? "Segna un esame più recente" : "Segna l'ultimo esame fatto"}
      </button>
    );
  const ok = meseValido(data);
  return (
    <div className="scr-segna">
      <label htmlFor={`${id}-m`}>
        Mese e anno
        <input id={`${id}-m`} type="month" value={data} onChange={(e) => setData(e.target.value)} max="2099-12" min="1990-01" data-testid={`segna-mese-${voce.programma}`} />
      </label>
      <label htmlFor={`${id}-e`}>
        Com&apos;è andata
        <select id={`${id}-e`} value={esito} onChange={(e) => setEsito(e.target.value as Esito)} data-testid={`segna-esito-${voce.programma}`}>
          {ESITI(voce.programma).map((x) => (
            <option key={x.v} value={x.v}>
              {x.t}
            </option>
          ))}
        </select>
      </label>
      <div className="scr-segna-az">
        <button type="button" className="ss-btn" disabled={!ok} onClick={() => { onSegna(voce.programma, data, esito); setAperto(false); setData(""); }} data-testid={`segna-salva-${voce.programma}`}>
          <Check aria-hidden /> Salva
        </button>
        <button type="button" className="ss-link" onClick={() => setAperto(false)}>
          Annulla
        </button>
      </div>
    </div>
  );
}

export function CheCosaMiSpetta() {
  const id = useId();
  const [reg, setReg, pronto] = useLocale<Registro>(CHIAVE_REGISTRO_SCREENING, REGISTRO_VUOTO);
  const [nuovoNome, setNuovoNome] = useState("");
  const [discreto, setDiscreto] = useState(true);
  const [fatto, setFatto] = useState<null | "ok" | "no" | "vuoto">(null);
  const adesso = useOggi();
  const oggi = adesso ? `${adesso.getFullYear()}-${String(adesso.getMonth() + 1).padStart(2, "0")}` : null;
  const profili = reg.profili.length ? reg.profili : [PROFILO_VUOTO()];
  const p = profili.find((x) => x.id === reg.attivo) ?? profili[0];
  const cambia = (x: Partial<ProfiloScreening>) => {
    setReg({ ...reg, profili: profili.map((q) => (q.id === p.id ? { ...q, ...x } : q)) });
    setFatto(null);
  };
  const voci = oggi ? cheCosaMiSpetta(p, oggi) : [];
  const annoMax = (adesso?.getFullYear() ?? 2026) - 18;
  const annoTxt = p.nascita ? String(p.nascita) : "";
  const eta = p.nascita && adesso ? adesso.getFullYear() - p.nascita : null;
  const etaOk = eta !== null && eta >= 18 && eta <= 110;

  function aggiungiProfilo() {
    const nome = nuovoNome.trim().slice(0, 24);
    if (!nome) return;
    const nid = `f-${Date.now().toString(36)}`;
    setReg({ attivo: nid, profili: [...profili, PROFILO_VUOTO(nid, nome)] });
    setNuovoNome("");
  }
  function togliProfilo() {
    if (p.id === "io") return;
    const resto = profili.filter((x) => x.id !== p.id);
    setReg({ attivo: resto[0]?.id ?? "io", profili: resto.length ? resto : [PROFILO_VUOTO()] });
  }
  function segna(programma: ProgrammaId, data: string, esito: Esito) {
    cambia({ esami: [...p.esami.filter((e) => !(e.programma === programma && e.data === data)), { programma, data, esito }] });
  }
  async function calendario() {
    if (!oggi) return;
    const tutte = profili.flatMap((q) => cheCosaMiSpetta(q, oggi).filter((v) => v.prossimo && v.stato === "in-regola").map((v) => ({ nome: q.nome, programma: v.programma, prossimo: v.prossimo })));
    if (!tutte.length) {
      setFatto("vuoto");
      return;
    }
    try {
      await salvaFile("promemoria-screening-cura-privata.ics", new Blob([buildScreeningIcs(tutte, discreto)], { type: "text/calendar;charset=utf-8" }));
      setFatto("ok");
    } catch {
      setFatto("no");
    }
  }

  return (
    <div className="scr-spetta" data-testid="che-cosa-mi-spetta" data-pronto={pronto ? "1" : "0"}>
      <div className="ss-box scr-noprint">
        <div className="scr-chi" role="tablist" aria-label="Per chi">
          {profili.map((q) => (
            <button key={q.id} type="button" role="tab" aria-selected={q.id === p.id} className="st-chip st-chip-pic" onClick={() => setReg({ ...reg, attivo: q.id })} data-testid={`profilo-${q.id === "io" ? "io" : q.nome}`}>
              {q.id === "io" ? "Per me" : q.nome}
            </button>
          ))}
        </div>
        <div className="scr-nuovo">
          <label htmlFor={`${id}-nuovo`} className="scr-lab">
            Aggiungi un familiare
          </label>
          <div className="scr-riga">
            <input id={`${id}-nuovo`} value={nuovoNome} maxLength={24} onChange={(e) => setNuovoNome(e.target.value)} placeholder="Mamma, papà, Giulia…" data-testid="profilo-nuovo-nome" />
            <button type="button" className="ss-btn ss-btn-line" onClick={aggiungiProfilo} disabled={!nuovoNome.trim()} data-testid="profilo-nuovo-via">
              <UserPlus aria-hidden /> Aggiungi
            </button>
          </div>
        </div>

        <div className="scr-campi">
          <label htmlFor={`${id}-anno`} className="scr-lab">
            Anno di nascita
            <input
              id={`${id}-anno`}
              inputMode="numeric"
              autoComplete="off"
              value={annoTxt}
              placeholder="1972"
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "").slice(0, 4);
                cambia({ nascita: v.length === 4 ? Number(v) : v ? Number(v) : null });
              }}
              data-testid="spetta-anno"
            />
          </label>
          <label htmlFor={`${id}-reg`} className="scr-lab">
            Regione
            <select id={`${id}-reg`} value={p.regione} onChange={(e) => cambia({ regione: e.target.value as ProfiloScreening["regione"] })} data-testid="spetta-regione">
              <option value="lombardia">Lombardia</option>
              <option value="altra">Un&apos;altra Regione</option>
            </select>
          </label>
        </div>
        {annoTxt.length === 4 && !etaOk ? (
          <p role="alert" className="field-error">
            Scrivi un anno tra il {(adesso?.getFullYear() ?? 2026) - 110} e il {annoMax}.
          </p>
        ) : null}

        <fieldset className="ss-gr">
          <legend>Sesso registrato all&apos;anagrafe sanitaria</legend>
          <div className="st-scelte">
            {(["donna", "uomo", "non-dico"] as const).map((s) => (
              <button key={s} type="button" className="st-chip" aria-pressed={p.sesso === s} onClick={() => cambia({ sesso: s })} data-testid={`spetta-sesso-${s}`}>
                {s === "donna" ? "Donna" : s === "uomo" ? "Uomo" : "Non dico"}
              </button>
            ))}
          </div>
        </fieldset>

        {p.sesso !== "uomo" && p.regione === "lombardia" && eta !== null && eta >= 22 && eta <= 29 ? (
          <fieldset className="ss-gr">
            <legend>Vaccino anti-HPV fatto entro i 15 anni?</legend>
            <div className="st-scelte">
              {(["si", "no", "non-so"] as const).map((s) => (
                <button key={s} type="button" className="st-chip" aria-pressed={p.vaccinoHpv15 === s} onClick={() => cambia({ vaccinoHpv15: s })}>
                  {s === "si" ? "Sì" : s === "no" ? "No" : "Non so"}
                </button>
              ))}
            </div>
          </fieldset>
        ) : null}

        <details className="scr-piu">
          <summary>Fumo e familiari (facoltativo)</summary>
          <label className="st-toggle">
            <input type="checkbox" checked={p.fumoForte} onChange={(e) => cambia({ fumoForte: e.target.checked })} data-testid="spetta-fumo" />
            Fumo, o ho fumato, tanto e per molti anni
          </label>
          {FAMILIARI.map((f) => (
            <label key={f.id} className="st-toggle">
              <input type="checkbox" checked={p.familiari.includes(f.id)} onChange={(e) => cambia({ familiari: e.target.checked ? [...p.familiari, f.id] : p.familiari.filter((x) => x !== f.id) })} data-testid={`spetta-fam-${f.id}`} />
              {f.t}
            </label>
          ))}
        </details>
        <p className="ss-nota">Resta solo su questo telefono: non lo riceviamo noi. Vale per i programmi pubblici; conta sempre quello che scrive la lettera della tua ATS o ASL.</p>
      </div>

      {etaOk && oggi ? (
        <div className="scr-ris" aria-live="polite">
          <p className="scr-ris-t">
            {p.id === "io" ? "Per te" : `Per ${p.nome}`}, oggi: <b>{voci.filter((v) => v.stato === "ora").length}</b> da fare, <b>{voci.filter((v) => v.stato === "in-regola" || v.stato === "fatto").length}</b> in regola, <b>{voci.filter((v) => v.stato === "chiedi" || v.stato === "richiamo").length}</b> da chiedere
          </p>
          {voci.length === 0 ? (
            <p className="ss-nota" data-testid="spetta-vuoto">
              Alla tua età non ci sono programmi di screening organizzati. Gli esami di cui parlare con il medico sono negli{" "}
              <Link prefetch={false} href="/prevenzione/esami-di-base">
                esami di base
              </Link>
              .
            </p>
          ) : (
            <ul className="scr-voci" data-testid="spetta-voci">
              {voci.map((v) => (
                <li key={`${v.programma}-${v.stato}`} className="scr-voce" data-stato={v.stato} data-programma={v.programma}>
                  <div className="scr-voce-h">
                    <span className={`scr-stato scr-stato-${STATO[v.stato].cls}`}>{STATO[v.stato].t}</span>
                    <p className="scr-voce-t">{PROGRAMMI[v.programma].nome}</p>
                  </div>
                  <p className="scr-voce-d">{v.testo}</p>
                  <dl className="scr-voce-dl">
                    {v.ogni ? (
                      <div>
                        <dt>Ogni quanto</dt>
                        <dd>{v.ogni}</dd>
                      </div>
                    ) : null}
                    {v.ultimo ? (
                      <div>
                        <dt>Ultimo segnato</dt>
                        <dd>
                          {meseItaliano(v.ultimo.data)}, {ESITO_T[v.ultimo.esito]}
                        </dd>
                      </div>
                    ) : null}
                    {v.prossimo && v.stato === "in-regola" ? (
                      <div>
                        <dt>Prossimo invito</dt>
                        <dd data-testid={`prossimo-${v.programma}`}>verso {meseItaliano(v.prossimo)}</dd>
                      </div>
                    ) : null}
                    {v.traAnni ? (
                      <div>
                        <dt>Tra</dt>
                        <dd>
                          {v.traAnni} {v.traAnni === 1 ? "anno" : "anni"}
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                  {v.nota ? <p className="scr-voce-nota">{v.nota}</p> : null}
                  <div className="scr-voce-az scr-noprint">
                    <Link prefetch={false} href={`/prevenzione/screening/${PROGRAMMI[v.programma].slug}`} className="ss-link">
                      Com&apos;è e che cosa vuol dire
                    </Link>
                    {v.stato !== "piu-avanti" && v.programma !== "polmone" ? <SegnaEsame voce={v} onSegna={segna} /> : null}
                  </div>
                </li>
              ))}
            </ul>
          )}

          {p.esami.length ? (
            <div className="scr-registro">
              <p className="ss-k">Il registro {p.id === "io" ? "dei tuoi esami" : `di ${p.nome}`}</p>
              <ul data-testid="registro-esami">
                {[...p.esami].sort((a, b) => b.data.localeCompare(a.data)).map((e) => (
                  <li key={`${e.programma}-${e.data}`}>
                    <span>
                      <b>{meseItaliano(e.data)}</b> · {PROGRAMMI[e.programma].nome} · {ESITO_T[e.esito]}
                    </span>
                    <button type="button" className="ss-link scr-noprint" aria-label={`Togli ${PROGRAMMI[e.programma].nome} di ${meseItaliano(e.data)}`} onClick={() => cambia({ esami: p.esami.filter((x) => x !== e) })}>
                      <Trash2 aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="scr-az scr-noprint">
            <label className="st-toggle">
              <input type="checkbox" checked={!discreto} onChange={(e) => { setDiscreto(!e.target.checked); setFatto(null); }} />
              Scrivi il nome dell&apos;esame nel calendario
            </label>
            <div className="scr-az-b">
              <button type="button" className="ss-btn" onClick={calendario} data-testid="spetta-calendario">
                <CalendarPlus aria-hidden /> Promemoria nel calendario
              </button>
              <button type="button" className="ss-btn ss-btn-line" onClick={() => window.print()} data-testid="spetta-stampa">
                <Printer aria-hidden /> Foglio per il medico
              </button>
              {p.id !== "io" ? (
                <button type="button" className="ss-link" onClick={togliProfilo} data-testid="profilo-togli">
                  <Trash2 aria-hidden /> Togli {p.nome}
                </button>
              ) : null}
            </div>
            <p className="ss-nota" aria-live="polite">
              {fatto === "ok"
                ? "Fatto: apri il file e conferma nel calendario. Un avviso il giorno prima del mese del prossimo invito, per tutte le persone del registro."
                : fatto === "no"
                  ? "Questo browser non ha preparato il file. Puoi segnare la data a mano nel calendario."
                  : fatto === "vuoto"
                    ? "Per creare il promemoria segna prima l'ultimo esame fatto: così sappiamo quando torna il prossimo invito."
                    : discreto
                      ? "Nel calendario compare solo «Controllo da prenotare», senza il nome dell'esame."
                      : "Nel calendario compare il nome dell'esame."}
            </p>
          </div>

          <div className="scr-foglio" aria-hidden="true">
            <p className="scr-foglio-k">Cura Privata · Il registro degli screening</p>
            <p className="scr-foglio-t">
              {p.id === "io" ? "I miei screening" : `Gli screening di ${p.nome}`} · nascita {p.nascita} · {p.regione === "lombardia" ? "Lombardia" : "altra Regione"}
            </p>
            <p>Stampato il {adesso?.toLocaleDateString("it-IT")}. Le date sono quelle segnate a mano: il referto originale resta il riferimento.</p>
            <table>
              <thead>
                <tr>
                  <th>Screening</th>
                  <th>Ultimo segnato</th>
                  <th>Prossimo</th>
                </tr>
              </thead>
              <tbody>
                {PROGRAMMI_ORDINE.map((id) => voci.find((v) => v.programma === id)).filter((v): v is VoceSpetta => Boolean(v)).map((v) => (
                  <tr key={v.programma}>
                    <td>{PROGRAMMI[v.programma].nome}</td>
                    <td>{v.ultimo ? `${meseItaliano(v.ultimo.data)}, ${ESITO_T[v.ultimo.esito]}` : "—"}</td>
                    <td>{v.prossimo && v.stato === "in-regola" ? meseItaliano(v.prossimo) : STATO[v.stato].t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {p.familiari.length || p.fumoForte ? (
              <p>
                Da dire al medico: {[...p.familiari.map((f) => FAMILIARI.find((x) => x.id === f)!.t.toLowerCase()), ...(p.fumoForte ? ["forte fumatore o ex fumatore"] : [])].join("; ")}.
              </p>
            ) : null}
            <p className="scr-foglio-k">Domande per il medico</p>
            <ul>
              <li>Con la mia storia, gli screening della Regione bastano o servono controlli diversi?</li>
              <li>Ci sono esami di questo elenco che posso saltare o che devo anticipare?</li>
              <li>Che cosa faccio se l&apos;invito non arriva?</li>
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
