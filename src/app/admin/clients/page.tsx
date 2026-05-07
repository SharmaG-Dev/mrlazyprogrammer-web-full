import AdminClientsPageContent from "@/components/pages/admin/AdminClientsPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clients Management",
  description: "Manage your client relationships.",
};

export default function AdminClientsPage() {
  return <AdminClientsPageContent />;
}
