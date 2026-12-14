import type { Metadata } from "next";
import { AdminQa } from "@/components/admin/panel";

export const metadata: Metadata = { title: "Domande e risposte" };

export default function Page() {
  return <AdminQa />;
}
