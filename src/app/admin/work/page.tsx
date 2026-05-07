import AdminWorkPage from "@/components/pages/admin/AdminWorkPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Portfolio",
  description: "Manage your project portfolio and work experience.",
};

export default function Work() {
  return <AdminWorkPage />;
}
