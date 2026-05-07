import AdminCreateBlogPage from "@/components/pages/admin/AdminCreateBlogPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Blog",
  description: "Create a new blog post for your audience.",
};

export default function Page() {
  return <AdminCreateBlogPage />;
}
