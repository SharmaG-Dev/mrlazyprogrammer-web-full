import type { Metadata } from "next";
import "./globals.css";
import Provider from "@/trpc/Provider";
import AppProviders from "./appProviders";

export const metadata: Metadata = {
  title: {
    default: "Abhishek Sharma | Mr Lazy Programmer",
    template: "%s | Mr Lazy Programmer",
  },
  description:
    "Abhishek Sharma is a Full Stack Developer with 4+ years of experience, building high-quality web applications.",
  keywords: [
    "Full Stack Developer",
    "Abhishek Sharma",
    "Mr Lazy Programmer",
    "Web Development",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Abhishek Sharma" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="dark:bg-dark bg-white" suppressHydrationWarning>
        <AppProviders>
          <Provider>{children}</Provider>
        </AppProviders>
      </body>
    </html>
  );
}
