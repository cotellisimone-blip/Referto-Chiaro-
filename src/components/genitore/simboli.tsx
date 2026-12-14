/**
 * Simboli della sezione «Segui un genitore». Stesso disegno di quelli di screening, sonno, stress e movimento:
 * tratto su 32 × 32, una campitura leggera, usati con <Ic id="ge-…" />.
 */
export function GenitoreSimboli() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      {/* Vive da solo: una casetta con una sola finestra accesa. */}
      <symbol id="hb-i-ge-solo" viewBox="0 0 32 32">
        <path d="M6 14v14h20V14L16 5z" fill="currentColor" fillOpacity=".14" />
        <path d="M3 16.500 16 5l13 11.500M6 14v14h20V14M19 28v-8h4v8" />
        <rect x="9.500" y="16.500" width="6" height="6" rx="1" fill="currentColor" fillOpacity=".45" />
        <rect x="9.500" y="16.500" width="6" height="6" rx="1" />
      </symbol>
      {/* Abita lontano: due case piccole unite da un arco tratteggiato. */}
      <symbol id="hb-i-ge-lontano" viewBox="0 0 32 32">
        <path d="M3 28v-8l4.500-4.500L12 20v8zM20 28v-8l4.500-4.500L29 20v8z" fill="currentColor" fillOpacity=".18" />
        <path d="M3 28v-8l4.500-4.500L12 20v8zM20 28v-8l4.500-4.500L29 20v8z" />
        <path d="M7.500 10.500C10 3.500 22 3.500 24.500 10.500" strokeDasharray="2.200 3.400" />
      </symbol>
      {/* Dopo un ricovero: il letto e una freccia che esce. */}
      <symbol id="hb-i-ge-ricovero" viewBox="0 0 32 32">
        <path d="M13 21v-3.500h11a4 4 0 0 1 4 3.500z" fill="currentColor" fillOpacity=".2" />
        <path d="M4 12v16M4 21h24v7M13 21v-3.500h11a4 4 0 0 1 4 3.500" />
        <rect x="6.500" y="16" width="5" height="5" rx="2" />
        <path d="M15 8h11M22 4l4 4-4 4" />
      </symbol>
      {/* Le medicine: il portapillole a scomparti. */}
      <symbol id="hb-i-ge-medicine" viewBox="0 0 32 32">
        <rect x="3" y="9" width="26" height="14" rx="3.500" fill="currentColor" fillOpacity=".14" />
        <path d="M3 12.500A3.500 3.500 0 0 1 6.500 9h3v14h-3A3.500 3.500 0 0 1 3 19.500z" fill="currentColor" fillOpacity=".24" />
        <rect x="3" y="9" width="26" height="14" rx="3.500" />
        <path d="M9.500 9v14M16 9v14M22.500 9v14M12.750 15.500v1M19.250 15.500v1M25.750 15.500v1M6.250 15.500v1" />
      </symbol>
      {/* Comincia a dimenticare: un filo annodato al dito, con il fiocco. */}
      <symbol id="hb-i-ge-memoria" viewBox="0 0 32 32">
        <path d="M12 29V8a4 4 0 0 1 8 0v21z" fill="currentColor" fillOpacity=".14" />
        <path d="M12 29V8a4 4 0 0 1 8 0v21" />
        <path d="M16 17c-2.500-4.500-8.500-5-9-1.800s5 4 9 1.800zM16 17c2.500-4.500 8.500-5 9-1.800s-5 4-9 1.800z" fill="currentColor" fillOpacity=".24" />
        <path d="M16 17c-2.500-4.500-8.500-5-9-1.800s5 4 9 1.800zM16 17c2.500-4.500 8.500-5 9-1.800s-5 4-9 1.800zM16 17l-3.500 6.500M16 17l3.500 6.500" />
      </symbol>
      {/* Non vuole farsi aiutare: due fumetti, uno di fronte all'altro. */}
      <symbol id="hb-i-ge-non-vuole" viewBox="0 0 32 32">
        <path d="M3 4h16v11h-9l-4 4v-4H3z" fill="currentColor" fillOpacity=".2" />
        <path d="M3 4h16v11h-9l-4 4v-4H3zM23 11h6v12h-3v4.500L21.500 23H13v-4" />
      </symbol>
      {/* Chi cura è stanco: una batteria quasi scarica. */}
      <symbol id="hb-i-ge-stanco" viewBox="0 0 32 32">
        <rect x="3" y="9" width="23" height="14" rx="3.500" fill="currentColor" fillOpacity=".14" />
        <rect x="3" y="9" width="23" height="14" rx="3.500" />
        <rect x="7" y="13" width="3.500" height="6" rx="1" fill="currentColor" />
        <path d="M29.500 13.500v5" />
      </symbol>
      {/* Le carte: la cartellina dei documenti con un timbro tondo. */}
      <symbol id="hb-i-ge-carte" viewBox="0 0 32 32">
        <path d="M3 27V6h9l3 4h14v17z" fill="currentColor" fillOpacity=".14" />
        <path d="M3 27V6h9l3 4h14v17zM7 15.500h6M7 20h4" />
        <circle cx="21.500" cy="19" r="4.500" fill="currentColor" fillOpacity=".24" />
        <circle cx="21.500" cy="19" r="4.500" />
        <path d="M19.700 19.200l1.300 1.300 2.400-2.800" />
      </symbol>
      {/* Che cosa dice la legge: una bilancia semplice. */}
      <symbol id="hb-i-ge-legge" viewBox="0 0 32 32">
        <path d="M2.500 19h9a4.500 4.500 0 0 1-9 0zM20.500 19h9a4.500 4.500 0 0 1-9 0z" fill="currentColor" fillOpacity=".2" />
        <path d="M16 7v21M10 28h12M7 9.500h18M7 9.500 2.500 19h9zM25 9.500 20.500 19h9zM2.500 19a4.500 4.500 0 0 0 9 0M20.500 19a4.500 4.500 0 0 0 9 0" />
        <circle cx="16" cy="5" r="2" />
      </symbol>
      {/* L'assistenza a casa: una casa con un cuore. */}
      <symbol id="hb-i-ge-casa-aiuto" viewBox="0 0 32 32">
        <path d="M6 14v14h20V14L16 5z" fill="currentColor" fillOpacity=".14" />
        <path d="M3 16.500 16 5l13 11.500M6 14v14h20V14" />
        <path d="M16 25c-3.600-2.300-5.200-4.200-5.200-6.200a2.700 2.700 0 0 1 5.200-1 2.700 2.700 0 0 1 5.200 1c0 2-1.600 3.900-5.200 6.200z" fill="currentColor" fillOpacity=".3" />
        <path d="M16 25c-3.600-2.300-5.200-4.200-5.200-6.200a2.700 2.700 0 0 1 5.200-1 2.700 2.700 0 0 1 5.200 1c0 2-1.600 3.900-5.200 6.200z" />
      </symbol>
      {/* Le cadute: i gradini con il corrimano. */}
      <symbol id="hb-i-ge-cadute" viewBox="0 0 32 32">
        <path d="M3 28h6v-5h6v-5h6v-5h8v15z" fill="currentColor" fillOpacity=".16" />
        <path d="M3 28h6v-5h6v-5h6v-5h8M3 21.500 21 6.500h8M6 28v-9M18 18V9M27 13V6.500" />
      </symbol>
      {/* La busta per il pronto soccorso: una busta con la croce. */}
      <symbol id="hb-i-ge-busta" viewBox="0 0 32 32">
        <rect x="3" y="6" width="26" height="21" rx="3" fill="currentColor" fillOpacity=".14" />
        <rect x="3" y="6" width="26" height="21" rx="3" />
        <path d="M3.500 7.500 16 14l12.500-6.500" />
        <path d="M14.500 16.500h3v2.500H20v3h-2.500v2.500h-3V22H12v-3h2.500z" fill="currentColor" fillOpacity=".3" />
        <path d="M14.500 16.500h3v2.500H20v3h-2.500v2.500h-3V22H12v-3h2.500z" />
      </symbol>
      {/* Il calendario con la spunta: gli appuntamenti da tenere d'occhio. */}
      <symbol id="hb-i-ge-calendario" viewBox="0 0 32 32">
        <rect x="4" y="7" width="24" height="21" rx="4" fill="currentColor" fillOpacity=".14" />
        <path d="M4 11a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v2H4z" fill="currentColor" fillOpacity=".2" />
        <rect x="4" y="7" width="24" height="21" rx="4" />
        <path d="M4 13h24M10 4v6M22 4v6M11 20.500l3.500 3.500L21 17.500" />
      </symbol>
      {/* Un adulto e, accanto, un anziano con il bastone. */}
      <symbol id="hb-i-ge-genitore" viewBox="0 0 32 32">
        <circle cx="9.500" cy="7.500" r="4" fill="currentColor" fillOpacity=".18" />
        <circle cx="9.500" cy="7.500" r="4" />
        <circle cx="21" cy="12.500" r="3.200" />
        <path d="M3 28c0-6.500 2.500-11.500 6.500-11.500S16 21.500 16 28M17 28c0-5 1.500-8.500 4-8.500 1.600 0 2.800 1.300 3.500 3.500" />
        <path d="M28.500 28v-7.500a2 2 0 0 0-4 0" />
      </symbol>
    </svg>
  );
}
