/**
 * Simboli della sezione movimento (12/12/2026). Stesso disegno di quelli del sonno e dello stress: tratto su 32 × 32,
 * una campitura leggera, usati con <Ic id="mo-…" />.
 */
export function MovimentoSimboli() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      {/* Un passo, con la linea di partenza. */}
      <symbol id="hb-i-mo-zero" viewBox="0 0 32 32">
        <path d="M11 6c2.5 0 4 2.5 4 6s-1.5 6-4 6-3.5-2.5-3.5-6S8.5 6 11 6z" fill="currentColor" fillOpacity=".16" />
        <path d="M11 6c2.5 0 4 2.5 4 6s-1.5 6-4 6-3.5-2.5-3.5-6S8.5 6 11 6zM8.5 21h5v3.5a2.5 2.5 0 0 1-5 0z" />
        <path d="M20 28h9M24.5 4v20" strokeDasharray="2 2.5" />
      </symbol>
      {/* Orologio con il passo. */}
      <symbol id="hb-i-mo-tempo" viewBox="0 0 32 32">
        <circle cx="14" cy="16" r="10" fill="currentColor" fillOpacity=".14" />
        <circle cx="14" cy="16" r="10" />
        <path d="M14 10v6l4 2.5M25 6l3 3M26 13h4M25 20l3 2" />
      </symbol>
      {/* Sedia con la freccia che si alza. */}
      <symbol id="hb-i-mo-sedia" viewBox="0 0 32 32">
        <path d="M8 4v14h12v10M8 18v10M8 13h12" />
        <rect x="8" y="13" width="12" height="5" fill="currentColor" fillOpacity=".16" />
        <path d="M26 20V6M22.5 9.5 26 6l3.5 3.5" />
      </symbol>
      {/* Bastone e persona che cammina. */}
      <symbol id="hb-i-mo-65" viewBox="0 0 32 32">
        <circle cx="14" cy="6" r="3" fill="currentColor" fillOpacity=".2" />
        <circle cx="14" cy="6" r="3" />
        <path d="M14 10l-2 8 3 4 1 6M12 18l-4 9M14 12l5 4M21 13v15M19 13h4" />
      </symbol>
      {/* Freccia che riparte in cerchio. */}
      <symbol id="hb-i-mo-ripresa" viewBox="0 0 32 32">
        <path d="M26 16a10 10 0 1 1-3-7.1" />
        <path d="M24 3v6h-6" />
        <circle cx="16" cy="16" r="4" fill="currentColor" fillOpacity=".22" />
      </symbol>
      {/* Casa con le note di musica. */}
      <symbol id="hb-i-mo-casa" viewBox="0 0 32 32">
        <path d="M5 15 16 5l11 10v12H5z" fill="currentColor" fillOpacity=".14" />
        <path d="M5 15 16 5l11 10M7 13v14h18V13" />
        <path d="M14 23v-7l6-1.5V21M14 23a1.8 1.8 0 1 1-1.8-1.8M20 21a1.8 1.8 0 1 1-1.8-1.8" />
      </symbol>
      {/* Calendario con le spunte. */}
      <symbol id="hb-i-mo-settimane" viewBox="0 0 32 32">
        <rect x="4" y="6" width="24" height="22" rx="3" fill="currentColor" fillOpacity=".14" />
        <path d="M4 9a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM4 12h24M10 3v5M22 3v5" />
        <path d="m8 18 1.5 1.5L12 17M14.5 18 16 19.5l2.5-2.5M21 18h3M9 24h3M15 24h3" />
      </symbol>
      {/* Bracciale della pressione. */}
      <symbol id="hb-i-mo-pressione" viewBox="0 0 32 32">
        <rect x="4" y="9" width="16" height="12" rx="4" fill="currentColor" fillOpacity=".16" />
        <rect x="4" y="9" width="16" height="12" rx="4" />
        <path d="M20 15h4a3 3 0 0 1 3 3v3M27 24a2.5 2.5 0 1 1 0-.1M8 15h2l1.5-3 2 6 1.5-3H16" />
      </symbol>
      {/* Goccia con la freccia in giù. */}
      <symbol id="hb-i-mo-glicemia" viewBox="0 0 32 32">
        <path d="M14 4s-8 9-8 14a8 8 0 0 0 16 0c0-5-8-14-8-14z" fill="currentColor" fillOpacity=".16" />
        <path d="M14 4s-8 9-8 14a8 8 0 0 0 16 0c0-5-8-14-8-14z" />
        <path d="M26 8v12M23 17l3 3 3-3" />
      </symbol>
      {/* Colonna vertebrale. */}
      <symbol id="hb-i-mo-schiena" viewBox="0 0 32 32">
        <rect x="12" y="3" width="8" height="5" rx="2" fill="currentColor" fillOpacity=".18" />
        <rect x="12.5" y="10.5" width="8" height="5" rx="2" fill="currentColor" fillOpacity=".18" />
        <rect x="12" y="18" width="8" height="5" rx="2" fill="currentColor" fillOpacity=".18" />
        <path d="M12 5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2zM12.5 12.5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2zM12 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2zM14 25.5l2 3 2-3" />
        <path d="M6 9c-2 4-2 10 0 14M26 9c2 4 2 10 0 14" />
      </symbol>
      {/* Ginocchio piegato. */}
      <symbol id="hb-i-mo-ginocchio" viewBox="0 0 32 32">
        <path d="M8 3v12l8 8v6M14 3v10l8 8" />
        <circle cx="13" cy="17" r="4" fill="currentColor" fillOpacity=".22" />
        <path d="M18 29h8" />
      </symbol>
      {/* Cuore con il passo. */}
      <symbol id="hb-i-mo-cuore" viewBox="0 0 32 32">
        <path d="M16 27S4.5 20 4.5 11.8A6.3 6.3 0 0 1 16 8.3a6.3 6.3 0 0 1 11.5 3.5C27.5 20 16 27 16 27z" fill="currentColor" fillOpacity=".16" />
        <path d="M16 27S4.5 20 4.5 11.8A6.3 6.3 0 0 1 16 8.3a6.3 6.3 0 0 1 11.5 3.5C27.5 20 16 27 16 27z" />
        <path d="M8 15h4l2-3 3 6 2-3h5" />
      </symbol>
      {/* Osso. */}
      <symbol id="hb-i-mo-ossa" viewBox="0 0 32 32">
        <path d="M9 7a3 3 0 1 0-2 5.5l12.5 12.5A3 3 0 1 0 25 23a3 3 0 1 0-2-5.5L10.5 5A3 3 0 0 0 9 7z" fill="currentColor" fillOpacity=".16" />
        <path d="M9 7a3 3 0 1 0-2 5.5l12.5 12.5A3 3 0 1 0 25 23a3 3 0 1 0-2-5.5L10.5 5A3 3 0 0 0 9 7z" />
      </symbol>
      {/* Pancia in gravidanza, di profilo. */}
      <symbol id="hb-i-mo-gravidanza" viewBox="0 0 32 32">
        <circle cx="14" cy="6" r="3" />
        <path d="M14 10c-2 2-2 5 0 7 5 0 8 3 8 6s-3 5-8 5" fill="currentColor" fillOpacity=".16" />
        <path d="M14 10c-2 2-2 5 0 7 5 0 8 3 8 6s-3 5-8 5M14 17v11M11 13h-3" />
      </symbol>
      {/* Lampadina: perché funziona. */}
      <symbol id="hb-i-mo-perche" viewBox="0 0 32 32">
        <path d="M16 4a8 8 0 0 0-5 14.2V22h10v-3.8A8 8 0 0 0 16 4z" fill="currentColor" fillOpacity=".16" />
        <path d="M16 4a8 8 0 0 0-5 14.2V22h10v-3.8A8 8 0 0 0 16 4zM12 26h8M13.5 29h5M16 9v5l2.5 2" />
      </symbol>
      {/* Fumetto: il test del parlare. */}
      <symbol id="hb-i-mo-intensita" viewBox="0 0 32 32">
        <path d="M4 7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8l-5 4v-4H7a3 3 0 0 1-3-3z" fill="currentColor" fillOpacity=".14" />
        <path d="M4 7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8l-5 4v-4H7a3 3 0 0 1-3-3zM9 11h10" />
        <path d="M20 28h2v-4h2v4h2v-8h2v8h2" />
      </symbol>
      {/* Due impronte. */}
      <symbol id="hb-i-mo-passi" viewBox="0 0 32 32">
        <path d="M9 4c2.2 0 3.5 2.2 3.5 5.2S11.2 14 9 14s-3-2-3-4.8S6.8 4 9 4zM6.8 17h4.4v2.6a2.2 2.2 0 0 1-4.4 0z" fill="currentColor" fillOpacity=".16" />
        <path d="M9 4c2.2 0 3.5 2.2 3.5 5.2S11.2 14 9 14s-3-2-3-4.8S6.8 4 9 4zM6.8 17h4.4v2.6a2.2 2.2 0 0 1-4.4 0zM22 10c2.2 0 3.5 2.2 3.5 5.2S24.2 20 22 20s-3-2-3-4.8S19.8 10 22 10zM19.8 23h4.4v2.6a2.2 2.2 0 0 1-4.4 0z" />
      </symbol>
      {/* Manubrio. */}
      <symbol id="hb-i-mo-forza" viewBox="0 0 32 32">
        <rect x="5" y="9" width="5" height="14" rx="1.5" fill="currentColor" fillOpacity=".2" />
        <rect x="22" y="9" width="5" height="14" rx="1.5" fill="currentColor" fillOpacity=".2" />
        <path d="M5 10.5A1.5 1.5 0 0 1 6.5 9h2A1.5 1.5 0 0 1 10 10.5v11A1.5 1.5 0 0 1 8.5 23h-2A1.5 1.5 0 0 1 5 21.5zM22 10.5A1.5 1.5 0 0 1 23.5 9h2a1.5 1.5 0 0 1 1.5 1.5v11a1.5 1.5 0 0 1-1.5 1.5h-2a1.5 1.5 0 0 1-1.5-1.5zM10 16h12M2 13v6M30 13v6" />
      </symbol>
      {/* Persona su un piede. */}
      <symbol id="hb-i-mo-equilibrio" viewBox="0 0 32 32">
        <circle cx="16" cy="5.5" r="3" fill="currentColor" fillOpacity=".2" />
        <circle cx="16" cy="5.5" r="3" />
        <path d="M16 9v10l-1 9M16 19l5 3-1 4M6 12h20" />
        <path d="M10 28h12" strokeDasharray="2 2" />
      </symbol>
      {/* Lista con lo stetoscopio. */}
      <symbol id="hb-i-mo-prima" viewBox="0 0 32 32">
        <rect x="5" y="5" width="16" height="22" rx="3" fill="currentColor" fillOpacity=".14" />
        <path d="M5 8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM9 11h8M9 15h8M9 19h5" />
        <path d="M24 9v7a3 3 0 0 0 6 0V9M27 19v3a4 4 0 0 1-4 4h-1" />
      </symbol>
      {/* Foglio del test con il passo. */}
      <symbol id="hb-i-mo-test" viewBox="0 0 32 32">
        <rect x="6" y="4" width="20" height="24" rx="3" fill="currentColor" fillOpacity=".14" />
        <path d="M6 7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3zM10 11l1.6 1.6 3-3M10 18l1.6 1.6 3-3M18 11h4M18 18h4" />
        <path d="M11 24h10" />
      </symbol>
    </svg>
  );
}
