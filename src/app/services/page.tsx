import PublicServicesPageContent from "@/components/pages/PublicServicesPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore the wide range of IT services offered by Abhishek Sharma, from Web Design to DevOps.",
  keywords: ["Services", "Web Design", "Web Development", "DevOps", "API Development"],
};

export default function ServicePage() {
  return <PublicServicesPageContent />;
}
