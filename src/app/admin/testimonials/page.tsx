import AdminTestimonialsPage from "@/components/pages/admin/AdminTestimonialsPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Manage client testimonials and reviews from the admin dashboard.",
};

export default function TestimonialShow() {
  return <AdminTestimonialsPage />;
}
