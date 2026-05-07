import WorkPage from "@/components/pages/WorkPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work Portfolio",
  description: "Check out my portfolio of web applications and full stack projects.",
  keywords: ["Portfolio", "Projects", "Web Apps", "Abhishek Sharma Work"],
};

export default function Work() {
  return <WorkPage />;
}
