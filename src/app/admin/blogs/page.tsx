import AdminBlogsPage from "@/components/pages/admin/AdminBlogsPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Blogs",
  description: "View and manage your blog posts from the admin dashboard.",
};

export default function Blogs() {
  return <AdminBlogsPage />;
}
