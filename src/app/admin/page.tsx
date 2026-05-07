import DashboardPage from "@/components/pages/DashboardPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Overview and analytics for the Mr Lazy Programmer portal.",
};

export default function Admin() {
  return <DashboardPage />;
}
