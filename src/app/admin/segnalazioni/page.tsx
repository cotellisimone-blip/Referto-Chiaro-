import type { Metadata } from "next";
import { AdminFeedback } from "@/components/admin/panel";

export const metadata: Metadata = { title: "Segnalazioni" };

export default function Page() {
  return <AdminFeedback />;
}
