import type { Metadata } from "next";
import { PerIMediciView } from "@/components/secondo-parere/per-i-medici";
import { PageLd } from "@/components/site/page-ld";
import { pageTitle } from "@/lib/seo";
import "@/components/sezioni/tre-momenti.css";
import "@/components/sezioni/sezioni.css";

export const metadata: Metadata = {
  title: pageTitle("Per gli specialisti: secondi pareri scritti online"),
  description: "Sei uno specialista? Iscriviti a Cura Privata: scegli onorario, tempi e quanti casi accettare. Richieste già ordinate, parere scritto in cinque parti, portale protetto.",
  alternates: { canonical: "/per-i-medici" },
};

/** 6/12/2026: la pagina per gli specialisti del secondo parere, con la candidatura. */
export default function PerIMediciPage() {
  return (
    <>
      <PageLd path="/per-i-medici" meta={metadata} name="Per i medici" />
      <PerIMediciView />
    </>
  );
}
