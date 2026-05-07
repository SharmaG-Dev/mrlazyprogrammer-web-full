"use client";

import React from "react";
import { useSession, signOut } from "next-auth/react";
import { User, Settings, LogOut, ChevronDown } from "lucide-react";
import Image from "next/image";
import { Dropdown } from "../global";
import { useRouter } from "next/navigation";
import ThemeToggler from "../header/themeToggler";
import { ExtendedUser } from "@/types/dashboard";

export default function DashboardHeader() {
  const { data: session } = useSession();
  const router = useRouter();

  const user = session?.user as ExtendedUser | undefined;
  const roleName = user?.role?.name || "Unknown";

  const dropdownItems = [
    {
      label: "Profile Settings",
      icon: Settings,
      onClick: () => router.push("/admin/profile"),
    },
    {
      label: "Logout",
      icon: LogOut,
      onClick: () => signOut({ callbackUrl: "/login" }),
      className: "text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20",
    },
  ];

  return (
    <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-end bg-white dark:bg-deep-dark px-6 border-b border-gray-200 dark:border-gray-800 shadow-sm gap-4">
      <ThemeToggler />
      <Dropdown
        trigger={
          <div className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all border border-transparent hover:border-gray-200 dark:hover:border-gray-700">
            <div className="relative h-9 w-9 overflow-hidden rounded-lg border-2 border-primary/20">
              {user?.image ? (
                <Image src={user.image} alt={user.name || "User"} fill className="object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-primary/10 text-primary">
                  <User size={20} />
                </div>
              )}
            </div>

            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-gray-900 dark:text-white leading-none">
                {user?.name || "User"}
              </p>
              <p className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-wider">
                {roleName}
              </p>
            </div>
            <ChevronDown size={14} className="text-gray-400" />
          </div>
        }
        items={dropdownItems}
      />
    </header>
  );
}
