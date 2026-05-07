"use client";

import BlogLiveEditor from "@/components/dashboard/BlogLiveEditor";

interface AdminEditBlogPageProps {
  blogId: string;
}

export default function AdminEditBlogPage({ blogId }: AdminEditBlogPageProps) {
  return <BlogLiveEditor mode="edit" id={blogId} />;
}
