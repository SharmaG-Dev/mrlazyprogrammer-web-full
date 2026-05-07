"use client";

import { signIn } from "next-auth/react";
import { ShieldCheck, Server, Cpu } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { config } from "@/config/config";
import Image from "next/image";

export default function LoginPage() {
  const formVariants: Variants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const handleSocialLogin = (provider: string) => {
    signIn(provider, { callbackUrl: "/admin" });
  };

  return (
    <div className="min-h-screen md:flex flex-col md:flex-row md:bg-gradient-to-tr from-primary/90 to-secondary/90">
      {/* Left Side - Branding and Icons */}
      <div className="w-full hidden md:w-1/2 md:flex flex-col items-center justify-center p-10 text-white space-y-10 bg-primary/95 md:bg-transparent">
        <div className="max-w-md text-center md:text-left">
          <h1 className="text-5xl font-extrabold mb-6 tracking-wide drop-shadow-lg">
            {config.projectName}
          </h1>
          <p className="text-lg font-light mb-10 drop-shadow-md">
            Secure Admin Portal to manage your application with ease and power. Developed by{" "}
            {config.developerName}.
          </p>
          <div className="flex justify-center md:justify-start gap-12">
            <div className="flex flex-col items-center">
              <ShieldCheck className="w-12 h-12 mb-2 text-white/90" />
              <span className="text-sm font-semibold">Security</span>
            </div>
            <div className="flex flex-col items-center">
              <Server className="w-12 h-12 mb-2 text-white/90" />
              <span className="text-sm font-semibold">Reliability</span>
            </div>
            <div className="flex flex-col items-center">
              <Cpu className="w-12 h-12 mb-2 text-white/90" />
              <span className="text-sm font-semibold">Performance</span>
            </div>
          </div>
          <div className="mt-20 text-sm opacity-50 select-none">
            &copy; {new Date().getFullYear()} {config.projectName}
          </div>
        </div>
      </div>

      {/* Right Side - Social Login */}
      <div className="w-full md:w-1/2 bg-white dark:bg-dark flex items-center justify-center p-8 md:p-12">
        <motion.div
          className="w-full max-w-lg space-y-8 rounded-3xl p-10 shadow-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700"
          initial="hidden"
          animate="visible"
          variants={formVariants}
        >
          <div className="text-center">
            <h2 className="text-4xl font-semibold text-gray-900 dark:text-light-gray mb-2">
              Welcome Back
            </h2>
            <p className="text-gray-500 dark:text-gray-400">Sign in to access your dashboard</p>
          </div>

          <div className="space-y-4">
            {/* Google Login Button */}
            <button
              onClick={() => handleSocialLogin("google")}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all group shadow-sm hover:shadow-md"
            >
              <Image
                src="https://authjs.dev/img/providers/google.svg"
                alt="Google"
                width={24}
                height={24}
                style={{ height: "auto" }}
              />
              <span className="text-gray-700 dark:text-gray-200 font-medium">
                Continue with Google
              </span>
            </button>

            {/* Discord Login Button */}
            <button
              onClick={() => handleSocialLogin("discord")}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-xl transition-all shadow-sm hover:shadow-md"
            >
              <Image
                src="https://authjs.dev/img/providers/discord.svg"
                alt="Discord"
                width={24}
                height={24}
                style={{ height: "auto" }}
                className="brightness-0 invert"
              />
              <span className="font-medium">Continue with Discord</span>
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300 dark:border-gray-700"></span>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white dark:bg-gray-900 text-gray-500">
                Secure Authentication
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
