import ProjectForm from "@/components/dashboard/ProjectForm";
import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Edit Project",
  description: "Update your project details.",
};

interface EditWorkProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditWork({ params }: EditWorkProps) {
  const { id } = React.use(params);
  return <ProjectForm id={id} />;
}
