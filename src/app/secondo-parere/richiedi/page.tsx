import type { Metadata } from "next";
import { PonteRichiesta } from "@/components/secondo-parere/richiesta";

/** Dalla pagina pubblica al modulo nell'area personale (dove serve l'accesso), ricordando la scelta. */
export const metadata: Metadata = {
  title: "Chiedi un secondo parere",
  robots: { index: false, follow: false },
  alternates: { canonical: "/secondo-parere/richiedi" },
};

export default function RichiediPage() {
  return <PonteRichiesta />;
}
