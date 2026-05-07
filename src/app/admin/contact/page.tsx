import AdminContactMessagesPage from "@/components/pages/admin/AdminContactMessagesPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Messages",
  description: "View and manage contact inquiries from the admin dashboard.",
};

export default function ContactList() {
  return <AdminContactMessagesPage />;
}
