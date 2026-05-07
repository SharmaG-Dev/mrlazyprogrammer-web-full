"use client";

import AdminEditBlogPage from "@/components/pages/admin/AdminEditBlogPage";
import React from "react";

interface EditBlogPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditBlogPage({ params }: EditBlogPageProps) {
  const { id } = React.use(params);
  return <AdminEditBlogPage blogId={id} />;
}
