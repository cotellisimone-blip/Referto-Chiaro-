"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, BellRing, CalendarClock, CircleCheck, CircleHelp } from "lucide-react";
import { calendarioPerEta, type Sesso } from "@/content/calendario-prevenzione";

const PER: Record<string, string> = { donna: "per le donne", uomo: "per gli uomini", "non-dico": "per tutti" };

/** S5: scegli età e, se vuoi, il sesso: vedi gli screening gratuiti di adesso e quelli che arriveranno. */
export function CalendarioPrevenzione() {
  const id = useId();
  const [eta, setEta] = useState("");
  const [sesso, setSesso] = useState<Sesso>("non-dico");
  const n = Number(eta);
  const valid = eta.trim() !== "" && Number.isInteger(n) && n >= 18 && n <= 99;
  const voci = valid ? calendarioPerEta(n, sesso) : [];
  return (
    <div data-testid="calendario-prevenzione">
      <div className="form-card max-w-2xl">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-eta`} className="field-label">
              Quanti anni hai?
            </label>
            <input id={`${id}-eta`} className="field-input max-w-32" inputMode="numeric" value={eta} onChange={(e) => setEta(e.target.value.replace(/\D/g, "").slice(0, 2))} placeholder="52" />
          </div>
          <fieldset>
            <legend className="field-label">Sei (facoltativo)</legend>
            <div className="mt-1 flex flex-wrap gap-x-5 gap-y-2">
              {(["donna", "uomo", "non-dico"] as const).map((v) => (
                <label key={v} className="field-check min-h-11">
                  <input type="radio" name={`${id}-sesso`} checked={sesso === v} onChange={() => setSesso(v)} />
                  <span>{v === "non-dico" ? "Preferisco non dirlo" : v === "donna" ? "Donna" : "Uomo"}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <p className="mt-3 text-base text-muted">Non salviamo niente: il calcolo avviene sul tuo telefono.</p>
      </div>

      {eta && !valid ? (
        <p role="alert" className="field-error mt-4">
          Scrivi un&apos;età tra 18 e 99 anni.
        </p>
      ) : null}

      {valid ? (
        <div className="mt-6 max-w-3xl" aria-live="polite">
          {voci.length === 0 ? (
            <p className="text-[1.125rem] text-ink" data-testid="calendario-vuoto">
              Per la tua età non ci sono programmi di screening organizzati. Gli esami di cui parlare con il tuo medico li trovi negli{" "}
              <Link href="/prevenzione/esami-di-base" className="link font-semibold">
                esami di base
              </Link>
              .
            </p>
          ) : (
            <ul className="grid gap-3" data-testid="calendario-voci">
              {voci.map(({ programma: p, stato, traAnni }) => {
                const Icon = stato === "ora" ? CircleCheck : stato === "forse-ora" ? CircleHelp : CalendarClock;
                return (
                  <li key={p.id} className="tile-card" data-stato={stato} data-programma={p.id}>
                    <span aria-hidden className="tile-ico">
                      <Icon />
                    </span>
                    <div className="min-w-0">
                      <p className="tile-card-title">
                        {p.nome} · {p.ogni}
                      </p>
                      <p className="tile-card-text">
                        {stato === "ora"
                          ? `Gratuito alla tua età, ${PER[p.per.length > 1 ? "non-dico" : p.per[0]]}, dai ${p.da} ai ${p.a} anni.`
                          : stato === "forse-ora"
                            ? `Alcune Regioni lo offrono gratis anche alla tua età (dai ${p.daRegioni ?? p.da} ai ${p.aRegioni ?? p.a} anni): chiedi alla tua ASL o ATS.`
                            : `Tra ${traAnni} ${traAnni === 1 ? "anno" : "anni"}: dai ${p.daRegioni ?? p.da} anni, ${PER[p.per.length > 1 ? "non-dico" : p.per[0]]}.`}{" "}
                        {stato !== "piu-avanti" ? p.come : ""}
                      </p>
                      <Link href={p.guida} className="link mt-2 inline-flex min-h-11 items-center font-semibold">
                        Che cos&apos;è <ArrowRight aria-hidden className="ml-1 h-4 w-4" />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="mt-5 flex items-start gap-2.5 text-[1.0625rem] text-ink-soft">
            <BellRing aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
            <span>
              Vuoi ricordartelo?{" "}
              <Link href="/accedi?next=/area-personale/promemoria" className="link font-semibold">
                Aggiungi un promemoria nel tuo spazio
              </Link>
              : ti scriviamo qualche giorno prima, senza dettagli sulla tua salute.
            </span>
          </p>
        </div>
      ) : null}
    </div>
  );
}
