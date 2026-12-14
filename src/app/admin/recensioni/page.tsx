import type { Metadata } from "next";
import { AdminReviews } from "@/components/admin/panel";

export const metadata: Metadata = { title: "Recensioni" };

export default function Page() {
  return <AdminReviews />;
}
