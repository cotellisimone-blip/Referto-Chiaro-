"use client";
import "@/components/report/report.css";

import { useState } from "react";
import { BookOpen, Ruler, SlidersHorizontal } from "lucide-react";
import { itemGlance, segnoDelLaboratorio } from "@/domain/reporting/glance";
import { spiegaUnita } from "@/domain/reporting/dopo-il-referto";
import { PositionLabel, RangeBar } from "@/components/report/explanation-view";
import { Ascolta } from "@/components/report/ascolta";

/**
 * «Una lettura in tre livelli» (15/12/2026): la stessa scheda del report, sui tre valori INVENTATI dell'esempio del sito.
 * Frase, barra e unità escono dagli stessi calcoli del report vero (glance.ts, dopo-il-referto.ts); le definizioni e i
 * fattori sono quelli generali delle guide.
 */
const ESEMPI = [
  {
    id: "ldl",
    nome: "Colesterolo LDL",
    v: "134",
    u: "mg/dL",
    r: "< 115",
    riga: "Colesterolo LDL   134   mg/dL   < 115   *",
    def: "Il colesterolo che viaggia nel sangue dentro le particelle LDL. È uno dei numeri che il medico guarda per farsi un’idea del cuore e dei vasi, insieme a pressione, fumo, età e glicemia.",
    fattori: ["Una cena abbondante o alcol la sera prima", "Una malattia recente o un intervento", "Alcune medicine"],
  },
  {
    id: "ferritina",
    nome: "Ferritina",
    v: "14",
    u: "ng/mL",
    r: "30 - 400",
    riga: "Ferritina   14   ng/mL   30 - 400   *",
    def: "La proteina che conserva il ferro nel corpo: il suo numero dà un’idea delle scorte di ferro. Il medico la legge insieme all’emocromo.",
    fattori: ["Un’infiammazione o un’infezione in corso", "Il ciclo mestruale abbondante", "Una donazione di sangue recente"],
  },
  {
    id: "glicemia",
    nome: "Glicemia",
    v: "92",
    u: "mg/dL",
    r: "70 - 99",
    riga: "Glicemia   92   mg/dL   70 - 99",
    def: "Lo zucchero (glucosio) nel sangue al momento del prelievo. Di solito si misura a digiuno.",
    fattori: ["Mangiare o bere qualcosa di diverso dall’acqua prima del prelievo", "Una notte insonne o uno stress forte", "Alcuni farmaci, come il cortisone"],
  },
] as const;

export function TreLivelli() {
  const [sel, setSel] = useState<(typeof ESEMPI)[number]["id"]>("ldl");
  const e = ESEMPI.find((x) => x.id === sel)!;
  const g = itemGlance({ originalValueExact: e.v, originalReferenceExact: e.r, originalUnitExact: e.u });
  const segno = segnoDelLaboratorio(e.riga);
  const unita = spiegaUnita(e.u);
  return (
    <div className="cx-tre" data-testid="tre-livelli">
      <div className="cx-tabs" role="tablist" aria-label="Scegli un valore di esempio">
        {ESEMPI.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={x.id === sel} aria-controls="cx-tre-panel" onClick={() => setSel(x.id)} className="cx-tab">
            {x.nome}
            <span className="tabular">
              {x.v} {x.u}
            </span>
          </button>
        ))}
      </div>
      <div id="cx-tre-panel" role="tabpanel" className="cx-tre-card">
        <span className="cx-esempio">Esempio · valori inventati</span>
        <ol className="cx-livelli">
          <li>
            <span className="cx-liv-n">1</span>
            <div className="min-w-0">
              <p className="cx-liv-k">La frase · sempre in vista</p>
              <div className="cx-liv-top">
                <b>{e.nome}</b>
                <span className="tabular">
                  {e.v} <small>{e.u}</small>
                </span>
              </div>
              <RangeBar glance={g} className="mt-3" />
              <p className="cx-frase">{g.frase}</p>
              <div className="cx-liv-foot">
                <PositionLabel glance={g} />
                <Ascolta testo={`${e.nome}. ${g.frase}`} etichetta="Ascolta" />
              </div>
              {segno ? <p className="cx-segno">Sul foglio il laboratorio ha messo accanto a questo valore il segno «{segno}»: lo ripetiamo così com’è.</p> : null}
            </div>
          </li>
          <li>
            <span className="cx-liv-n">2</span>
            <div className="min-w-0">
              <p className="cx-liv-k">
                <BookOpen aria-hidden className="tm-ic" /> Che cosa misura
              </p>
              <p className="cx-liv-d">{e.def}</p>
            </div>
          </li>
          <li>
            <span className="cx-liv-n">3</span>
            <div className="min-w-0">
              <p className="cx-liv-k">
                <SlidersHorizontal aria-hidden className="tm-ic" /> Per saperne di più
              </p>
              {unita ? (
                <p className="cx-liv-d">
                  <Ruler aria-hidden className="tm-ic cx-inl" /> <b>{e.u}</b> vuol dire {unita}.
                </p>
              ) : null}
              <p className="cx-liv-d">Che cosa può cambiare il numero, in generale: {e.fattori.map((f) => f.charAt(0).toLowerCase() + f.slice(1)).join("; ")}.</p>
            </div>
          </li>
        </ol>
        <p className="cx-tre-note">È un confronto tra numeri, non un giudizio: che cosa significa per te lo dice il medico.</p>
      </div>
    </div>
  );
}
