import SkillsPageContent from "@/components/pages/admin/SkillsPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technical Skills | Admin",
  description: "Manage your professional skills and expertise.",
};

export default function SkillsPage() {
  return <SkillsPageContent />;
}
