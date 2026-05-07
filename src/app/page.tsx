import { Main, Skills, Services, Projects, Testimonials, ContactMeBanner } from "@/components/main";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home - Mr Lazy Programmer",
  description:
    "Welcome to the portfolio of Abhishek Sharma, a Full Stack Developer specialized in creating modern web applications.",
  keywords: [
    "Full Stack Developer",
    "Portfolio",
    "Abhishek Sharma",
    "React",
    "Next.js",
    "Mr lazy programmer",
    "lazy programmer",
    "@mr.lazyprogrammer",
    "mr lazy programmer",
    "abhishek sharma",
  ],
};

export default function Home() {
  return (
    <div className="w-full dark:text-blue-600 text-green-600">
      <Main />
      <Skills />
      <Services />
      <Projects />
      <Testimonials />
      <ContactMeBanner />
    </div>
  );
}
