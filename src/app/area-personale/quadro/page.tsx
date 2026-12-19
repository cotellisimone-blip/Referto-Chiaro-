import type { Metadata } from "next";
import { QuadroSalute } from "@/components/famiglia/quadro";

export const metadata: Metadata = { title: "La tua salute in una pagina" };

export default function QuadroPage() {
  return <QuadroSalute />;
}
