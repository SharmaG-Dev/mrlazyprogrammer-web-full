import ProjectForm from "@/components/dashboard/ProjectForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Project",
  description: "Add a new project to your portfolio.",
};

export default function WorkForm() {
  return <ProjectForm />;
}
