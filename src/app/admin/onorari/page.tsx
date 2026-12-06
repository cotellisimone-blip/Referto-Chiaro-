import type { Metadata } from "next";
import { AdminPayouts } from "@/components/admin/panel";

export const metadata: Metadata = { title: "Onorari" };

export default function Page() {
  return <AdminPayouts />;
}
