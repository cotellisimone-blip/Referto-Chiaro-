/**
 * Simboli della sezione «Esami di base». Stesso disegno di quelli di «Segui un genitore», screening, sonno e stress:
 * tratto su 32 × 32, una campitura leggera, usati con <Ic id="ea-…" />.
 */
export function EsamiSimboli() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      {/* Non faccio esami da anni: il calendario con l'orologio sopra. */}
      <symbol id="hb-i-ea-anni" viewBox="0 0 32 32">
        <path d="M3 10a4 4 0 0 1 4-4h15a4 4 0 0 1 4 4v2H3z" fill="currentColor" fillOpacity=".2" />
        <path d="M26 13.500V10a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v12a4 4 0 0 0 4 4h6.500M3 12h23M9 3v5M20 3v5M8 17h2.500M8 21h2.500" />
        <circle cx="22" cy="22" r="7" fill="currentColor" fillOpacity=".18" />
        <circle cx="22" cy="22" r="7" />
        <path d="M22 18v4.300l2.800 1.700" />
      </symbol>
      {/* Ho compiuto 40 anni: il numero in un tondo. */}
      <symbol id="hb-i-ea-40" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="13" fill="currentColor" fillOpacity=".16" />
        <circle cx="16" cy="16" r="13" />
        <path d="M12.500 10.800 7.800 18h7M12.500 10.800v10.400" />
        <ellipse cx="21" cy="16" rx="3.300" ry="5.200" />
      </symbol>
      {/* Diabete o colesterolo in famiglia: un piccolo albero di famiglia con una goccia. */}
      <symbol id="hb-i-ea-famiglia" viewBox="0 0 32 32">
        <circle cx="16" cy="7" r="4" fill="currentColor" fillOpacity=".18" />
        <circle cx="16" cy="7" r="4" />
        <path d="M16 11v4.500M8 19v-3.500h16v1.500" />
        <circle cx="8" cy="23.500" r="4" />
        <path d="M24 17.500c2.600 3.200 4 5.200 4 7a4 4 0 0 1-8 0c0-1.800 1.400-3.800 4-7z" fill="currentColor" fillOpacity=".32" />
        <path d="M24 17.500c2.600 3.200 4 5.200 4 7a4 4 0 0 1-8 0c0-1.800 1.400-3.800 4-7z" />
      </symbol>
      {/* Sono sempre stanco: la batteria quasi scarica, in piedi, con la «z» del sonno. */}
      <symbol id="hb-i-ea-stanco" viewBox="0 0 32 32">
        <rect x="5" y="8" width="13" height="21" rx="3.500" fill="currentColor" fillOpacity=".14" />
        <rect x="5" y="8" width="13" height="21" rx="3.500" />
        <path d="M9.500 4.500h4" />
        <rect x="8.500" y="21.500" width="6" height="4" rx="1" fill="currentColor" />
        <path d="M22 5h6.500L22 13h6.500" />
      </symbol>
      {/* Prendo medicine ogni giorno: una capsula e una compressa. */}
      <symbol id="hb-i-ea-farmaci" viewBox="0 0 32 32">
        <g transform="rotate(-40 13 13)">
          <path d="M13 8h6a5 5 0 0 1 0 10h-6z" fill="currentColor" fillOpacity=".28" />
          <rect x="2" y="8" width="22" height="10" rx="5" />
          <path d="M13 8v10" />
        </g>
        <circle cx="23" cy="23.500" r="5.500" fill="currentColor" fillOpacity=".16" />
        <circle cx="23" cy="23.500" r="5.500" />
        <path d="M19.600 21.600l6.800 3.800" />
      </symbol>
      {/* Il giorno del prelievo: la provetta con il tappo e una goccia. */}
      <symbol id="hb-i-ea-prelievo" viewBox="0 0 32 32">
        <path d="M7.500 16.500h8V25a4 4 0 0 1-8 0z" fill="currentColor" fillOpacity=".22" />
        <rect x="5.500" y="3" width="12" height="5" rx="1.800" fill="currentColor" fillOpacity=".32" />
        <rect x="5.500" y="3" width="12" height="5" rx="1.800" />
        <path d="M7.500 8v17a4 4 0 0 0 8 0V8M7.500 16.500h8" />
        <path d="M24 11.500c2.900 3.600 4.500 5.900 4.500 8a4.500 4.500 0 0 1-9 0c0-2.100 1.600-4.400 4.500-8z" fill="currentColor" fillOpacity=".18" />
        <path d="M24 11.500c2.900 3.600 4.500 5.900 4.500 8a4.500 4.500 0 0 1-9 0c0-2.100 1.600-4.400 4.500-8z" />
      </symbol>
      {/* Come si prenota: la ricetta con il codice a barre. */}
      <symbol id="hb-i-ea-prenota" viewBox="0 0 32 32">
        <rect x="5" y="3" width="22" height="26" rx="3.500" fill="currentColor" fillOpacity=".14" />
        <rect x="5" y="3" width="22" height="26" rx="3.500" />
        <path d="M10 9h7M10 14v6.500M13.300 14v6.500M16 14v6.500M19.300 14v6.500M22 14v6.500M10 25h12" />
      </symbol>
      {/* Quanto costa: la moneta con l'euro e lo scontrino dietro. */}
      <symbol id="hb-i-ea-costi" viewBox="0 0 32 32">
        <path d="M17 8.500V3h12v17.500l-2.200-1.500-2.200 1.500" />
        <path d="M21.500 8h3.500M23.500 12.500H25" />
        <circle cx="12.500" cy="19" r="9.500" fill="currentColor" fillOpacity=".18" />
        <circle cx="12.500" cy="19" r="9.500" />
        <path d="M16.200 15.800a4.500 4.500 0 1 0 0 6.400M7 17.800h6M7 20.300h5" />
      </symbol>
      {/* Dopo il prelievo: il referto che arriva sul telefono. */}
      <symbol id="hb-i-ea-dopo" viewBox="0 0 32 32">
        <rect x="7" y="4" width="17" height="25" rx="3.500" fill="currentColor" fillOpacity=".14" />
        <path d="M18.500 4H10.500A3.500 3.500 0 0 0 7 7.500v18a3.500 3.500 0 0 0 3.500 3.500h10a3.500 3.500 0 0 0 3.500-3.500V12" />
        <path d="M11 12.500h6M11 16.500h9M11 20.500h9M14 25h3" />
        <circle cx="24.500" cy="6" r="3.500" fill="currentColor" />
      </symbol>
      {/* Esami che non servono a tutti: la provetta e il segno meno. */}
      <symbol id="hb-i-ea-non-servono" viewBox="0 0 32 32">
        <path d="M6.500 16.500h8V25a4 4 0 0 1-8 0z" fill="currentColor" fillOpacity=".22" />
        <rect x="4.500" y="3" width="12" height="5" rx="1.800" />
        <path d="M6.500 8v17a4 4 0 0 0 8 0V8M6.500 16.500h8" />
        <circle cx="23.500" cy="20" r="6" fill="currentColor" fillOpacity=".18" />
        <circle cx="23.500" cy="20" r="6" />
        <path d="M20.800 20h5.400" />
      </symbol>
      {/* Troppi esami, falsi allarmi: la campanella con l'asterisco del referto. */}
      <symbol id="hb-i-ea-allarmi" viewBox="0 0 32 32">
        <path d="M16 3.500A8.500 8.500 0 0 0 7.500 12v5.500L5 22.500h22l-2.500-5V12A8.500 8.500 0 0 0 16 3.500z" fill="currentColor" fillOpacity=".16" />
        <path d="M16 3.500A8.500 8.500 0 0 0 7.500 12v5.500L5 22.500h22l-2.500-5V12A8.500 8.500 0 0 0 16 3.500zM13 26a3.200 3.200 0 0 0 6 0" />
        <path d="M16 9v8M12.500 11l7 4M19.500 11l-7 4" />
      </symbol>
      {/* I tuoi esami di base: il foglio con le voci spuntate. */}
      <symbol id="hb-i-ea-piano" viewBox="0 0 32 32">
        <rect x="5" y="5" width="22" height="24" rx="3.500" fill="currentColor" fillOpacity=".14" />
        <rect x="5" y="5" width="22" height="24" rx="3.500" />
        <rect x="11.500" y="2.500" width="9" height="5" rx="1.800" fill="currentColor" fillOpacity=".45" />
        <rect x="11.500" y="2.500" width="9" height="5" rx="1.800" />
        <path d="M9.500 14.500l1.800 1.800 2.900-3.500M18 14.500h5M9.500 22l1.800 1.800 2.900-3.500M18 22h5" />
      </symbol>
      {/* Gli screening gratuiti: lo scudo con la spunta. */}
      <symbol id="hb-i-ea-screening" viewBox="0 0 32 32">
        <path d="M16 3l11 4v8c0 6.500-4.500 11.500-11 14C9.500 26.500 5 21.500 5 15V7z" fill="currentColor" fillOpacity=".16" />
        <path d="M16 3l11 4v8c0 6.500-4.500 11.500-11 14C9.500 26.500 5 21.500 5 15V7zM11 15.500l3.500 3.500 6.500-7" />
      </symbol>
      {/* Il laboratorio (nel disegno del viaggio del campione): la beuta. */}
      <symbol id="hb-i-ea-lab" viewBox="0 0 32 32">
        <path d="M9.800 20h12.400l2.900 5.200A2.500 2.500 0 0 1 22.900 29H9.100a2.500 2.500 0 0 1-2.200-3.800z" fill="currentColor" fillOpacity=".22" />
        <path d="M12 3h8M13.500 3v9.500L6.900 25.200A2.500 2.500 0 0 0 9.100 29h13.800a2.500 2.500 0 0 0 2.200-3.800L18.500 12.500V3M9.800 20h12.400" />
      </symbol>
      {/* Capirlo riga per riga (nel disegno del viaggio del campione): le righe e la lente. */}
      <symbol id="hb-i-ea-righe" viewBox="0 0 32 32">
        <path d="M4 6h18M4 12h9M4 18h6M4 24h8" />
        <circle cx="20" cy="18" r="6.500" fill="currentColor" fillOpacity=".18" />
        <circle cx="20" cy="18" r="6.500" />
        <path d="M24.800 22.800 29 27" />
      </symbol>
    </svg>
  );
}
