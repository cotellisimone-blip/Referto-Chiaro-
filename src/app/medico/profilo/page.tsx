import type { Metadata } from "next";
import { ProfiloMedico } from "@/components/medico/profilo";

export const metadata: Metadata = { title: "Il mio profilo pubblico" };

export default function ProfiloMedicoPage() {
  return <ProfiloMedico />;
}
