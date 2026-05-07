import ServicesPageContent from "@/components/pages/admin/ServicesPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services Management | Admin",
  description: "Manage the IT services you offer and display them on your landing page.",
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
