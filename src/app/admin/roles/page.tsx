import RolesPageContent from "@/components/pages/admin/RolesPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Roles & Permissions | Admin",
  description: "Manage system roles and permissions.",
};

export default function RolesPage() {
  return <RolesPageContent />;
}
