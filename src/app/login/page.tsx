import LoginPage from "@/components/pages/LoginPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Login",
  description: "Secure login for the Mr Lazy Programmer administration portal.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Login() {
  return <LoginPage />;
}
