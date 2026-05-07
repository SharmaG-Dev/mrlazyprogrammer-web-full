"use client";
import { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Copyright from "@/components/copyright";
import { Toaster } from "sonner";
import { SessionProvider } from "next-auth/react";
import { usePathname } from "next/navigation";

export default function AppProviders({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminPage = pathname?.startsWith("/admin");
  const isLoginPage = pathname === "/login";

  return (
    <SessionProvider>
      <ThemeProvider attribute="class" defaultTheme="dark">
        <Toaster position="top-center" richColors />
        {!isAdminPage && !isLoginPage && <Header />}
        {children}
        {!isAdminPage && !isLoginPage && <Footer />}
        {!isAdminPage && !isLoginPage && <Copyright />}
      </ThemeProvider>
    </SessionProvider>
  );
}
