"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * 2/12/2026: su telefono la pagina Prezzi resta sotto le 7 schermate (scelta del 28/11). Le parti aggiunte per battere i
 * concorrenti stanno chiuse sotto i 640 px: il titolo stesso è il pulsante che le apre. Dal computer sono sempre aperte.
 * Nessun salto: il contenuto parte nascosto già dal server, con una classe.
 */
export function RipiegabileTelefono({ titolo, titoloId, children }: { titolo: string; titoloId: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <h2 id={titoloId} className="display-lg max-w-3xl max-sm:text-[1.625rem]">
        <span className="max-sm:hidden">{titolo}</span>
        <button
          type="button"
          className="flex min-h-11 w-full items-center justify-between gap-3 text-left sm:hidden"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          data-testid="convenienza-apri"
        >
          {titolo}
          <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mist text-teal">
            <ChevronDown className={`h-6 w-6 transition-transform ${open ? "rotate-180" : ""}`} />
          </span>
        </button>
      </h2>
      <div id={id} className={open ? "" : "max-sm:hidden"}>
        {children}
      </div>
    </>
  );
}
