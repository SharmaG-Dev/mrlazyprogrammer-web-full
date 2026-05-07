import BlogPage from "@/components/pages/BlogPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read my latest articles on web development, full stack engineering, and software architecture.",
  keywords: ["Blog", "Web Development Articles", "Abhishek Sharma Blog"],
};

export default function Blog() {
  return <BlogPage />;
}
