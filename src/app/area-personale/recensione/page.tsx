import type { Metadata } from "next";
import { ScriviRecensione } from "@/components/recensioni/scrivi";

export const metadata: Metadata = { title: "La tua opinione" };

export default function Page() {
  return <ScriviRecensione />;
}
