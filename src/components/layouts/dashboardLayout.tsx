"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import Drawer from "react-modern-drawer";
import "react-modern-drawer/dist/index.css";
import AdminSidebar from "../dashboard/AdminSidebar";
import DashboardHeader from "../dashboard/DashboardHeader";
import clsx from "clsx";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);

    const checkScreenSize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) {
        setIsDrawerOpen(false);
      }
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  const toggleDrawer = () => {
    setIsDrawerOpen((prev) => !prev);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-[#0a0a0a]">
      {!isMobile && (
        <div
          className={clsx(
            "flex-shrink-0 transition-all duration-300 ease-in-out",
            isCollapsed ? "w-20" : "w-72",
          )}
        >
          <AdminSidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
        </div>
      )}

      {isMobile && (
        <button
          onClick={toggleDrawer}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-2xl lg:hidden hover:scale-110 active:scale-95 transition-transform"
        >
          <Menu size={28} />
        </button>
      )}

      {mounted && (
        <Drawer
          open={isDrawerOpen}
          onClose={closeDrawer}
          direction="left"
          size={280}
          className="!bg-transparent"
          style={{ zIndex: 1000 }}
        >
          <div className="h-full">
            <AdminSidebar onItemClick={closeDrawer} />
          </div>
        </Drawer>
      )}

      <div className="flex flex-1 flex-col overflow-hidden">
        <DashboardHeader />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
