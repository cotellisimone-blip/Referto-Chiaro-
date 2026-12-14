"use client";

import Link from "next/link";
import { Ic } from "@/components/home-b/simboli";
import { useLocale } from "@/components/strumenti-salute/memoria";

/**
 * Avanzamento del percorso alimentazione (11/12/2026): le prove spuntate e le tappe finite restano SOLO su questo
 * telefono (localStorage), come gli altri strumenti gratuiti. Niente account, niente invio a noi.
 */
const CHIAVE = "cp-alimentazione-percorso";
type Stato = { spunte: Record<string, number[]>; fatte: string[] };
const VUOTO: Stato = { spunte: {}, fatte: [] };

export function ProveTappa({ slug, numero, prova, prossima }: { slug: string; numero: number; prova: string[]; prossima: { href: string; porta: string } | null }) {
  const [s, setS, pronto] = useLocale<Stato>(CHIAVE, VUOTO);
  const spunte = s.spunte[slug] ?? [];
  const fatta = s.fatte.includes(slug);
  const tocca = (i: number) => {
    const nuove = spunte.includes(i) ? spunte.filter((x) => x !== i) : [...spunte, i].sort();
    setS({ ...s, spunte: { ...s.spunte, [slug]: nuove } });
  };
  const segna = () => setS({ ...s, fatte: fatta ? s.fatte.filter((x) => x !== slug) : [...s.fatte, slug] });
  return (
    <div className="al-prove" data-pronto={pronto ? "1" : "0"}>
      <ul className="al-spunte">
        {prova.map((p, i) => (
          <li key={p}>
            <label className="al-spunta">
              <input type="checkbox" checked={spunte.includes(i)} onChange={() => tocca(i)} />
              <span>{p}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="al-prove-azioni">
        <button type="button" className={fatta ? "ht-btn ht-btn-line" : "ht-btn"} onClick={segna} aria-pressed={fatta} data-testid="tappa-fatta">
          {fatta ? `Tappa ${numero} fatta · annulla` : `Ho finito la tappa ${numero}`}
        </button>
        {prossima ? (
          <Link prefetch={false} href={prossima.href} className="ht-btn ht-btn-line">
            Prossima: {prossima.porta} <Ic id="go" className="ht-ic" />
          </Link>
        ) : null}
      </div>
      <p className="al-nota-tel">Le spunte restano solo su questo telefono: non le riceviamo e non serve un account.</p>
    </div>
  );
}

export type TappaBreve = { slug: string; numero: number; porta: string; riga: string; icona: string; href: string };

export function MappaPercorso({ tappe }: { tappe: TappaBreve[] }) {
  const [s, , pronto] = useLocale<Stato>(CHIAVE, VUOTO);
  const fatte = tappe.filter((t) => s.fatte.includes(t.slug)).length;
  const prossima = tappe.find((t) => !s.fatte.includes(t.slug)) ?? null;
  return (
    <div className="al-mappa" data-pronto={pronto ? "1" : "0"}>
      <div className="al-avanz" aria-live="polite">
        <p className="al-avanz-t">
          {fatte === 0 ? "Non hai ancora cominciato" : fatte === tappe.length ? "Hai finito tutte le tappe" : fatte === 1 ? `Hai finito 1 tappa su ${tappe.length}` : `Hai finito ${fatte} tappe su ${tappe.length}`}
        </p>
        <div className="al-barra" role="progressbar" aria-valuemin={0} aria-valuemax={tappe.length} aria-valuenow={fatte} aria-label="Tappe finite">
          <span style={{ width: `${(fatte / tappe.length) * 100}%` }} />
        </div>
        {prossima ? (
          <Link prefetch={false} href={prossima.href} className="ht-btn" data-testid="percorso-prossima">
            {fatte === 0 ? "Comincia dalla tappa 1" : `Continua: tappa ${prossima.numero}`} <Ic id="go" className="ht-ic" />
          </Link>
        ) : null}
      </div>
      <ol className="al-tappe">
        {tappe.map((t) => {
          const ok = s.fatte.includes(t.slug);
          const ora = prossima?.slug === t.slug;
          return (
            <li key={t.slug} data-stato={ok ? "fatta" : ora ? "ora" : "dopo"}>
              <Link prefetch={false} href={t.href} className="al-tappa">
                <span className="al-tappa-n" aria-hidden="true">
                  {ok ? "✓" : t.numero}
                </span>
                <span className="al-tappa-txt">
                  <span className="al-tappa-k">
                    Settimana {t.numero}
                    {ok ? " · fatta" : ora ? " · la prossima" : ""}
                  </span>
                  <span className="al-tappa-t">{t.porta}</span>
                  <span className="al-tappa-d">{t.riga}</span>
                </span>
                <span className="al-tappa-ico" aria-hidden="true">
                  <Ic id={t.icona} />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
