import type { Metadata } from "next";
import { RichiestaParere } from "@/components/secondo-parere/richiesta";

export const metadata: Metadata = { title: "Chiedi un secondo parere" };

export default function NuovaRichiestaPage() {
  return <RichiestaParere />;
}
