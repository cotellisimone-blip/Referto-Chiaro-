/**
 * Simboli della sezione stress (11/12/2026). Stesso disegno di quelli del sonno e delle malattie: tratto su 32 × 32, una
 * campitura leggera, usati con <Ic id="st-…" />.
 */
export function StressSimboli() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      {/* Portatile chiuso a metà, con la luna: staccare la sera. */}
      <symbol id="hb-i-st-staccare" viewBox="0 0 32 32">
        <path d="M6 22V9.5A1.5 1.5 0 0 1 7.5 8h13A1.5 1.5 0 0 1 22 9.5V22" fill="currentColor" fillOpacity=".16" />
        <path d="M6 22V9.5A1.5 1.5 0 0 1 7.5 8h13A1.5 1.5 0 0 1 22 9.5V22M3 22h22l-1.5 3h-19z" />
        <path d="M27 4.5a4 4 0 1 0 2.5 6.5 3.4 3.4 0 0 1-2.5-6.5z" />
      </symbol>
      {/* Testa con i pensieri che girano. */}
      <symbol id="hb-i-st-pensieri" viewBox="0 0 32 32">
        <path d="M9 27v-4.5a9 9 0 1 1 12.5-8.3l2 4h-2.5V22a2 2 0 0 1-2 2h-3v3" fill="currentColor" fillOpacity=".14" />
        <path d="M9 27v-4.5a9 9 0 1 1 12.5-8.3l2 4h-2.5V22a2 2 0 0 1-2 2h-3v3" />
        <path d="M11 12.5a3 3 0 1 1 3 3M15.5 9.5l1.6-1.4" />
      </symbol>
      {/* Clessidra e foglio: l'attesa del referto. */}
      <symbol id="hb-i-st-attesa" viewBox="0 0 32 32">
        <path d="M5 4h10M5 28h10M6.5 4c0 6 7 6 7 12s-7 6-7 12M13.5 4c0 6-7 6-7 12s7 6 7 12" />
        <path d="M8 26c0-2.2 4-2.2 4 0z" fill="currentColor" fillOpacity=".3" />
        <rect x="18" y="8" width="10" height="16" rx="2" fill="currentColor" fillOpacity=".16" />
        <path d="M18 10a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2zM21 13h4M21 17h4M21 21h2" />
      </symbol>
      {/* Due mani che sostengono un cuore. */}
      <symbol id="hb-i-st-cura" viewBox="0 0 32 32">
        <path d="M16 16.5s-5-3-5-6.5a2.8 2.8 0 0 1 5-1.7 2.8 2.8 0 0 1 5 1.7c0 3.5-5 6.5-5 6.5z" fill="currentColor" fillOpacity=".22" />
        <path d="M16 16.5s-5-3-5-6.5a2.8 2.8 0 0 1 5-1.7 2.8 2.8 0 0 1 5 1.7c0 3.5-5 6.5-5 6.5z" />
        <path d="M3 18l5 2.5c2 1 4 1 6 0l4-2M29 18l-5 2.5M8 20.5 6 27M24 20.5 26 27M14 20.5h4" />
      </symbol>
      {/* Busto con collo e spalle tesi. */}
      <symbol id="hb-i-st-corpo" viewBox="0 0 32 32">
        <circle cx="16" cy="8" r="4.5" fill="currentColor" fillOpacity=".16" />
        <circle cx="16" cy="8" r="4.5" />
        <path d="M6 28v-6a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v6" />
        <path d="M9.5 17.5 7 14.5M22.5 17.5l2.5-3M12.5 12.5l-1.5-1.5M19.5 12.5l1.5-1.5" />
      </symbol>
      {/* Batteria quasi scarica. */}
      <symbol id="hb-i-st-batteria" viewBox="0 0 32 32">
        <rect x="3.5" y="10" width="22" height="12" rx="3" />
        <path d="M28.5 14v4" />
        <rect x="6.5" y="13" width="4" height="6" rx="1" fill="currentColor" fillOpacity=".4" stroke="none" />
        <path d="M17 7.5 14 16h4l-3 8.5" />
      </symbol>
      {/* Calendario di due settimane con le spunte. */}
      <symbol id="hb-i-st-settimane" viewBox="0 0 32 32">
        <rect x="4" y="6" width="24" height="22" rx="4" fill="currentColor" fillOpacity=".14" />
        <path d="M4 12h24M10 3.5v5M22 3.5v5M8.5 17l1.6 1.6 3-3M8.5 23l1.6 1.6 3-3M17 17h6M17 23h4" />
      </symbol>
      {/* Tre cerchi che si sovrappongono: stress, ansia, burnout. */}
      <symbol id="hb-i-st-tre" viewBox="0 0 32 32">
        <circle cx="12" cy="12" r="7" fill="currentColor" fillOpacity=".12" />
        <circle cx="20" cy="12" r="7" />
        <circle cx="16" cy="19.5" r="7" fill="currentColor" fillOpacity=".12" />
        <circle cx="12" cy="12" r="7" />
        <circle cx="16" cy="19.5" r="7" />
      </symbol>
      {/* Un'onda che si alza e poi si calma. */}
      <symbol id="hb-i-st-onda" viewBox="0 0 32 32">
        <path d="M3 22c3 0 4-14 7-14s3.5 12 6 12 3-6 5.5-6 3 4 4.5 4H29" />
        <path d="M3 27h26" />
        <circle cx="10" cy="8" r="2" fill="currentColor" fillOpacity=".3" stroke="none" />
      </symbol>
      {/* Vasetto con il punto interrogativo. */}
      <symbol id="hb-i-st-vasetto" viewBox="0 0 32 32">
        <rect x="8" y="9" width="16" height="19" rx="4" fill="currentColor" fillOpacity=".16" />
        <path d="M8 13a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4zM10 4h12v5H10z" />
        <path d="M13.5 16.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5M16 23.5v.1" />
      </symbol>
      {/* Mano tesa. */}
      <symbol id="hb-i-st-mano" viewBox="0 0 32 32">
        <path d="M4 20l6-4c2-1.3 4-1.3 6 0l5 3a2 2 0 0 1-2 3.5l-5-1.5" fill="currentColor" fillOpacity=".14" />
        <path d="M4 20l6-4c2-1.3 4-1.3 6 0l5 3a2 2 0 0 1-2 3.5l-5-1.5M4 27h9l9-4 6-5a2 2 0 0 0-2.8-2.8L21 19" />
        <circle cx="22" cy="8" r="4" />
        <path d="M22 6v4M20 8h4" />
      </symbol>
      {/* Foglio con le crocette: autovalutazione. */}
      <symbol id="hb-i-st-test" viewBox="0 0 32 32">
        <rect x="6" y="4" width="20" height="24" rx="3" fill="currentColor" fillOpacity=".14" />
        <path d="M6 7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3zM10 11l1.6 1.6 3-3M10 18l1.6 1.6 3-3M18 11h4M18 18h4M10 24h12" />
      </symbol>
      {/* Respiro: cerchio con le onde. */}
      <symbol id="hb-i-st-respiro" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="5" fill="currentColor" fillOpacity=".3" stroke="none" />
        <circle cx="16" cy="16" r="9" />
        <circle cx="16" cy="16" r="13" strokeDasharray="2 3" />
      </symbol>
      {/* Telefono con il cuore: chi ascolta. */}
      <symbol id="hb-i-st-telefono" viewBox="0 0 32 32">
        <path d="M9 4h4l2 6-3 2a14 14 0 0 0 8 8l2-3 6 2v4a3 3 0 0 1-3 3A20 20 0 0 1 6 7a3 3 0 0 1 3-3z" fill="currentColor" fillOpacity=".16" />
        <path d="M9 4h4l2 6-3 2a14 14 0 0 0 8 8l2-3 6 2v4a3 3 0 0 1-3 3A20 20 0 0 1 6 7a3 3 0 0 1 3-3z" />
      </symbol>
    </svg>
  );
}
