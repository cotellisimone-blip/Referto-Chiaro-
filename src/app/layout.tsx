import { TrackClicks } from "@/components/site/track";
import { RegistraApp } from "@/components/site/registra-app";
import { BetaSegnala } from "@/components/beta/segnala";
import { betaSegnalazioni } from "@/lib/beta";
import type { Metadata, Viewport } from "next";
import { SITE_URL, indexingEnabled, jsonLd, organizationLd } from "@/lib/seo";
import { readTitolare } from "@/domain/titolare";
import { statistiche } from "@/lib/statistiche";
import localFont from "next/font/local";
import { Suspense } from "react";
import { SiteHeader, SiteHeaderView } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { DemoRibbon } from "@/components/site/demo-ribbon";
import { SiteSearch } from "@/components/search/site-search";
import { BackToTop } from "@/components/site/back-to-top";
import { PREFS_INIT_SCRIPT, THEME_COLOR } from "@/lib/prefs-init";
import { mediciEnabled, videoconsultoEnabled } from "@/lib/medici";
import "./globals.css";
import "@/components/wow/wow.css";
import "./rifinitura-leggibilita.css";

const manrope = localFont({
  src: "./fonts/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

// Fraunces (OFL), per i titoli in veste «Carta».
// 18/11/2026 (secondo giro, punto 20): file alleggeriti senza cambiare il disegno: solo i pesi usati (400–700), solo le
// lettere dell'italiano e dell'Europa occidentale.
// 18/11/2026 (terzo giro, punto 14, approvato da Simone sapendo che si vede): tolta la «dimensione ottica». Il disegno è
// fissato a quello dei 36 punti: nei titoli molto grandi le lettere sono un po' meno sottili, nei titoli piccoli un po' più
// fini. Da 100 a 54 KB. Gli originali con la dimensione ottica sono nella cartella del terzo giro, per tornare indietro.
const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces.woff2", style: "normal", weight: "400 700" },
    { path: "./fonts/fraunces-italic.woff2", style: "italic", weight: "300 700" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  // 17/11/2026 (20 interventi, punto 10): titolo e descrizione dicono le tre sezioni, come la prima schermata.
  // 22/11/2026 (analisi di chiarezza): i cinque passi del percorso, come la prima schermata e il menu.
  title: { default: "Cura Privata — conosciti, capisci il referto, prenditi cura di te", template: "%s · Cura Privata" },
  description: mediciEnabled()
    ? `Cinque passi per la tua salute: poche domande su di te, gli esami da conoscere, il referto spiegato, ${videoconsultoEnabled() ? "un medico in video" : "un secondo parere"}, e ogni giorno sonno e alimentazione.`
    : "Cinque passi per la tua salute: poche domande su di te, gli esami da conoscere, il referto spiegato in parole semplici, e ogni giorno sonno e alimentazione.",
  robots: indexingEnabled() ? { index: true, follow: true } : { index: false, follow: false },
  metadataBase: new URL(SITE_URL),
};

// 19/11/2026: il sito nasce chiaro per tutti (home «chiara e scura», decisione di Simone). La barra del browser prende il
// colore della carta; lo script delle preferenze la fa scura solo se la persona ha scelto la luce scura.
export const viewport: Viewport = {
  themeColor: THEME_COLOR.light,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const org = organizationLd(readTitolare());
  const stat = statistiche();
  return (
    <html lang="it" data-theme="light" className={`${manrope.variable} ${fraunces.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFS_INIT_SCRIPT }} />
        {org ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(org) }} /> : null}
        {/* 5/12/2026 (punto 18): statistiche senza cookie, solo se configurate. */}
        {stat ? <script defer data-domain={stat.domain} src={stat.src} /> : null}
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#contenuto"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-paper focus:px-4 focus:py-3 focus:shadow-lg"
        >
          Vai al contenuto
        </a>
        <DemoRibbon />
        {/* 6/12/2026: beta chiusa, la riga «Segnala» per i tester (BETA_CHIUSA o BETA_SEGNALAZIONI). */}
        {betaSegnalazioni() ? <BetaSegnala /> : null}
        <Suspense fallback={<SiteHeaderView pathname={null} />}>
          <SiteHeader />
        </Suspense>
        <main id="contenuto" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <SiteSearch />
        <BackToTop />
        <TrackClicks />
        <RegistraApp />
      </body>
    </html>
  );
}
