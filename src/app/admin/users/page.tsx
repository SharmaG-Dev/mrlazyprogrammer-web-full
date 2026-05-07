import UsersPageContent from "@/components/pages/admin/UsersPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Management | Mr Lazy Programmer",
  description: "Manage system users and assign roles.",
};

export default function UsersPage() {
  return <UsersPageContent />;
}
